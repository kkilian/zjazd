# Rower szosowy Traguardo z samej geometrii: rama, baranek z klamkomanetkami, koła, napęd, tarcze, bidony. Bez marek.
# Układ gry: metry, y w górę, przód -z, prawa strona +x, punkt 0 na ziemi pod środkiem. lod 0 gracz, 1 rywal, 2 peleton.
import numpy as np
BB = np.array([0, .27, -.029]); TYL = np.array([0, .34, .37]); PRZ = np.array([0, .34, -.629]); KOR = .1725
GLO = np.array([0, .885, -.4155]); OSK = np.array([0, -.956, -.2935]); KIER = np.array([0, .935, -.515])  # czubek główki, oś skrętu, środek kierownicy
c3 = lambda *a: np.array(a, float)
GRANAT, CARBON, GUMA, OWIJKA, BIALY, ROZ, METAL, CIEMNY, SREBRO = c3(.012, .024, .072), c3(.012, .012, .014), c3(.010, .010, .011), c3(.014, .014, .017), c3(.78, .77, .74), c3(.70, .17, .33), c3(.42, .43, .45), c3(.06, .06, .066), c3(.62, .63, .65)
jd = lambda v: v / np.linalg.norm(v)
class Zbior:
    def __init__(s): s.l = []
    def dodaj(s, PF, kol, kosc='rama', sz=.5, me=0., kat=40, n=''): P, F = PF; s.l.append(dict(P=np.array(P, float), F=[list(f) for f in F], kol=np.broadcast_to(kol, (len(P), 3)).copy() if np.ndim(kol) < 2 else np.array(kol), kosc=kosc, sz=sz, me=me, kat=kat, n=n)); return s.l[-1]
def krzywa(pts, n):  # Catmull-Rom przez punkty, n odcinków równej długości
    p = np.array(pts, float); q = np.r_[[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]]; o = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i - 1:i + 3]; t = np.linspace(0, 1, 24, endpoint=False)[:, None]; o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    o = np.concatenate(o + [p[-1:]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(o[:, :3], axis=0), axis=1))]; t = np.linspace(0, s[-1], n + 1); return np.c_[tuple(np.interp(t, s, o[:, k]) for k in range(o.shape[1]))]
def owal(m, e=2.):  # superelipsa: e=2 koło, więcej = bardziej prostokątna
    f = np.arange(m) / m * 2 * np.pi; c, s = np.cos(f), np.sin(f); return np.sign(c) * np.abs(c) ** (2 / e), np.sign(s) * np.abs(s) ** (2 / e)
def loft(pts, rx, ry, m=12, e=2., gora=(0, 1, 0), konce=True):  # przekroje na łamanej: rx w bok, ry w stronę gora
    p = np.array(pts, float); n = len(p); rx, ry, e = (np.broadcast_to(np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(np.atleast_1d(v))), np.atleast_1d(v)), n) for v in (rx, ry, e)); P, F = [], []
    for i in range(n):
        t = jd(p[min(n - 1, i + 1)] - p[max(0, i - 1)]); g = np.array(gora, float); g = jd(g - t * (g @ t)); x = np.cross(t, g); a, b = owal(m, e[i]); P.append(p[i] + np.outer(a * rx[i], x) + np.outer(b * ry[i], g))
    F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(n - 1) for j in range(m)]; P = np.concatenate(P)
    if konce: P = np.r_[P, [p[0]], [p[-1]]]; k = n * m; F += [[k, (j + 1) % m, j] for j in range(m)] + [[k + 1, (n - 1) * m + j, (n - 1) * m + (j + 1) % m] for j in range(m)]
    return P, F
def obrot(prof, sr, seg, zamk=False, os_=0):  # profil [x, r] wokół osi x przez punkt sr
    prof = np.array(prof, float); m = len(prof); f = np.arange(seg) / seg * 2 * np.pi; P = np.array([[sr[0] + x, sr[1] + r * np.sin(a), sr[2] + r * np.cos(a)] for a in f for x, r in prof]); q = m if zamk else m - 1
    return P, [[i * m + j, i * m + (j + 1) % m, ((i + 1) % seg) * m + (j + 1) % m, ((i + 1) % seg) * m + j] for i in range(seg) for j in range(q)]
