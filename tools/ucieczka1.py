# Ucieczka, krok 2: podjazd i przełęcz z pomiarów swisstopo, zjazd przejęty bez zmian ze Stelvio (build/teren/), wszystko w jednym układzie.
import os, sys, json, math, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'ucieczka'; import ch, bz, przelecz as pr
from droga import sampler, xz
from PIL import Image
from scipy.ndimage import gaussian_filter1d, gaussian_filter, map_coordinates, distance_transform_edt, uniform_filter1d, median_filter
from scipy.spatial import cKDTree
B = os.path.expanduser('~/zjazd/build/'); OUT = B+'teren-ucieczka/'; WSP = 104; START = 380.; print('błąd przeliczenia współrzędnych %.4f m' % ch.BLAD)
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
S = np.load(B+'teren/teren.npz'); SD = json.load(open(B+'teren/dod.json')); O = np.load(OUT+'os.npz'); przes = int(O['przes']); W0 = przes+WSP; META = przes+float(S['org'][9])
# --- droga ---
x, z = O['XZ'].T; N = len(x); u = np.arange(N); th = np.unwrap(np.arctan2(np.gradient(z), np.gradient(x))); th += np.round((S['th'][WSP+20]-th[W0+20])/(2*np.pi))*2*np.pi; th[W0:] = S['th'][WSP:]
k = gaussian_filter1d(np.gradient(th), 2); k[W0:] = S['k'][WSP:]; asf = np.r_[gaussian_filter1d(O['asf'], 2), S['hw'][WSP:]+.5]; hw = np.clip(asf-.5, 2.1, 4.4); w = gaussian_filter1d(hw, 4); hw[:W0] = w[:W0]; hw[W0:] = S['hw'][WSP:]; A = hw+.5
a0 = np.arange(W0+60); xa, za, ta = x[a0], z[a0], th[a0]; poz = lambda o: ch.wys(xa-np.sin(ta)*o, za+np.cos(ta)*o); OF = np.arange(-2.4, 2.41, .4); prof = np.array([poz(o) for o in OF]); prof = np.where(np.isfinite(prof), prof, np.nanmean(prof, 0))
nach = ((prof-prof.mean(0))*OF[:, None]).sum(0)/(OF**2).sum(); surowe = prof.mean(0); y = np.empty(N); y[a0] = gaussian_filter1d(median_filter(surowe, 5), 5, mode='nearest'); bank = np.empty(N); bank[a0] = np.clip(gaussian_filter1d(nach, 6), -.09, .09)
r_ = surowe[W0:W0+60]-S['R'][WSP:WSP+60, 1]; print('wspólny kawałek drogi za przełęczą: swisstopo po poprawce %.2f m minus Stelvio: śr. %.2f m, od %.2f do %.2f' % (ch.DH, r_.mean(), r_.min(), r_.max()))
w = ss(WSP-64, WSP-2, a0-przes); Y, BK = S['R'][:, 1], S['bank']; q = np.clip(a0-przes, 0, None); y[a0] = y[a0]*(1-w)+Y[q]*w; bank[a0] = bank[a0]*(1-w)+BK[q]*w; y[W0:] = Y[WSP:]; bank[W0:] = BK[WSP:]; R = np.c_[x, y, z]
i0, i1 = int(START), int(START)+600+np.argmax(y[int(START)+600:W0]); SZCZYT = float(i1); g = np.gradient(y); sr = lambda n: max((y[i+n]-y[i])/n for i in range(i0, i1-n))
print('podjazd: %d m, %.1f -> %.1f m n.p.m., przewyższenie %.1f m, śr. %.1f%%, największy na 50 m %.1f%%, na 100 m %.1f%%; asfalt %.1f..%.1f m; przechyłka %.1f..%.1f%%' % (i1-i0, y[i0], y[i1], y[i1]-y[i0], (y[i1]-y[i0])/(i1-i0)*100, sr(50)*100, sr(100)*100, A[i0:i1].min()*2, A[i0:i1].max()*2, bank[i0:i1].min()*100, bank[i0:i1].max()*100))
d_ = (y[a0]-surowe)[:W0]; print('profil względem pomiaru: podjazd śr. %.3f m, najwięcej %.2f m; przełęcz najwięcej %.2f m' % (np.abs(d_[i0:i1]).mean(), np.abs(d_[i0:i1]).max(), np.abs(d_[i1:]).max()))
ap = []; i = int(START)
while i < W0:
    if abs(k[i]) > .05:
        j = i
        while k[j]*k[i] > 0 and abs(k[j]) > .02: j += 1
        if abs(th[j]-th[max(i-6, 0)]) > 1.9: ap.append(int(i+np.argmax(np.abs(k[i:j]))))
        i = j+1
    else: i += 1
