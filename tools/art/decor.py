# Things you can buy for the shop, and life on the street
from props import *
from props import room
from icons import ic
def mari(m,x,y,z,r,c):m.ell(x,y,z,r,r,r*.72,c,tex=6,c2='#c8520c' if c!='#ffd23c' else '#e09010',tf=70)
@pr('d_pookkalam',0,S=90)
def _(m):
    m.cyl(0,0,0,1.02,1.02,.02,'#6a3a20');random.seed(9)
    rings=[(.10,1,'#fdfaf0'),(.27,10,'#e8481c'),(.42,16,'#ffd23c'),(.57,22,'#c22a5a'),(.72,28,'#fdfaf0'),(.86,34,'#f8901c'),(.97,40,'#3f8a3c')]
    for R,n,c in rings:
        for i in range(n):a=i*2*pi/n+R*7;m.ell((R if n>1 else 0)*math.cos(a),(R if n>1 else 0)*math.sin(a),.03,.075,.06,.028,c,rt=(math.degrees(a),0,0),gloss=.05)
    for i in range(8):a=i*pi/4;m.ell(.42*math.cos(a),.42*math.sin(a),.05,.15,.055,.03,'#c22a5a',rt=(math.degrees(a),0,0));m.ell(.80*math.cos(a+.39),.80*math.sin(a+.39),.05,.12,.055,.03,'#7a2a8a',rt=(math.degrees(a+.39),0,0))
@pr('d_pot',1,shadow_pad=.4)
def _(m):
    m.cyl(0,0,0,.20,.29,.34,'#b8562c',rd=.03,tex=8,c2='#9a4420',tf=9);m.tor(0,0,.34,.28,.04,'#c8683a');m.cyl(0,0,.30,.25,.25,.05,'#4a2c1c');random.seed(2)
    for i in range(16):a=i*2.4;r=.08+.017*i;m.ell(r*math.cos(a),r*math.sin(a),.44+.05*random.random(),.10,.10,.10,('#3a7a34','#4c8f3e')[i%2],k=.02)
    for i in range(13):a=i*2.4+.4;r=.05+.024*i;mari(m,r*math.cos(a),r*math.sin(a),.64-.012*i+.04*random.random(),.085,('#f8901c','#ffd23c')[i%2])
