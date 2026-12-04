import sys, math, time
import os
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
from lib import *
from mathutils import Vector, noise
PI=math.pi
OUT=os.path.join(HERE,'out','')
Q=float(__import__('os').environ.get('Q','1'))
def S(w,h,spp,**kw):
    s=reset(int(w*Q),int(h*Q),int(spp*0.5) if Q>=1 else 12,**kw)
    s.view_settings.exposure=0.0 if kw.get('transparent') else 0.38
    return s

def studio(accent='#ff3b4e',key='#ffd9a0',k=1.0):
    card((-1.5,-5,4.6),(0,0,2),'#ffdcae',0.9*k,4,2)
    area((-3.0,-1.5,3.4),(0,0,1.1),120*k,key,1.2)
    area((2.4,1.2,2.0),(0,0,1.1),90*k,accent,0.5,2.5)
    area((-2.2,1.4,1.4),(0,0,1.0),60*k,'#ffc477',0.35,2.4)

def cutout(kind,name,rz):
    S(900,1350,110,transparent=True)
    bottle(kind,rz=rz)
    camera((0,-9.4,1.75),(0,0,1.27),lens=118)
    # strip softboxes give the glass its edge highlights
    card((-2.1,-0.9,1.5),(0,0,1.3),'#ffe2b4',4.5,0.28,3.4)
    card((2.2,-0.5,1.5),(0,0,1.3),'#ff6a6a',2.6,0.22,3.4)
    card((0.55,2.0,0.75),(0,0,0.9),{'noir':'#c98a60','iris':'#b59aff','pluie':'#9fe0ee'}.get(kind,'#ffb35c'),1.7 if kind!='noir' else 1.2,1.8,1.9)
    card((0.4,-5,4.2),(0,0,1.8),'#ffdcae',0.9,6,2.4); card((-3.5,-3,2.4),(0,0,2.2),'#ffeccc',1.6,1.2,1.4)
    card((-1.9,1.4,1.3),(0,0,1.2),'#b8263f',2.5,0.5,3.2)
    card((0,-1.0,4.4),(0,0,2),'#fff0d8',2.2,2.4,0.8)
    area((-2.8,-2.8,3.8),(0,0,1.6),110,'#ffdfae',0.9)
    area((2.6,0.8,3.2),(0,0,2.0),80,'#ffb0a0',0.5)
    render(OUT+name)

def noir():
    S(1000,1250,80,seed=3)
    floor('#0d0b0b',0.28,var='#1c1716')
    backdrop(5,'#050404','#3a1a1c',0.5,1.7,3.8)
    bottle('noir',rz=-0.2)
    wood((-0.9,0.8,0.22),2.2,0.21,(0,0.04,0.55),'#1d100a','#43291a')
    wood((1.15,0.45,0.15),1.6,0.14,(0,-0.05,-0.9),'#251409','#55341c')
    pepper(46,(-1.4,1.4),(-1.15,-0.5),0)
    pepper(14,(0.75,1.5),(-0.5,0.3),0)
    camera((0.0,-8.2,3.0),(0,0,1.15),lens=95,fstop=0.45,focus=(0,-0.45,1.0))
    studio('#8c5a66','#ffe0b4',1.05)
    card((0.7,1.7,0.9),(0,0,1),'#d79a66',2,1.4,1.7); card((-1.7,-1.0,1.6),(0,0,1.2),'#ffe6c2',3,0.2,2.8)
    render(OUT+'noir')

def rouge():
    S(1000,1250,80,seed=11)
    floor('#1c070c',0.25,var='#2b0a12')
    backdrop(5,'#0a0305','#6d1427',-0.3,1.6,4.0)
    bottle('rouge',rz=0.15)
    m=rose_mats('#7d0c1f','#3d040f')
    rose((-1.0,0.35,0.16),m,0.95,(0.45,-0.1,0.4))
    rose((1.15,0.9,0.15),rose_mats('#98182e','#52091a'),0.8,(0.5,0.25,2))
    petals(m,16,(-1.5,1.5),(-1.3,-0.45),0.045,(0.22,0.4),0.3)
    leaf((-1.5,0.1,0.1),(0.2,0,1.9),0.7); leaf((1.5,0.35,0.08),(0.15,0,-1.4),0.6)
    camera((0.0,-8.2,3.0),(0,0,1.1),lens=95,fstop=0.45,focus=(0,-0.5,0.9))
    studio('#ff4056','#ffd2b0',0.95)
    card((0.6,1.8,0.8),(0,0,0.9),'#ff7a4c',1.7,1.5,1.6); card((-1.8,-0.9,1.5),(0,0,1.1),'#ffe0cc',3,0.22,2.6)
    render(OUT+'rouge')