print('agrafki podjazdu (s, promień, m przed szczytem):', [(a, round(1/abs(k[a]), 1), i1-a) for a in ap]); NP = len(ap); ap = np.array(ap+[int(a)+przes for a in S['ap']])
# --- siatka bliska: ta sama krata co Stelvio, dołożone kafle na zachód ---
hx0, hz0, DX, hx2, hz2, D2, x3, z3, D3 = S['org'][:9]; HS, HS2 = S['H'], S['H2']; DOK = 64*int(math.ceil((hx0-(x[:W0].min()-140))/64)); x0, z0 = hx0-DOK, hz0; nz, nx = HS.shape[0], HS.shape[1]+DOK
X, Z = np.meshgrid(x0+np.arange(nx)*DX, z0+np.arange(nz)*DX); print('siatka', nx, nz, 'z drogą od góry %.0f m, od dołu %.0f m' % (z.min()-z0, z0+nz-1-z.max())); H1 = np.full(X.shape, np.nan)
for a in range(0, nz, 128): H1[a:a+128] = ch.wys(X[a:a+128], Z[a:a+128])
P_ = np.c_[X.ravel(), Z.ravel()]; ff = np.arange(0, N-1, .25); RF = np.c_[np.interp(ff, u, x), np.interp(ff, u, z)]; d1, near = cKDTree(RF).query(P_, workers=4); d1 = d1.reshape(X.shape); near = near.reshape(X.shape); sn = ff[near]; AA = np.interp(sn, u, A); e = d1-AA
# czyje dane: Stelvio wokół zjazdu, swisstopo wokół podjazdu; między nimi łagodne przejście
stel = np.zeros(X.shape); stel[:, DOK:] = HS; ma = np.zeros(X.shape, bool); ma[:, DOK:] = True; wS = (sn >= W0-8).astype(float); wS *= ss(hx0+60, hx0+170, X); wS = gaussian_filter(wS, 14); jz = (sn >= W0-8) & (X > hx0+175); bl = ss(26, 12, np.maximum(e, 0)); wS = np.where(jz, np.maximum(wS, bl), wS*(1-bl)); wS = np.where(np.isfinite(H1), wS, 1.)*ma
G14 = sampler(14); brak = ~np.isfinite(H1) & ~ma; print('bez pomiaru w bliskiej siatce: %.1f%%' % (brak.mean()*100)); H1 = np.where(np.isfinite(H1), H1, np.where(ma, stel, np.nan)); i = distance_transform_edt(np.isnan(H1), return_distances=False, return_indices=True); g_ = G14(X, Z); po = gaussian_filter((H1-g_)[tuple(i)], 20); H1 = np.where(np.isnan(H1), g_+po, H1)
H = H1*(1-wS)+stel*wS; roz = np.abs(H1-stel)[ma & (wS > .02) & (wS < .98)]; print('szew danych: różnica śr. %.2f m, 95%% poniżej %.2f m' % (roz.mean(), np.percentile(roz, 95)))
# jezdnia podjazdu w terenie: pomiar i droga różnią się o centymetry, więc wystarczy wąskie przejście
my = sn < W0+4; bo = -(X-RF[near, 0])*np.sin(np.interp(sn, u, th))+(Z-RF[near, 1])*np.cos(np.interp(sn, u, th)); pl = np.interp(sn, u, y)+np.interp(sn, u, bank)*np.clip(bo, -AA-.4, AA+.4); dr = (e < -.3) & my & (sn > START); print('droga względem pomiaru na szerokości asfaltu: śr. %.2f m, najwięcej %.2f m' % (np.abs((pl-H1)[dr]).mean(), np.abs((pl-H1)[dr]).max()))
t = ss(.8, 2.6, e); Hd = np.where(e < 2.8, pl*(1-t)+H*t, H); Hd = np.where(e < .75, np.minimum(Hd, pl-.12), Hd); H = np.where(my, Hd, H)
# mury i fronty: pionowe uskoki, których krata 1 m nie umie pokazać
pr.ustaw(R, th); SC = pr.sciany(); H = pr.wytnij(H, X, Z, SC); PO, PM = pr.plac(np.abs(H-pl) < .5, X, Z); mp = map_coordinates(PM.astype(np.float32), [(Z-PO['z']-.5), (X-PO['x']-.5)], order=1, cval=0)/255; H = np.where(my & (e < .75), np.minimum(H, pl-.12), H); H = np.where((mp > .3) & my & (e < 2) & (e > .2), np.minimum(H, pl-.05), H)
# --- średnia siatka: Stelvio, na zachód i północ swisstopo co 2 m, dalej ogólna mapa ---
DZ = 90; X2, Z2 = np.meshgrid(hx2-DZ*D2+np.arange(HS2.shape[1]+DZ)*D2, hz2+np.arange(HS2.shape[0])*D2); V = np.mean([ch.wys(X2+a, Z2+b, Z=ch._W2) for a in (-5, 0, 5) for b in (-5, 0, 5)], 0); G2 = G14(X2, Z2); S2 = np.full(X2.shape, np.nan); S2[:, DZ:] = HS2
d10 = np.array(Image.open(bz.D+'dtm10.tif'), np.float32); i, j = bz.pik(X2, Z2, 'dtm10'); lid = map_coordinates(distance_transform_edt(d10 >= 100).astype(np.float32), [i, j], order=1, mode='constant', cval=0); tl = ss(4, 24, lid); tl[:, :DZ] = 0
dc = distance_transform_edt(np.isfinite(V)); tc = ss(1, 8, dc)*(1-tl); jest = (tl > .99) | (dc > 0); war = np.where(tl > .5, np.nan_to_num(S2), np.nan_to_num(V)); i = distance_transform_edt(~jest, return_distances=False, return_indices=True); po = np.clip(gaussian_filter((war-G2)[tuple(i)], 10), -40, 40); H2 = np.nan_to_num(S2)*tl+np.nan_to_num(V)*tc+(G2+po)*(1-tl-tc)
print('średnia siatka', H2.shape, 'Bolzano %.0f%%, swisstopo %.0f%%, poprawka mapy ogólnej śr. %.1f m' % (tl.mean()*100, tc.mean()*100, np.abs(po).mean()))
br = np.minimum(np.minimum(X-X[0, 0], X[0, -1]-X), np.minimum(Z-Z[0, 0], Z[-1, 0]-Z)); m2 = map_coordinates(H2, [(Z-Z2[0, 0])/D2, (X-X2[0, 0])/D2], order=1); f = ss(0, 50, br); H = np.where(e < 2, H, H*f+m2*(1-f))
np.savez_compressed(OUT+'teren.npz', H=H.astype(np.float32), H2=H2.astype(np.float32), H3=S['H3'], e=e.astype(np.float32), wS=wS.astype(np.float32), R=R, th=th, k=k, hw=hw, bank=bank, ap=ap, org=np.array([x0, z0, DX, X2[0, 0], Z2[0, 0], D2, x3, z3, D3, META, 1.]))
# --- murki, mury oporowe i budynki ---
mury = [[st, round(a+przes, 2), round(b+przes, 2)] for st, a, b in SD['mury'] if a > 98]; mury = pr.glazy(mury[0][1], hw)+mury; opor = [[st, a+przes, b+przes, h] for st, a, b, h in SD['opor']]
tr = cKDTree(np.c_[x, z]); BR = pr.bryly(np.c_[x, z], A); mam = np.array([np.mean(np.array(b['v']).reshape(-1, 3)[:b['nb'], :2], 0) for b in BR]); bud = [dict(b, s=int(tr.query(np.mean(b['pkt'][:-1], 0))[1])) for b in SD['bud']]; bud = [b for b in bud if np.hypot(*(mam-np.mean(b['pkt'][:-1], 0)).T).min() > 12 and not np.isfinite(ch.wys(*[np.array([v]) for v in np.mean(b['pkt'][:-1], 0)], Z=ch._S))[0]]; print('budynki z dolnej części Stelvio', len(bud))
np.save(OUT+'plac.npy', PM); json.dump(dict(start=START, szczyt=SZCZYT, przes=przes, linie_do=1380., osie=pr.OSIE, mury=mury, opor=opor, bariery=pr.BARIERY, sciany=pr.oddaj_sciany(SC), markizy=pr.markizy(SC), szewrony=pr.SZEWRONY, bryly=BR, plac=PO, placy=pr.PLACY, plotki=pr.PLOTKI, tablica=pr.TABLICA, bud=bud, numery=1-NP), open(OUT+'dod.json', 'w'))
def cien(H, dx, az=140, el=42): gy, gx = np.gradient(H, dx); n = np.dstack([-gx, np.ones_like(H), -gy]); n /= np.linalg.norm(n, axis=2)[..., None]; a, b = math.radians(az), math.radians(el); return (np.clip(n@np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)]), 0, 1)*235+15).astype(np.uint8)
im = np.dstack([cien(H, DX)]*3); im[(e < 0) & my] = [230, 90, 40]; im[(e < 0) & ~my] = [40, 110, 230]; Image.fromarray(im).save(B+'ucieczka/bliski.jpg', quality=88); Image.fromarray(im[250:890, 60:1100]).resize((2080, 1280)).save(B+'ucieczka/detal.jpg', quality=88); Image.fromarray(cien(H2, D2)).resize((1382, 1202)).save(B+'ucieczka/sredni.jpg')
