# Gavia i Mortirolo, krok 1: prawdziwa oś drogi (OSM) i prawdziwe zbocze (TINITALY 10 m), a przekrój drogi wymodelowany: gładki profil, wcięcie, nasyp, rów, mury.
# przelecz_teren.py gavia|mortirolo → build/teren-<id>/{teren.npz,dod.json}. Układ jak w reszcie gry: x = wschód, z = południe, y = góra, skala 1.
import os, sys, json, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from przelecz_osm import *
from scipy.ndimage import gaussian_filter1d, gaussian_filter, map_coordinates, distance_transform_edt, uniform_filter1d, median_filter
from scipy.optimize import least_squares, lsq_linear
from scipy.spatial import cKDTree
from scipy.sparse import lil_matrix, vstack, csr_matrix
from PIL import Image
ID = sys.argv[1]; K = KAW[ID]; B = D+'build/'; OUT = B+f'teren-{ID}/'; os.makedirs(OUT, exist_ok=True); E0, N0 = srodek(ID); DX = 1.
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
def fbm(ksz, okr, s, ile=3): # szum o zadanym okresie w komórkach
    o = np.zeros(ksz); a = 1
    for k in range(ile): v = gaussian_filter(np.random.default_rng(s+k).normal(0, 1, ksz), okr/2**k, mode='wrap'); o += a*v/v.std(); a *= .5
    return o/1.3
TIN = lambda x, z: tini(np.asarray(x)+E0, N0-np.asarray(z))
# --- oś: polilinia OSM wygładzona, a tam, gdzie agrafka wyszła ciaśniejsza niż w terenie, poprawiona do najmniejszego promienia, który da się przejechać ---
P = rowno(os_drogi(ID)); X0 = np.c_[P[:, 0]-E0, N0-P[:, 1]]; s0 = np.arange(len(X0), dtype=float); a, b = int(K['od'])-60, int(K['do'])+60; X0, s0 = X0[a:b], s0[a:b]; Q = gaussian_filter1d(X0, 3.2, axis=0, mode='nearest')
def krzyw(Q): d1 = np.gradient(Q, axis=0); d2 = np.gradient(d1, axis=0); return (d1[:, 0]*d2[:, 1]-d1[:, 1]*d2[:, 0])/np.maximum((d1**2).sum(1), 1e-9)**1.5
def popraw(Q, km):
    k = np.abs(krzyw(Q)); zle = np.where(k > km(np.arange(len(Q))))[0]
    if not len(zle): return Q
    gr = np.split(zle, np.where(np.diff(zle) > 30)[0]+1); Q = Q.copy()
    for g in gr:
        c = int(g.mean()); i, j = max(2, c-46), min(len(Q)-3, c+46); id_ = np.arange(i, j+1, 2); P0 = Q[id_]; n = len(id_); kk = float(km(np.array([c]))[0])*.96
        def f(v):
            p = np.vstack([Q[i-2], v[:2*n].reshape(n, 2), Q[id_[-1]+2]]); d1 = (p[2:]-p[:-2])/2; d2 = p[2:]-2*p[1:-1]+p[:-2]; L = np.hypot(*d1.T); q = np.abs(d1[:, 0]*d2[:, 1]-d1[:, 1]*d2[:, 0])/L**3; od = np.hypot(*np.diff(p, axis=0).T)
            return np.r_[(p[1:-1]-P0).ravel()*.10, np.maximum(0, q-kk)*140, (od-v[-1])*2.2, np.diff(p, 3, axis=0).ravel()*.9]
        r = least_squares(f, np.r_[P0.ravel(), 2.]).x; q = r[:2*n].reshape(n, 2); t = np.arange(n)*2; u = np.arange(i, id_[-1]+1); Q[u] = np.c_[np.interp(u-i, t, q[:, 0]), np.interp(u-i, t, q[:, 1])]
    return gaussian_filter1d(Q, 1.2, axis=0, mode='nearest')