def amber():
    S(1000,1250,80,seed=5)
    floor('#1b0e08',0.3,var='#2a170c')
    backdrop(5,'#080403','#6b3712',0.4,1.5,3.9)
    bottle('amber',rz=0.18)
    for i,(a,b) in enumerate([((-1.7,-0.5,0.04),(0.2,-0.95,0.04)),((-1.6,-0.75,0.07),(0.3,-0.65,0.05)),((-1.5,-0.25,0.04),(-0.4,-1.15,0.1))]):
        vanilla(a,b,0.14)
    wood((-1.1,0.7,0.2),1.8,0.19,(0,0,0.7),'#6b4426','#a87a4a')
    fruit((1.05,0.15,0.38),0.38,'#b99318','#6d7c14')
    citrus_slice((0.95,-0.75,0.02),0.34,(0.12,-0.08,0.5))
    for p,r in [((-0.95,0.0,0.1),0.15),((1.55,-0.45,0.07),0.1),((0.55,-1.15,0.05),0.08)]: resin(p,r)
    leaf((1.5,0.7,0.2),(0.4,0,-0.9),0.75)
    camera((0.0,-8.2,3.0),(0,0,1.12),lens=95,fstop=0.45,focus=(0,-0.5,0.9))
    studio('#e0662c','#ffd79c',0.95)
    card((0.5,1.8,0.8),(0,0,0.9),'#ffb23c',1.8,1.5,1.7); card((-1.8,-0.9,1.5),(0,0,1.1),'#fff0cc',3,0.22,2.8)
    render(OUT+'amber')

def liquid():
    S(1600,1000,80,seed=2)
    # rippled pool of amber perfume
    V=[];F=[];N=360
    for j in range(N+1):
        y=-3+8*j/N
        for i in range(N+1):
            x=-5+10*i/N
            d=math.hypot(x-0.6,y-0.2)
            z=0.10*math.sin(d*9.5)*math.exp(-d*0.8)+0.16*noise.noise(Vector((x*0.7+noise.noise(Vector((x,y,0)))*1.4,y*0.9,0.3)))
            V.append((x,y,z))
    for j in range(N):
        for i in range(N):
            a=j*(N+1)+i;F.append((a,a+1,a+N+2,a+N+1))
    meshobj('pool',V,F,mat('pool','#7a3305',rough=0.06,metal=0.75,var='#b86a12',vscale=0.7,coat=1))
    for p,r in [((0.6,0.2,0.62),0.13),((0.66,0.22,0.95),0.055),((0.55,0.18,1.15),0.032),((-0.5,-0.5,0.5),0.05),((1.6,0.7,0.7),0.04)]:
        droplet(p,r,'#e89a2c',1.15,0.12)
    camera((0,-6.2,3.0),(0.15,0.2,0.2),lens=75,fstop=0.28,focus=(0.6,0.2,0.4))
    card((-3,4,2.6),(0,0,0),'#ffd391',5,5,1.2); card((4,2,2.2),(0,0,0),'#c3243c',3.5,1.5,3)
    card((0.5,5,1.4),(0,0,0),'#ff9a2a',2.5,3,0.8); area((-3,-2,4),(0,0,0),90,'#ffcf8a',2)
    render(OUT+'liquid')

def rosepetals():
    S(1000,1250,72,seed=21)
    floor('#10060a',0.22,var='#1a080d')
    m=rose_mats('#820d22','#38040d'); m2=rose_mats('#a51f35','#5a0a19')
    rose((0.25,0.35,0.2),m,1.35,(0.12,-0.1,0.3))
    petals(m,38,(-2.2,2.2),(-2.4,2.6),(0.04,0.1),(0.3,0.55),0.35)
    petals(m2,14,(-1.8,1.8),(-2.2,2.0),(0.07,0.14),(0.25,0.45),0.45)
    for _ in range(90):
        x,y=R.uniform(-1.8,1.8),R.uniform(-2,2); droplet((x,y,0.13),R.uniform(.008,.028),'#ffffff',0.7)
    camera((0,-3.4,7.0),(0,0,0.1),lens=75,fstop=0.35,focus=(0.2,0.2,0.65))
    area((-4,1,3),(0,0,0),230,'#ffd2ae',0.9); area((3.5,-1,2),(0,0,0),80,'#ff3858',1.5); area((1,4,1.2),(0,0,0),120,'#ffb36b',0.6)
    render(OUT+'petals')

def ingredients():
    S(1600,1000,80,seed=9)
    floor('#130c0a',0.5,var='#231611',bscale=5,bump=0.5)
    wood((-1.7,0.7,0.2),2.4,0.2,(0,0,0.35)); wood((-1.4,0.15,0.14),1.9,0.14,(0,0,0.15),'#5b371e','#9a6c40')
    for k in range(5): vanilla((-2.9+k*0.07,-1.2+k*0.13,0.05+0.01*k),(-0.3+k*0.1,-0.55+k*0.12,0.06),0.15)
    citrus_slice((0.55,-0.45,0.02),0.55,(0.05,0.03,0.2)); citrus_slice((1.2,-0.75,0.13),0.46,(-0.18,0.2,1.1),'#d97c14','#cf6f0c')
    fruit((1.65,0.45,0.46),0.46); fruit((2.45,-0.05,0.36),0.36,'#c76a10','#8f4a0a')
    sprig((0.7,0.8,0.1),(3.3,1.4,0.35),13,0.5)
    rose((0.05,0.65,0.14),rose_mats(),0.85,(0.25,0,1.1))
    pepper(40,(-0.9,0.15),(-1.2,-0.8),0); pepper(14,(1.9,2.8),(-1.0,-0.5),0)
    for _ in range(7): resin((R.uniform(-1.0,-0.2),R.uniform(-0.45,0.05),0.09),R.uniform(.08,.15))
    for _ in range(6): jasmine((R.uniform(1.7,3.0),R.uniform(-1.3,-0.7),0.08),0.9,(R.uniform(-.2,.2),R.uniform(-.2,.2),R.random()*6))
    petals(rose_mats(),7,(-2.8,2.8),(-1.6,1.4),0.04,(0.2,0.32),0.25)
    camera((0,-5.6,6.2),(0.05,-0.1,0.1),lens=62,fstop=0.4,focus=(0.4,-0.3,0.25))
    area((-4,0.5,3.2),(0,0,0),260,'#ffd6a2',1.0); area((4,2,1.8),(0,0,0),100,'#c9425a',1.2); area((0,-3,4),(0,0,0),35,'#fff0dc',3)
    render(OUT+'ingredients')

