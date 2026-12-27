# Równica 1:1. Teren co 1 m (GUGiK), oś i szerokość jezdni odczytane z rzeźby, prawdziwe pobocza, skarpy i rowy.
# Układ: x = wschód, z = południe, y = góra, skala 1 (metry gry = metry w terenie).
import os, sys, json, math, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'rownica'
import nmt, mapa_trasy as mt
from droga import K, sampler
from scipy.ndimage import gaussian_filter1d, gaussian_filter, median_filter, map_coordinates
from scipy.spatial import cKDTree
B = os.path.expanduser('~/zjazd/build/'); OUT = B+K['teren']; os.makedirs(OUT, exist_ok=True); DX = 1.5
T0 = json.load(open(os.path.expanduser('~/zjazd/dane/osm/rownica-trasa.json'))); X0 = np.array([mt.xz(p) for p in T0['p']]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(X0, axis=0).T))]
M, e0, n1 = nmt.mozaika('nmt'); LA = lambda z: mt.LA-np.asarray(z)/mt.MZ; LO = lambda x: mt.LO+np.asarray(x)/mt.MX
# przejście x,z -> piksel mozaiki: odwzorowanie jest na tym obszarze gładkie, więc wystarczy wielomian 2 stopnia
gx, gz = np.meshgrid(np.linspace(-2600, 1300, 14), np.linspace(-1300, 1600, 12)); E, N = nmt.pl92v(LA(gz.ravel()), LO(gx.ravel())); A_ = lambda x, z: np.stack([np.ones_like(x), x, z, x*x, x*z, z*z], -1); x_, z_ = gx.ravel()/1000, gz.ravel()/1000
cE, cN = [np.linalg.lstsq(A_(x_, z_), v, rcond=None)[0] for v in (E, N)]; print('błąd odwzorowania %.3f m' % max(np.abs(A_(x_, z_)@cE-E).max(), np.abs(A_(x_, z_)@cN-N).max()))
def pik(x, z): a = A_(np.asarray(x, float)/1000, np.asarray(z, float)/1000); return n1-a@cN-.5, a@cE-e0-.5
Mg = gaussian_filter(np.asarray(M), .7)
def wys(x, z, m=Mg): r, c = pik(x, z); return map_coordinates(m, [r, c], order=1, mode='nearest')
if __name__ == '__main__':
    n = int(d[-1]); q = np.linspace(0, d[-1], n+1); Q = np.c_[np.interp(q, d, X0[:, 0]), np.interp(q, d, X0[:, 1])]; Q = gaussian_filter1d(Q, 2.2, axis=0, mode='nearest')
    most = np.zeros(n+1, bool)
    for a, b in T0['mosty']: most[max(0, int(a)-3):int(b)+4] = True
    o = np.arange(-9, 9.01, .25); m0 = len(o)//2
    for it in range(3):
        t = np.arctan2(np.gradient(Q[:, 1]), np.gradient(Q[:, 0])); W = np.stack([wys(Q[:, 0]-np.sin(t)*a, Q[:, 1]+np.cos(t)*a) for a in o], 1); g = np.gradient(W, .25, axis=1); srod = np.full(n+1, np.nan); szer = srod.copy()
        for i in range(n+1):
            if most[i]: continue
            c = np.median(g[i, m0-5:m0+6]); zl = np.abs(g[i]-c) > .13; k = m0-8+int(np.argmin(np.abs(g[i, m0-8:m0+9]-c)+np.abs(o[m0-8:m0+9])*.02)); l = k; r = k
            while l > 0 and not zl[l-1]: l -= 1
            while r < len(o)-1 and not zl[r+1]: r += 1
            w = o[r]-o[l]
            if 3.4 < w < 11 and l > 0 and r < len(o)-1: srod[i], szer[i] = (o[l]+o[r])/2, w
        ok = ~np.isnan(srod); s_ = np.arange(n+1); c = np.interp(s_, s_[ok], srod[ok]); c[most] = 0; c = np.clip(gaussian_filter1d(median_filter(c, 21), 6), -2.5, 2.5); Q = Q+np.c_[-np.sin(t), np.cos(t)]*c[:, None]; Q = gaussian_filter1d(Q, 2.2, axis=0, mode='nearest'); print('przebieg', it, 'oś przesunięta śr. %.2f m, szerokość korony śr. %.1f m, odczytana na %.0f%% drogi' % (np.abs(c).mean(), np.nanmedian(szer), ok.mean()*100))
    u0 = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; u = np.arange(0, u0[-1], 1.); f = lambda v: np.interp(u, u0, v); x, z = f(Q[:, 0]), f(Q[:, 1]); most = f(most.astype(float)) > .5; START, META = float(np.interp(T0['start'], q, u0)), float(np.interp(T0['meta'], q, u0))
    th = np.unwrap(np.arctan2(np.gradient(z), np.gradient(x))); k = gaussian_filter1d(np.gradient(th), 2); w = f(np.interp(s_, s_[ok], szer[ok])); w = gaussian_filter1d(median_filter(w, 31), 10); hw = np.clip(w/2-.75, 2.55, 4.3); hw = np.where(most, 4.0, hw); hw = gaussian_filter1d(hw, 8)
    y = np.mean([wys(x-np.sin(th)*a, z+np.cos(th)*a) for a in (-1.2, 0, 1.2)], 0); bank = (wys(x-np.sin(th)*1.75, z+np.cos(th)*1.75)-wys(x+np.sin(th)*1.75, z-np.cos(th)*1.75))/3.5
    sp = []; i = 0
    while i < len(u):
        if most[i]:
            j = i
            while j < len(u) and most[j]: j += 1
            a, b = max(0, i-4), min(len(u)-1, j+4); y[a:b+1] = np.linspace(y[a], y[b], b-a+1); bank[a:b+1] = 0; sp.append([a+3, b-3]); i = j
        else: i += 1
    y = gaussian_filter1d(y, 4.5, mode='nearest'); bank = np.clip(gaussian_filter1d(bank, 9), -.09, .09); R = np.c_[x, y, z]; L = META; g = np.gradient(y); i0, i1 = int(START), int(META)
    print('trasa %.0f m, %.0f -> %.0f m n.p.m., spadek śr. %.1f%%, największy na 50 m %.1f%%, promień min %.1f m, szerokość %.1f..%.1f m' % (META-START, y[i0], y[i1], (y[i0]-y[i1])/(META-START)*100, -min(g[i:i+50].mean() for i in range(i0, i1-50))*100, 1/np.abs(k[i0:i1]).max(), hw[i0:i1].min()*2, hw[i0:i1].max()*2), 'mosty', sp)
    ap = []; i = 0
    while i < len(k):
        if abs(k[i]) > .035:
            j = i
            while j < len(k) and k[j]*k[i] > 0 and abs(k[j]) > .012: j += 1
            if abs(th[min(j, len(k)-1)]-th[max(i-6, 0)]) > 1.9: ap.append(int(i+np.argmax(np.abs(k[i:j]))))
            i = j+1
        else: i += 1
    print('agrafki', [(a, round(1/abs(k[a]), 1), round(math.degrees(th[min(a+40, len(th)-1)]-th[max(a-40, 0)]))) for a in ap])
    # siatka bliska
    m = 170.; x0, z0 = np.floor(x.min()-m), np.floor(z.min()-m); nx, nz = [int(math.ceil((a+m-b)/DX/64)*64)+1 for a, b in ((x.max(), x0), (z.max(), z0))]; X, Z = np.meshgrid(x0+np.arange(nx)*DX, z0+np.arange(nz)*DX); H0 = wys(X, Z); print('siatka', nx, nz)
    ff = np.arange(0, len(u)-1, .25); RF = np.c_[np.interp(ff, u, x), np.interp(ff, u, z)]; d1, near = cKDTree(RF).query(np.c_[X.ravel(), Z.ravel()], workers=2); d1 = d1.reshape(X.shape); near = near.reshape(X.shape); sn = ff[near]; tx, tz = np.cos(np.interp(sn, u, th)), np.sin(np.interp(sn, u, th))
    off = -(X-RF[near, 0])*tz+(Z-RF[near, 1])*tx; HW = np.interp(sn, u, hw); pl = np.interp(sn, u, y)+np.interp(sn, u, bank)*np.clip(off, -HW-1.2, HW+1.2); e = d1-HW; ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1)); nm = np.interp(sn, u, most.astype(float)) > .01
    H = np.where(e < 1.3, pl-.12, pl*(1-ss(1.3, 3.6, e))+H0*ss(1.3, 3.6, e)); r = np.random.default_rng(5); H = H+ss(3, 7, e)*gaussian_filter(r.normal(0, 1, H.shape), 1.2)*.16; H = np.where(nm, np.minimum(H0, pl-.9), H); print('droga względem terenu: śr. %.2f m, najwięcej %.2f m' % (np.abs((pl-H0)[(e < 0) & ~nm]).mean(), np.abs((pl-H0)[(e < 0) & ~nm]).max())); e = np.where(nm, np.maximum(e, 7.), e)
    # średnia i daleka: blisko prawdziwe 1 m, dalej ogólna mapa wysokości
    dem14, dem11 = sampler(14), sampler(11); sys.path.insert(0, os.path.dirname(__file__))
    def siatka(rr, dx, fn): c = int(rr*2/dx)+1; cx, cz = X.mean(), Z.mean(); a = np.arange(c)*dx; A, C = np.meshgrid(cx-rr+a, cz-rr+a); return A, C, fn(A, C)
    M8 = gaussian_filter(np.asarray(M), 6)
    def sred(a, c): rr, cc = pik(a, c); br = np.minimum(np.minimum(rr, M.shape[0]-rr), np.minimum(cc, M.shape[1]-cc)); w = ss(0, 260, br); return dem14(a, c)*(1-w)+map_coordinates(M8, [rr, cc], order=1, mode='nearest')*w
    A2, B2, H2 = siatka(4800, 16., sred); A3, B3, H3 = siatka(27000, 90., dem11); br = np.minimum(np.minimum(X-X[0, 0], X[0, -1]-X), np.minimum(Z-Z[0, 0], Z[-1, 0]-Z)); m2 = map_coordinates(H2, [(Z-B2[0, 0])/16, (X-A2[0, 0])/16], order=1); H = H*ss(0, 60, br)+m2*(1-ss(0, 60, br))
    np.savez_compressed(OUT+'/teren.npz', H=H.astype(np.float32), H2=H2.astype(np.float32), H3=H3.astype(np.float32), e=e.astype(np.float32), R=R, th=th, k=k, hw=hw, bank=bank, ap=np.array(ap), org=np.array([x0, z0, DX, A2[0, 0], B2[0, 0], 16, A3[0, 0], B3[0, 0], 90, L, 1.])); json.dump(dict(start=START, mosty=sp), open(OUT+'/dod.json', 'w'))
