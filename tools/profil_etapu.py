# Profil etapu na ekran startowy: .venv/bin/python tools/profil_etapu.py wypisuje ścieżkę do #etap w src/index.html (pierwszy path to ta sama ścieżka zamknięta dołem)
# Profil całego etapu do planszy i ekranu startowego: ścieżka SVG 1680x240 (1 km = 10 jednostek). Prawdziwe wysokości przełęczy i miejscowości, etap wymyślony.
import math, random
P=[(0,1225),(5,1410),(13,1734),(19,2180),(26,2621),(31,2130),(36,1690),(43,1258),(52,1010),(62,690),(67,820),(71.5,1066),(76,1390),(80,1640),(84,1852),(88,1430),(92,900),(96,560),(104,441),(112,560),(120,700),(129,930),(136,1080),(142,1225),(148,1560),(153,1930),(158,2320),(163.6,2757),(165.5,2580),(168,2387)]
random.seed(7); y=lambda m:round(236-(m-300)/2500*226,1); L=[]
for (a,h),(b,g) in zip(P,P[1:]):
    n=max(2,int((b-a)/1.6))
    for i in range(n):
        f=i/n; L.append((a+(b-a)*f, h+(g-h)*f+(random.uniform(-16,16) if 0<i else 0)))
L.append(P[-1]); s='M'+' L'.join(f'{x*10:.0f},{y(h)}' for x,h in L); print(s)
