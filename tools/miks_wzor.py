# Miks porównany z prawdziwą relacją: głośność mowy i tła, proporcja w 1-4 kHz, szerokość, widmo oktawami względem 1 kHz.
# .venv/bin/python tools/miks_wzor.py dane/wzor/*.mp3 build/dzwiek/tv-dlug*.wav   (plik@od-do = wycinek w sekundach)
import subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
FS=48000
def wczytaj(f,t0=0,t=600):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(t0),'-t',str(t),'-i',f,'-ac','2','-ar',str(FS),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).T
KW=np.array([[1.53512485958697,-2.69169618940638,1.19839281085285,1,-1.69065929318241,.73248077421585],[1,-2,1,1,-1.99004745483398,.99007225036621]])
BP=butter(4,[1000,4000],'band',fs=FS,output='sos')
PAS=[63,125,250,500,1000,2000,4000,8000]
def ram(x,n=4800): m=x.shape[-1]//n; return (x[...,:m*n].reshape(*x.shape[:-1],m,n)**2).mean(-1)
def db(x): return 10*np.log10(np.maximum(x,1e-12))
def opis(f,t0=0,t=600):
    x=wczytaj(f,t0,t); k=ram(sosfilt(KW,x)).sum(0); b=ram(sosfilt(BP,x)).sum(0); L=-.691+db(k)
    ok=L>-55; q=np.percentile(L[ok],[5,10,25,50,75,90,95]); B=db(b)[ok]; qb=np.percentile(B,[10,90])
    gl=L>=np.percentile(L[ok],80); ci=(L<=np.percentile(L[ok],12))&ok
    mid=(x[0]+x[1])/2; side=(x[0]-x[1])/2; sm=db(ram(side).mean())-db(ram(mid).mean())
    W=[]
    for c in PAS:
        s=butter(3,[c/2**.5,min(c*2**.5,23000)],'band',fs=FS,output='sos'); e=ram(sosfilt(s,x)).sum(0); W.append((db(e[gl].mean()),db(e[ci].mean())))
    W=np.array(W); W1=W[:,0]-W[4,0]; W2=W[:,1]-W[4,1]
    print(f"{f.split('/')[-1][:26]:26} mowa(90%) {q[5]:6.1f}  tlo(10%) {q[1]:6.1f}  roznica {q[5]-q[1]:4.1f}  w 1-4k {qb[1]-qb[0]:4.1f}  bok/srodek {sm:5.1f}")
    k2=ram(sosfilt(KW,x),2400).sum(0); L2=-.691+db(k2); ok2=L2>-55; M=ram(mid,2400); Sd=ram(side,2400); pz=(L2<=np.percentile(L2[ok2],15))&ok2; mw=L2>=np.percentile(L2[ok2],70); sp=L2[ok2&(L2>np.percentile(L2[ok2],90)-15)]
    print(f"    program {-.691+db(k2[ok2].mean()):6.1f}  bok/srodek w pauzach {db(Sd[pz].mean())-db(M[pz].mean()):6.1f}, w mowie {db(Sd[mw].mean())-db(M[mw].mean()):6.1f}  rozrzut mowy P95-P50 {np.percentile(sp,95)-np.percentile(sp,50):4.1f}  szczyt {20*np.log10(abs(x).max()):5.1f}")
    print('    widmo mowy ', ' '.join(f'{c}:{v:+.0f}' for c,v in zip(PAS,W1))); print('    widmo tla  ', ' '.join(f'{c}:{v:+.0f}' for c,v in zip(PAS,W2)))
for a in sys.argv[1:]:
    p=a.split('@'); 
    if len(p)>1: t=p[1].split('-'); opis(p[0],float(t[0]),float(t[1])-float(t[0]))
    else: opis(p[0])
