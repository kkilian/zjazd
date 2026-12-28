# Pomiary Prowincji Bolzano dla Stelvio: teren i powierzchnia z lidaru co 2,5 m (CC0), ortofoto 2023 co 0,2 m (CC BY 4.0). Układ UTM 32N. Kafle do dane/bolzano/.
# Modelu 0,5 m na przełęczy nie ma: obejmuje tylko tereny zabudowane (sprawdzone 27.12.2026).
import os, sys, subprocess, concurrent.futures as cf
D = os.path.expanduser('~/zjazd/dane/bolzano/'); os.makedirs(D, exist_ok=True)
E0, E1, N0, N1 = 610545, 614545, 5152600, 5156600                 # 4 x 4 km wokół ściany agrafek; na zachód od E0 jest już Lombardia
WCS = 'https://geoservices9.civis.bz.it/geoserver/p_bz-Elevation/ows?service=WCS&version=2.0.1&request=GetCoverage&coverageId=p_bz-Elevation__%s&format=image/tiff&subset=E(%d,%d)&subset=N(%d,%d)'
WMS = 'https://geoservices.buergernetz.bz.it/mapproxy/service?service=WMS&version=1.3.0&request=GetMap&layers=p_bz-Orthoimagery:Aerial-2023-RGB&styles=&crs=EPSG:25832&bbox=%d,%d,%d,%d&width=2000&height=2000&format=image/jpeg'
def we(z):
    f, u = z
    if os.path.exists(D+f) and os.path.getsize(D+f) > 9999: return f, 'jest'
    for p in range(3):
        r = subprocess.run(['curl', '-sS', '-g', '-m', '100', '-A', 'terrain-fetch/1.0', u], capture_output=True); b = r.stdout
        if r.returncode == 0 and len(b) > 9999 and b[:5] != b'<?xml': open(D+f, 'wb').write(b); return f, len(b)
    return f, 'BŁĄD', (r.stderr or b)[:200]
Z = [(f'{k}.tif', WCS % (w, E0, E1, N0, N1)) for k, w in (('dtm', 'DigitalTerrainModel-2.5m'), ('dsm', 'DigitalElevationModel-2.5m'))]
if __name__ == '__main__':
    for e in range(610800, 614400, 400):
        for n in range(5153600, 5155600, 400): Z.append((f'orto-{e}-{n}.jpg', WMS % (e, n, e+400, n+400)))
    # szeroko: Ortler, dolina Trafoi i zbocza naprzeciwko (wysokości co 10 m, zdjęcie co 5 m)
    Z.append(('dtm10.tif', WCS % ('DigitalTerrainModel-2.5m', 610545, 619545, 5147600, 5158600)+'&scaleFactor=0.25'))
    for e in range(610545, 619545, 3000):
        for n in range(5147600, 5158600, 2750): Z.append((f'szer-{e}-{n}.jpg', WMS.replace('width=2000&height=2000', 'width=600&height=550') % (e, n, e+3000, n+2750)))
    if os.environ.get('TRASA') == 'ucieczka': # zbocza widoczne ze śmigłowca: zdjęcie co 1 m, 6 x 8 km
        for e in range(610545, 616545, 2000):
            for n in range(5150600, 5158600, 2000): Z.append((f'sred-{e}-{n}.jpg', WMS % (e, n, e+2000, n+2000)))
    if os.environ.get('SPIS'): print(len(Z)); sys.exit()
    with cf.ThreadPoolExecutor(5) as ex: r = list(ex.map(we, Z))
    print(len(r), 'plików, błędy:', [q for q in r if q[1] == 'BŁĄD'])
