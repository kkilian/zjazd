# Gałęzie liściaste, modrzew, suche patyki, paproć i trawa: geometria z numpy dla tools/drzewa.py. Gałąź leży płasko wzdłuż +x, pień jest w zerze.
import numpy as np, json, os
M = {}
def rura(P, r0, r1, n=5): # rurka wzdłuż łamanej
    P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9; a = np.cross(T, [0, 0, 1.]); a /= np.linalg.norm(a, axis=1)[:, None] + 1e-9; b = np.cross(T, a); r = np.linspace(r0, r1, len(P)); f = np.arange(n) / n * 2 * np.pi
    V = (P[:, None] + r[:, None, None] * (np.cos(f)[None, :, None] * a[:, None] + np.sin(f)[None, :, None] * b[:, None])).reshape(-1, 3); I = []
    for i in range(len(P) - 1):
        for k in range(n): p, q = i * n + k, i * n + (k + 1) % n; I += [[p, q, p + n], [q, q + n, p + n]]
    return V, np.array(I)
class Zb: # zbiera trójkąty jednego materiału
    def __init__(s): s.P, s.U, s.I, s.C, s.n = [], [], [], [], 0
    def dodaj(s, P, U, I, C): s.P.append(P); s.U.append(U); s.I.append(np.asarray(I) + s.n); s.C.append(np.broadcast_to(C, (len(P), 3))); s.n += len(P)
    def daj(s, m): return (np.concatenate(s.P), np.concatenate(s.U), np.concatenate(s.I), m, np.concatenate(s.C))
def os_galezi(dl, kat, start, gn, los, n=9, skret=.25): # lekko wygięta łamana z punktu start pod kątem kat; gn: o ile opada koniec
    t = np.linspace(0, 1, n); f = kat + skret * (los.random() - .5) * 2 * t; x = np.cumsum(np.r_[0, np.cos(f[1:])]) * dl / (n - 1); y = np.cumsum(np.r_[0, np.sin(f[1:])]) * dl / (n - 1); return np.stack([start[0] + x, start[1] + y, start[2] - gn * dl * t ** 1.6], 1)
def wez(P, t): k = t * (len(P) - 1); i = min(int(k), len(P) - 2); return P[i] + (P[i + 1] - P[i]) * (k - i), P[i + 1] - P[i]
def lisc(zb, p, kat, dl, sz, rect, los, kol, prz=.5): # jeden liść: czworokąt złożony wzdłuż nerwu, lekko obrócony
    u = np.array([np.cos(kat), np.sin(kat), (los.random() - .65) * prz]); u /= np.linalg.norm(u); v = np.cross([0, 0, 1.], u); v /= np.linalg.norm(v); prze = (los.random() - .5) * 1.1; n = np.cross(u, v); v = v * np.cos(prze) + n * np.sin(prze); n = np.cross(u, v)
    P = np.array([p + u * a * dl + v * b * sz / 2 + n * abs(b) * sz * .12 for a in (0, 1) for b in (-1, 0, 1)]); x0, y0, x1, y1 = rect; U = np.array([[x0 + (b + 1) / 2 * (x1 - x0), y0 + a * (y1 - y0)] for a in (0, 1) for b in (-1, 0, 1)]); zb.dodaj(P, U, [[0, 1, 3], [1, 4, 3], [1, 2, 4], [2, 5, 4]], kol)