def walec(a, b, r, m=12, r2=None): a, b = np.array(a, float), np.array(b, float); g = (0, 1, 0) if abs(jd(b - a)[1]) < .9 else (0, 0, 1); return loft([a, b], [r, r if r2 is None else r2], [r, r if r2 is None else r2], m, gora=g)
def przesun(PF, d): return PF[0] + np.array(d), PF[1]
def odbij(PF): return PF[0] * [-1, 1, 1], [f[::-1] for f in PF[1]]
def butelka(a, os_, m, z):  # bidon: korpus, przewężenie, zakrętka i dzióbek
    prof = [(0, .0), (0, .030), (.004, .0345), (.105, .0362), (.115, .0325), (.128, .0325), (.137, .0362), (.158, .0355), (.166, .029), (.168, .0305), (.183, .0295), (.189, .013), (.199, .0115), (.203, .007), (.203, 0)]
    if m < 12: prof = [(0, 0), (0, .034), (.158, .036), (.170, .029), (.186, .028), (.202, .008)]
    k = jd(np.array(os_, float)); x = np.array([1., 0, 0]); y = np.cross(k, x); f = np.arange(m) / m * 2 * np.pi; P = np.array([a + k * h + (x * np.cos(q) + y * np.sin(q)) * r for h, r in prof for q in f]); n = len(prof); F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(n - 1) for j in range(m)]
    h = np.repeat([p[0] for p in prof], m); return P, [g[::-1] for g in F], h