def botanical():
    S(1000,1250,72,seed=31)
    backdrop(4,'#070806','#2c2c18',-0.8,2.2,3.8)
    sprig((0.9,0.3,-0.4),(-0.55,0,3.3),22,0.62)
    sprig((0.5,0.9,-0.3),(1.35,0.8,2.7),15,0.52,'#31502c')
    sprig((0.4,0.2,0.1),(-1.4,0.7,1.7),12,0.46,'#1c3524')
    for p in [(-0.25,-0.35,2.15),(0.05,-0.4,2.0),(-0.05,-0.2,2.38),(0.75,-0.1,1.15),(0.98,0,1.35),(-0.8,0.1,1.0)]:
        jasmine(p,R.uniform(1.0,1.35),(PI/2+R.uniform(-.5,.3),R.uniform(-.4,.4),R.uniform(-.6,.6)))
    fruit((-0.55,-0.1,0.55),0.33,'#8e9a1c','#4c6414')
    dust(25,(-2,2),(0.5,3),(0,3.4),(0.004,0.01),'#e8c47e',3)
    camera((0,-7.6,1.9),(0,0,1.6),lens=88,fstop=0.35,focus=(-0.1,-0.35,2.1))
    area((-3.2,-1.5,4),(0,0,1.6),200,'#fff0cc',0.9); area((2.8,1.8,2.6),(0,0,1.6),170,'#d9b56a',0.7); area((0.5,-4,0.5),(0,0,1.5),20,'#ffe8d0',2)
    render(OUT+'botanical')

def glass():
    S(1000,1250,96,seed=4)
    floor('#0d0608',0.12,bump=0.04)
    backdrop(5,'#060304','#541321',0.3,1.7,3.3)
    bottle('signature',rz=0.55)
    for _ in range(130):
        x=R.uniform(-1.6,1.6); y=R.uniform(-1.8,0.4)
        if abs(x)<0.95 and -0.6<y<0.7: continue
        r=R.uniform(.008,.05)*(1 if R.random()>.08 else 2); droplet((x,y,r*0.55),r,'#fff4ea',0.65)
    camera((-0.9,-4.6,2.9),(0.05,-0.1,1.65),lens=105,fstop=0.22,focus=(0.0,-0.5,1.75))
    studio('#ff394f','#ffdca8',0.9)
    card((0.7,1.9,1.2),(0,0,1.3),'#ff9a3c',1.8,1.3,2); card((-2,-0.8,2),(0,0,1.6),'#ffebc8',4,0.18,3); card((2.1,-0.2,2),(0,0,1.6),'#ff7568',3,0.12,3)
    render(OUT+'glass')

def top():
    S(1100,1350,72,seed=13)
    floor('#16170f',0.18,var='#202214',bump=0.08)
    backdrop(5.5,'#0b0d07','#59541c',0.8,2.0,4.2)
    fruit((-0.65,0.55,0.55),0.55,'#c3ae1a','#728818'); fruit((0.55,1.0,0.48),0.48,'#d3a915','#a68a10')
    citrus_slice((0.25,-0.15,0.58),0.62,(PI/2-0.2,0.0,-0.15))
    citrus_slice((-0.75,-0.8,0.02),0.5,(0.08,0,0.7),'#cdbd2c','#7f8f17'); citrus_slice((0.95,-0.95,0.02),0.42,(0,0.06,2.1))
    sprig((-0.4,1.1,0.9),(-2.0,0.6,2.5),12,0.55,'#35562a'); sprig((0.5,1.2,0.7),(1.9,0.9,2.1),11,0.5,'#2a4a25')
    for _ in range(14):
        droplet((R.uniform(-1.3,1.3),R.uniform(-1.4,0.9),R.uniform(1.1,2.8)),R.uniform(.015,.055),'#fff6cf',1.12)
    for _ in range(60):
        x,y=R.uniform(-1.5,1.5),R.uniform(-1.9,-1.0); r=R.uniform(.01,.035); droplet((x,y,r*.5),r,'#ffffff',0.65)
    camera((0,-7.4,3.2),(0,0,1.15),lens=82,fstop=0.4,focus=(0.2,-0.25,0.7))
    area((-3.5,-0.5,3.8),(0,0,0.8),230,'#fff3c8',1.0); area((2.5,2.4,2.2),(0,0,0.9),200,'#e9d46a',0.8); area((1.5,-3.5,1.5),(0,0,0.8),30,'#ffffff',2)
    render(OUT+'top')