def swag(m,L):
    pts=[(-L/2+L*t/12,0,-.30*math.sin(pi*t/12)) for t in range(13)]
    for i,p in enumerate(pts):mari(m,p[0],0,p[2],.075,('#f8901c','#ffd23c')[(i//2)%2])
    for i in range(5):mari(m,-L/2,0,-.10-i*.095,.066-.004*i,('#ffd23c','#f8901c')[i%2])
    m.ell(-L/2,0,-.62,.045,.045,.08,'#3a7a34')
@pr('d_garx',0,S=70)
def _(m):swag(m,1.6)
@pr('d_gary',0,S=70)
def _(m):m.push(yaw=90);swag(m,1.6);m.pop()
@pr('d_parrot',1,shadow_pad=1.)
def _(m):
    w='#7a4a28';m.cyl(0,0,0,.26,.24,.05,w,rd=.02);m.seg((0,0,.04),(0,0,1.10),.035,.030,w);m.push(0,0,1.10,yaw=-45);m.seg((-.28,0,0),(.28,0,0),.030,.030,'#905c34');m.cyl(.24,0,.03,.07,.09,.06,'#c8901e',gloss=.7)
    g='#3fae3a';m.push(-.03,0,.02);m.ell(0,.0,.20,.115,.12,.19,g);m.ell(0,.045,.18,.085,.09,.14,'#a8d850',k=.03);m.sph(0,.03,.42,.115,g,k=.04);m.tor(0,.03,.335,.090,.017,'#e0405a');m.ell(0,.145,.405,.035,.06,.045,'#e8402c',gloss=.4);m.ell(0,.175,.375,.022,.03,.045,'#d83020')
    for s in(-1,1):m.ell(s*.107,-.03,.20,.030,.09,.16,'#2a8a30',rt=(0,10,0),k=.01);m.sph(s*.062,.115,.445,.026,'#fff',gloss=.5);m.sph(s*.066,.134,.446,.015,'#1c1418',gloss=.9);m.seg((s*.045,.03,.03),(s*.045,.06,-.02),.014,.012,'#c89a6a')
    m.seg((0,-.08,.08),(0,-.20,-.32),.045,.018,'#2a78b0');m.pop();m.pop()
def auto(m):
    y='#f0b81c';b='#20242c';gr='#2a7a4c'
    m.box(-.18,0,.46,.72,.50,.20,gr,rd=.10,gloss=.5);m.box(-.18,0,.62,.70,.49,.03,y,rd=.02,gloss=.4);m.box(.62,0,.48,.26,.30,.24,gr,rd=.12,gloss=.5);m.ell(.82,0,.52,.13,.20,.20,gr,gloss=.5)
    m.box(-.16,0,1.36,.78,.52,.055,y,rd=.05,gloss=.3);m.box(-.88,0,.98,.04,.48,.38,y,rd=.03,gloss=.3)
    for s in(-1,1):
        m.seg((.58,s*.40,.60),(.44,s*.46,1.34),.028,.028,b);m.seg((-.20,s*.48,.62),(-.20,s*.48,1.34),.026,.026,b);m.box(-.62,s*.49,1.00,.24,.02,.32,y,rd=.02,gloss=.3);m.push(-.52,s*.44,.20,pitch=90);m.tor(0,0,0,.15,.062,b);m.cyl(0,0,-.04,.10,.10,.08,'#b4bcc2',gloss=.8);m.pop()
    m.box(.53,0,1.00,.015,.40,.28,'#a8d4e0',rd=.02,rt=(0,0,-12),gloss=.95);m.box(-.50,0,.72,.22,.42,.09,'#7a2430',rd=.05);m.box(-.74,0,.92,.05,.42,.20,'#7a2430',rd=.04);m.box(.18,0,.72,.14,.18,.07,'#7a2430',rd=.04)
    m.push(.80,0,.20,pitch=90);m.tor(0,0,0,.15,.060,b);m.cyl(0,0,-.04,.10,.10,.08,'#b4bcc2',gloss=.8);m.pop();m.ell(.80,0,.33,.20,.09,.07,gr,k=.02);m.push(.945,0,.56,roll=90);m.cyl(0,0,-.03,.085,.085,.05,'#fff6d8',gloss=.8);m.tor(0,0,.02,.088,.014,'#d4dade',gloss=.9);m.pop()
    m.seg((.62,0,.72),(.50,0,.90),.022,.022,b);m.seg((.50,-.18,.92),(.50,.18,.92),.02,.02,b)
    s='#a8683e';m.ell(.20,0,.98,.13,.17,.20,'#c8a060');m.sph(.22,0,1.20,.105,s);m.ell(.20,0,1.24,.108,.108,.085,'#1c1418')
    for q in(-1,1):m.seg((.24,q*.15,1.04),(.46,q*.14,.93),.040,.032,'#c8a060')
@pr('d_autoR',1,shadow_pad=1.)
def _(m):auto(m)
@pr('d_autoL',1,shadow_pad=1.)
def _(m):m.push(yaw=180);auto(m);m.pop()
if __name__=='__main__':
    ims=[]
    for n,(f,g,S,o) in P.items():
        if n.startswith('d_'):m=M();m.push(yaw=45);f(m);ims.append(m.render(S=S*2,ground=bool(g),**{**o,'ss':2})[0])
    C=Image.new('RGB',(1500,900),'#a8b890');x=y=rh=0
    for i in ims:
        i=Image.fromarray(i)
        if x+i.width>1500:x=0;y+=rh+4;rh=0
        C.paste(i,(x,y),i);x+=i.width+4;rh=max(rh,i.height)
    C.crop((0,0,1500,y+rh)).save('/tmp/c.png')
