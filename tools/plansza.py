# plansza.py wyjscie.jpg kolumny bok plik...   -> podpisana plansza podglądów
import sys, os
from PIL import Image, ImageDraw
out, kol, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
W = Image.new('RGB', (kol*b, -(-len(fs)//kol)*b), (70, 70, 70)); d = ImageDraw.Draw(W)
for i, f in enumerate(fs):
    try: im = Image.open(f).convert('RGBA')
    except Exception: continue
    im.thumbnail((b, b)); x, y = i % kol*b, i//kol*b; W.paste(im, (x, y), im); d.text((x+4, y+b-14), os.path.basename(f)[:-4][:34], fill=(255, 240, 90))
W.save(out, quality=88)