def zrob(c, material, D):
    los = np.random.default_rng(c['z']); t = c['t']; G = Zb(); Z = Zb(); R = json.load(open(D + 'liscie.json')); jas = lambda s=.35: 1 - s / 2 + s * los.random()
    if 'kora' not in M: M['kora'] = material('patyk', None, przes=0); M['igla'] = material('igla', None, przes=.35)
    kolor = lambda *k: np.array(k)
    if t in ('buk', 'kasztan'):
        q = 'LeafSet024' if t == 'buk' else 'LeafSet014'; pk = D.replace(os.path.expanduser('~'), '') and q + '/' + q + '_1K-JPG_'
        if t not in M: M[t] = material(t, pk + 'Color.jpg', pk + 'Opacity.jpg', (.80, .88, .62) if t == 'buk' else (.42, .60, .34), 1.0, .4)
        L = c.get('dl', 2.1); O = os_galezi(L, 0, (0, 0, 0), .10, los, 14, .18); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kolor(.16, .135, .11)))(*rura(O, .017, .004)))); kon = [(O, 1, .30)]
        for i in range(c.get('bok', 15)):
            s = .16 + .80 * (i + los.random() * .6) / 15; p, d = wez(O, s); st = 1 if i % 2 else -1; dl = L * (.46 * (1 - s) ** .7 + .13) * (.75 + los.random() * .5); B = os_galezi(dl, np.arctan2(d[1], d[0]) + st * (.62 + .35 * los.random()), p, .12 + los.random() * .2, los, 8, .3); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kolor(.17, .14, .10)))(*rura(B, .007, .002, 4)))); kon.append((B, dl, 0))
            for k in range(3 if t == 'buk' else 2):
                s2 = .3 + .55 * los.random(); p2, d2 = wez(B, s2); C = os_galezi(dl * .38, np.arctan2(d2[1], d2[0]) + (1 if k % 2 else -1) * (.6 + .3 * los.random()), p2, .2, los, 6, .3); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kolor(.17, .14, .10)))(*rura(C, .004, .0015, 3)))); kon.append((C, dl * .38, 0))
        for B, dl, od in kon:
            dl = np.linalg.norm(np.diff(B, axis=0), axis=1).sum(); kr = .030 if t == 'buk' else .055; n = max(3, int(dl * (1 - od) / kr))
            for i in range(n):
                s = od + (1 - od) * (i + los.random() * .5) / n; p, d = wez(B, min(.999, s)); st = 1 if i % 2 else -1; k0 = np.arctan2(d[1], d[0]); f = 1 - .5 * (i == n - 1)
                if t == 'buk': l = .070 + .035 * los.random(); lisc(Z, p + [0, 0, los.normal() * .02], k0 + st * (.75 * f + .3 * los.random()), l, l * .68, R[q][los.integers(len(R[q]))], los, jas(.55))
                else: l = .15 + .09 * los.random(); lisc(Z, p + [0, 0, los.normal() * .03], k0 + st * (.55 * f + .5 * los.random()), l, l * .36, R[q][los.integers(len(R[q]))], los, jas(.6), .9)
        return [G.daj(M['kora']), Z.daj(M[t])]
    if t in ('modrzew', 'susz'):
        L = c.get('dl', 2.0); O = os_galezi(L, 0, (0, 0, 0), .05, los, 16, .22); kk = kolor(.20, .155, .115) if t == 'modrzew' else kolor(.17, .16, .135); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kk))(*rura(O, .015 if t == 'modrzew' else .020, .005)))); kon = [O]
        nb = 26 if t == 'modrzew' else 22
        for i in range(nb):
            s = .10 + .88 * (i + los.random()) / nb; p, d = wez(O, s); st = 1 if i % 2 else -1; dl = L * (.34 * (1 - s) ** .6 + .07) * (.5 + los.random() * .9); B = os_galezi(dl, np.arctan2(d[1], d[0]) + st * (.7 + .5 * los.random()), p, .35 * los.random(), los, 8, .55); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kk))(*rura(B, .0045 if t == 'modrzew' else .009, .0015 if t == 'modrzew' else .004, 3)))); kon.append(B)
            for k in range(2 if t == 'modrzew' else 4):
                p2, d2 = wez(B, .25 + .6 * los.random()); C = os_galezi(dl * (.25 + .25 * los.random()), np.arctan2(d2[1], d2[0]) + (1 if k % 2 else -1) * (.5 + .7 * los.random()), p2, .3, los, 5, .5); G.dodaj(*((lambda V, I: (V, V[:, :2] * 0, I, kk))(*rura(C, .0028 if t == 'modrzew' else .0055, .0012 if t == 'modrzew' else .003, 3)))); kon.append(C)
        if t == 'susz': return [G.daj(M['kora'])]
        P, I, K = [], [], []; n = 0
        for B in kon: # rozetki igieł co 1,6 cm
            dl = np.linalg.norm(np.diff(B, axis=0), axis=1).sum()
            for s in np.arange(.06, 1, .0135 / dl):
                p, d = wez(B, min(.999, s + los.random() * .01)); a = jas(.6); kol = kolor(.150, .285, .060) * a if los.random() < .75 else kolor(.21, .33, .075) * a
                for _ in range(17):
                    f = los.random() * 6.283; e = los.random() * 1.5 - .45; u = np.array([np.cos(f) * np.cos(e), np.sin(f) * np.cos(e), np.sin(e)]); l = .022 + .016 * los.random(); v = np.cross(u, [0, 0, 1.]); v = v / (np.linalg.norm(v) + 1e-9) * .0021; P += [p - v, p + v, p + u * l]; I.append([n, n + 1, n + 2]); K += [kol * .7, kol * .7, kol * 1.15]; n += 3
        P = np.array(P); return [G.daj(M['kora']), (P, P[:, :2] * 0, np.array(I), M['igla'], np.array(K))]
    if t == 'trawa': # kępa z boku: x wzdłuż wysokości
        P, I, K = [], [], []; n = 0
        for i in range(c.get('ile', 150)):
            y = los.normal() * .16; l = .28 + .55 * los.random() ** 1.4; g = los.normal() * .35 + y * 1.2; sz = .0032 + .003 * los.random(); T_ = np.linspace(0, 1, 7); X = l * T_ * (1 - .12 * abs(g) * T_); Y = y + g * l * T_ ** 2 * .7; z = los.random() * .05; a = jas(.7); zo = los.random() < .28; kol = (kolor(.42, .36, .16) if zo else kolor(.135, .235, .045)) * a; w = sz * (1 - T_ ** 3 * .85); klos = zo and l > .5
            if klos: w = np.where(T_ > .8, sz * 1.9, sz * .45)
            for k in range(7): P += [[X[k], Y[k] - w[k], z], [X[k], Y[k] + w[k], z]]; K += [kol * (.45 + .6 * T_[k])] * 2
            for k in range(6): b = n + k * 2; I += [[b, b + 1, b + 2], [b + 1, b + 3, b + 2]]
            n += 14
        P = np.array(P); return [(P, P[:, :2] * 0, np.array(I), M['igla'], np.array(K))]
    if t == 'paproc': # kępa pióropuszy widziana z boku
        P, I, K = [], [], []; n = 0
        for i in range(c.get('ile', 11)):
            g = (i / 10 - .5) * 2.3 + los.normal() * .1; l = .62 + .3 * los.random(); s = np.linspace(0, 1, 26); fi = g * (.25 + .95 * s ** 1.3); X = np.cumsum(np.cos(fi)) * l / 26; Y = np.cumsum(np.sin(fi)) * l / 26; a = jas(.5); z0 = los.random() * .3
            for k in range(3, 24):
                w = .17 * np.sin(np.pi * min(1, (s[k] * 1.02 + .06)) ** .75) * (.85 + .3 * los.random())
                for st in (-1, 1):
                    e = fi[k] + st * 1.15; u = np.array([np.cos(e), np.sin(e), 0]); v = np.array([-u[1], u[0], 0]) * .013; b = np.array([X[k], Y[k], z0]); kol = kolor(.105, .225, .040) * a * (.7 + .5 * s[k]) * jas(.3); P += [b - v, b + v, b + u * w * .6 + v * .9, b + u * w * .6 - v * .9, b + u * w]; I += [[n, n + 1, n + 2], [n, n + 2, n + 3], [n + 3, n + 2, n + 4]]; K += [kol * .8] * 2 + [kol] * 2 + [kol * 1.1]; n += 5
        P = np.array(P); return [(P, P[:, :2] * 0, np.array(I), M['igla'], np.array(K))]
    raise ValueError(t)
