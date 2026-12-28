# Ciało z MakeHuman (CC0): siatka, stawy i wagi złożone w szczupłego kolarza. Układ gry: metry, y w górę, przód -z, prawa strona +x.
import json, os, urllib.request, numpy as np
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; M = D + 'dane/makehuman/'
GDZIE = {'measure': 'measure', 'torso': 'torso', 'stomach': 'stomach', 'neck': 'neck', 'head': 'head', 'l-': 'armslegs', 'r-': 'armslegs'}
def cel(n):  # brakujący plik (CC0) dociąga sam z repozytorium MakeHuman
    if not os.path.exists(M + n + '.target'): urllib.request.urlretrieve('https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/targets/' + next(v for k, v in GDZIE.items() if n.startswith(k)) + '/' + n + '.target', M + n + '.target')
    r = np.zeros((19158, 3))
    for l in open(M + n + '.target'):
        if l[0] in '#\n': continue
        a = l.split(); r[int(a[0])] = [float(x) for x in a[1:4]]
    return r
def wczytaj(miesnie=.66, waga=.10, wzrost=.055, dod=()):
    P, F, gr = [], [], {}; g = ''
    for l in open(M + 'base.obj'):
        if l.startswith('v '): P.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g = l.split()[1]
        elif l.startswith('f '): gr.setdefault(g, []).append(len(F)); F.append([int(x.split('/')[0]) - 1 for x in l.split()[1:]])
    P = np.array(P); P = P + cel('caucasian-male-young'); mm = {'averagemuscle': 1 - (miesnie - .5) * 2, 'maxmuscle': (miesnie - .5) * 2}; ww = {'minweight': 1 - waga * 2, 'averageweight': waga * 2}
    for a, x in mm.items():
        for b, y in ww.items(): P = P + x * y * (cel(f'universal-male-young-{a}-{b}') + wzrost * cel(f'male-young-{a}-{b}-maxheight') + .5 * cel(f'male-young-{a}-{b}-idealproportions'))
    for n, w in dod: P = P + w * cel(n)
    P = P * [-.1, .1, -.1]; sk = json.load(open(M + 'default.mhskel')); J = {k: P[v].mean(0) for k, v in sk['joints'].items()}
    K = {n: dict(r=b['parent'], a=J[b['head']], b=J[b['tail']]) for n, b in sk['bones'].items()}
    n = 13380; ile = {b: np.zeros(n) for b in K}
    for b, l in json.load(open(M + 'default_weights.mhw'))['weights'].items():
        for i, w in l:
            if i < n: ile[b][i] = w
    return P[:n], [F[i] for i in gr['body']], K, ile, {k: [F[i] for i in v] for k, v in gr.items()}, P
# Sylwetka zawodowca: 178 cm, klatka 89, pas 71, udo 53, łydka 37, ramię 26 cm (miary: szosa_miary.py)
DOD = [('stomach-tone-incr', .4), ('measure-shoulder-dist-decr', .6), ('torso-muscle-pectoral-decr', .7), ('torso-muscle-dorsi-decr', .3), ('torso-scale-horiz-decr', .3), ('measure-hips-circ-decr', .35), ('measure-ankle-circ-decr', .2), ('head-fat-decr', .5)] + [(f'{s}-{n}', w) for s in 'lr' for n, w in (('upperleg-muscle-incr', .5), ('lowerleg-muscle-incr', .10), ('upperarm-shoulder-muscle-decr', .4), ('upperarm-fat-decr', .3), ('upperarm-muscle-decr', .25))]
if __name__ == '__main__':
    P, F, K, W, G, _ = wczytaj(dod=DOD); print('wzrost', np.ptp(P[:, 1]), 'ściany', len(F), {len(f) for f in F})
    for b in ('root', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck01', 'neck03', 'head', 'clavicle.L', 'shoulder01.L', 'upperarm01.L', 'lowerarm01.L', 'lowerarm02.L', 'wrist.L', 'upperleg01.L', 'lowerleg01.L', 'foot.L', 'finger2-1.L', 'finger1-1.L'): print(b, K[b]['a'].round(3), K[b]['b'].round(3))
    np.savez(D + 'build/szosa/cialo0.npz', P=P, F=np.array(F))
