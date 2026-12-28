# Kolarz w pozie spoczynkowej na rowerze szosowym (dłonie na klamkach, korba w połowie) i wagi kości gry.
import json, numpy as np
from szosa_mh import *
from scipy.sparse import coo_matrix
KOSCI = ['miednica', 'brzuch', 'klatka', 'szyja', 'glowa'] + [n + s for s in 'LP' for n in ('obojczyk', 'ramie', 'przed', 'nadg', 'dlon', 'wsk1', 'wsk2', 'pal1', 'pal2', 'udo', 'podudzie', 'stopa')]
jd = lambda v: np.asarray(v, float) / np.linalg.norm(v)
def rama(o, b):  # kolumny: oś kości, bok (oś zawiasu) prostopadły do niej, trzeci
    o = jd(o); b = np.asarray(b, float); b = jd(b - o * (b @ o)); return np.c_[o, b, np.cross(o, b)]
def obr(os_, k): o = jd(os_); K = np.array([[0, -o[2], o[1]], [o[2], 0, -o[0]], [-o[1], o[0], 0]]); return np.eye(3) + np.sin(k) * K + (1 - np.cos(k)) * K @ K
st = np.radians
# --- wymiary roweru, wspólne z szosa_rower.py i src/szosa.js ---
SUPORT = np.array([0, .27, -.029]); KORBA = .1725; PEDALX = .127
CHWYT = np.array([.2375, .9715, -.5400])  # nadgarstek prawej ręki na klamce
def poza():
    P, F, K, W, G, _ = wczytaj(dod=DOD); a = {n: k['a'] for n, k in K.items()}; b = {n: k['b'] for n, k in K.items()}
    R, T = {}, {}  # obrót i nowe położenie początku każdej kości MakeHuman
    pochyl = {'root': 29, 'pelvis.L': 29, 'pelvis.R': 29, 'spine05': 34, 'spine04': 43, 'spine03': 54, 'spine02': 63, 'spine01': 65, 'neck01': 62, 'neck02': 49, 'neck03': 31, 'head': 10}
    kol = []; done = set()
    while len(kol) < len(K):
        for n, k in K.items():
            if n not in done and (k['r'] is None or k['r'] in done): kol.append(n); done.add(n)
    hip = lambda s: 'upperleg01.' + s
    srod = (a[hip('L')] + a[hip('R')]) / 2; cel_ = np.array([0, 1.079, .172]); L = lambda n: n.endswith('.L')
    arm = {}
    for n in kol:
        k = K[n]; r = k['r']
        if r is None: R[n] = obr([1, 0, 0], -st(pochyl[n])); T[n] = cel_ + R[n] @ (a[n] - srod); continue
        T[n] = T[r] + R[r] @ (a[n] - a[r]); R[n] = R[r]; s = n[-1]; x = -1 if s == 'L' else 1
        if n in pochyl: R[n] = obr([1, 0, 0], -st(pochyl[n]))
        elif n.startswith('clavicle'): R[n] = obr([0, 1, 0], x * st(17)) @ obr([0, 0, 1], x * st(3)) @ R[r]
        elif n.startswith('upperarm01'):  # ręka: trójkąt bark, łokieć, nadgarstek; łokieć w dół i na zewnątrz
            A, B, C = a[n], a['lowerarm01.' + s], a['wrist.' + s]; w = CHWYT * [x, 1, 1]; S = T[n]; l1, l2 = np.linalg.norm(B - A), np.linalg.norm(C - B); d = w - S; l = np.linalg.norm(d); d /= l; e = (l1 * l1 - l2 * l2 + l * l) / (2 * l); h = np.sqrt(max(0, l1 * l1 - e * e))
            p = np.array([x * .52, -.82, .1]); p = jd(p - d * (p @ d)); E = S + d * e + p * h; arm[s] = (S, E, w); print('ręka', s, 'bark', S.round(3), 'łokieć', E.round(3), 'zgięcie', round(180 - np.degrees(np.arccos(np.clip(jd(S - E) @ jd(w - E), -1, 1)))), 'dł', round(l1, 3), round(l2, 3), 'odl', round(l, 3))
            zA, zB = np.cross(B - A, C - B), np.cross(E - S, w - E); R[n] = rama(E - S, zB) @ rama(B - A, zA).T; arm['p' + s] = (rama(w - E, zB) @ rama(C - B, zA).T, w - E)
        elif n.startswith('lowerarm01'): R[n] = arm['p' + s][0]
        elif n.startswith('lowerarm02'): R[n] = arm['p' + s][0]
        elif n.startswith('wrist'):
            # dłoń: oś nadgarstek → knykieć środkowego, bok = knykieć wskazującego minus małego
            A = a[n]; o, bo = a['finger3-1.' + s] - A, a['finger2-1.' + s] - a['finger5-1.' + s]
            R[n] = rama([-x * .05, -.11, -1], [-x * .72, .69, 0]) @ rama(o, bo).T
        elif n.startswith('upperleg01'):
            A, B, C = a[n], a['lowerleg01.' + s], a['foot.' + s]; S = T[n]; w = np.array([x * .118, SUPORT[1] + .108, SUPORT[2] + .118]); l1, l2 = np.linalg.norm(B - A), np.linalg.norm(C - B); d = w - S; l = np.linalg.norm(d); d /= l; e = (l1 * l1 - l2 * l2 + l * l) / (2 * l); h = np.sqrt(l1 * l1 - e * e)
            p = np.array([x * .06, .4, -1.]); p = jd(p - d * (p @ d)); E = S + d * e + p * h; zA = np.array([1., 0, 0]); zB = np.cross(E - S, w - E); zB = zB if zB[0] > 0 else -zB; print('noga', s, 'biodro', S.round(3), 'kolano', E.round(3), 'kostka', w.round(3), 'dł', round(l1, 3), round(l2, 3))
            stopaA = jd((a['toe2-1.' + s] - A) * [1, 0, 1]); zA = np.cross([0, 1, 0], -stopaA); zA = zA if zA[0] > 0 else -zA; zK = obr([0, 1, 0], x * st(0)) @ zA  # kolano patrzy tam, gdzie palce stóp
            R[n] = rama(E - S, zB) @ rama(B - A, zK).T; arm['n' + s] = rama(w - E, zB) @ rama(C - B, zK).T; arm['s' + s] = zK
        elif n.startswith('lowerleg01'): R[n] = arm['n' + s]
        elif n.startswith('foot'):
            pal = (a['toe2-1.' + s] - a[n]) * [1, 0, 1]; R[n] = rama([x * .05, -.10, -1], [1, 0, x * .05]) @ rama(pal, arm['s' + s]).T
        elif n.startswith('finger'):
            q, m = int(n[6]), int(n[8]); o = jd(b[n] - a[n]); bo = a['finger2-1.' + s] - a['finger5-1.' + s]; zg = {1: (0, 0, 0), 2: (14, 48, 28), 3: (30, 56, 34), 4: (48, 62, 34), 5: (56, 64, 34)}[q][m - 1]
            if q == 1:  # kciuk obejmuje gumę klamki od wewnątrz
                kr = 1 if s == 'R' else -1; oA = a['finger3-1.' + s] - a['wrist.' + s]; grA = np.cross(oA, bo) * kr; Hd = R['wrist.' + s]; oH, bH = jd(Hd @ oA), jd(Hd @ (bo - oA * (bo @ oA) / (oA @ oA))); gH = np.cross(oH, bH) * kr; c = [(.52, .74, -.42), (.80, .20, -.62), (.72, -.10, -.72)][m - 1]; R[n] = rama(oH * c[0] + bH * c[1] + gH * c[2], gH) @ rama(o, grA).T; continue
            z = np.cross(o, np.cross(bo, o))
            z = R[r] @ z; kier = 1 if s == 'R' else -1; R[n] = obr(z, kier * st(zg)) @ R[r]
    Q = np.zeros_like(P); su = sum(W.values()); print('wagi: suma', su.min().round(3), su.max().round(3), 'poprawionych', int((np.abs(su - 1) > .004).sum()))  # nie wszystkie wagi MakeHuman sumują się do 1; bez tego punkty ust i karku uciekają
    for n in K:
        w = W[n]; i = np.flatnonzero(w); Q[i] += w[i, None] * ((P[i] - a[n]) @ R[n].T + T[n])
    return P, F, K, W, G, R, T, Q / su[:, None]
if __name__ == '__main__':
    P, F, K, W, G, R, T, Q = poza(); print('wzrost', np.ptp(P[:, 1])); print('głowa', T['head'].round(3), 'klatka', T['spine01'].round(3), 'kark', T['neck01'].round(3))
    np.savez(D + 'build/szosa/poza0.npz', P=Q, F=np.array(F))
