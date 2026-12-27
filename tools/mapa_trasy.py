# Z zaznaczonych na mapie punktów (build/mapa/wybor.json) robi oś drogi: dojazd przed startem, trasa, wybieg za metą. Mosty z OSM.
import json, os, math, heapq, sys, numpy as np
B = os.path.expanduser('~/zjazd/'); J = json.load(open(B+'dane/osm/rownica-drogi.json'))['elements']; W = [w for w in J if w['type'] == 'way']; tg = lambda w: w.get('tags', {})
LA, LO = 49.7130, 18.8450; MX = 111320*math.cos(math.radians(LA)); MZ = 111132
xz = lambda p: ((p[1]-LO)*MX, -(p[0]-LA)*MZ); od = lambda a, b: math.hypot(xz(a)[0]-xz(b)[0], xz(a)[1]-xz(b)[1])
def trasa(start, meta, przed=60, za=260):
    G, KR = {}, []
    for w in W:
        g = [(p['lat'], p['lon']) for p in w['geometry']]; k = 1.6 if tg(w).get('highway') == 'service' else 1; m = 'bridge' in tg(w) and tg(w)['bridge'] != 'no'
        for a, b in zip(g, g[1:]): G.setdefault(a, []).append((b, od(a, b)*k, m, w['id'])); G.setdefault(b, []).append((a, od(a, b)*k, m, w['id'])); KR.append((a, b, m, w['id']))
    def rzut(p):
        best = (1e9,)
        for a, b, m, i in KR:
            A, C, P = map(np.array, (xz(a), xz(b), xz(p))); d = C-A; t = np.clip(np.dot(P-A, d)/max(np.dot(d, d), 1e-9), 0, 1); q = np.hypot(*(A+d*t-P))
            if q < best[0]: best = (q, a, b, float(t), m, i)
        q, a, b, t, m, i = best; return (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t), a, b, m
    s, sa, sb, sm = rzut(start); e, ea, eb, em = rzut(meta); D = {sa: od(sa, s), sb: od(sb, s)}; P = {}; Q = [(d, n) for n, d in D.items()]; heapq.heapify(Q); Z = set()
    while Q:
        d, u = heapq.heappop(Q)
        if u in Z: continue
        Z.add(u)
        for v, l, m, i in G[u]:
            if d+l < D.get(v, 1e18): D[v] = d+l; P[v] = u; heapq.heappush(Q, (d+l, v))
    u = min((ea, eb), key=lambda n: D.get(n, 1e18)+od(n, e)); o = [e]
    while u is not None: o.append(u); u = P.get(u)
    o = (o+[s])[::-1]; o = [o[0]]+[b for a, b in zip(o, o[1:]) if od(a, b) > .05]
    def dalej(c, ile):  # przedłuża drogę najprościej, jak się da
        d = 0
        while d < ile:
            a, b = c[-2], c[-1]; n = b if b in G else (lambda r: r[1] if np.dot(np.subtract(xz(r[1]), xz(b)), np.subtract(xz(b), xz(a))) > 0 else r[2])(rzut(b)); 
            if n is not b: c.append(n); d += od(b, n); continue
            v = np.subtract(xz(b), xz(a)); v = v/np.hypot(*v); k = [(float(np.dot(np.subtract(xz(q), xz(b)), v)/max(od(q, b), 1e-6)), q) for q, *_ in G[b] if q != a and od(q, b) > .01]
            if not k or max(k)[0] < -.2: break
            q = max(k)[1]; c.append(q); d += od(b, q)
        return c
    L = sum(od(a, b) for a, b in zip(o, o[1:])); r = dalej(o[::-1][-2:], przed)[2:]; f = dalej(o[-2:], za)[2:]; C = r[::-1]+o+f; p0 = sum(od(a, b) for a, b in zip(C, C[1:len(r)+1]))
    MO = {frozenset((a, b)) for a, b, m, i in KR if m}; mosty = []; d = 0
    for a, b in zip(C, C[1:]):
        l = od(a, b)
        if any(frozenset((x, y)) in MO for x in (a, sa, sb, ea, eb) for y in (b, sa, sb, ea, eb) if frozenset((x, y)) == frozenset((a, b))) or (em and e in (a, b) and {a, b} & {ea, eb}): mosty.append([d, d+l]) if not mosty or mosty[-1][1] < d-.5 else mosty[-1].__setitem__(1, d+l)
        d += l
    return dict(p=C, start=p0, meta=p0+L, dl=d, mosty=mosty)
if __name__ == '__main__':
    f = B+'build/mapa/wybor.json'
    if os.path.exists(f): j = json.load(open(f)); a, b = j['start'][:2], j['meta'][:2]; print('wybór z mapy')
    else: a, b = (49.718018, 18.844450), (49.7066604, 18.8217815); print('PRÓBNIE, bez wyboru')
    t = trasa(a, b); json.dump(t, open(B+'dane/osm/rownica-trasa.json', 'w')); print('punktów', len(t['p']), 'start %.0f meta %.0f koniec %.0f' % (t['start'], t['meta'], t['dl']), 'mosty', [[round(x) for x in m] for m in t['mosty']])
    ids = {}; 
    for w in W: g = {(p['lat'], p['lon']) for p in w['geometry']}; n = sum(p in g for p in t['p']); n > 1 and ids.setdefault((w['id'], tg(w).get('name') or tg(w).get('ref'), tg(w)['highway'], tg(w).get('bridge'), tg(w).get('width'), tg(w).get('lanes'), tg(w).get('surface'), tg(w).get('sidewalk')), n)
    for k, n in ids.items(): print(*k, n)