wez_s = lambda Q: np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]
def rowno1(Q, s0): d = wez_s(Q); q = np.arange(0, d[-1], 1.); return np.c_[np.interp(q, d, Q[:, 0]), np.interp(q, d, Q[:, 1])], np.interp(q, d, s0)
ZW = K['zw'] or 0; km = lambda s_: 1/np.where(s_ < ZW, K['rmin'][0], K['rmin'][1])
for _ in range(3): Q = popraw(Q, lambda i: km(np.interp(i, np.arange(len(s0)), s0))); Q, s0 = rowno1(Q, s0)
i, j = np.searchsorted(s0, [K['od'], K['do']]); Q, s0 = Q[i:j], s0[i:j]; x, z = Q.T; N = len(x); u = np.arange(N); naS = lambda s_: float(np.interp(s_, s0, u)); START, META = round(naS(K['start'])), round(naS(K['meta'])); WASKO = round(naS(ZW)) if ZW else 0
od = cKDTree(X0).query(Q)[0]; print(ID, 'oś %d m, przesunięta względem OSM śr. %.2f m, najwięcej %.1f m; start %d, meta %d, zwężenie %d' % (N, od.mean(), od.max(), START, META, WASKO))
th = np.unwrap(np.arctan2(np.gradient(z), np.gradient(x))); k = gaussian_filter1d(np.gradient(th), 1.6)
ap = []; i = 0
while i < N:
    if abs(k[i]) > .045:
        j = i
        while j < N-1 and k[j]*k[i] > 0 and abs(k[j]) > .02: j += 1
        if abs(th[j]-th[max(i-6, 0)]) > 1.9: ap.append(int(i+np.argmax(np.abs(k[i:j]))))
        i = j+1
    else: i += 1