def heart():
    S(1100,1350,72,seed=17)
    floor('#1d080e',0.25,var='#2d0c15')
    backdrop(5.5,'#0c0407','#76223a',-0.7,1.9,4.2)
    m=rose_mats('#8f1128','#47061a'); pink=rose_mats('#b85867','#7c2438')
    rose((-0.35,0.1,1.0),m,1.45,(0.95,0.05,0.2)); rose((0.9,0.75,1.75),pink,1.0,(1.15,0.2,1.7)); rose((0.8,-0.35,0.22),rose_mats('#6d0a1d','#31030c'),0.9,(0.4,0.1,2.5))
    tube([(-0.35,0.3,0.8),(-0.1,0.7,0.3),(0.1,0.9,0)],0.035,mat('st','#24361c',rough=.6))
    tube([(0.9,0.95,1.6),(0.55,1.1,0.7),(0.4,1.2,0)],0.03,mat('st2','#24361c',rough=.6))
    for p in [(-1.05,-0.8,0.12),(-0.7,-1.05,0.1),(-0.35,-0.75,0.15),(1.25,-1.0,0.1),(0.2,-1.3,0.08),(-0.9,0.0,2.15),(-0.62,0.05,2.35)]:
        jasmine(p,1.25,(0.35 if p[2]<1 else 1.3,R.uniform(-.3,.3),R.random()*6))
    sprig((-0.5,0.7,0.8),(-1.8,0.5,2.5),11,0.48,'#1f3a26'); sprig((0.5,0.9,0.5),(1.9,0.7,0.7),9,0.46,'#1f3a26')
    petals(pink,5,(-1.4,1.4),(-0.8,0.3),(1.9,3.0),(0.18,0.3),1.4); petals(m,16,(-1.7,1.7),(-1.9,-0.5),0.04,(0.24,0.4),0.3)
    camera((0,-7.4,3.1),(0,0,1.15),lens=82,fstop=0.4,focus=(-0.35,-0.35,1.1))
    area((-3.5,-1.2,3.8),(0,0,1),210,'#ffd9c2',1.0); area((2.8,2,2.6),(0,0,1.2),170,'#ff5878',0.8); area((1.5,-3.5,1.5),(0,0,0.8),25,'#ffffff',2)
    render(OUT+'heart')

def base():
    S(1100,1350,80,seed=23)
    floor('#150b07',0.2,var='#261408',bump=0.2)
    backdrop(5.5,'#080403','#643009',0.6,1.8,4.0)
    wood((-0.55,0.75,0.33),2.4,0.32,(0,0.05,0.4),'#1f1109','#4d2e19'); wood((0.35,0.9,0.85),2.1,0.25,(0,-0.22,-0.35),'#38200f','#7a5030')
    wood((0.95,0.35,0.9),1.9,0.17,(0,-1.25,0.2),'#52331c','#8e623a')
    vessel((-0.62,-0.1,0.0),'sphere',1.15,'#c46d0c',0.55)
    for k in range(6): vanilla((-0.3+k*0.07,-1.4+k*0.06,0.05+k*0.012),(1.25+k*0.04,0.1-k*0.1,0.08+k*0.12),0.12,0.033)
    for p,r in [((0.35,-0.75,0.2),0.27),((-0.05,-1.0,0.13),0.17),((-1.15,-0.95,0.14),0.2),((0.85,-1.05,0.1),0.14),((-0.65,-1.3,0.07),0.09),((0.6,-0.3,0.12),0.17)]:
        resin(p,r)
    dust(30,(-1.8,1.8),(-0.5,2),(0.3,3.2),(0.004,0.012),'#ffb547',4)
    camera((0,-7.4,3.2),(0,0,0.98),lens=82,fstop=0.4,focus=(0,-0.65,0.4))
    area((-3.5,-1,3.5),(0,0,0.7),200,'#ffce8a',0.9); area((2.8,1.8,2.2),(0,0,0.9),190,'#e0752a',0.7); area((-0.3,1.4,0.8),(-0.6,0,0.5),45,'#ffb04a',0.6)
    card((0,2.5,1),(0,0,0.6),'#ff9c2c',2.5,2,1.2)
    render(OUT+'base')

