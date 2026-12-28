import sys; from PIL import Image, ImageDraw   # plansza.py wyj kolumny szer plik...
o,k,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); P=[Image.open('build/obraz/'+f+'.jpg') for f in sys.argv[4:]]; h=w*720//1280; c=Image.new('RGB',(k*w,((len(P)+k-1)//k)*h))
for i,p in enumerate(P): c.paste(p.resize((w,h),Image.LANCZOS),(i%k*w,i//k*h)); ImageDraw.Draw(c).text((i%k*w+6,i//k*h+4),sys.argv[4+i],fill=(255,0,0))
c.save(f'build/obraz/{o}.jpg',quality=88)