agr = np.zeros(N)
for q in ap: agr = np.maximum(agr, 1-ss(8, 26, np.abs(u-q)))
print('agrafki (s, promień)', [(q, round(1/abs(k[q]), 1)) for q in ap])
# szerokość: przed zwężeniem dwupasmowa, dalej jeden pas; w agrafkach zawsze szerzej
hw = np.where(u < WASKO, 2.75, 1.9)+gaussian_filter1d(np.random.default_rng(3).normal(0, 1, N), 22)*np.where(u < WASKO, .5, .75); hw = np.clip(hw, np.where(u < WASKO, 2.6, 1.9), np.where(u < WASKO, 3., 2.15)); hw = np.maximum(hw, hw+agr*(.75 if ID == 'gavia' else .85)); hw = gaussian_filter1d(hw, 2.5); hw = np.maximum(hw, 1.9); A = hw+.5
# --- profil podłużny: nachylenia z TINITALY, w granicach tego, co ta droga ma naprawdę (maksima z tablic przy podjeździe) ---
h0 = np.mean([TIN(x-np.sin(th)*o, z+np.cos(th)*o) for o in (-3, 0, 3)], 0); KR = 10; wez = np.arange(0, N+KR, KR); M = len(wez); W_ = lil_matrix((N, M+1)) # y = y0 + całka z nachylenia podanego co 10 m
w1 = np.clip((u % KR)/KR, 0, 1); I = u//KR; pc = np.zeros((N, M)); g_ = np.zeros((N, M)); g_[u, I] = 1-w1; g_[u, np.minimum(I+1, M-1)] += w1; pc[1:] = np.cumsum((g_[1:]+g_[:-1])/2, 0); AA_ = np.c_[pc, np.ones(N)]
d2 = np.zeros((M-1, M+1)); d2[np.arange(M-1), np.arange(M-1)] = -1; d2[np.arange(M-1), np.arange(1, M)] = 1; LAM = K.get('lam', 90.)
gmx = np.full(M, K['gmax']); [gmx.__setitem__(slice(None), np.where(np.abs(wez-q) < 11, K['gag'], gmx)) for q in ap]
kot = np.exp(-((wez-(START+META)/2)/((META-START)*.9))**8); lo = np.r_[np.where((wez > START-60) & (wez < META+120), K['gmin'], .0), -1e4]; hi = np.r_[gmx, 1e4]
r = lsq_linear(np.r_[AA_/2.2, d2*LAM], np.r_[h0/2.2, np.zeros(M-1)], (lo, hi)); y = AA_@r.x; y = gaussian_filter1d(y, 4, mode='nearest'); y[:8] = y[8]-(8-u[:8])*(y[9]-y[8]); y[-8:] = y[-9]+(u[-8:]-u[-9])*(y[-9]-y[-10]); g = np.gradient(y)
sr = lambda n, i0=START, i1=META: max((y[i+n]-y[i])/n for i in range(i0, i1-n))*100
print('grany kawałek: %d m, %.0f → %.0f m n.p.m., śr. %.1f%% (TINITALY %.1f%%), najwięcej na 25 m %.1f%%, na 50 m %.1f%%, na 100 m %.1f%%; profil minus DEM: śr. %.1f m, najwięcej %.1f m' % (META-START, y[START], y[META], (y[META]-y[START])/(META-START)*100, (gaussian_filter1d(h0, 12)[META]-gaussian_filter1d(h0, 12)[START])/(META-START)*100, sr(25), sr(50), sr(100), np.abs(y-h0)[START:META].mean(), np.abs(y-h0)[START:META].max()))
print('nachylenia co 25 m od startu:', ' '.join('%.0f' % ((y[i+25]-y[i])/25*100) for i in range(START, META-24, 25)))
bank = np.clip(gaussian_filter1d(-k, 6)*.42, -.05, .05); bank += .018*np.where(u < WASKO, 0, np.sign(gaussian_filter1d(np.random.default_rng(8).normal(0, 1, N), 40)))*0; R = np.c_[x, y, z]
# --- siatka bliska ---
m = 190. if ID == 'gavia' else 170.; x0, z0 = np.floor(x.min()-m), np.floor(z.min()-m); nx, nz = [int(math.ceil((a+m-b)/DX/64)*64)+1 for a, b in ((x.max(), x0), (z.max(), z0))]; X, Z = np.meshgrid(x0+np.arange(nx)*DX, z0+np.arange(nz)*DX); H0 = TIN(X, Z); assert np.isfinite(H0).all(); print('siatka', nx, nz)
P_ = np.c_[X.ravel(), Z.ravel()]; ff = np.arange(0, N-1, .25); RF = np.c_[np.interp(ff, u, x), np.interp(ff, u, z)]; d1, near = cKDTree(RF).query(P_, workers=4); d1, near = d1.reshape(X.shape), near.reshape(X.shape); sn = ff[near]; e = d1-np.interp(sn, u, A)
# zbocze dociągnięte do drogi: różnica między profilem a DEM rozłożona łagodnie na boki
li, mi = np.zeros(X.shape), np.zeros(X.shape); jj, ii = np.round((x-x0)/DX).astype(int), np.round((z-z0)/DX).astype(int); np.add.at(li, (ii, jj), y-TIN(x, z)); np.add.at(mi, (ii, jj), 1.); po = 0; w = 0
for si, wa in ((7, 1.), (20, .12)): q = gaussian_filter(mi, si)*si*si; po = po+wa*gaussian_filter(li, si)*si*si; w = w+wa*q
F = np.where(w > 1e-5, po/np.maximum(w, 1e-5), 0); F = gaussian_filter(F, 3); Hb = H0+F*(1-ss(28, 85, d1)); gy, gx = np.gradient(gaussian_filter(Hb, 4), DX); st_ = np.hypot(gx, gy)
# drobna rzeźba: garby i dołki lasu, w żlebach strumienie z mapy
szum = fbm(X.shape, 13, 3)*.42+fbm(X.shape, 4, 21)*.16+fbm(X.shape, 1.2, 41, 2)*.045; Hb = Hb+ss(1.5, 14, e)*szum*np.clip(.45+st_*1.1, .4, 1.3)
WOD = [p for g_, p in osm(ID) if g_.get('waterway') in ('stream', 'river') and g_.get('tunnel') is None]; pt = np.concatenate([rowno(p, .5) for p in WOD if len(p) > 1]); pt = pt[(pt[:, 0] > x0) & (pt[:, 0] < X.max()) & (pt[:, 1] > z0) & (pt[:, 1] < Z.max())]; dw = cKDTree(pt).query(P_, distance_upper_bound=14)[0].reshape(X.shape) if len(pt) else np.full(X.shape, 99.); dw = np.where(np.isfinite(dw), dw, 99); Hb -= (1.1*np.exp(-(dw/2.2)**2)+.7*np.exp(-(dw/7)**2))*ss(1, 9, e)
hb = lambda a, b: map_coordinates(Hb, [(b-z0)/DX, (a-x0)/DX], order=1, mode='nearest')
# --- przekrój: po której stronie jest zbocze i jak stromo ---
def bok(st, o): return hb(x-np.sin(th)*st*(A+o), z+np.cos(th)*st*(A+o))-y
NACH = {st: gaussian_filter1d(np.mean([bok(st, o)/(A+o) for o in (6, 9, 12)], 0), 5) for st in (-1, 1)}
# mury oporowe tam, gdzie skarpa byłaby za stroma, i w agrafkach między nitkami; obrzeża z kamienia i bariery po stronie przepaści
opor, bar, mury = [], [], []
def odcinki(v, minl):
    o, s = [], 0
    while s < N:
        if not v[s]: s += 1; continue
        e_ = s
        while e_ < N and v[e_]: e_ += 1
        if e_-s >= minl: o.append((s, e_-1))
        s = e_
    return o
