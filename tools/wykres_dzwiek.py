# Wykresy z warstw zapisanych przez tools/test_dzwiek.mjs (WARSTWY=mijani,tlo … graj mijanie calosc).
# .venv/bin/python tools/wykres_dzwiek.py mijanie ZNAK   → tabela mijania i build/dzwiek/wykres-mijanie-ZNAK.png
# .venv/bin/python tools/wykres_dzwiek.py krzywe NAZWA ZNAK okno[,okno]  → głośność warstw w czasie z NAZWA-ZNAK.miary.json
import sys, json, os, numpy as np, scipy.io.wavfile as wf, scipy.signal as sg
from PIL import Image, ImageDraw
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../build/dzwiek/'); db = lambda x: 10 * np.log10(np.asarray(x) + 1e-12)
def wykres(d, X, Y, W, H, x0, x1, y0, y1, serie, tytul, siatka, pion=()):
    fx = lambda t: X + (t - x0) / (x1 - x0) * W; fy = lambda v: Y + H - (min(max(v, y0), y1) - y0) / (y1 - y0) * H
    d.rectangle((X, Y, X + W, Y + H), outline='#999'); d.text((X, Y - 15), tytul, fill='black')
    for g in siatka: d.line((X, fy(g), X + W, fy(g)), fill='#ddd'); d.text((X - 34, fy(g) - 6), f'{g:g}', fill='#555')
    for t, n in pion: d.line((fx(t), Y, fx(t), Y + H), fill='#e8a0a0'); d.text((fx(t) + 2, Y + 2), n, fill='#a33')
    for t in range(int(np.ceil(x0 / 5) * 5), int(x1) + 1, 5): d.text((fx(t) - 6, Y + H + 2), str(t), fill='#555')
    for (T, V, kol, naz), k in zip(serie, range(9)):
        P = [(fx(t), fy(v)) if np.isfinite(v) else None for t, v in zip(T, V)]
        for a, b in zip(P, P[1:]):
            if a and b: d.line((*a, *b), fill=kol, width=2)
        d.text((X + W - 330 + 110 * (k % 3), Y - 15 - 12 * (k // 3)), naz, fill=kol)
if sys.argv[1] == 'mija': # prawdziwe mijania: NAZWA ZNAK mija1,mija2 (chwila mijania w 5. sekundzie okna)
    _, _, naz, zn, okna = sys.argv; pas = lambda x, a, b: sg.sosfilt(sg.butter(4, [a, b], 'bandpass', fs=hz, output='sos'), x, axis=0)
    print('warstwa mijania minus reszta tła (dB): 3-1,2 s przed / ±0,25 s / 1,2-3 s po')
    for o in okna.split(','):
        hz, m = wf.read(O + f'{naz}-{o}-{zn}.mijani.wav'); _, c = wf.read(O + f'{naz}-{o}-{zn}.tlo.wav'); m = m / 32768; c = c / 32768; n = min(len(m), len(c)); m, c = m[:n], c[:n]; k = hz // 4; r = c.copy() # radio ścisza tło: ile warstwy naprawdę zostało, liczone co 0,25 s
        for i in range(0, n, k): g = min(1, max(0, (c[i:i + k] * m[i:i + k]).sum() / ((m[i:i + k] ** 2).sum() + 1e-9))); m[i:i + k] *= g; r[i:i + k] -= m[i:i + k]
        w = lambda x, a, b: (x[int((5 + a) * hz):int((5 + b) * hz)] ** 2).mean(); Q = [(-3, -1.2), (-.25, .25), (1.2, 3)]
        e = (m[int(4.75 * hz):int(5.25 * hz)] ** 2).mean(0); print(o, ' | '.join(f"{p}: " + ' / '.join(f'{db(w(pas(m, *f), *q)) - db(w(pas(r, *f), *q)):+.1f}' for q in Q) for p, f in [('2-6 kHz', (2000, 6000)), ('80-400 Hz', (80, 400)), ('całość', (60, 14000))]), '| panorama w chwili', f'{(e[1] - e[0]) / (e.sum() + 1e-12):+.2f}')
    sys.exit()
if sys.argv[1] == 'mijanie':
    zn = sys.argv[2]; hz, m = wf.read(O + f'mijanie-calosc-{zn}.mijani.wav'); _, c = wf.read(O + f'mijanie-calosc-{zn}.tlo.wav'); m = m / 32768; c = c / 32768; n = min(len(m), len(c)); m, c = m[:n], c[:n]; r = c - m # warstwa mijania i cała reszta tła
    Q = json.load(open(O + 'mijanie.json')); od = Q['okna']['calosc'][0]; k = int(hz * .05); N = n // k; T = od + (np.arange(N) + .5) * .05
    pas = lambda x, a, b: sg.sosfilt(sg.butter(4, [a, b], 'bandpass', fs=hz, output='sos'), x, axis=0); moc = lambda x: (x[:N * k] ** 2).reshape(N, k, 2).mean(1)
    G = {}
    for naz, a, b in [('2-6 kHz', 2000, 6000), ('80-400 Hz', 80, 400), ('całość', 60, 14000)]: G[naz] = (moc(pas(m, a, b)), moc(pas(r, a, b)))
    E = G['całość'][0]; pan = np.where(E.sum(1) > 3e-7, (E[:, 1] - E[:, 0]) / (E.sum(1) + 1e-12), np.nan)
    # wysokość: jak często cykają zapadki najbliższego kolarza (obwiednia pasma 2-6 kHz), odniesione do jego własnej prędkości; zostaje sam Doppler
    B0 = [(t, a[0]['kol'][0]) for t, nz, a in Q['log'] if nz == 'slyszy' and a[0]['kol']]; tB = np.array([t for t, _ in B0]); env = np.abs(sg.hilbert(pas(m, 2000, 6000).sum(1))); env = sg.sosfilt(sg.butter(2, 60, 'highpass', fs=hz, output='sos'), env); wy = []
    for t in T:
        i = int((t - od) * hz); a = env[max(0, i - 9600):i + 9600]; q = B0[np.argmin(abs(tB - t))]
        if len(a) < 19000 or t > 46 or abs(q[0] - t) > .05 or q[1][3] > 9: wy.append(np.nan); continue
        f3 = 18 * q[1][4] / 2.1; S = np.abs(np.fft.rfft(a * np.hanning(len(a)), 524288)); f = np.fft.rfftfreq(524288, 1 / hz); w = (f > f3 * .955) & (f < f3 * 1.045); j = np.argmax(S[w]); wy.append(1200 * np.log2(f[w][j] / f3) if S[w][j] > 4 * np.median(S[(f > f3 * .7) & (f < f3 * 1.3)]) else np.nan)
    wy = np.array(wy); zd = [(t0, f"{'+' if dv > 0 else ''}{dv} m/s {'lewa' if b < 0 else 'prawa'} {abs(b)} m") for t0, dv, b, _ in Q['zdarzenia']]
    print('mijanie: poziom warstwy mijania MINUS reszta dźwięków (dB), przed (3-1,2 s), w chwili (±0,25 s), po (1,2-3 s); panorama -1 lewa … 1 prawa; wysokość w centach')
    for t0, naz in zd:
        w = [(T > t0 + a) & (T < t0 + b) for a, b in [(-3, -1.2), (-.25, .25), (1.2, 3)]]; o = [f"{p}: " + ' / '.join(f'{db(A[x].sum()) - db(B[x].sum()):+.1f}' for x in w) for p, (A, B) in G.items()]
        c0 = [db((G['całość'][0] + G['całość'][1])[x].sum(1).mean()) for x in w]; med = lambda q, x: np.nanmedian(q[x]) if np.isfinite(q[x]).any() else float('nan')
        print(f'{t0:>3} s {naz:<24}', ' | '.join(o), '| całość dB', ' / '.join(f'{x:.1f}' for x in c0), '| panorama', ' / '.join(f'{med(pan, x):+.2f}' for x in w), '| centy', ' / '.join(f'{med(wy, x):+.0f}' for x in w))
    im = Image.new('RGB', (1500, 1130), 'white'); d = ImageDraw.Draw(im); x1 = T[-1]; pn = zd + [(34, 'na kole'), (39.5, 'wyjście z koła'), (46.3, 'hamuje ten z przodu'), (46.9, ''), (54, 'pod górę')]
    for q, (naz, (A, B)) in enumerate(list(G.items())): wykres(d, 60, 40 + q * 225, 1420, 175, od, x1, -75, -10, [(T, db(A.mean(1)), '#c0392b', 'mijani'), (T, db(B.mean(1)), '#2c5f9e', 'reszta')], 'poziom ' + naz + ' (dB)', [-70, -60, -50, -40, -30, -20], pn)
    wykres(d, 60, 715, 1420, 170, od, x1, -1, 1, [(T, pan, '#1b7f4b', 'zmierzona')], 'panorama warstwy mijania (-1 lewa, 1 prawa)', [-1, -.5, 0, .5, 1], pn)
    te = [[], []]
    for t, nz, a in Q['log']:
        if nz == 'slyszy' and a[0]['kol'] and od < t < 46: vr = a[0]['kol'][0][9]; te[0].append(t); te[1].append(1200 * np.log2(1 - vr * (1 + 1 / (1 + (vr / 6) ** 2)) / 343))
    wykres(d, 60, 940, 1420, 160, od, x1, -100, 100, [(te[0], te[1], '#bbbbbb', 'z danych'), (T, wy, '#7d3c98', 'zmierzona')], 'wysokość terkotu najbliższego kolarza względem jego prędkości (centy, sam Doppler)', [-100, -50, 0, 50, 100], pn); im.save(O + f'wykres-mijanie-{zn}.png')
else:
    _, _, naz, zn, okna = sys.argv; J = json.load(open(O + f'{naz}-{zn}.miary.json')); okna = okna.split(','); im = Image.new('RGB', (1500, 60 + 270 * len(okna)), 'white'); d = ImageDraw.Draw(im); K = [('suma', 'black'), ('peleton', '#c0392b'), ('mijani', '#e67e22'), ('oddech', '#2c5f9e'), ('serce', '#8e44ad'), ('tlum', '#1b7f4b'), ('odbicie', '#7f8c8d'), ('miejsce', '#16a085')]
    for i, o in enumerate(okna):
        C = J[o]['krzywe']; s = [(np.arange(len(C[k])) * .1, np.convolve(C[k], np.ones(4) / 4, 'same'), kol, k) for k, kol in K if k in C]; wykres(d, 60, 50 + i * 270, 1420, 210, 0, len(C['suma']) * .1, -60, -10, s, o, [-50, -40, -30, -20])
    im.save(O + f'wykres-{naz}-{zn}.png')
