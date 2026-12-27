# Piecze teren gry: prawdziwe wysokości + wycięta droga + detal skał.
# Układ: x = wschód, z = południe, y = góra. Całość powiększona S razy (agrafki Stelvio są bardzo ciasne).
import os, sys, json, math, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from droga import trasa, sampler, K
from scipy.ndimage import gaussian_filter1d, gaussian_filter, distance_transform_edt, map_coordinates, zoom
from scipy.spatial import cKDTree
S, KONIEC, DX = K['S'], K['koniec'], 1.5
OUT = os.path.expanduser('~/zjazd/build/'+K['teren']); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(48)

def szum(x, y, seed):
    """Szum gradientowy o okresie 1, wartości ok. -1..1"""
    r = np.random.default_rng(seed); p = r.permutation(1024); a = r.random(1024)*2*np.pi; gx, gy = np.cos(a), np.sin(a)
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); xf, yf = x-xi, y-yi
    u, v = xf**3*(xf*(xf*6-15)+10), yf**3*(yf*(yf*6-15)+10)
    def g(i, j):
        h = p[(p[(xi+i) & 1023]+yi+j) & 1023]; return gx[h]*(xf-i)+gy[h]*(yf-j)
    a = g(0, 0)*(1-u)+g(1, 0)*u; b = g(0, 1)*(1-u)+g(1, 1)*u
    return (a*(1-v)+b*v)*1.5
def fbm(x, y, seed, okt=5, ridged=False):
    s = 0; a = 1; n = 0
    for o in range(okt):
        v = szum(x*2**o+17.3*o, y*2**o-9.1*o, seed+o)
        if ridged: v = 1-2*np.abs(v)
        s = s+a*v; n += a; a *= .5
    return s/n

