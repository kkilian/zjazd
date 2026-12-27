# Dane Prowincji Bolzano dla Stelvio: wysokości (lidar 2,5 m) i kolor (ortofoto 0,2 m) po współrzędnych gry x, z (skala 1).
import os, glob, re, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, distance_transform_edt
from droga import LAT0, LON0, MX, MZ
from utm import utm32
D = os.path.expanduser('~/zjazd/dane/bolzano/')
# x,z → UTM: na 4 km wystarczy wielomian 2 stopnia (błąd w milimetrach)
gx, gz = np.meshgrid(np.linspace(-3200, 1200, 12), np.linspace(-2500, 2000, 12)); E, N = utm32(LAT0-gz.ravel()/MZ, LON0+gx.ravel()/MX)
A_ = lambda x, z: np.stack([np.ones_like(x), x, z, x*x, x*z, z*z], -1); cE, cN = [np.linalg.lstsq(A_(gx.ravel()/1000, gz.ravel()/1000), v, rcond=None)[0] for v in (E, N)]
BLAD = max(np.abs(A_(gx.ravel()/1000, gz.ravel()/1000)@cE-E).max(), np.abs(A_(gx.ravel()/1000, gz.ravel()/1000)@cN-N).max())
def en(x, z): a = A_(np.asarray(x, float)/1000, np.asarray(z, float)/1000); return a@cE, a@cN
def raster(k):
    a = np.array(Image.open(D+k+'.tif'), np.float32); zle = a < 1200
    if zle.any(): i = distance_transform_edt(zle, return_distances=False, return_indices=True); a = a[tuple(i)]
    return a, zle
PRZES = (1.6, 1.0)  # lidar względem ortofoto (m, wschód i południe): zmierzone na półce drogi, build/przekroj.py
def _siatka(k): t = Image.open(D+k+'.tif').tag_v2[34264]; return t[0], t[3], t[5], t[7]   # krok i narożnik siatki prosto z pliku
_S = {}
def pik(x, z, k='dtm'):
    if k not in _S: _S[k] = _siatka(k)
    sx, ox, sy, oy = _S[k]; e, n = en(np.asarray(x)+PRZES[0], np.asarray(z)+PRZES[1]); return (n-oy)/sy-.5, (e-ox)/sx-.5
_K = {}
def orto(x, z):
    """Kolor 0..255 (…,3) z ortofoto; poza kaflami NaN."""
    e, n = en(x, z); r = np.full(np.shape(e)+(3,), np.nan, np.float32); ke, kn = (np.floor((e-610800)/400)*400+610800).astype(int), (np.floor((n-5153600)/400)*400+5153600).astype(int)
    for a, b in {(int(p), int(q)) for p, q in zip(np.ravel(ke), np.ravel(kn))}:
        f = D+f'orto-{a}-{b}.jpg'
        if not os.path.exists(f): continue
        if (a, b) not in _K: _K[a, b] = np.asarray(Image.open(f).convert('RGB'))
        m = (ke == a) & (kn == b); g = _K[a, b]; i = np.clip(((b+400-n[m])*5).astype(int), 0, 1999); j = np.clip(((e[m]-a)*5).astype(int), 0, 1999); r[m] = g[i, j]
    return r