def composition():
    S(1600,1000,90,seed=41)
    floor('#140b0a',0.14,var='#1f100d',bump=0.05)
    backdrop(5,'#070404','#58270f',0.7,1.3,4.6)
    vessel((0.15,0,0),'flask',1.35,'#c9740e',0.46)
    vessel((1.35,0.45,0),'sphere',1.25,'#8c1428',0.5)
    vessel((2.25,-0.2,0),'beaker',1.0,'#d9a22a',0.55)
    vessel((-0.9,0.5,0),'cyl',1.2,'#a8490c',0.62); vessel((-1.35,0.35,0),'cyl',1.0,'#5c0d1c',0.5)
    vessel((-2.15,-0.15,0),'flask',0.8,'#7a1a22',0.42); vessel((3.0,0.9,0),'cyl',1.25,'#b86a12',0.4)
    # glass pipette releasing a drop above the flask
    gm=mat('pip','#ffffff',rough=0.01,trans=1,ior=1.25)
    p=lathe([(0.012,0),(0.03,0.12),(0.065,0.3),(0.065,1.2),(0.09,1.22)],gm); place(p,(0.15,0,2.05))
    l=lathe([(0.001,0.02),(0.022,0.13),(0.052,0.31),(0.052,0.62),(0.001,0.625)],mat('pl','#d98a1c',trans=1,rough=0,emit='#d98a1c',estr=.2)); place(l,(0.15,0,2.05))
    droplet((0.15,0,1.87),0.045,'#e89a2c',1.3,0.3)
    pepper(14,(-0.6,0.9),(-1.0,-0.65),0); citrus_slice((1.35,-0.9,0.02),0.32,(0,0,0.4)); vanilla((-2.3,-0.9,0.04),(-0.5,-1.0,0.05),0.12)
    petals(rose_mats(),5,(-1.8,2.4),(-1.1,-0.7),0.04,(0.2,0.3),0.2)
    camera((0,-8.0,2.5),(0.2,0,1.1),lens=72,fstop=0.35,focus=(0.15,0,0.8))
    area((-4,-1,3.5),(0,0,1),170,'#ffd6a0',0.9); area((4,1.5,2.5),(0,0,1),140,'#d93a4c',0.8)
    card((-0.5,2.2,0.7),(0,0,0.7),'#ffac45',1.3,6,1.5); card((-3,-1,1.8),(0,0,1),'#ffe6c0',3,0.3,3); card((3.5,-0.8,1.8),(0,0,1),'#ffd0a8',2.5,0.2,3)
    render(OUT+'composition')

def creation():
    S(1600,1000,100,seed=43)
    floor('#0c0607',0.1,bump=0.03)
    backdrop(6,'#050304','#4e101f',0.9,1.7,4.5)
    stone=mat('stone','#1d1416',rough=0.4,var='#35242a',vscale=3,bump=0.3,bscale=9)
    loft(rounded(0,0.5,1.35,1.35,0.025),stone,seg=128).location=(0.9,0,0)
    bottle('signature',(0.9,0,0.5),rz=-0.22)
    dust(60,(-3.5,4),(0.5,3.5),(0,3.6),(0.003,0.01),'#e8c47e',4)
    camera((-0.1,-10.4,2.8),(0.0,0,1.5),lens=85,fstop=0.5,focus=(0.9,-0.4,1.6))
    area((0.2,-0.6,5.2),(0.9,0,1.2),170,'#ffd596',0.5); area((3.8,1.2,2.2),(0.9,0,1.4),130,'#ff3a52',0.5,2.5); area((-2.2,1.4,1.8),(0.9,0,1.4),90,'#ffbf70',0.35,2.5)
    card((1.5,1.9,1.2),(0.9,0,1.3),'#ff9a3c',1.8,1.4,1.8); card((-1.2,-1,2),(0.9,0,1.5),'#ffeac6',3.5,0.2,3)
    render(OUT+'creation')

def inspiration():
    S(1600,1000,72,seed=47)
    floor('#0f0b09',0.45,var='#1b130e',bump=0.4,bscale=4)
    backdrop(6,'#060504','#3c2a14',-0.5,1.6,4.5)
    rose((0.75,0.1,0.6),rose_mats(),1.25,(0.9,0,-0.3))
    sprig((0.9,0.5,0.1),(3.4,0.9,1.9),15,0.55); sprig((0.4,0.7,0.2),(-1.2,1.5,2.4),14,0.5,'#2f4a2a'); sprig((1.0,0.3,0.1),(2.9,-0.6,0.35),9,0.44)
    fruit((2.0,0.0,0.42),0.42); citrus_slice((1.45,-0.9,0.02),0.42,(0.1,0,0.3))
    vessel((-0.35,0.55,0),'sphere',0.95,'#c46d0c',0.5)
    for p in [(0.0,-0.55,0.1),(0.4,-0.85,0.09),(-0.35,-0.8,0.08),(2.4,-0.85,0.1)]: jasmine(p,1.15,(0.2,R.uniform(-.2,.2),R.random()*6))
    vanilla((-1.6,-0.85,0.04),(0.8,-1.15,0.05),0.15); petals(rose_mats(),9,(-2,3),(-1.5,-0.5),0.04,(0.2,0.34),0.3)
    pepper(18,(-0.9,0),(-0.6,-0.2),0)
    camera((0,-7.8,3.1),(0.25,0,0.85),lens=68,fstop=0.35,focus=(0.7,-0.2,0.8))
    area((-4,-1,3.6),(0,0,0.8),230,'#ffe0b0',1.0); area((4,2,2.4),(0.5,0,0.8),160,'#b8863c',0.8); area((0.5,-4,2),(0,0,0.8),30,'#ffffff',2)
    render(OUT+'inspiration')