gl = lambda v, n: uniform_filter1d(v.astype(float), n) > .5
for st in (-1, 1):
    zb = NACH[st]; wn = (agr > .15) & (np.sign(k) == st) # wnętrze agrafki
    prog = .56 if ID == 'gavia' else .60; v = gl((zb > prog), 15) & (u > 3) & (u < N-4) & ~(agr > .8)
    for a_, b_ in odcinki(v, 14): f = np.arange(a_, b_+1); hh = np.clip((zb[f]-prog)*3.2+1.05, .8, 2.3)*(.9+.12*np.sin(f*.11)); opor.append([st, a_, b_, [round(float(q), 2) for q in gaussian_filter1d(hh, 3)]])
    zw_ = agr*(np.sign(gaussian_filter1d(k, 3)) == -st); dol = zb < -.30; v = gl(dol & (agr > .3) & (np.sign(k) == -st), 9) | gl(zb < -.52, 21)
    for a_, b_ in odcinki(v & (u > 3) & (u < N-4), 16): (bar if (a_//37) % 3 or agr[a_:b_].max() > .5 else mury).append([st, a_, b_])
mu = []
for st, a_, b_ in mury: n = max(1, round((b_-a_)/4.7)); d_ = (b_-a_)/n; mu += [[st, round(a_+i*d_+.25, 2), round(a_+(i+1)*d_-.25, 2)] for i in range(n)]
print('mury oporowe %d odc. %d m, bariery %d odc. %d m, murki %d m' % (len(opor), sum(o[2]-o[1] for o in opor), len(bar), sum(o[2]-o[1] for o in bar), sum(o[2]-o[1] for o in mury)))
MO = {st: np.zeros(N) for st in (-1, 1)}; MM = {st: np.zeros(N) for st in (-1, 1)}
for st, a_, b_, h in opor: MO[st][a_:b_+1] = h
for st, a_, b_ in mury: MM[st][a_:b_+1] = 1
for q in (MO, MM):
    for st in q: q[st] = gaussian_filter1d(q[st], 1.2)
# --- wcięcie i nasyp każdej nitki z osobna, potem razem: ziemia nie wyżej niż skarpy wcięć i nie niżej niż skarpy nasypów ---
gr = [0]+[int((a+b)/2) if False else a for a in ap]+[N-1]; UP, DN, wU, wD = np.full(X.shape, 1e4), np.full(X.shape, -1e4), np.zeros(X.shape), np.zeros(X.shape); los = fbm(X.shape, 2.6, 71, 2)
for a_, b_ in zip(gr, gr[1:]):
    a4, b4 = a_*4, b_*4+1; dn, ix = cKDTree(RF[a4:b4]).query(P_, distance_upper_bound=46); ok = np.isfinite(dn); fl = np.where(ok)[0]; dn, ix = dn[ok], ix[ok]+a4; s_ = ff[np.minimum(ix, len(ff)-1)]; ix = np.minimum(ix, len(ff)-1)
    f = lambda v: np.interp(s_, u, v); of = -(P_[fl, 0]-RF[ix, 0])*np.sin(f(th))+(P_[fl, 1]-RF[ix, 1])*np.cos(f(th)); AA = f(A); ee = dn-AA; pl = f(y)+f(bank)*np.clip(of, -AA-.3, AA+.3)
    zb = np.where(of < 0, f(NACH[-1]), f(NACH[1])); mo = np.where(of < 0, f(MO[-1]), f(MO[1])); mm = np.where(of < 0, f(MM[-1]), f(MM[1])); lo_ = los.ravel()[fl]
    cu = np.clip(1.3*zb+.30, .75, 2.4); cf = np.clip(-1.18*zb+.22, .5, 1.7); dal = np.maximum(0, ee-7)**2*.05+lo_*.22*ss(1.6, 4, ee) # skarpy nierówne, a 7 m od drogi coraz luźniej, żeby dalej zostało prawdziwe zbocze
    row = -.24*np.exp(-((ee-1.15)/.42)**2)*(zb > .08); gora = pl-.03+row*(1-np.clip(mo, 0, 1))+np.maximum(0, ee-1.5+.25*lo_)*cu+np.maximum(0, dal); muru = pl-.03+mo*ss(1.3, 2.6, ee)+np.maximum(0, ee-2.6)*cu*.9+np.maximum(0, dal); gora = np.where(mo > .5, muru, gora)
    dol = pl-.05-np.maximum(0, ee-np.where(mm > .5, .6, 1.0)+.2*lo_)*cf-mm*1.1*ss(.4, 1.6, ee)-np.maximum(0, dal)
    g_ = UP.ravel()[fl]; UP.ravel()[fl] = np.minimum(g_, gora); d_ = DN.ravel()[fl]; DN.ravel()[fl] = np.maximum(d_, dol); wU.ravel()[fl] = np.maximum(wU.ravel()[fl], 1/np.maximum(ee, .15)**2*(gora <= g_)); wD.ravel()[fl] = np.maximum(wD.ravel()[fl], 1/np.maximum(ee, .15)**2*(dol >= d_))
H = np.clip(Hb, DN, np.maximum(UP, DN)); kon = DN > UP; tt = wD/np.maximum(wU+wD, 1e-9); H = np.where(kon, UP*(1-ss(.12, .88, tt))+DN*ss(.12, .88, tt), H) # gdzie nitki leżą blisko: stroma skarpa między nimi
off = -(X-RF[near, 0])*np.sin(np.interp(sn, u, th))+(Z-RF[near, 1])*np.cos(np.interp(sn, u, th)); AA = np.interp(sn, u, A); pl = np.interp(sn, u, y)+np.interp(sn, u, bank)*np.clip(off, -AA-.3, AA+.3)
Hs = gaussian_filter(H, .8); H = np.where(e > 3, Hs, H*(1-ss(1.6, 3, e))+Hs*ss(1.6, 3, e)); H = np.where(e < .75, np.minimum(H, pl-.12), H); H = np.where((e >= .75) & (e < 1.2), np.minimum(H, pl-.06), H)
print('ziemia: wcięcie najwięcej %.1f m, nasyp najwięcej %.1f m, pod drogą względem DEM śr. %.1f m' % ((Hb-H)[e < 14].max(), (H-Hb)[e < 14].max(), np.abs(pl-H0)[e < 0].mean()))
# --- średnia (16 m) i daleka (90 m): TINITALY, za granicą ogólna mapa AWS ---
def aws(E, N): # zlewka kafli terrarium z11
    import urllib.request, concurrent.futures as cf; C = D+'dane/dem-przelecze/'; os.makedirs(C, exist_ok=True); la0, lo0 = KONF[ID]['sr']; la = la0+(np.asarray(N)-N0)/111150.; lo = lo0+(np.asarray(E)-E0)/(111320*np.cos(np.radians(la))); n = 2**11; tx = (lo+180)/360*n; ty = (1-np.arcsinh(np.tan(np.radians(la)))/np.pi)/2*n; xa, ya, xb, yb = int(tx.min()), int(ty.min()), int(tx.max()), int(ty.max()); O = np.zeros((256*(yb-ya+1), 256*(xb-xa+1)))
    def get(q):
        p = C+f'11_{q[0]}_{q[1]}.png'
        if not os.path.exists(p): open(p, 'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/11/{q[0]}/{q[1]}.png', headers={'User-Agent': 'terrain-fetch/1.0'}), timeout=60).read())
        a = np.asarray(Image.open(p).convert('RGB')).astype(float); O[(q[1]-ya)*256:(q[1]-ya+1)*256, (q[0]-xa)*256:(q[0]-xa+1)*256] = a[..., 0]*256+a[..., 1]+a[..., 2]/256-32768
    with cf.ThreadPoolExecutor(8) as ex: list(ex.map(get, [(i, j) for i in range(xa, xb+1) for j in range(ya, yb+1)]))
    return map_coordinates(O, [(ty-ya)*256-.5, (tx-xa)*256-.5], order=1, mode='nearest')
