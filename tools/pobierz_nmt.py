# Numeryczny model terenu (NMT) i pokrycia (NMPT) co 1 m z GUGiK, układ PL-1992 (EPSG:2180). Kafle 1000x1000 m do dane/gugik/.
import math, sys, os, subprocess, concurrent.futures as cf
def pl92(lat, lon):
    a, f = 6378137.0, 1/298.257222101; e2 = f*(2-f); k0 = .9993; p, l = math.radians(lat), math.radians(lon-19); ep = e2/(1-e2); N = a/math.sqrt(1-e2*math.sin(p)**2); T = math.tan(p)**2; C = ep*math.cos(p)**2; A = l*math.cos(p)
    M = a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    E = k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+500000; Nn = k0*(M+N*math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720))-5300000; return E, Nn
if __name__ == '__main__':
    la0, lo0, la1, lo1 = map(float, sys.argv[1:5]); K = [pl92(a, o) for a in (la0, la1) for o in (lo0, lo1)]; e0, e1 = min(k[0] for k in K), max(k[0] for k in K); n0, n1 = min(k[1] for k in K), max(k[1] for k in K); D = 1000; os.makedirs('dane/gugik', exist_ok=True)
    U = {'nmt': ('NMT/GRID1/WCS/DigitalTerrainModelFormatTIFF', 'DTM_PL-KRON86-NH_TIFF', 'image/tiff', 'tif'), 'nmpt': ('NMPT/GRID1/WCS/DigitalSurfaceModel', 'DSM_PL-KRON86-NH', 'image/x-aaigrid', 'asc')}; Z = []
    for t in sys.argv[5:] or U:
        for e in range(int(e0//D)*D, int(e1)+1, D):
            for n in range(int(n0//D)*D, int(n1)+1, D): Z.append((t, e, n))
    def we(z):
        t, e, n = z; s, c, fm, r = U[t]; f = f'dane/gugik/{t}-{e}-{n}.{r}'
        if os.path.exists(f) and os.path.getsize(f) > 9999: return z, 'jest', os.path.getsize(f)
        u = f'https://mapy.geoportal.gov.pl/wss/service/PZGIK/{s}?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID={c}&FORMAT={fm}&SUBSET=x({e},{e+D})&SUBSET=y({n},{n+D})&SCALESIZE=x({D}),y({D})&SUBSETTINGCRS=http://www.opengis.net/def/crs/EPSG/0/2180'
        for p in range(3):
            r_ = subprocess.run(['curl', '-sS', '-g', '-m', '110', '-A', 'terrain-fetch/1.0', u], capture_output=True); b = r_.stdout if r_.returncode == 0 else r_.stderr # curl: serwer GUGiK nie wysyła pełnego łańcucha certyfikatów
            if len(b) > 9999: break
        if len(b) < 9999: return z, b[:300], 0
        open(f, 'wb').write(b); return z, 'ok', len(b)
    if os.environ.get('SPIS'): print(len(Z), Z[:3], [round(v) for v in (e0, e1, n0, n1)]); sys.exit()
    with cf.ThreadPoolExecutor(4) as ex:
        for r in ex.map(we, Z[:int(os.environ.get('ILE', 999))]): print(*r)