def sunset():
    S(1600,1000,96,seed=51)
    floor('#4a2a17',0.42,var='#6a3d20',bump=0.35,bscale=6)
    backdrop(9,'#3a140c','#f08a2c',1.9,1.0,6.5,1.15)
    # low sun on the horizon, soft with distance
    sun=mat('sun','#000000',emit='#ffd27a',estr=7)
    ball((2.6,8.4,1.55),0.78,sun,sub=5)
    bottle('signature',(1.15,0,0),rz=-0.3)
    wood((2.45,0.7,0.17),1.7,0.16,(0,0,-0.5),'#6b4426','#a87a4a')
    straw=mat('straw','#b98a4a',rough=0.7); head=mat('head','#d8ad68',rough=0.8,sss=0.2)
    for _ in range(46):
        bx=R.uniform(2.0,3.4) if R.random()<0.75 else R.uniform(-3.8,-2.4); by=R.uniform(0.6,2.4)
        tx,tz=bx+R.uniform(-0.8,0.8),R.uniform(1.0,3.0)
        tube([(bx,by,0),((bx+tx)/2+R.uniform(-.15,.15),by,tz*0.6),(tx,by,tz)],0.008,straw)
        for k in range(12):
            ball((tx+R.uniform(-.06,.06),by,tz+R.uniform(-.2,.08)),R.uniform(.018,.034),head,sub=2,scale=(0.7,0.7,1.7))
    rose((0.05,-0.55,0.12),rose_mats('#e0906c','#b0583c'),0.68,(0.45,-0.2,0.6))
    petals(rose_mats('#d08463','#9a4a33'),12,(-1.8,2.6),(-1.5,-0.55),0.04,(0.2,0.32),0.3)
    dust(70,(-3.5,4),(0.3,4),(0.1,3.4),(0.004,0.012),'#ffd590',4)
    camera((0,-8.4,2.5),(0.0,0,1.25),lens=61,fstop=0.38,focus=(1.15,-0.45,1.1))
    area((-2.5,-2.5,0.9),(0,-0.6,0.2),45,'#ffb070',0.8)
    area((4.8,2.6,1.7),(0.8,0,0.8),420,'#ff9d3c',0.35); area((-4,-2,3),(0.5,0,1),110,'#ffc795',1.6)
    card((1.8,1.9,0.9),(1.15,0,1.0),'#ffae45',2.2,1.7,1.9); card((-1.0,-1.2,1.8),(1.15,0,1.4),'#ffe3b8',3,0.2,3)
    card((-1,-5,4.5),(0,0,2),'#ffd2a0',1.0,5,2.4)
    render(OUT+'sunset')

def rain():
    S(1600,1000,96,seed=57)
    floor('#0a141a',0.07,var='#101f27',bump=0.025,bscale=2)
    backdrop(7,'#050b10','#28505e',0.8,2.2,5.5)
    bottle('rain',(1.15,0,0),rz=-0.25)
    white=rose_mats('#c9d6dc','#8fa6b2'); blue=rose_mats('#6c7f99','#3c4a66')
    rose((2.45,0.35,0.2),white,0.9,(0.55,0.2,1.4)); rose((-0.05,0.55,0.15),blue,0.7,(0.5,-0.2,0.2))
    sprig((2.3,0.9,0.1),(4.0,1.2,2.2),13,0.5,'#1d3a38'); sprig((0.2,1.1,0.1),(-1.4,1.5,1.3),9,0.42,'#18302f')
    for p in [(0.35,-0.75,0.09),(2.0,-0.85,0.09),(2.9,-0.5,0.1)]: jasmine(p,1.2,(0.25,R.uniform(-.2,.2),R.random()*6))
    petals(white,8,(-1.6,3.2),(-1.5,-0.6),0.035,(0.18,0.3),0.2)
    for _ in range(260):
        x,y=R.uniform(-3,4),R.uniform(-2.2,0.8)
        if 0.3<x<2.0 and -0.55<y<0.55: continue
        r=R.uniform(.008,.032); droplet((x,y,r*0.45),r,'#eaf8ff',0.6)
    # beads on the bottle itself
    for _ in range(110):
        u,z=R.uniform(-.66,.66),R.uniform(0.12,1.68); r=R.uniform(.007,.022)
        c,sn=math.cos(-0.25),math.sin(-0.25); y=-0.405
        droplet((1.15+u*c-y*sn,u*sn+y*c,z),r,'#f4fcff',1.25)
    # rain on a window between the lens and the scene
    cam=Vector((0,-8.4,2.7)); tgt=Vector((0,0,1.2)); fw=(tgt-cam).normalized(); rt=fw.cross(Vector((0,0,1))).normalized(); up=rt.cross(fw)
    wet=mat('wet','#dff4ff',rough=0.0,trans=1,ior=1.33,emit='#9fd0e4',estr=0.12)
    for _ in range(330):
        d=R.uniform(4.6,5.6); u=R.uniform(-1.5,1.5); v=R.uniform(-0.95,0.95)
        r=R.uniform(.004,.014)*(1 if R.random()>.06 else 2.2)
        o=ball(cam+fw*d+rt*u+up*v,r,wet,sub=2,scale=(1,0.5,R.uniform(1,1.5))); o.rotation_euler=(0,0,0)
        if R.random()<0.07:
            tube([cam+fw*d+rt*u+up*v,cam+fw*d+rt*(u+R.uniform(-.015,.015))+up*(v+R.uniform(.08,.25))],0.0022,wet)
    dust(35,(-3.5,4),(3,6),(0.2,3.5),(0.012,0.035),'#9fd4e8',2.2)
    camera(tuple(cam),tuple(tgt),lens=61,fstop=0.42,focus=(1.15,-0.4,1.1))
    area((-3.5,-1,3.8),(0.8,0,1),190,'#cdeaff',1.0); area((4,1.6,2.4),(1,0,1.2),170,'#4fb3c9',0.6,2.4)
    card((1.6,1.9,1.0),(1.15,0,1.0),'#a8e4f0',1.5,1.7,1.9); card((-0.9,-1.1,1.8),(1.15,0,1.4),'#e6f6ff',3,0.2,3); card((3.2,-0.4,1.8),(1.15,0,1.4),'#7fc6e0',3,0.18,3)
    card((-1,-5,4.5),(0,0,2),'#bfe0f5',0.8,5,2.4)
    render(OUT+'rain')