def razem(a, c, rozm):
    T = np.mean([TIN(a+p*rozm/3, c+q*rozm/3) for p in (-1, 0, 1) for q in (-1, 0, 1)], 0); G = aws(a+E0, N0-c); j = np.isfinite(T); w = np.clip(distance_transform_edt(j)*rozm/300, 0, 1); i = distance_transform_edt(~j, return_distances=False, return_indices=True); r_ = (np.nan_to_num(T)-G); d_ = gaussian_filter(np.clip(r_[tuple(i)], -60, 60), 4); return np.where(j, np.nan_to_num(T)*w+(G+d_)*(1-w), G+d_), j.mean()
cx, cz = (np.round((v.min()+v.max())/2/16)*16 for v in (x, z)); a = np.arange(601)*16.-4800; A2, B2 = np.meshgrid(cx+a, cz+a); H2, t2 = razem(A2, B2, 16); a = np.arange(601)*90.-27000; A3, B3 = np.meshgrid(cx+a, cz+a); H3, t3 = razem(A3, B3, 90); print('TINITALY: średnia siatka %.0f%%, daleka %.0f%%' % (t2*100, t3*100))
br = np.minimum(np.minimum(X-X[0, 0], X[0, -1]-X), np.minimum(Z-Z[0, 0], Z[-1, 0]-Z)); m2 = map_coordinates(H2, [(Z-B2[0, 0])/16, (X-A2[0, 0])/16], order=1); H = np.where(e < 2, H, H*ss(0, 40, br)+m2*(1-ss(0, 40, br)))
np.savez_compressed(OUT+'teren.npz', H=H.astype(np.float32), H2=H2.astype(np.float32), H3=H3.astype(np.float32), Hb=Hb.astype(np.float32), e=e.astype(np.float32), sn=sn.astype(np.float32), off=off.astype(np.float32), dw=dw.astype(np.float32), R=R, th=th, k=k, hw=hw, bank=bank, ap=np.array(ap), org=np.array([x0, z0, DX, A2[0, 0], B2[0, 0], 16, A3[0, 0], B3[0, 0], 90, META, 1.]))
# --- budynki z mapy w zasięgu bliskiej siatki ---
bud = []; tr = cKDTree(Q)
for g_, p in osm(ID):
    if 'building' not in g_ or len(p) < 4: continue
    c = p[:-1].mean(0)
    if not (x0+5 < c[0] < X.max()-5 and z0+5 < c[1] < Z.max()-5): continue
    di, n = tr.query(c); po_ = abs(np.dot(p[:-1, 0], np.roll(p[:-1, 1], 1))-np.dot(p[:-1, 1], np.roll(p[:-1, 0], 1)))/2; bud.append(dict(s=int(n), pkt=[[round(float(q), 1) for q in v] for v in p], h=round(float(np.clip(3.6+po_*.018, 4., 9.)), 1)))
