# Czyta gotowy plik terenu tak jak gra i sprawdza metr po metrze: ziemia nad asfaltem, wisząca krawędź, budynki i mury na jezdni.
import sys, os, gzip, json, numpy as np
from scipy.ndimage import map_coordinates
raw = gzip.open(os.path.expanduser('~/zjazd/build/gra/')+sys.argv[1]).read(); n = int(np.frombuffer(raw[:4], np.uint32)[0]); j = json.loads(raw[4:4+n]); D = {q['n']: np.frombuffer(raw, q['t'], int(np.prod(q['k'])), 4+n+q['o']).reshape(q['k']) for q in j['dane']}; g = j['siatki'][0]
if 'r0' in D: r = D['r0'].astype(np.int64); m = len(r)//2; z = r[:m] << 8 | r[m:]; d = (z >> 1) ^ -(z & 1); H = np.cumsum(np.cumsum(d.reshape(g['nz'], g['nx']), 0), 1) & 65535
else: H = D['h0']
H = g['mn']+H*(g['mx']-g['mn'])/65535; wys = lambda x, z: map_coordinates(H, [(z-g['z'])/g['d'], (x-g['x'])/g['d']], order=1, mode='nearest')
x, y, z, th, k, hw, bank = D['droga'].astype(float).T; a, b = (float(q) for q in sys.argv[2:4]); s = np.arange(int(a), int(b)); pt = lambda o: (x[s]-np.sin(th[s])*o, z[s]+np.cos(th[s])*o)
nad = np.array([wys(*pt(o*(hw[s]+.5)))-(y[s]+bank[s]*o*(hw[s]+.5)+.02) for o in np.linspace(-1, 1, 21)]); i = np.unravel_index(nad.argmax(), nad.shape); print('ziemia nad asfaltem: najwięcej %.2f m (s %d), miejsc powyżej 0: %d z %d' % (nad.max(), s[i[1]], (nad > 0).sum(), nad.size))
for st in (-1, 1):
    luz = y[s]+bank[s]*st*(hw[s]+.5)-wys(*pt(st*(hw[s]+1.35))); mur = np.zeros(len(x), bool)
    for q in j.get('mury', []): 
        if q[0] == st: mur[int(q[1])-1:int(q[2])+2] = True
    v = luz[~mur[s]]; print('strona', st, 'ziemia pod skrajem pobocza: mediana %.2f m, najwięcej %.2f m (s %d), metrów z luzem ponad 0,44 m: %d z %d' % (np.median(v), v.max(), s[~mur[s]][v.argmax()], (v > .44).sum(), len(v)))
R = np.c_[x, z]
def naj(P): d = np.hypot(R[:, None, 0]-P[None, :, 0], R[:, None, 1]-P[None, :, 1])-(hw+.5)[:, None]; i = np.unravel_index(d.argmin(), d.shape); return round(float(d.min()), 2), int(i[0])
def ges(P): return np.concatenate([np.linspace(P[i], P[(i+1) % len(P)], 12) for i in range(len(P))])
o = sorted([(*naj(ges(np.array(q['v']).reshape(-1, 3)[:q['nb'], :2])), q['n'] or q['id']) for q in j.get('bryly', [])]+[(*naj(ges(np.array(q['pkt']))), 'bud') for q in j.get('bud', [])]); print('budynki, odległość od asfaltu:', o[:4])
o = sorted((*naj(np.array([p[:2] for p in w['p']], float)), w['m']) for w in j.get('sciany', [])); print('mury i fronty, odległość od asfaltu:', o[:5])