def midnight():
    S(1600,1000,110,seed=63)
    floor('#050406',0.09,bump=0.03)
    backdrop(7,'#030305','#352652',1.7,2.4,4.6)
    bottle('noir',(1.15,0,0),rz=-0.38)
    rose((2.4,0.45,0.18),rose_mats('#7a1028','#34050f'),0.95,(0.6,0.15,1.2))
    petals(rose_mats('#6e0f26','#2c040d'),13,(-1.0,3.4),(-1.5,-0.55),0.04,(0.2,0.34),0.3)
    for _ in range(45):
        x,y=R.uniform(0.0,3.2),R.uniform(-1.8,-0.5); r=R.uniform(.007,.022); droplet((x,y,r*.5),r,'#ffffff',0.65)
    dust(55,(-3.5,4),(0.8,5),(0.2,3.6),(0.003,0.01),'#e8c47e',3.5)
    camera((0,-8.4,2.5),(0.0,0,1.3),lens=61,fstop=0.42,focus=(1.15,-0.45,1.1))
    area((0.4,0.5,5.0),(1.15,0,1.4),260,'#d8c8ff',0.3); area((4.2,1.4,1.8),(1.15,0,1.2),260,'#b8204c',0.25,2.8); area((-1.8,1.8,2.0),(1.15,0,1.4),170,'#7a86dc',0.2,2.8)
    card((-0.35,-1.0,1.7),(1.15,0,1.4),'#f0ddb8',3.2,0.1,3); card((2.9,-0.6,1.7),(1.15,0,1.4),'#c8385c',3.5,0.12,3)
    area((3.8,-1.6,2.2),(2.3,0.2,0.3),70,'#ff6a80',0.5); area((-3,-1.5,3),(0.5,-0.8,0),45,'#9aa4ff',0.8)
    card((0.4,2.2,0.7),(1.15,0,0.8),'#6a3a78',0.9,2.0,1.6)
    card((0,-5,4.6),(0,0,2),'#c6a46a',0.6,4,1.6)
    render(OUT+'midnight')

def oud():
    S(1000,1250,80,seed=71)
    floor('#170d08',0.28,var='#28160c',bump=0.35,bscale=5)
    backdrop(5,'#070302','#54200a',-0.4,1.7,3.9)
    bottle('oud',rz=-0.16)
    wood((-0.9,0.75,0.3),2.3,0.28,(0,0.06,0.5),'#241108','#5a2f16')
    wood((1.1,0.5,0.55),1.9,0.18,(0,-1.05,-0.3),'#3a1d0e','#7c4a26')
    wood((1.0,-0.65,0.11),1.2,0.11,(0,0,0.3),'#1c0e07','#4a2814')
    thread=mat('saffron','#a8200c',rough=0.5)
    for _ in range(90):
        x,y=R.uniform(-1.5,-0.45),R.uniform(-1.15,-0.45); a=R.uniform(0,6.3); l=R.uniform(.12,.26)
        tube([(x,y,0.02),(x+math.cos(a)*l/2,y+math.sin(a)*l/2,R.uniform(.015,.07)),(x+math.cos(a+.5)*l,y+math.sin(a+.5)*l,0.02)],0.007,thread,True)
    for p,r in [((-1.1,-0.05,0.13),0.17),((0.35,-1.15,0.06),0.09),((1.55,-0.2,0.09),0.12)]: resin(p,r,'#a84a0a')
    dust(25,(-1.8,1.8),(0.5,3),(0.2,3.2),(0.004,0.01),'#ffb547',4)
    camera((0.0,-8.2,3.0),(0,0,1.12),lens=95,fstop=0.45,focus=(0,-0.5,0.9))
    studio('#c2501c','#ffd39a',1.0)
    card((0.5,1.8,0.8),(0,0,0.9),'#ff8a26',1.8,1.5,1.7); card((-1.8,-0.9,1.5),(0,0,1.1),'#ffe2c0',3,0.22,2.8)
    render(OUT+'oud')