nr = [25, 24, 23] if ID == 'mortirolo' else []; json.dump(dict(start=float(START), szczyt=float(META), wasko=[WASKO, N-1], mury=mu, opor=opor, bariery=[[st, a, b, 0.] for st, a, b in bar], bud=bud, numery=-99, numeryA=nr, linie=1e9, linie_do=WASKO, osie=[[-9, -9]], placy=[], strumienie=[[round(float(q), 1) for q in v] for v in []]), open(OUT+'dod.json', 'w')); print('budynków', len(bud))
def cien(H, dx, az=140, el=42): gy, gx = np.gradient(H, dx); n = np.dstack([-gx, np.ones_like(H), -gy]); n /= np.linalg.norm(n, axis=2)[..., None]; a, b = math.radians(az), math.radians(el); return (np.clip(n@np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)]), 0, 1)*235+15).astype(np.uint8)
im = np.dstack([cien(H, DX)]*3); im[e < 0] = [230, 90, 40]
for st, a_, b_, _ in opor: q = np.arange(a_, b_, .5); f = lambda v: np.interp(q, u, v); im[np.round(f(z)+np.cos(f(th))*st*(f(A)+.6)-z0).astype(int), np.round(f(x)-np.sin(f(th))*st*(f(A)+.6)-x0).astype(int)] = [255, 255, 0]
for st, a_, b_ in bar+mury: q = np.arange(a_, b_, .5); f = lambda v: np.interp(q, u, v); im[np.round(f(z)+np.cos(f(th))*st*(f(A)+.6)-z0).astype(int), np.round(f(x)-np.sin(f(th))*st*(f(A)+.6)-x0).astype(int)] = [0, 200, 255]
im[max(0, int(z[START]-z0)-3):int(z[START]-z0)+3, max(0, int(x[START]-x0)-3):int(x[START]-x0)+3] = [0, 255, 0]; im[int(z[META]-z0)-3:int(z[META]-z0)+3, int(x[META]-x0)-3:int(x[META]-x0)+3] = [255, 0, 0]; Image.fromarray(im).save(B+f't-{ID}-bliski.jpg', quality=90); Image.fromarray(cien(H2, 16)).save(B+f't-{ID}-sredni.jpg')
