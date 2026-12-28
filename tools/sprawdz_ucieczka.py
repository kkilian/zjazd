# Sprawdza teren-ucieczka.dat: pola nagłówka i czy zjazd jest co do liczby drogą ze Stelvio, przesuniętą o `przes`.
import os, json, gzip, numpy as np
G = os.path.expanduser('~/zjazd/build/gra/')
def wez(f):
    raw = gzip.decompress(open(G+f, 'rb').read()); n = int(np.frombuffer(raw[:4], '<u4')[0]); j = json.loads(raw[4:4+n]); q = next(d for d in j['dane'] if d['n'] == 'droga'); return j, np.frombuffer(raw, '<f4', q['k'][0]*7, 4+n+q['o']).reshape(-1, 7)
if not os.path.exists(G+'teren.dat'): print('pomijam: porównanie ze zjazdem Stelvio wymaga build/gra/teren.dat (tools/stelvio.sh)'); raise SystemExit(0)
(a, A), (b, B) = wez('teren.dat'), wez('teren-ucieczka.dat'); p = int(b['przes'])
print({k: (v if not isinstance(v, list) or len(v) < 8 else f'{len(v)} szt.') for k, v in b.items() if k not in ('siatki', 'dane', 'sun')}, 'agrafki', b['agrafki'], 'numery', [b['numery']+i for i in range(len(b['agrafki']))])
r = np.abs(B[p:p+len(A)]-A).max(1); od = int(np.argmax(r == 0)); print('wspólne wiersze od Stelvio s =', od, 'do', len(A)-1, 'wszystkie równe:', bool((r[od:] == 0).all()), '| meta', b['meta'], '=', a['meta'], '+', p)
m = lambda j, k, od: [q for q in j[k] if q[1] >= od]; f = lambda l, d: [[q[0], round(q[1]+d, 2), round(q[2]+d, 2), *q[3:]] for q in l]; print('murki zjazdu te same:', f(m(a, 'mury', 105), p) == [list(q) for q in m(b, 'mury', 105+p)], '| mury oporowe te same:', f(m(a, 'opor', 105), p) == [[q[0], *q[1:]] for q in m(b, 'opor', 105+p)])
s = np.arange(len(B)); d = np.hypot(np.diff(B[:, 0]), np.diff(B[:, 2])); g = np.diff(B[:, 1]); print('rozstaw %.3f..%.3f m, skok kierunku na metr najwięcej %.3f rad, spadek na metr %.3f..%.3f, zmiana spadku na metr najwięcej %.4f (Stelvio %.4f)' % (d.min(), d.max(), np.abs(np.diff(B[:, 3])).max(), g.min(), g.max(), np.abs(np.diff(g[:p+110])).max(), np.abs(np.diff(np.diff(A[:, 1]))).max()))
