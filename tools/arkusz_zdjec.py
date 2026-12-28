# Zdjęcia obok siebie: .venv/bin/python tools/arkusz_zdjec.py wynik.jpg kolumny szerokość plik plik ...
import sys
from PIL import Image
o,kol,w,*f=sys.argv[1:]; kol=int(kol); w=int(w); ims=[Image.open(x) for x in f]; ims=[i.resize((w,int(i.height*w/i.width))) for i in ims]; H=[max(i.height for i in ims[r:r+kol]) for r in range(0,len(ims),kol)]; S=Image.new('RGB',(kol*w+4*(kol-1),sum(H)+4*(len(H)-1)),'white'); y=0
for r,h in enumerate(H):
    for c,i in enumerate(ims[r*kol:r*kol+kol]): S.paste(i,(c*(w+4),y))
    y+=h+4
S.save(o,quality=90)
