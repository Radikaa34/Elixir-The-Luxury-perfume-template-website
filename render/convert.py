from PIL import Image
import glob,os
HERE=os.path.dirname(os.path.abspath(__file__))
D=os.path.join(HERE,'..','src','assets','images','')
for f in glob.glob(os.path.join(HERE,'out','*.png')):
    n=os.path.basename(f)[:-4]
    try: i=Image.open(f); i.load()
    except Exception: continue
    if n.startswith('bottle-'):
        i=i.convert('RGBA'); b=i.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox()
        i=i.crop(b); w,h=i.size; c=Image.new('RGBA',(max(w,int(h*2/3))+8,h+16),(0,0,0,0)); c.paste(i,((c.width-w)//2,8)); c.save(D+n+'.webp',quality=90,method=6)
    else: i.convert('RGB').save(D+n+'.jpg',quality=86,optimize=True,progressive=True)