def rower(lod=0):
    z = Zbior(); q = [1, .5, .34][lod]; M = lambda n: max(4, int(round(n * q / 2)) * 2); N = lambda n: max(1, int(round(n * q))); pel = lod < 2
    st = lambda t: BB + np.array([0, .959, .284]) * t  # punkt na osi rury podsiodłowej
    os_ = lambda t: GLO + OSK * t
    # --- rama ---
    lak = dict(sz=.24, me=.12); g = lambda *k: z.dodaj(*k[:-1], **lak, **k[-1])
    dt = krzywa([os_(.125) + [0, 0, .012], [0, .62, -.330], [0, .42, -.166], [0, .287, -.052]], N(10)); z.dodaj(loft(dt, [.0205, .0215, .0225, .023], [.027, .0275, .0275, .031], M(18), 2.6, gora=(0, .6, -1)), GRANAT, n='dolna', **lak)
    z.dodaj(loft(krzywa([os_(.026) + [0, 0, .010], [0, .848, -.15], st(.572) + [0, .004, 0]], N(8)), [.0185, .0155, .0125], [.0205, .0165, .0155], M(14), 2.5), GRANAT, n='gorna', **lak)
    z.dodaj(loft(krzywa([os_(-.002), os_(.03), os_(.12), os_(.165)], N(6)), [.0205, .0205, .022, .0245], [.026, .025, .029, .030], M(16), 2.2, gora=(0, .3, -1)), GRANAT, n='glowka', **lak)
    z.dodaj(loft(krzywa([st(.02), st(.25), st(.45), st(.585)], N(8)), [.0205, .0150, .0138, .0135], [.030, .0265, .0225, .0205], M(14), 2.3, gora=(0, 0, 1)), GRANAT, n='podsiodlowa', **lak)
    z.dodaj(obrot([(-.036, 0), (-.036, .019), (-.033, .0235), (.033, .0235), (.036, .019), (.036, 0)] if pel else [(-.034, .022), (.034, .022)], BB, M(18)), GRANAT, n='suport', **lak)
    for s in (-1, 1):
        cs = krzywa([[s * .026, .272, -.010], [s * .0285, .284, .06], [s * .0335, .300, .14], [s * .056, .325, .27], [s * .066, .3405, .368]], N(9)); z.dodaj(loft(cs, [.0105, .008, .0065, .007, .0055], [.0165, .0145, .0120, .0100, .0135], M(10), 2.4), GRANAT, n='tyl', **lak)
        ss = krzywa([st(.435) + [s * .010, 0, .012], [s * .0225, .655, .148], [s * .041, .53, .240], [s * .063, .362, .3585]], N(8)); z.dodaj(loft(ss, [.0068, .0062, .006, .0055], [.0125, .0105, .0095, .0095], M(10), 2.2, gora=(0, .7, 1)), GRANAT, n='tyl', **lak)
        fk = krzywa([os_(.170) + [s * .010, .004, 0], os_(.205) + [s * .0285, 0, -.003], [s * .0400, .56, -.523], [s * .0475, .43, -.578], [s * .0535, .338, -.6275]], N(10)); L = loft(fk, [.0105, .0095, .0072, .0062, .0052], [.0265, .0225, .0170, .0130, .0095], M(12), 2.3, gora=(0, .3, 1)); y = L[0][:, 1]; f = np.clip((.60 - y) / .16, 0, 1)[:, None]; f = f * f * (3 - 2 * f); z.dodaj(L, GRANAT * (1 - f) + ROZ * f, 'kier', n='widelec', **lak)
        if lod == 0: z.dodaj(walec([s * .058, .34, .37], [s * .073, .34, .37], .0105, M(12)), CIEMNY, sz=.35, me=.6); z.dodaj(walec([s * .049, .34, -.629], [s * .061, .34, -.629], .0085, M(12)), CIEMNY, 'kier', sz=.35, me=.6)
    if pel: z.dodaj(loft([os_(.158), os_(.178), os_(.192)], [.024, .0245, .020], [.031, .0325, .026], M(16), 2.2, gora=(0, .3, -1)), GRANAT, 'kier', n='korona', **lak); z.dodaj(loft([[0, .690, .118], [0, .672, .127]], [.018, .018], [.011, .011], M(10), 2.4, gora=(0, 0, 1)), GRANAT, **lak)
    # --- mostek, kierownica, owijka, klamkomanetki ---
    kb = dict(sz=.38, me=.15); z.dodaj(loft([os_(-.050), os_(-.046), os_(-.012), os_(-.003)], [.0150, .0185, .0200, .0205], [.018, .0215, .0235, .0255], M(14), 2.2, gora=(0, .3, -1)), CARBON, 'kier', **kb)
    z.dodaj(loft([[0, .921, -.410], [0, .926, -.45], KIER + [0, 0, .010], KIER + [0, 0, -.012]], [.0185, .0165, .0185, .0175], [.0175, .0145, .0155, .010], M(14), 2.8), CARBON, 'kier', **kb)
    z.dodaj(loft([KIER + [x, y, zz] for x, y, zz in [(-.118, .0005, .002), (-.090, .0003, .0015), (-.062, 0, .001), (-.035, 0, 0), (0, 0, 0), (.035, 0, 0), (.062, 0, .001), (.090, .0003, .0015), (.118, .0005, .002)]], [.0165, .0172, .0175, .0162, .0155, .0162, .0175, .0172, .0165], [.0125, .0112, .0108, .0135, .0150, .0135, .0108, .0112, .0125], M(14), 2.3), CARBON, 'kier', **kb)
    for s in (-1, 1):
        kr = [[.112, .9352, -.5132], [.150, .9355, -.5135], [.181, .9352, -.5240], [.1955, .9345, -.5480], [.1995, .9318, -.5700], [.2010, .9200, -.5880], [.2035, .8960, -.5975], [.2070, .8640, -.5880], [.2105, .8360, -.5600], [.2135, .8190, -.5200], [.2155, .8115, -.4760], [.2170, .8070, -.4330]]
        b = krzywa(np.array(kr) * [s, 1, 1], [46, 13, 8][lod]); z.dodaj(loft(b, .0158, .0158, [14, 6, 4][lod], gora=(s * .5, 1, .3)), OWIJKA, 'kier', sz=.80, n='owijka')['m'] = [14, 6, 4][lod]
        if lod == 0: z.dodaj(walec(b[-1] - [0, 0, .001], b[-1] + [0, -.0004, .006], .0162, M(14), .0135), CARBON, 'kier', sz=.4)
        # guma klamkomanetki: siodełko na dłoń, z przodu róg
        h = krzywa(np.array([[.1988, .9335, -.5560], [.2003, .9355, -.5800], [.2015, .9385, -.6080], [.2025, .9450, -.6350], [.2030, .9560, -.6560], [.2032, .9700, -.6655], [.2033, .9790, -.6680]]) * [s, 1, 1], [18, 6, 4][lod]); z.dodaj(loft(h, [.0162, .0166, .0162, .0156, .0150, .0138, .0070], [.0163, .0195, .0212, .0215, .0190, .0135, .0060], [16, 7, 5][lod], [2, 2.3, 2.5, 2.5, 2.3, 2.1, 2], gora=(0, 1, .02)), GUMA, 'kier', sz=.66, n='klamka')
        kk = 'klamkaL' if s < 0 else 'klamkaP'; v = krzywa(np.array([[.2030, .9390, -.6600], [.2042, .9200, -.6720], [.2062, .8940, -.6735], [.2090, .8660, -.6640], [.2120, .8420, -.6500], [.2135, .8330, -.6430]]) * [s, 1, 1], [12, 5, 3][lod]); z.dodaj(loft(v, [.0095, .0088, .0080, .0080, .0076, .0045], [.0060, .0045, .0036, .0034, .0032, .0020], [10, 6, 3][lod], 2.4, gora=(0, .1, 1)), CARBON, kk, sz=.3, me=.35, n='dzwignia')
        if lod == 0: z.dodaj(loft(np.array([[.2015, .9180, -.6480], [.2020, .8960, -.6520], [.2020, .8760, -.6490]]) * [s, 1, 1], [.0060, .0095, .0050], [.0022, .0020, .0014], 10, 2.6, gora=(0, .1, 1)), CARBON, kk, sz=.35, me=.3)
    if lod == 0:  # licznik na wysięgniku przed mostkiem; ekran dokłada gra
        z.dodaj(loft([KIER + [0, .006, -.012], KIER + [0, .018, -.028], KIER + [0, .0235, -.050]], [.012, .010, .014], [.004, .0035, .0035], M(8), 3), CARBON, 'kier', **kb)
        L = np.array([0, .9665, -.5820]); k = np.array([0, np.sin(.34), -np.cos(.34)]); z.dodaj(loft([L - k * .0490, L - k * .0468, L + k * .0468, L + k * .0490], [.0280, .0302, .0302, .0280], [.0045, .0062, .0062, .0045], [16, 8][lod > 0], 6), CARBON, 'kier', sz=.45, me=0., n='licznik')
    # --- sztyca i siodło ---
    z.dodaj(loft([st(.57), st(.66), st(.729)], [.0108, .0105, .0100], [.0165, .0160, .0140], M(12), 2.2, gora=(0, 0, 1)), CARBON, **kb)
    t = np.linspace(0, 1, [22, 11, 6][lod]); zz = .252 - t * .262; w = np.interp(t, [0, .06, .2, .38, .55, .75, .93, 1], [.034, .060, .0715, .060, .036, .0235, .0205, .012]); yy = np.interp(t, [0, .12, .4, .7, 1], [.997, .9965, .9895, .9900, .9855]); gr = np.interp(t, [0, .06, .3, .6, 1], [.010, .020, .026, .024, .012]); sek = [(-1, -1), (-.985, -.52), (-.93, -.16), (-.72, -.035), (-.36, .0), (-.10, -.10), (0, -.16), (.10, -.10), (.36, .0), (.72, -.035), (.93, -.16), (.985, -.52), (1, -1)] if lod < 1 else [(-1, -1), (-.93, -.16), (-.5, 0), (.5, 0), (.93, -.16), (1, -1)]
    m = len(sek); P = np.array([[a * w[i], yy[i] + b * gr[i] + (.004 * (1 - abs(a)) if lod else 0), zz[i]] for i in range(len(t)) for a, b in sek]); F = [[i * m + j, (i + 1) * m + j, (i + 1) * m + j + 1, i * m + j + 1] for i in range(len(t) - 1) for j in range(m - 1)] + [[i * m + m - 1, (i + 1) * m + m - 1, (i + 1) * m, i * m] for i in range(len(t) - 1)] + [list(range(m)), list(range(len(P) - 1, len(P) - m - 1, -1))]; z.dodaj((P, F), CARBON, sz=.5, kat=50, n='siodlo')
    if lod == 0:
        for s in (-1, 1): z.dodaj(loft(krzywa([[s * .006, .964, .020], [s * .020, .954, .07], [s * .022, .952, .15], [s * .022, .958, .195], [s * .030, .972, .230]], N(10)), .0035, .0035, M(8)), METAL, sz=.3, me=.8)
        z.dodaj(loft([st(.721) + [0, 0, -.018], st(.721) + [0, 0, .020]], [.026, .026], [.009, .009], M(10), 3), CIEMNY, sz=.4, me=.5)
    # --- koła ---
    for sr, ko, tyl in ((PRZ, 'przod', 0), (TYL, 'tyl', 1)):
        seg = [72, 28, 18][lod]; f = np.linspace(0, np.pi * 2, [11, 5, 3][lod], endpoint=False) + (.0 if lod < 2 else np.pi / 2); z.dodaj(obrot(np.c_[.0138 * np.cos(f), .3262 + .0138 * np.sin(f)], sr, seg, True), GUMA, ko, sz=.82, kat=60, n='opona')
        pr = [(-.0105, .3165), (-.0132, .3130), (-.0140, .3010), (-.0118, .2850), (-.0065, .2755), (0, .2735), (.0065, .2755), (.0118, .2850), (.0140, .3010), (.0132, .3130), (.0105, .3165)] if lod == 0 else [(-.0125, .3165), (-.0138, .300), (0, .2735), (.0138, .300), (.0125, .3165)] if lod == 1 else [(-.0135, .3165), (0, .2735), (.0135, .3165)]; z.dodaj(obrot(pr, sr, seg), c3(.020, .020, .023), ko, sz=.30, me=.2, kat=50, n='obrecz')
        if lod == 2: continue
        hp = [(-.048, .008), (-.040, .010), (-.036, .024), (-.031, .024), (-.027, .013), (.015, .013), (.019, .022), (.023, .022), (.028, .011), (.048, .008)] if not tyl else [(-.055, .009), (-.042, .011), (-.037, .026), (-.031, .026), (-.027, .016), (.004, .016), (.008, .025), (.013, .025), (.018, .017), (.055, .010)]; z.dodaj(obrot(hp if lod == 0 else [hp[0], hp[2], hp[6], hp[-1]], sr, [20, 8][lod]), CIEMNY, ko, sz=.3, me=.7, n='piasta')
        ns = [24, 14][lod]; a, h, k = [], [], 0; gr1, gr2 = (.0011, .0019) if lod == 0 else (.0016, .0026)
        for i in range(ns):
            st_ = -1 if i % 2 else 1; kat = i / ns * 2 * np.pi; sk = (.55 if (i // 2) % 2 else -.55) * (1 if tyl or st_ < 0 else 0); r0 = np.array([np.sin(kat + sk), np.cos(kat + sk)]) * .0225; r1 = np.array([np.sin(kat), np.cos(kat)]) * .276; x0 = (-.0335 if st_ < 0 else (.0105 if tyl else .021)); A = sr + [x0, *r0]; B = sr + [0, *r1]; t_ = jd(B - A); n1 = jd(np.cross(t_, [1, 0, 0])); n2 = np.cross(t_, n1)
            P = np.array([A + n1 * gr2, A + n2 * gr1, A - n1 * gr2, A - n2 * gr1, B + n1 * gr2, B + n2 * gr1, B - n1 * gr2, B - n2 * gr1]); a.append(P); h += [[k + j, k + (j + 1) % 4, k + 4 + (j + 1) % 4, k + 4 + j] for j in range(4)]; k += 8
        z.dodaj((np.concatenate(a), h), c3(.05, .05, .055), ko, sz=.35, me=.5, kat=80, n='szprychy')
        # tarcza hamulca z lewej, zacisk na ramie i widelcu
        R = .070 if tyl else .080; sg = [36, 16][lod]; z.dodaj(obrot([(-.0009, R - .014), (.0009, R - .014), (.0009, R), (-.0009, R)], sr + [-.0425, 0, 0], sg, True), SREBRO, ko, sz=.25, me=.9, n='tarcza')
        if lod == 0:
            for i in range(6): u = i / 6 * 2 * np.pi; z.dodaj(loft([sr + [-.0425, np.sin(u) * .012, np.cos(u) * .012], sr + [-.0425, np.sin(u + .35) * (R - .012), np.cos(u + .35) * (R - .012)]], [.0012, .0012], [.0055, .0035], 6, 3, gora=(0, np.cos(u), -np.sin(u))), CIEMNY, ko, sz=.35, me=.7)
        if tyl: z.dodaj(loft([[-.0455, .330, .300], [-.0485, .3445, .322], [-.050, .3580, .3420]], [.010, .0125, .010], [.013, .0165, .013], M(10), 3.2), CARBON, sz=.35, me=.2, n='zacisk')
        else: z.dodaj(loft([[-.0445, .4390, -.5530], [-.0460, .4180, -.5640], [-.0475, .3960, -.5760]], [.010, .0125, .010], [.0125, .0165, .0125], M(10), 3.2, gora=(0, 0, 1)), CARBON, 'kier', sz=.35, me=.2, n='zacisk')
    # --- napęd ---
    X = .0445
    def zebatka(x, r, r0, zeb, gr=.0012): # pierścień z zębami
        n = zeb * 2 if lod == 0 else [0, 22, 14][lod]; f = np.arange(n) / n * 2 * np.pi; R = r + np.where(np.arange(n) % 2, .0022, -.0022) if lod == 0 else np.full(n, r); P = np.array([[x + sx * gr, BB[1] + rr * np.sin(a), BB[2] + rr * np.cos(a)] for a, r1 in zip(f, R) for sx, rr in ((-1, r0), (-1, r1), (1, r1), (1, r0))]); return P, [[i * 4 + j, i * 4 + (j + 1) % 4, ((i + 1) % n) * 4 + (j + 1) % 4, ((i + 1) % n) * 4 + j] for i in range(n) for j in range(4)]
    z.dodaj(zebatka(X, .1055, .086 if pel else .03, 52), c3(.10, .10, .11), 'korba', sz=.3, me=.75, kat=30, n='tarczak')
    if pel:
        if lod == 0: z.dodaj(zebatka(X - .0075, .0790, .066, 39), METAL, 'korba', sz=.35, me=.8, kat=30)
        for i in range(4): u = np.radians([20, 70, 200, 250][i]) + np.pi / 2; z.dodaj(loft([BB + [X + .005, np.sin(u) * .015, np.cos(u) * .015], BB + [X + .004, np.sin(u) * .055, np.cos(u) * .055], BB + [X + .001, np.sin(u) * .092, np.cos(u) * .092]], [.0055, .0045, .0025], [.0125, .0085, .0065], M(8), 3, gora=(0, np.cos(u), -np.sin(u))), CARBON, 'korba', sz=.28, me=.3)
        ks = [(.0175, .031), (.0175, .0605), (.0215, .0605), (.0215, .0535), (.0252, .0535), (.0252, .0465), (.0290, .0465), (.0290, .0395), (.0325, .0395), (.0325, .0330), (.0360, .0330), (.0360, .0270), (.0400, .0270), (.0400, .0215), (.0425, .0215), (.0425, .009)] if lod == 0 else [(.0175, .0605), (.0415, .023), (.0415, .009)]; z.dodaj(obrot(ks, TYL, [36, 14][lod]), METAL * .8, 'tyl', sz=.32, me=.85, kat=30, n='kaseta')
    # korby: prawa (s=1) do przodu, lewa do tyłu, tak ustawia je kąt 0
    for s in (-1, 1):
        e = BB + [s * .0705, 0, -s * KOR]; z.dodaj(loft([BB + [s * .058, 0, s * .012], BB + [s * .061, 0, -s * .02], BB + [s * .0665, 0, -s * .09], e, e + [0, 0, -s * .011]], [.0085, .0088, .0070, .0066, .0040], [.0165, .0165, .0125, .0120, .0085], M(12), 3), CARBON, 'korba', sz=.26, me=.3, n='korba'); pd = 'pedalP' if s > 0 else 'pedalL'
        if lod == 0: z.dodaj(walec(e + [s * .004, 0, 0], e + [s * .030, 0, 0], .0065, M(10)), METAL, pd, sz=.3, me=.85)
        z.dodaj(loft([e + [s * .0565, .001, .036], e + [s * .0565, .001, .010], e + [s * .0565, .001, -.028], e + [s * .0565, .003, -.047]], [.024, .031, .029, .017], [.0055, .0080, .0070, .0045], M(10), 3, gora=(0, 1, 0)), CIEMNY * .6, pd, sz=.45, me=.2, n='pedal')
    if pel:
        # przerzutka i łańcuch
        k1, k2 = np.array([.034, .2650, .3800]), np.array([.032, .2080, .3560]); rk = .0165
        for k in (k1, k2): z.dodaj(obrot([(-.0035, .004), (-.0035, rk), (.0035, rk), (.0035, .004)], k, M(14)), CIEMNY, sz=.4, me=.4)
        for x in (-.0065, .0065): z.dodaj(loft([k1 + [x, .013, .004], (k1 + k2) / 2 + [x, 0, 0], k2 + [x, -.012, -.004]], [.0012, .0012, .0012], [.0125, .010, .0125], M(8), 2.4, gora=(0, -.3, 1)), CARBON, sz=.3, me=.4)
        z.dodaj(loft([[.060, .330, .3760], [.058, .306, .3930], [.050, .282, .3900], [.042, .265, .3800]], [.0095, .0125, .0125, .009], [.013, .0165, .0165, .012], M(10), 2.8, gora=(0, 0, 1)), CARBON, sz=.3, me=.3, n='przerzutka')
        cg = lambda pts: z.dodaj(loft(pts, .0042, .0030, 4 if lod else 6, 3, gora=(1, 0, 0)), METAL * .75, sz=.38, me=.8, kat=30, n='lancuch'); rz, rt = .1055, .0395; zz_ = np.array([X, 0, 0]); cg([BB + [X, rz, -.004], [.0365, .34 + rt, .365]]); cg([BB + [X, -rz, .004], [.0345, .2090, .3400]]); cg([k2 + [0, 0, .0165], k1 + [0, 0, -.0165]]); cg([k1 + [0, .004, .0165], [.0345, .331, .3700 + rt]])
        for sr, r, x, a0, a1 in ((BB, rz, X, np.pi / 2, np.pi * 1.5), (TYL, rt, .036, -.2, np.pi / 2)): # łańcuch na zębatkach
            u = np.linspace(a0, a1, N(16) + 1); cg([[x, sr[1] + r * np.sin(a), sr[2] + r * np.cos(a)] for a in u])
        if lod == 0: z.dodaj(loft([[.034, .392, -.010], [.040, .388, -.028], [.0425, .372, -.075]], [.004, .0035, .002], [.017, .013, .008], 10, 3), CARBON, sz=.35, me=.3)
        # bidony i koszyki
        dk = jd(np.array([0, .333, -.278])); dn = jd(np.array([0, .278, .333]))
        for a, k, n_ in ((np.array([0, .405, -.1545]) + dn * .0665, dk, dn), (st(.095) + np.array([0, .284, -.959]) * .0665, np.array([0, .959, .284]), np.array([0, .284, -.959]))):
            P, F, h = butelka(a, k, M(20), 0); kol = np.where((h > .160)[:, None], ROZ, np.where(((h > .035) & (h < .100))[:, None], BIALY, BIALY)); z.dodaj((P, F), kol, sz=.42, kat=35, n='bidon')
            if lod: continue
            for s in (-1, 1): pth = [a - n_ * .0385 + k * .010 + [s * .010, 0, 0], a + [s * .0375, 0, 0] - k * .002 + n_ * .004, a + n_ * .020 + [s * .0325, 0, 0] + k * .045, a + n_ * .012 + [s * .0365, 0, 0] + k * .088, a - n_ * .030 + [s * .026, 0, 0] + k * .112, a - n_ * .0385 + k * .105 + [s * .008, 0, 0]]; z.dodaj(loft(krzywa(pth, N(14)), .0032, .0032, [8, 4][lod]), CARBON, sz=.3, me=.2, n='koszyk')
            z.dodaj(loft([a - n_ * .040 + k * .004, a - n_ * .040 + k * .118], [.011, .010], [.004, .004], [8, 4][lod], 3, gora=n_), CARBON, sz=.35, me=.2)
    return z.l
def siatka(l):
    P, F, C, k = [], [], [], 0
    for c in l: P.append(c['P']); C.append(c['kol']); F += [[i + k for i in f] for f in c['F']]; k += len(c['P'])
    return np.concatenate(P), F, np.concatenate(C)
def trojkaty(F): return [[f[0], f[i], f[i + 1]] for f in F for i in range(1, len(f) - 1)]
if __name__ == '__main__':
    import os; D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    for lod in (0, 1, 2):
        l = rower(lod); P, F, C = siatka(l); T = np.array(trojkaty(F)); print('lod', lod, 'trójkątów', len(T)); np.savez(D + f'/build/szosa/rower{lod}.npz', P=P, F=T, C=np.sqrt(C))