def iris():
    S(1000,1250,80,seed=73)
    floor('#100c1a',0.2,var='#1b142c',bump=0.1)
    backdrop(5,'#07050d','#4a3478',0.3,1.8,4.0)
    bottle('iris',rz=0.1)
    stem=mat('stem','#2c4a30',rough=0.55)
    for loc,sc,rot in [((-1.05,0.35,1.05),0.95,(0.9,0.1,0.4)),((1.15,0.7,1.5),0.82,(1.05,-0.15,1.5)),((0.95,-0.45,0.32),0.72,(0.55,0.1,2.4))]:
        iris_flower(loc,sc,rot)
        tube([(loc[0],loc[1]+0.12,loc[2]-0.08),(loc[0]*1.1,loc[1]+0.4,loc[2]*0.5),(loc[0]*1.15,loc[1]+0.5,0)],0.028,stem)
    iris_flower((-0.95,-0.75,0.2),0.5,(0.35,-0.2,1.0),'#b9a6e8','#7d68bc')
    sprig((-0.9,0.9,0.1),(-1.7,0.8,2.2),9,0.48,'#23443a'); sprig((0.8,1.1,0.1),(1.9,1.0,0.9),8,0.45,'#23443a')
    petals(mat('lil','#9c86d6',rough=0.6,var='#5c479c',sss=0.2),12,(-1.5,1.5),(-1.35,-0.6),0.04,(0.18,0.3),0.3)
    dust(25,(-1.8,1.8),(0.5,3),(0.2,3.2),(0.004,0.01),'#d8c8ff',3.5)
    camera((0.0,-8.2,3.0),(0,0,1.15),lens=95,fstop=0.45,focus=(0,-0.5,1.0))
    studio('#8a62ff','#ffe8e0',0.95)
    card((0.5,1.8,0.8),(0,0,0.9),'#b296ff',1.6,1.5,1.7); card((-1.8,-0.9,1.5),(0,0,1.1),'#f2ecff',3,0.22,2.8)
    render(OUT+'iris')

def pluie():
    S(1000,1250,80,seed=79)
    floor('#0a1517',0.07,var='#102326',bump=0.025,bscale=2)
    backdrop(5,'#040b0c','#2a6064',-0.2,1.8,3.9)
    bottle('pluie',rz=-0.14)
    citrus_slice((-0.95,-0.7,0.03),0.38,(0.1,0.05,0.4),'#b9c93a','#5e7d1a')
    fruit((1.05,0.2,0.38),0.38,'#8fa51e','#456214')
    sprig((-0.6,0.8,0.1),(-1.7,0.6,2.4),13,0.5,'#1e4a3c'); sprig((0.8,1.0,0.1),(1.8,0.9,2.0),10,0.46,'#1a4034')
    for p in [(-1.2,-0.2,0.12),(0.75,-0.85,0.1),(1.25,-0.55,0.12),(-0.35,-1.15,0.08)]: jasmine(p,1.15,(0.3,R.uniform(-.2,.2),R.random()*6))
    for _ in range(150):
        x,y=R.uniform(-1.7,1.7),R.uniform(-1.9,0.5)
        if abs(x)<0.85 and -0.55<y<0.55: continue
        r=R.uniform(.008,.03); droplet((x,y,r*0.45),r,'#eaf8ff',0.6)
    for _ in range(35): droplet((R.uniform(-1.7,1.7),R.uniform(-0.2,1.5),R.uniform(0.4,3.1)),R.uniform(.008,.025),'#eaf8ff',1.35)
    camera((0.0,-8.2,3.0),(0,0,1.15),lens=95,fstop=0.45,focus=(0,-0.5,1.0))
    studio('#3fc4d4','#e8f8ff',0.95)
    card((0.5,1.8,0.8),(0,0,0.9),'#9fe6ee',1.5,1.5,1.7); card((-1.8,-0.9,1.5),(0,0,1.1),'#eefcff',3,0.22,2.8)
    render(OUT+'pluie')

JOBS=dict(
 oud=oud,iris=iris,pluie=pluie,
 coud=lambda:cutout('oud','bottle-oud',0.16),ciris=lambda:cutout('iris','bottle-iris',-0.1),cpluie=lambda:cutout('pluie','bottle-pluie',0.18),
 sunset=sunset,rain=rain,midnight=midnight,
 signature=lambda:cutout('signature','bottle-signature',0.2),
 cnoir=lambda:cutout('noir','bottle-noir',-0.18),
 crouge=lambda:cutout('rouge','bottle-rouge',0.12),
 camber=lambda:cutout('amber','bottle-amber',0.18),
 noir=noir,rouge=rouge,amber=amber,liquid=liquid,petals=rosepetals,ingredients=ingredients,botanical=botanical,glass=glass,
 top=top,heart=heart,base=base,inspiration=inspiration,composition=composition,creation=creation)
for n in (sys.argv[1:] or JOBS):
    t=time.time(); JOBS[n](); print('DONE',n,round(time.time()-t),flush=True)