# --- droga ---
P = trasa(); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
q = np.arange(0, KONIEC+400, 1.); Q = np.c_[np.interp(q, d, P[:, 0]), np.interp(q, d, P[:, 1])]
Q = gaussian_filter1d(Q, 2.0, axis=0, mode='nearest')
def agrafki(Q, R, wej=32):
    """Każdy nawrót > 115 stopni zamienia na półokrąg o promieniu R, z łagodnym wejściem i wyjściem."""
    T = np.gradient(Q, axis=0); th = np.unwrap(np.arctan2(T[:, 1], T[:, 0])); k = gaussian_filter1d(np.gradient(th), 2)
    ap = []; i = 0
    while i < len(k):
        if abs(k[i]) > .05:
            j = i
            while j < len(k) and k[j]*k[i] > 0 and abs(k[j]) > .02: j += 1
            if abs(th[min(j+3, len(k)-1)]-th[max(i-3, 0)]) > 2: ap.append((i+j)//2)
            i = j+1
        else: i += 1
    cz = []; pop = 0
    for n, a in enumerate(ap):
        w0 = min(wej, (a-ap[n-1])//2-4) if n else wej; w1 = min(wej, (ap[n+1]-a)//2-4) if n+1 < len(ap) else wej
        A, B = a-w0, a+w1
        ta = Q[A+2]-Q[A-2]; ta /= np.linalg.norm(ta); tb = Q[B+2]-Q[B-2]; tb /= np.linalg.norm(tb)
        os_ = ta-tb; os_ /= np.linalg.norm(os_); zn = np.sign(k[a]); bok = np.array([-os_[1], os_[0]])*zn        # bok = ku drugiej nodze
        C = Q[a]-os_*R; p0, p1 = C-bok*R, C+bok*R
        def herm(P0, V0, P1, V1):
            m = np.linalg.norm(P1-P0); s = np.linspace(0, 1, max(int(m), 4))[:, None]
            return (2*s**3-3*s**2+1)*P0+(s**3-2*s**2+s)*V0*m+(-2*s**3+3*s**2)*P1+(s**3-s**2)*V1*m
        fi = np.linspace(0, np.pi, int(np.pi*R))[:, None]
        cz += [Q[pop:A], herm(Q[A], ta, p0, os_)[:-1], C-bok*R*np.cos(fi)+os_*R*np.sin(fi), herm(p1, -os_, Q[B], tb)[1:-1]]; pop = B
    cz.append(Q[pop:]); W = np.vstack(cz); s = np.r_[0, np.cumsum(np.hypot(*np.diff(W, axis=0).T))]; w = np.linspace(0, s[-1], int(s[-1])+1)
    return gaussian_filter1d(np.c_[np.interp(w, s, W[:, 0]), np.interp(w, s, W[:, 1])], 1.6, axis=0, mode='nearest')
Q = agrafki(Q, 8.8/S); q = np.linspace(0, q[-1], len(Q))
dem14, dem11 = sampler(14), sampler(11)
h = gaussian_filter1d(dem14(Q[:, 0], Q[:, 1]), 45, mode='nearest')
g = np.clip(np.gradient(h), *K['spadek']); g = gaussian_filter1d(g, 12, mode='nearest')
h2 = h[0]+np.r_[0, np.cumsum((g[1:]+g[:-1])/2)]; h2 += gaussian_filter1d(h-h2, 150, mode='nearest')
Q *= S; Y = h2*S
s = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]
L = float(np.interp(KONIEC, q, s)); u = np.arange(0, s[-1], 1.)
R = np.c_[np.interp(u, s, Q[:, 0]), np.interp(u, s, Y), np.interp(u, s, Q[:, 1])]
th = np.unwrap(np.arctan2(np.gradient(R[:, 2]), np.gradient(R[:, 0]))); k = gaussian_filter1d(np.gradient(th), 2)
hw = K['hw']+1.5*np.clip(gaussian_filter1d(np.abs(k), 6)/.10, 0, 1)            # szerzej w agrafkach
bank = np.clip(gaussian_filter1d(k, 8)*.7, -.06, .06)                        # przechyłka
print('dlugosc gry %.0f m, meta %.0f, min promien %.1f, spadek %.1f..%.1f%%, npm %.0f -> %.0f' % (u[-1], L, 1/np.abs(k).max(), *(np.percentile(np.gradient(R[:, 1]), [1, 99])*100), Y[0]/S, np.interp(L, u, R[:, 1])/S))
# agrafki
ap = []; i = 0
while i < len(k):
    if abs(k[i]) > .05:
        j = i
        while j < len(k) and k[j]*k[i] > 0 and abs(k[j]) > .02: j += 1
        if abs(th[min(j, len(k)-1)]-th[max(i-6, 0)]) > 2: ap.append(int(i+np.argmax(np.abs(k[i:j]))))
        i = j+1
    else: i += 1
print(len(ap), 'agrafek na', ap)

# --- siatka bliska ---
M = 170.
x0, z0 = np.floor(R[:, 0].min()-M), np.floor(R[:, 2].min()-M)
nx, nz = [int(math.ceil((a+M-b)/DX/32)*32)+1 for a, b in ((R[:, 0].max(), x0), (R[:, 2].max(), z0))]
X, Z = np.meshgrid(x0+np.arange(nx)*DX, z0+np.arange(nz)*DX)
print('siatka', nx, nz, 'x0 z0', x0, z0)
H0 = gaussian_filter(dem14(X/S, Z/S)*S, 4)
f = np.arange(0, len(u)-1, .25); RF = np.c_[np.interp(f, u, R[:, 0]), np.interp(f, u, R[:, 2])]
nogi = np.searchsorted(ap, f)
dn, idx = [], []
for n in range(len(ap)+1):
    m = np.where(nogi == n)[0]; t = cKDTree(RF[m]); a, b = t.query(np.c_[X.ravel(), Z.ravel()], workers=-1)
    dn.append(a.astype(np.float32)); idx.append(m[b])
dn = np.array(dn); o = np.argsort(dn, axis=0)[:2]; col = np.arange(dn.shape[1])
d1, d2 = dn[o[0], col].reshape(X.shape), dn[o[1], col].reshape(X.shape)
near = np.array(idx)[o[0], col].reshape(X.shape); sn = f[near]
tx, tz = np.cos(np.interp(sn, u, th)), np.sin(np.interp(sn, u, th))
off = -(X-RF[near, 0])*tz+(Z-RF[near, 1])*tx                                 # + = prawa strona
hr = np.interp(sn, u, R[:, 1]); HW = np.interp(sn, u, hw); BK = np.interp(sn, u, bank)
e = d1-HW                                                                     # odległość od krawędzi asfaltu
pl = hr+BK*np.clip(off, -HW-1.2, HW+1.2)*np.sign(1)                           # płaszczyzna drogi
pin = e < 1.3
# pole korekty: ekranowane równanie Poissona, przypięte do drogi
C = np.where(pin, pl-H0, 0.); lam = (DX/30)**2
for lev in (8, 4, 2, 1):
    c = C[::lev, ::lev].copy(); p = pin[::lev, ::lev]; v = c.copy() if lev == 8 else np.where(p, c, zoom(prev, (c.shape[0]/prev.shape[0], c.shape[1]/prev.shape[1]), order=1))
    for _ in range(400):
        w = np.pad(v, 1, mode='edge'); v = np.where(p, c, (w[:-2, 1:-1]+w[2:, 1:-1]+w[1:-1, :-2]+w[1:-1, 2:])/(4+lam*lev*lev))
    prev = v
H = H0+v
sep = np.clip((d2-d1)/18, 0, 1); sep = sep*sep*(3-2*sep)
D = H-hr; ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
nat = gaussian_filter(D, 6)
strome = ss(.2, 3.5, nat); spad = ss(.2, 3.5, -nat)
war = .55+.9*(.5+.5*fbm(X/70, Z/70, 5, 3))                                    # raz skała, raz łagodny stok
sciana = K['sciana']*ss(1.3, 5.5, e)*np.exp(-np.clip(e-5, 0, None)/16)*strome*sep*war
nasyp = K['nasyp']*ss(1.2, 4.0, e)*np.exp(-np.clip(e-4, 0, None)/14)*spad*sep
H = H+sciana-nasyp
w1 = ss(1.6, 7, e); w2 = ss(8, 60, e); stok = np.clip(np.hypot(*np.gradient(H, DX)), 0, 1.6)
H += K['szum']*w1*(.25+.75*stok)*(.9*fbm(X/9, Z/9, 11, 4, True)+.35*fbm(X/2.8, Z/2.8, 21, 2))
H += K['szum']*w2*sep*(5*fbm(X/75, Z/75, 31, 5, True))
H = np.where(pin, pl-.12, H)                                                   # pod asfaltem ciut niżej
# --- siatki średnia i daleka ---
def siatka(r, dx, fn, amp, okr, seed):
    n = int(r*2/dx)+1; cx, cz = X.mean(), Z.mean(); a = np.arange(n)*dx
    A, B = np.meshgrid(cx-r+a, cz-r+a); G = fn(A/S, B/S)*S
    sl = np.clip(np.hypot(*np.gradient(G, dx)), .1, 1.4); G = G+sl*amp*fbm(A/okr, B/okr, seed, 5, True)
    return A, B, G
A2, B2, H2 = siatka(4800, 16., dem14, 16, 260, 41)
A3, B3, H3 = siatka(27000, 90., dem11, 45, 900, 51)
# bliska siatka przechodzi na brzegu w średnią
br = np.minimum(np.minimum(X-X[0, 0], X[0, -1]-X), np.minimum(Z-Z[0, 0], Z[-1, 0]-Z))
m2 = map_coordinates(H2, [(Z-B2[0, 0])/16, (X-A2[0, 0])/16], order=1); H = np.where(pin, H, H*ss(0, 60, br)+m2*(1-ss(0, 60, br)))
np.savez_compressed(f'{OUT}/teren.npz', H=H.astype(np.float32), H2=H2.astype(np.float32), H3=H3.astype(np.float32), e=e.astype(np.float32), R=R, th=th, k=k, hw=hw, bank=bank, ap=np.array(ap), org=np.array([x0, z0, DX, A2[0, 0], B2[0, 0], 16, A3[0, 0], B3[0, 0], 90, L, S]))
# podgląd
from PIL import Image
def cien(H, dx, plik, az=140, el=42):
    gy, gx = np.gradient(H, dx); n = np.dstack([-gx, np.ones_like(H), -gy]); n /= np.linalg.norm(n, axis=2)[..., None]
    a, b = math.radians(az), math.radians(el); l = np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)])
    I = np.clip(n@l, 0, 1); im = np.dstack([I*235+15]*3)
    return im.astype(np.uint8)
im = cien(H, DX, ''); im[e < 0] = [230, 90, 40]; Image.fromarray(im).save(f'{OUT}/bliski.png')
Image.fromarray(cien(H2, 16, '')).save(f'{OUT}/sredni.png'); Image.fromarray(cien(H3, 90, '')).save(f'{OUT}/daleki.png')
