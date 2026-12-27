# Szerokość i długość (WGS84) → UTM 32N (EPSG:25832), dokładność lepsza niż centymetr. Bez dodatkowych bibliotek.
import numpy as np
def utm32(lat, lon):
    a, f, k0, l0 = 6378137., 1/298.257222101, .9996, np.radians(9.); n = f/(2-f); e = np.sqrt(f*(2-f)); la, lo = np.radians(np.asarray(lat, float)), np.radians(np.asarray(lon, float))
    A = a/(1+n)*(1+n**2/4+n**4/64); al = [n/2-2*n**2/3+5*n**3/16, 13*n**2/48-3*n**3/5, 61*n**3/240]
    t = np.sinh(np.arctanh(np.sin(la))-e*np.arctanh(e*np.sin(la))); xi = np.arctan2(t, np.cos(lo-l0)); et = np.arctanh(np.sin(lo-l0)/np.sqrt(1+t*t))
    E = et+sum(c*np.cos(2*j*xi)*np.sinh(2*j*et) for j, c in enumerate(al, 1)); N = xi+sum(c*np.sin(2*j*xi)*np.cosh(2*j*et) for j, c in enumerate(al, 1))
    return 500000+k0*A*E, k0*A*N
