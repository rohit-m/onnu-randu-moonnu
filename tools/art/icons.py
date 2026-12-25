import math,random
from sdf import *
from chars import *
pi=math.pi;I={}
def ic(*n):
    def d(f):
        for k in n:I[k]=f
        return f
    return d
def new(f,**o):
    m=M();f(m,**o);return m
ARW=[(0,.42),(.36,.04),(.15,.04),(.15,-.38),(-.15,-.38),(-.15,.04),(-.36,.04)]
def arrow(m,roll=0,x=0,z=.46,sc=1,col='#c8324f'):
    m.push(x,0,z,pitch=20,sc=sc);m.push(roll=roll);m.ext(0,0,0,ARW,.085,col,rd=.045,gloss=.35);m.pop();m.pop()
for n,r in dict(aup=0,adown=180,aleft=-90,aright=90,nw=-60,ne=60,sw=-120,se=120).items():I[n]=(lambda r:lambda m:arrow(m,r))(r)
@ic('both')
def _(m):arrow(m,-90,-.24,.46,.62);arrow(m,90,.24,.46,.62)
@ic('stop')
def _(m):
    oc=lambda r:[(r*math.cos(pi/8+i*pi/4),r*math.sin(pi/8+i*pi/4)) for i in range(8)]
    m.push(0,0,.5,pitch=20);m.ext(0,-.03,0,oc(.47),.06,'#ffffff',rd=.02);m.ext(0,.01,0,oc(.42),.06,'#c8281f',rd=.02,gloss=.3)
    w='#ffffff';m.ell(0,.09,-.10,.125,.05,.13,w,k=.02)
    for x,h in((-.095,.17),(-.032,.235),(.032,.225),(.095,.16)):m.seg((x,.09,-.04),(x*1.12,.09,h),.032,.029,w,k=.015)
    m.seg((-.10,.09,-.10),(-.20,.09,.03),.036,.030,w,k=.02);m.pop()
def disc(m,col):m.push(0,0,.48,pitch=90-55);m.push(pitch=-90);m.cyl(0,0,-.06,.42,.42,.12,col,rd=.045,gloss=.35);m.tor(0,0,.055,.36,.018,col,gloss=.5);m.pop();m.pop()
I['num']=lambda m:disc(m,'#c8324f')
def ballc(c):return lambda m:(m.sph(0,0,.40,.38,c,gloss=.75))
for n,c in dict(red='#d0342a',yellow='#f2b81c',blue='#2f66cc',green='#3f9a44',white='#f4f2ee',black='#26222a').items():I['c_'+n]=ballc(c)
def house(m,wall='#ecdfc4',roof='#a8452a',w=.36,d=.30):
    m.push(yaw=35);m.box(0,0,.035,w+.05,d+.05,.035,'#8c5a44',rd=.01);m.box(0,0,.25,w,d,.20,wall,rd=.012)
    m.box(0,0,.462,w+.10,d+.10,.018,'#5a3424',rd=.006);m.hip(0,0,.475,w+.12,d+.12,w*.45,.01,.27,roof,tex=2,c2='#6e2616',tf=22,rd=.008)
    m.box(0,0,.752,w*.47,.02,.016,'#7e2e1a',rd=.01);m.box(-.04,d,.20,.075,.012,.13,'#5a3220');m.box(-.04,d+.008,.20,.058,.012,.115,'#7c4a2c')
    for x in(-.24,.19):m.box(x,d,.27,.055,.012,.065,'#5a3220');m.box(x,d+.008,.27,.042,.010,.052,'#7fb6c4',gloss=.8)
    m.box(w,0,.27,.012,.09,.065,'#5a3220');m.box(w+.008,0,.27,.010,.075,.052,'#7fb6c4',gloss=.8);m.pop()
I['house']=house
@ic('shop')
def _(m):
    m.push(yaw=30);m.box(0,-.05,.30,.40,.24,.30,'#e9d3a0');m.box(0,.17,.38,.34,.03,.16,'#3a241a');m.box(0,.24,.19,.40,.09,.05,'#9c6434',tex=1,c2='#7a4a24',tf=2)
    for i in range(8):m.push(-.385+i*.11,.24,.60,pitch=-24);m.box(0,.0,0,.055,.17,.014,'#f6efe0' if i%2 else '#1f7f7a',rd=.01);m.ell(0,.17,-.012,.055,.018,.035,'#f6efe0' if i%2 else '#1f7f7a');m.pop()
    for i,c in enumerate(['#f2b81c','#d0342a','#5a9a3c','#f08a24','#f2b81c','#d0342a']):m.sph(-.30+i*.12,.25,.285,.055,c,gloss=.4)
    m.box(0,-.05,.62,.42,.26,.025,'#7c4a2c');m.box(0,.16,.80,.26,.02,.075,'#c8324f',rd=.015);m.pop()
@ic('school')
def _(m):
    m.push(yaw=25);m.box(0,0,.22,.46,.20,.22,'#e8c66a');m.hip(0,0,.44,.50,.25,.40,.01,.16,'#a8452a',tex=2,c2='#6e2616',tf=22);m.box(0,.10,.32,.13,.20,.32,'#f4efe4');m.hip(0,.10,.64,.17,.24,.01,.01,.22,'#a8452a',tex=2,c2='#6e2616',tf=22)
    m.box(0,.305,.15,.055,.012,.13,'#6a3a22');m.push(0,.305,.47,pitch=-90);m.cyl(0,0,-.01,.075,.075,.02,'#fff');m.pop();m.seg((0,.33,.47),(0,.33,.52),.006,.006,'#222');m.seg((0,.33,.47),(.03,.33,.47),.006,.006,'#222')
    for x in(-.36,-.22,.22,.36):m.box(x,.20,.25,.045,.012,.07,'#5a3220');m.box(x,.207,.25,.034,.012,.056,'#7fb6c4',gloss=.8)
    m.seg((0,.10,.84),(0,.10,1.05),.010,.010,'#8a8a90');m.box(.075,.10,1.01,.07,.008,.04,'#d0342a');m.pop()
def temple(m):
    m.push(yaw=45);w='#dcc49a';r='#8a4a28';r2='#5a2a14'
    m.box(0,0,.03,.42,.42,.03,'#b8a68a');m.box(0,0,.075,.37,.37,.025,'#cbb998');m.box(0,0,.20,.28,.28,.12,w)
    for a in(-1,1):
        for b in(-1,1):m.cyl(a*.32,b*.32,.09,.022,.022,.23,'#9c6434')
    m.hip(0,0,.31,.44,.44,.18,.18,.20,r,tex=2,c2=r2,tf=22);m.box(0,0,.55,.17,.17,.07,w);m.hip(0,0,.60,.30,.30,.01,.01,.27,r,tex=2,c2=r2,tf=22)
    m.cyl(0,0,.85,.035,.012,.05,'#e0a01c',gloss=.7);m.sph(0,0,.91,.030,'#e0a01c',gloss=.7);m.seg((0,0,.92),(0,0,1.0),.012,.004,'#e0a01c',gloss=.7)
    for q in(0,-90):m.push(yaw=q);m.box(0,.283,.18,.075,.01,.095,'#3a1c10');m.box(0,.288,.17,.05,.01,.08,'#f0a83a');m.pop()
    m.pop()
I['temple']=temple
@ic('lamp')
def _(m):
    g='#c8901e';o=dict(gloss=.75);m.cyl(0,0,0,.24,.20,.05,g,**o);m.cyl(0,0,.05,.13,.05,.06,g,k=.02,**o);m.cyl(0,0,.10,.030,.030,.46,g,k=.02,**o)
    for z,r in((.20,.05),(.34,.075),(.48,.05)):m.ell(0,0,z,r,r,r*.5,g,k=.01,**o)
    m.cyl(0,0,.56,.10,.29,.045,g,k=.02,rd=.012,**o);m.cyl(0,0,.598,.25,.25,.012,'#6a4408',gloss=.8);m.cyl(0,0,.60,.03,.02,.14,g,**o);m.sph(0,0,.76,.035,g,**o)
    for i in range(5):
        a=i*2*pi/5+.3;x,y=.24*math.cos(a),.24*math.sin(a);m.ell(x,y,.665,.026,.026,.050,'#ffb030',gloss=0);m.ell(x,y,.70,.012,.012,.045,'#ffe27a',k=.01);m.sph(x,y,.65,.02,'#fff6c8')
@ic('umbrella')
def _(m):
    m.push(0,0,0,roll=12)
    for i in range(8):
        a=i*pi/4;m.ell(.17*math.cos(a),.17*math.sin(a),.56,.225,.225,.235,'#b82a50' if i%2 else '#e8a82a',k=.012,gloss=.25,zmin=.015)
    m.seg((0,0,.10),(0,0,.86),.014,.014,'#5a3422');m.tube([(0,0,.10),(0,0,-.02),(.11,0,-.02),(.11,0,.07)],.020,.020,'#7c4a2c',n=8);m.pop()
@ic('key')
def _(m):
    g='#d0981e';o=dict(gloss=.75);m.push(0,0,.42,pitch=25);m.push(roll=40);m.push(-.24,0,0,pitch=90);m.tor(0,0,0,.125,.042,g,**o);m.pop();m.seg((-.11,0,0),(.36,0,0),.036,.034,g,**o);m.tor(-.07,0,0,.02,.03,g,rt=(0,0,90),**o)
    for x,h in((.22,.13),(.32,.17)):m.box(x,0,-h/2-.01,.028,.026,h/2+.01,g,rd=.01,**o)
    m.pop();m.pop()
@ic('book')
def _(m):
    m.push(yaw=30);m.box(0,0,.03,.30,.38,.018,'#7c1c28',rd=.012);m.box(.01,0,.10,.275,.355,.058,'#f6eed8',rd=.012,tex=6,c2='#d6cbb0',tf=140);m.box(0,0,.172,.30,.38,.018,'#a82838',rd=.012,gloss=.25);m.box(-.29,0,.10,.022,.38,.085,'#a82838',rd=.02,gloss=.25)
    m.tor(0,0,.186,.12,.010,'#e0a840',gloss=.6);m.sph(0,0,.185,.045,'#e0a840',gloss=.6);m.pop()
def marig(m,x,y,z,r,col,c2,n=3,pt=0):
    m.push(x,y,z,pitch=pt)
    for j in range(n):
        k=(8,7,5)[j] if n==3 else 7;R=r*(.74,.48,.22)[j]
        for i in range(k):a=i*2*pi/k+j*.4;m.ell(R*math.cos(a),R*math.sin(a),r*.16*j,r*.34,r*.26,r*.20,col if (i+j)%2 else c2,rt=(math.degrees(a),0,-25+j*8),k=.004)
    m.sph(0,0,r*.42,r*.16,c2);m.pop()
@ic('flower')
def _(m):
    m.tube([(0,0,0),(-.04,0,.25),(.02,0,.52)],.022,.020,'#4a8a3a',n=6)
    for sd in(-1,1):m.ell(sd*.13,.02,.20,.13,.05,.018,'#4f9a40',rt=(0,0,-sd*30))
    marig(m,.02,.02,.56,.31,'#f08a1c','#f6a830',pt=52)
@ic('gift')
def _(m):
    m.push(yaw=35);m.box(0,0,.21,.25,.25,.21,'#b82a50',rd=.025,gloss=.2);m.box(0,0,.42,.275,.275,.05,'#cc3a60',rd=.02,gloss=.2)
    for a,b in((.05,.283),(.283,.05)):m.box(0,0,.235,a,b,.24,'#ecb93a',rd=.01,gloss=.5)
    for sd in(-1,1):m.push(sd*.10,0,.54,roll=sd*-25,pitch=90);m.tor(0,0,0,.075,.028,'#ecb93a',gloss=.5);m.pop()
    m.sph(0,0,.50,.045,'#ecb93a',gloss=.5);m.pop()
@ic('fire')
def _(m):
    for a,r in((0,1),(60,1),(120,1)):m.push(yaw=a);m.seg((-.27,0,.05),(.27,0,.05),.045,.045,'#6a4028');m.pop()
    m.push(0,0,.10)
    for x,y,h,r,c in((0,0,.72,.17,'#e8501c'),(-.13,.03,.44,.12,'#e8501c'),(.14,.02,.50,.12,'#f0701c'),(0,.10,.42,.12,'#f8a020'),(.05,.14,.30,.09,'#ffd850')):m.tube([(x,y,.08),(x-.05,y,h*.5),(x+.04,y,h)],r,.008,c,n=9,k=.03,gloss=0)
    m.pop()
@ic('ice')
def _(m):
    for x,y,z,s,a in((-.10,0,.21,.21,20),(.24,.10,.13,.13,50),(.02,-.05,.55,.14,60)):m.push(x,y,z,yaw=a);m.box(0,0,0,s,s,s,'#a8dcf0',rd=.045,gloss=.9);m.box(0,0,0,s*.6,s*.6,s*.6,'#ffffff');m.pop()
def pot(m,c='#b8582e',c2='#8a3a1c',old=0):
    m.ell(0,0,.30,.33,.33,.28,c,gloss=.05 if old else .3,tex=8 if old else 0,c2=c2,tf=30);m.cyl(0,0,.52,.15,.13,.10,c,k=.05,gloss=.05 if old else .3);m.tor(0,0,.63,.165,.030,c,k=.02,gloss=.05 if old else .3);m.cyl(0,0,.56,.125,.135,.12,'#2a140c',op=1)
    if old:
        m.sph(.17,.08,.67,.09,c,op=1);m.tube([(.08,.32,.50),(.02,.36,.40),(.10,.36,.30),(.03,.34,.20)],.008,.008,'#2e221c',n=6);m.tube([(-.20,.25,.42),(-.12,.31,.34),(-.18,.28,.24)],.007,.007,'#2e221c',n=5)
        for x,y in((.36,.16),(.42,.05),(.30,.28)):m.box(x,y,.025,.045,.03,.018,c,rt=(x*200,0,0))
    else:
        for i in range(16):a=i*pi/8;m.sph(.325*math.cos(a),.325*math.sin(a),.34,.022,'#f6dcae')
        m.tor(0,0,.27,.322,.012,'#f6dcae');m.tor(0,0,.41,.302,.012,'#f6dcae')
I['potnew']=pot;I['potold']=lambda m:pot(m,'#8a7464','#66554a',1)
# animals: built facing +y then turned
def eyes(m,x,y,z,r,sd2=(-1,1)):
    for s in sd2:m.sph(s*x,y,z,r,'#140e12',gloss=.95);m.sph(s*x+r*.25,y+r*.75,z+r*.45,r*.3,'#fff')
@ic('cat')
def _(m):
    c='#d8883a';w='#f8ead4';K=dict(gloss=.06);m.push(yaw=-28);st=dict(tex=4,c2='#a85a1c',tf=30)
    m.ell(0,-.10,.26,.17,.22,.22,c,**K,**dict(tex=6,c2='#b0621f',tf=38));m.ell(0,.05,.30,.13,.12,.20,c,k=.05,**K);m.ell(0,.13,.26,.085,.07,.14,w,k=.03)
    for s in(-1,1):m.seg((s*.075,.13,.20),(s*.075,.17,.035),.048,.042,c,k=.02,**K);m.ell(s*.075,.20,.032,.045,.06,.032,w,k=.01);m.ell(s*.14,-.06,.10,.08,.14,.10,c,k=.03,**K)
    m.tube([(0,-.28,.08),(.20,-.34,.10),(.30,-.22,.22),(.22,-.20,.40)],.042,.032,c,n=8,k=.02,**K);m.push(0,.12,.56,pitch=12)
    m.ell(0,0,0,.185,.155,.155,c,**K);m.ell(0,.115,-.055,.085,.06,.055,w,k=.02);m.sph(0,.175,-.028,.020,'#d86a78',k=.004)
    for s in(-1,1):
        m.seg((s*.11,-.01,.09),(s*.145,-.01,.20),.065,.012,c,k=.02,**K);m.seg((s*.113,.025,.10),(s*.14,.015,.18),.035,.008,'#e8a898');m.ell(s*.072,.135,.022,.032,.022,.036,'#8ac04a',gloss=.9);m.ell(s*.072,.152,.022,.013,.012,.030,'#101010',gloss=.9);m.sph(s*.072+.008,.166,.036,.007,'#fff')
        for i in(-1,0,1):m.seg((s*.06,.165,-.05+i*.008),(s*.22,.15,-.045+i*.035),.0035,.002,'#fff')
    for i in(-1,0,1):m.ell(i*.045,.09,.135,.012,.05,.02,'#a85a1c')
    m.pop();m.pop()
@ic('dog')
def _(m):
    c='#b07a48';w='#ecd8b8';d='#6a4226';m.push(yaw=-32);m.ell(0,-.12,.25,.16,.22,.20,c);m.ell(0,.05,.31,.14,.13,.20,c,k=.06);m.ell(0,.13,.28,.09,.07,.14,w,k=.03)
    for s in(-1,1):m.seg((s*.08,.13,.20),(s*.085,.17,.04),.050,.044,c,k=.02);m.ell(s*.085,.205,.034,.048,.065,.034,w,k=.01);m.ell(s*.14,-.08,.10,.08,.14,.10,c,k=.03)
    m.tube([(0,-.30,.22),(.02,-.44,.30),(.06,-.40,.48)],.040,.022,c,n=7,k=.02);m.tor(0,.07,.44,.125,.022,'#c8324f',gloss=.4,rt=(0,-14,0));m.sph(0,.20,.40,.032,'#e8b02c',gloss=.7)
    m.push(0,.13,.60,pitch=10);m.ell(0,0,0,.175,.155,.155,c);m.ell(0,.14,-.045,.088,.105,.070,w,k=.03);m.ell(0,.235,-.015,.036,.026,.026,'#1a1216',gloss=.8);m.tube([(-.05,.20,-.085),(0,.235,-.105),(.05,.20,-.085)],.007,.007,'#5a2a20',n=5);m.ell(.0,.205,-.115,.030,.03,.045,'#e07080',k=.005)
    eyes(m,.072,.132,.035,.027)
    for s in(-1,1):m.ell(s*.175,-.01,-.02,.042,.075,.135,d,rt=(0,0,-s*14),k=.02)
    m.ell(.07,.10,.055,.065,.05,.06,d,k=.015);m.sph(.072,.150,.035,.024,'#140e12',gloss=.95);m.pop();m.pop()
@ic('hen')
def _(m):
    c='#b8502a';m.push(yaw=-62);m.ell(0,-.03,.34,.17,.25,.19,c);m.ell(0,.17,.47,.105,.10,.19,c,k=.08);m.sph(0,.20,.66,.095,'#c8602f',k=.05)
    for i in range(6):m.tube([(0+(i-2.5)*.02,-.20,.42),((i-2.5)*.05,-.42,.50),((i-2.5)*.065,-.46+.03*abs(i-2.5),.74-.035*abs(i-2.5))],.055,.020,('#5a2418','#7c2e1a','#26402e')[i%3],n=6,k=.01)
    for s in(-1,1):m.ell(s*.155,-.04,.36,.045,.17,.115,'#96401f',k=.01,rt=(0,-12,0));m.seg((s*.06,0,.18),(s*.065,.01,.03),.017,.015,'#e09a28');[m.seg((s*.065,.01,.02),(s*.065+t*.05,.10,.015),.014,.010,'#e09a28') for t in(-1,0,1)];m.ell(s*.032,.262,.585,.024,.02,.045,'#c81f28')
    for y,h in((.15,.77),(.20,.80),(.25,.77)):m.ell(0,y,h,.018,.035,.05,'#c81f28',k=.012)
    m.seg((0,.27,.655),(0,.355,.635),.034,.006,'#eaa52c');eyes(m,.068,.255,.69,.019);m.pop()
@ic('cow')
def _(m):
    c='#ede4d8';b='#7c5238';m.push(yaw=-50,sc=.94);m.ell(0,-.08,.44,.185,.33,.20,c);m.ell(0,.13,.56,.10,.13,.11,c,k=.08);m.ell(-.10,-.16,.50,.115,.14,.135,b,k=.0);m.ell(.12,-.02,.42,.085,.12,.12,b);m.ell(.10,-.30,.46,.10,.10,.12,b)
    for x,y in((-.10,.14),(.10,.14),(-.10,-.28),(.10,-.28)):m.seg((x,y,.32),(x,y,.09),.058,.040,c,k=.03);m.cyl(x,y,0,.050,.045,.075,'#4a3a34')
    m.tube([(0,-.40,.52),(.02,-.48,.42),(.0,-.44,.24)],.018,.013,c,n=5);m.ell(0,-.44,.21,.03,.03,.055,'#4a3a34');m.ell(0,-.16,.26,.09,.10,.06,'#e8b0a8',k=.03)
    m.seg((0,.18,.52),(0,.33,.66),.115,.10,c,k=.04);m.push(0,.40,.70,pitch=-8);m.ell(0,0,0,.115,.145,.12,c,k=.02);m.ell(0,.15,-.055,.095,.075,.075,'#e2a59a',k=.03);m.ell(0,.02,.075,.05,.10,.05,b,k=.01)
    for s in(-1,1):m.sph(s*.036,.222,-.045,.013,'#7c4a44');m.ell(s*.165,-.03,.035,.075,.022,.040,b,rt=(0,0,s*12),k=.01);m.tube([(s*.065,-.03,.10),(s*.17,-.02,.15),(s*.12,-.0,.27)],.030,.008,'#e6d6b0',n=6,gloss=.4)
    eyes(m,.092,.075,.045,.024);m.pop();m.tor(0,.29,.60,.125,.017,'#c8324f',rt=(0,-50,0));m.sph(0,.37,.47,.036,'#e0a01c',gloss=.7);m.pop()
@ic('monkey')
def _(m):
    c='#7c5236';f='#dcae84';m.push(yaw=-15);m.ell(0,-.03,.25,.155,.14,.21,c);m.ell(0,.075,.25,.10,.075,.15,f,k=.02)
    m.tube([(0,-.14,.10),(.26,-.20,.05),(.42,-.05,.20),(.30,-.02,.42),(.40,0,.46)],.028,.020,c,n=12)
    for s in(-1,1):m.seg((s*.10,.04,.10),(s*.17,.16,.12),.062,.050,c,k=.03);m.seg((s*.17,.16,.12),(s*.14,.20,.035),.042,.034,c);m.ell(s*.14,.23,.03,.042,.065,.028,f);m.seg((s*.13,0,.38),(s*.21,.08,.27),.045,.038,c,k=.03);m.seg((s*.21,.08,.27),(s*.12,.20,.22),.036,.030,c);m.sph(s*.11,.21,.22,.038,f)
    m.push(0,.03,.58,pitch=12);m.ell(0,0,0,.175,.155,.165,c)
    for s in(-1,1):m.ell(s*.185,-.01,.01,.060,.028,.065,c,k=.01);m.ell(s*.188,.018,.01,.040,.015,.045,f);m.ell(s*.055,.098,.035,.075,.070,.080,f,k=.02)
    m.ell(0,.115,-.055,.105,.075,.075,f,k=.03);eyes(m,.055,.158,.04,.024);m.sph(-.014,.190,-.022,.008,'#4a2a1c');m.sph(.014,.190,-.022,.008,'#4a2a1c');m.tube([(-.05,.170,-.065),(0,.197,-.095),(.05,.170,-.065)],.007,.007,'#5a2a1c',n=5);m.seg((0,0,.15),(.02,.02,.21),.035,.010,c,k=.02);m.pop();m.pop()
@ic('crow')
def _(m):
    c='#26222e';g=dict(gloss=.45);m.push(yaw=62);m.ell(0,-.04,.32,.13,.25,.145,c,rt=(0,14,0),**g);m.ell(0,.16,.50,.10,.105,.10,'#3a3644',k=.05,**g);m.seg((0,.23,.50),(0,.40,.465),.036,.008,'#15121a',**g);m.ell(0,-.36,.24,.07,.17,.022,c,rt=(0,8,0),k=.02,**g)
    for s in(-1,1):m.ell(s*.115,-.09,.34,.035,.23,.105,'#1c1824',rt=(0,10,0),k=.01,**g);m.seg((s*.05,0,.20),(s*.055,.02,.03),.014,.012,'#4a4450');[m.seg((s*.055,.02,.02),(s*.055+t*.045,.09,.012),.012,.007,'#4a4450') for t in(-1,0,1)]
    eyes(m,.078,.205,.525,.021);m.pop()
def duck(m,mood='happy'):
    c='#f6ecd2';o='#ec8c22';m.push(yaw=-50);m.ell(0,-.05,.20,.19,.27,.175,c);m.seg((0,-.24,.24),(0,-.36,.36),.10,.02,c,k=.05);m.seg((0,.12,.28),(0,.15,.46),.095,.09,c,k=.05)
    for s in(-1,1):m.ell(s*.175,-.06,.23,.045,.17,.10,'#e6d6b0',rt=(0,-10,0),k=.01);m.seg((s*.07,.0,.06),(s*.07,.02,.02),.02,.02,o);m.ell(s*.075,.07,.018,.055,.075,.016,o)
    m.push(0,.17,.58,pitch=8);m.ell(0,0,0,.165,.155,.150,c,k=.03);m.ell(0,.185,-.035,.085,.09,.026,o,gloss=.25);m.ell(0,.175,-.058,.070,.075,.020,'#d8741a',gloss=.25)
    Y=.125
    if mood=='happy':
        for s in(-1,1):m.tube([(s*.068-.028,Y+.008,.022),(s*.068,Y+.028,.065),(s*.068+.028,Y+.008,.022)],.009,.009,'#1a1216',n=6);m.ell(s*.105,Y-.018,-.035,.030,.02,.018,'#f09a8a',k=.01)
        m.tube([(0,-.02,.14),(.03,-.04,.21),(-.02,-.05,.23)],.018,.008,c,n=4)
    elif mood=='sad':
        eyes(m,.068,Y,.022,.024)
        for s in(-1,1):m.seg((s*.035,Y+.02,.075),(s*.10,Y-.01,.052),.0095,.0095,'#4a3a34');m.ell(s*.075,Y+.022,-.038,.020,.015,.034,'#58aee8',gloss=.9)
        m.ell(.10,Y+.02,-.12,.017,.013,.028,'#58aee8',gloss=.9)
    elif mood=='angry':
        eyes(m,.068,Y,.018,.024)
        for s in(-1,1):m.seg((s*.025,Y+.028,.048),(s*.105,Y,.092),.014,.014,'#a81c1c');m.ell(s*.11,Y-.03,-.02,.035,.02,.03,'#e8604a',k=.02)
        for a in(-.5,0,.5):m.seg((a*.12,-.03,.13),(a*.22,-.05,.22),.018,.006,'#d0342a')
    else:
        for s in(-1,1):m.sph(s*.070,Y-.005,.035,.050,'#fff',gloss=.7);m.sph(s*.070,Y+.040,.035,.014,'#140e12',gloss=.9);m.seg((s*.045,Y,.115),(s*.10,Y-.02,.100),.008,.008,'#4a3a34')
        for a in(-1,0,1):m.seg((a*.05,-.03,.13),(a*.09,-.05,.27),.014,.005,c)
    m.pop();m.pop()
for k in('happy','sad','angry','scared'):I['d_'+k]=(lambda k:lambda m:duck(m,k))(k)
def fish(m,c):
    d='#%02x%02x%02x'%tuple(max(0,int(int(c[i:i+2],16)*.72)) for i in(1,3,5));m.push(0,0,.40,yaw=-90-14);m.ell(0,.04,0,.12,.33,.20,c,gloss=.55);m.ell(0,.05,-.07,.10,.27,.13,'#fff4e0' if c!='#2a2530' else '#6a6474',k=.05,gloss=.5)
    for z in(.13,-.13):m.ell(0,-.38,z,.022,.11,.10,d,rt=(0,-z*330,0),k=.03,gloss=.4)
    m.ell(0,-.02,.20,.020,.16,.085,d,rt=(0,-12,0),k=.02,gloss=.4)
    for s in(-1,1):m.ell(s*.115,.04,-.06,.018,.085,.055,d,rt=(s*-28,20,0),k=.008,gloss=.4);m.sph(s*.082,.25,.055,.043,'#fff',gloss=.8);m.sph(s*.105,.268,.055,.027,'#100c10',gloss=.95);m.sph(s*.122,.284,.068,.008,'#fff')
    m.tor(0,.365,-.01,.026,.013,d,rt=(0,90,0));m.pop()
for k,c in dict(red='#d8402c',yellow='#f2b81c',blue='#3068cc',green='#45a04a',black='#2a2530',orange='#f0843a').items():I['f_'+k]=(lambda c:lambda m:fish(m,c))(c)
I['fs']=lambda m:(m.push(0,0,.2,sc=.5),fish(m,'#f0843a'),m.pop())
# food & drink
def cup(m,liq,lvl=.80,foam=None):
    if liq:
        r=.115+.075*lvl;m.cyl(0,0,.035,.115,r,.66*lvl+.01,liq,rd=.01,gloss=.35)
        if foam:m.cyl(0,0,.035+.66*lvl-.02,r,r,.035,foam,rd=.014);[m.sph(r*.6*math.cos(i*1.3),r*.6*math.sin(i*1.3),.035+.66*lvl+.012,.03+.008*(i%2),foam,k=.012) for i in range(6)]
    m.add(2,(0,0,.38),[.130,.215,.38,.01],'#ffffff',.45,glass=1);
I['tea']=lambda m:cup(m,'#b06a34',.82,'#dcae7c');I['coffee']=lambda m:cup(m,'#4a2614',.82,'#a87c54');I['water']=lambda m:cup(m,'#a4dcf0',.80);I['milk']=lambda m:cup(m,'#fdfaf0',.82,'#ffffff')
for i in range(15):I['g_%d'%i]=(lambda l:lambda m:cup(m,'#b06a34' if l>.01 else None,l,'#dcae7c' if l>.08 else None))(i/14)
@ic('banana')
def _(m):
    for a,z in((-8,0),(10,.07)):m.push(0,-.05+z,0,yaw=a);m.tube([(-.32,.0,.66),(-.38,.05,.14),(.0,.10,-.06),(.38,.05,.20)],.062,.060,'#f0c42e',n=22,k=.03,gloss=.2);m.sph(.40,.05,.215,.035,'#4a3418',k=.03);m.pop()
    m.seg((-.33,.02,.64),(-.34,0,.78),.060,.045,'#8a6a24',k=.03)
@ic('vada')
def _(m):
    m.tor(0,0,.13,.215,.135,'#b06a28',tex=3,c2='#7c4214',tf=52,gloss=.15);random.seed(3)
    for i in range(16):a=random.random()*6.28;r=.13+random.random()*.18;m.ell(r*math.cos(a),r*math.sin(a),.245-abs(r-.215)*.35,.022,.014,.008,'#4f7a28' if i%2 else '#8a5a1c',rt=(a*57,0,0))
def dosa(m):
    m.cyl(0,0,0,.44,.47,.035,'#d8dee2',gloss=.6);m.push(0,.02,.15,yaw=14);m.push(roll=90);m.cyl(0,0,-.44,.125,.105,.88,'#d0914a',tex=3,c2='#a05e20',tf=24,rd=.01,gloss=.12);m.cyl(0,0,.40,.088,.088,.06,'#6a3a14');m.pop();m.ell(0,-.07,-.09,.42,.14,.03,'#d8a05a',k=.02);m.pop()
    m.cyl(-.24,.27,.03,.075,.09,.05,'#c0c8cc',gloss=.7);m.cyl(-.24,.27,.065,.075,.075,.02,'#f4f0e2');m.cyl(.0,.33,.03,.075,.09,.05,'#c0c8cc',gloss=.7);m.cyl(0,.33,.065,.075,.075,.02,'#c8501c')
I['dosa']=dosa
@ic('idli')
def _(m):
    m.cyl(0,0,0,.42,.45,.035,'#d8dee2',gloss=.6)
    for x,y,z in((-.17,-.05,.08),(.17,-.05,.08),(0,.18,.08),(0,.02,.19)):m.ell(x,y,z,.175,.175,.070,'#fbf7ea',tex=3,c2='#eee6d2',tf=60)
    m.cyl(.27,.24,.03,.07,.085,.05,'#c0c8cc',gloss=.7);m.cyl(.27,.24,.065,.07,.07,.02,'#6a9a3a')
I['coin']=lambda m:disc(m,'#d8a020')
def panb(m):m.cyl(0,0,0,.40,.43,.045,'#2e3238',gloss=.4);m.cyl(0,0,.03,.38,.40,.02,'#454a52',gloss=.3)
@ic('ladle')
def _(m):
    m.push(-.08,0,.16);m.bowl(0,0,.06,.21,.016,.02,'#aab2b8',gloss=.8);m.ell(0,0,.06,.19,.19,.18,'#fbf2da');m.add(1,(0,0,.30),[.3,.3,.20,.01],'#fbf2da',.45,op=1);m.pop();m.cyl(-.08,0,.215,.18,.18,.02,'#fbf2da');m.tube([(.11,0,.24),(.17,0,.50),(.32,-.05,.86)],.022,.018,'#aab2b8',n=8,gloss=.8);m.tube([(-.24,.10,.20),(-.27,.14,.13),(-.26,.13,.04)],.030,.036,'#fbf2da',n=5)
@ic('spread')
def _(m):
    panb(m);m.cyl(0,0,.045,.30,.29,.016,'#fbf0d4')
    for r in(.08,.15,.22):m.tor(0,0,.062,r,.010,'#e6d2a0')
    m.ell(.10,.06,.09,.085,.085,.030,'#aab2b8',gloss=.8);m.seg((.12,.05,.10),(.36,-.08,.70),.018,.016,'#aab2b8',gloss=.8)
@ic('spatula')
def _(m):
    m.push(-.02,0,.10,yaw=-20);m.box(-.20,0,.02,.17,.13,.010,'#c0c8cc',rd=.008,gloss=.8,rt=(0,0,-8));m.seg((-.05,0,.04),(.34,0,.42),.018,.018,'#c0c8cc',gloss=.8);m.seg((.22,0,.30),(.38,0,.46),.034,.034,'#6a3a22');m.pop()
    m.tube([(.22,.10,.62),(-.02,.10,.90),(-.32,.10,.60),(-.34,.10,.42)],.028,.028,'#c8324f',n=14);m.push(-.34,.10,.36);m.cyl(0,0,-.09,.005,.085,.13,'#c8324f',rd=.004);m.pop()
@ic('plate')
def _(m):m.cyl(0,0,0,.40,.46,.045,'#e6ebee',gloss=.5);m.cyl(0,0,.035,.34,.38,.02,'#c8d2d8',gloss=.5);arrow(m,0,0,.52,.62)
@ic('mango')
def _(m):
    m.push(0,0,.31,roll=-32);m.ell(0,0,0,.235,.215,.315,'#eea21c',gloss=.35);m.ell(.07,.0,-.10,.20,.19,.22,'#f2b42c',k=.12,gloss=.35);m.ell(-.07,.05,.13,.17,.165,.16,'#dc7a28',k=.16,gloss=.35);m.seg((0,0,.30),(.01,0,.41),.018,.014,'#5a3a1c');m.pop()
    m.push(-.22,0,.64);m.ell(.17,0,.02,.17,.07,.014,'#4a8a3a',rt=(0,0,-14));m.pop()
@ic('coconut')
def _(m):
    m.push(.27,.14,.17,pitch=30);m.ell(0,0,0,.23,.23,.21,'#6a4426',tex=8,c2='#8c6238',tf=44);m.add(1,(0,0,.27),[.4,.4,.22,.01],'#f8f4ea',.6,op=1);m.cyl(0,0,-.02,.20,.215,.075,'#fbf8f0');m.ell(0,0,.060,.14,.14,.025,'#dcd6c4');m.pop()
    m.push(-.12,0,0);m.sph(0,0,.29,.29,'#6a4426',tex=8,c2='#8c6238',tf=44);[m.sph(.07*math.cos(a),.265,.33+.07*math.sin(a),.030,'#2a180c') for a in(1.57,3.7,5.7)];m.pop()
@ic('lime')
def _(m):
    m.push(.26,.20,.15,pitch=38);m.ell(0,0,0,.17,.17,.16,'#86b82e',gloss=.4);m.add(1,(0,0,.20),[.3,.3,.17,.005],'#e0f0a8',.45,op=1);m.cyl(0,0,.01,.15,.155,.025,'#f2f6d8');m.cyl(0,0,.018,.135,.135,.022,'#b8dc5c',tex=7,c2='#eef4cc',tf=8,gloss=.4);m.pop()
    m.push(-.10,0,0);m.ell(0,0,.25,.27,.25,.25,'#86b82e',gloss=.4,tex=3,c2='#74a424',tf=80);m.seg((.24,0,.25),(.31,0,.25),.05,.02,'#86b82e',k=.05,gloss=.4);m.ell(-.05,-.05,.52,.14,.05,.012,'#3f7f34',rt=(20,0,-20));m.pop()
@ic('tomato')
def _(m):
    for i in range(6):a=i*pi/3;m.ell(.10*math.cos(a),.10*math.sin(a),.28,.24,.24,.255,'#d0301f',k=.05,gloss=.55)
    for i in range(5):a=i*2*pi/5+.3;m.ell(.11*math.cos(a),.11*math.sin(a),.545,.11,.030,.012,'#4a8a3a',rt=(math.degrees(a),0,16),k=.01)
    m.seg((0,0,.53),(.02,0,.64),.020,.015,'#4a8a3a')
@ic('melon')
def _(m):
    q=[(.46*math.cos(a),.46*math.sin(a)) for a in[pi+i*pi/16 for i in range(17)]];sc=lambda k:[(x*k,y*k) for x,y in q]
    m.push(0,0,.52,pitch=14,roll=-8);m.ext(0,0,0,q,.10,'#2f6f34',rd=.02,gloss=.3);m.ext(0,0,.004,sc(.94),.104,'#e4eec4',rd=.02);m.ext(0,0,.008,sc(.87),.108,'#e0455a',rd=.02,gloss=.3)
    for x,z in((-.24,-.09),(-.10,-.09),(.05,-.09),(.21,-.09),(-.16,-.21),(-.01,-.23),(.13,-.21)):m.ell(x,.106,z,.016,.010,.030,'#22120e',gloss=.6)
    m.pop()
@ic('pineapple')
def _(m):
    m.ell(0,0,.32,.22,.22,.31,'#c8881c')
    for j in range(9):
        z=.06+j*.066;t=(z-.32)/.31
        if abs(t)>=.96:continue
        r=.22*math.sqrt(1-t*t)
        for i in range(12):a=(i+.5*(j%2))*pi/6;m.ell(r*math.cos(a),r*math.sin(a),z,.050,.050,.036,'#e2a428' if (i+j)%2 else '#d4921e',k=.004,gloss=.2)
    for j in range(3):
        for i in range(7):a=i*2*pi/7+j*.45;L=(.27,.22,.13)[j];m.tube([(.05*math.cos(a),.05*math.sin(a),.60+j*.03),(L*.6*math.cos(a),L*.6*math.sin(a),.76+j*.07),(L*math.cos(a),L*math.sin(a),.80+j*.10)],.036,.006,'#4a8a3a' if (i+j)%2 else '#3a7434',n=5)
def jar(m,c,ex=None,h=.44):
    m.cyl(0,0,.03,.195,.195,h,c,rd=.03,gloss=.1);ex and ex(m,h);m.add(2,(0,0,.32),[.225,.225,.32,.03],'#ffffff',.45,glass=1);m.cyl(0,0,.635,.215,.215,.095,'#9c6434',rd=.02,tex=1,c2='#7a4a24',tf=2);m.sph(0,0,.75,.045,'#9c6434')
def scat(col,r,n=70,sq=1,c2=None):
    def f(m,h):
        random.seed(5)
        for i in range(n):
            a=random.random()*pi;z=.06+random.random()*(h-.04)
            if i<18:a=random.random()*6.28;q=random.random()*.17;m.ell(q*math.cos(a),q*math.sin(a),h+.035,r,r*sq,r,col if i%2 or not c2 else c2,rt=(i*50,0,0))
            else:m.ell(.193*math.cos(a),.193*math.sin(a),z,r,r*sq,r,col if i%2 or not c2 else c2,rt=(i*50,0,i*37))
    return f
I['j_pepper']=lambda m:jar(m,'#2a201c',scat('#1a1210',.024,90,1,'#3a2c26'));I['j_cardamom']=lambda m:jar(m,'#8aa050',scat('#a8c070',.036,60,.55,'#7a9444'));I['j_turmeric']=lambda m:(jar(m,'#e8a014',lambda m,h:m.ell(0,0,h+.02,.19,.19,.05,'#f0ae22')))
def cinn(m,h):
    for i in range(9):a=i*2*pi/9;r=.13;m.cyl(r*math.cos(a),r*math.sin(a),.05,.040,.040,.52,'#8a4a22' if i%2 else '#a05c2c',tex=8,c2='#6a3416',tf=8)
I['j_cinnamon']=lambda m:jar(m,'#c89a6a',cinn,.12);I['j_salt']=lambda m:jar(m,'#fcfcfa',scat('#ffffff',.014,60,1,'#dde4ea'))
def chl(m,h):
    random.seed(4)
    for i in range(34):a=random.random()*pi if i>8 else random.random()*6.28;z=.07+random.random()*.36 if i>8 else .46;r=.165 if i>8 else .1;b=a+.55;m.tube([(r*math.cos(a),r*math.sin(a),z),(.185*math.cos(a+.25),.185*math.sin(a+.25),z+.05),(r*math.cos(b),r*math.sin(b),z-.01)],.027,.008,'#c8201c' if i%3 else '#a81414',n=4,gloss=.6)
I['j_chilli']=lambda m:jar(m,'#8a1a14',chl)
def sug(m,h):
    random.seed(2)
    for i in range(34):a=random.random()*pi if i>9 else random.random()*6.28;r=.175 if i>9 else random.random()*.13;m.box(r*math.cos(a),r*math.sin(a),.08+random.random()*.38 if i>9 else h+.04,.040,.040,.040,'#ffffff',rd=.01,rt=(i*41,i*23,i*31),gloss=.3)
I['sugar']=lambda m:jar(m,'#f0f0ee',sug)
def pkl(m,h):
    random.seed(6)
    for i in range(30):a=random.random()*pi if i>8 else random.random()*6.28;r=.175 if i>8 else random.random()*.13;m.box(r*math.cos(a),r*math.sin(a),.08+random.random()*.36 if i>8 else h+.035,.048,.040,.034,'#e08a24' if i%3 else '#b84a18',rd=.02,rt=(i*41,i*23,i*31),gloss=.6)
I['pickle']=lambda m:jar(m,'#a8301a',pkl)
def bowl(m,food,c='#b8c0c4',g=.7):m.cyl(0,0,0,.17,.15,.04,c,gloss=g);m.bowl(0,0,.40,.385,.018,-.07,c,gloss=g);m.ell(0,0,.40,.360,.360,.360,food,gloss=.3);m.add(1,(0,0,.70),[.5,.5,.385,.005],food,.3,op=1)
def bowl2(m,food,c='#b8c0c4',g=.7,fg=.35):
    m.cyl(0,0,0,.18,.16,.05,c,gloss=g)
    m.cyl(0,0,.03,.20,.385,.30,c,rd=.02,gloss=g,k=.03);m.cyl(0,0,.10,.19,.360,.26,'#000000',op=1);m.cyl(0,0,.10,.20,.340,.185,food,gloss=fg,rd=.01)
@ic('rice')
def _(m):
    bowl2(m,'#fbf9f0');m.ell(0,0,.28,.30,.30,.16,'#fbf9f0');random.seed(1)
    for i in range(110):a=random.random()*6.28;q=random.random()**.6;r=.29*q;z=.28+.16*math.sqrt(1-q*q*.93);m.ell(r*math.cos(a),r*math.sin(a),z,.030,.013,.012,'#ffffff' if i%3 else '#efe9d8',rt=(i*47,0,i*13%40-20))
@ic('sambar')
def _(m):
    bowl2(m,'#c0601c',fg=.7);random.seed(8)
    for i in range(13):a=random.random()*6.28;r=random.random()*.26;c=('#e8862a','#5a8a34','#c82a1c','#e8c04a')[i%4];m.ell(r*math.cos(a),r*math.sin(a),.29,.052 if i%2 else .036,.034,.026,c,rt=(i*50,0,0),gloss=.6,k=.004)
@ic('payasam')
def _(m):
    bowl2(m,'#f6e2ba','#c8901e',.75,.6);random.seed(9)
    for i in range(16):a=random.random()*6.28;r=random.random()*.27;m.ell(r*math.cos(a),r*math.sin(a),.29,.042,.024,.022,('#b8702c','#6a2a1c','#f8ecd0')[i%3],rt=(i*50,0,0),k=.003,gloss=.3)
@ic('thoran')
def _(m):
    bowl2(m,'#5f8a34','#7a4a2a',.25,.1);m.ell(0,0,.27,.29,.29,.10,'#5f8a34');random.seed(7)
    for i in range(90):a=random.random()*6.28;q=random.random()**.6;r=.28*q;z=.27+.10*math.sqrt(1-q*q*.95);c=('#4f8a2c','#7cb040','#f8f6ec','#3a6a24')[i%4];m.seg((r*math.cos(a),r*math.sin(a),z),(r*math.cos(a)+.06*math.cos(i),r*math.sin(a)+.06*math.sin(i),z+.012),.013,.012,c)
@ic('pappadam')
def _(m):
    random.seed(11);m.push(0,0,.33,pitch=35-12)
    for q,(x,y,z) in enumerate(((.05,-.10,-.02),(-.02,0,.0))):
        m.push(x,y,z,pitch=-90);m.cyl(0,0,-.012,.40,.40,.022,'#e8c26a',rd=.009)
        if q:
            for i in range(44):a=random.random()*6.28;r=random.random()**.5*.36;s=.022+random.random()*.036;m.ell(r*math.cos(a),r*math.sin(a),.0+(-.02 if 0 else .008),s,s,.018,'#f2d68c' if i%3 else '#d8a648',k=.012)
        m.pop()
    m.pop()
@ic('fan')
def _(m):
    m.push(0,0,.56,pitch=14)
    for i in range(-6,7):a=math.radians(i*13);m.ell(.19*math.sin(a),0,.19*math.cos(a),.050,.012,.20,'#c89a52' if i%2 else '#b0813c',rt=(0,0,i*13),k=.004)
    for i in range(-6,6):a,b=[math.radians(j*13) for j in(i,i+1)];m.seg((.385*math.sin(a),0,.385*math.cos(a)),(.385*math.sin(b),0,.385*math.cos(b)),.020,.020,'#b82a50')
    m.seg((0,0,.02),(0,0,-.50),.026,.032,'#6a3a22');m.pop()
@ic('blanket')
def _(m):
    m.push(yaw=30)
    for i,(c,c2) in enumerate((('#2a6a94','#e8dcc0'),('#b83a30','#e8b84a'),('#2a6a94','#b83a30'))):m.box(0,0,.085+i*.155,.33-.012*i,.26-.01*i,.078,c,rd=.070,tex=4,c2=c2,tf=17,k=.0)
    m.pop()
@ic('stool')
def _(m):
    m.cyl(0,0,.40,.33,.33,.085,'#b07a42',rd=.03,tex=1,c2='#8a5a2c',tf=1.6,gloss=.2)
    for i in range(4):a=i*pi/2+.5;m.seg((.20*math.cos(a),.20*math.sin(a),.40),(.28*math.cos(a),.28*math.sin(a),.03),.034,.028,'#7c4e28')
    for i in range(4):a=i*pi/2+.5;b=a+pi/2;m.seg((.245*math.cos(a),.245*math.sin(a),.17),(.245*math.cos(b),.245*math.sin(b),.17),.017,.017,'#7c4e28')
@ic('sun')
def _(m):
    m.push(0,0,.50,pitch=25);m.sph(0,0,0,.27,'#f8b424',gloss=.15)
    for i in range(12):a=i*pi/6;m.seg((.31*math.cos(a),0,.31*math.sin(a)),((.46 if i%2 else .42)*math.cos(a),0,(.46 if i%2 else .42)*math.sin(a)),.048,.012,'#f08a1c')
    m.pop()
@ic('moon')
def _(m):
    m.push(0,0,.50,pitch=25,roll=-18);m.ell(0,0,0,.40,.17,.40,'#f2dc9a',gloss=.1);m.sph(.20,.0,.06,.33,'#f2dc9a',op=1)
    for x,z,r in((-.27,.05,.045),(-.22,-.16,.055),(-.20,.20,.03)):m.sph(x,.165,z,r,'#d8bc74',k=.03)
    m.pop();star(m,.24,.70,.13);star(m,.32,.40,.08)
def star(m,x=0,z=.48,r=.46,c='#f0b428'):
    q=[((r if i%2==0 else r*.46)*math.sin(i*pi/5),(r if i%2==0 else r*.46)*math.cos(i*pi/5)) for i in range(10)];m.push(x,0,z,pitch=24);m.ext(0,0,0,q,r*.20,c,rd=r*.13,gloss=.45);m.pop()
I['star']=star
def cloud(m,c='#f8f6f4',z=.45):
    for x,y,h,r in((-.27,0,-.06,.17),(.28,0,-.05,.18),(-.08,-.02,.07,.23),(.13,0,.03,.20),(0,.08,-.08,.18),(-.16,.09,-.08,.14),(.18,.09,-.09,.14)):m.sph(x,y,z+h,r,c,k=.05)
I['cloud']=cloud
@ic('rain')
def _(m):
    cloud(m,'#8a96a8',.70)
    for x,z in((-.26,.30),(-.08,.18),(.10,.30),(.27,.18),(-.17,.05),(.18,.03)):m.sph(x,.06,z,.040,'#3f8ed8',gloss=.8);m.seg((x,.06,z+.02),(x+.03,.06,z+.13),.034,.004,'#3f8ed8',gloss=.8)
@ic('mountain')
def _(m):
    m.ell(0,.02,.0,.50,.36,.07,'#6a9a4c',k=.03)
    for x,y,h,r,c in((-.12,-.04,.80,.33,'#6f8a66'),(.22,.05,.52,.25,'#7c9a6c'),(-.36,.10,.36,.18,'#7c9a6c')):
        m.push(x,y,0,yaw=25);m.hip(0,0,0,r,r,.02,.02,h,c,rd=.02,k=.04);m.hip(0,0,h*.68,r*.36+.012,r*.36+.012,.02,.02,h*.33+.01,'#fbfbfb',rd=.02) if h>.5 else 0;m.pop()
def treef(m,c1='#4f7c38',c2='#669446',tr='#7a5236',seed=1,sc=1):
    random.seed(seed);m.tube([(0,0,0),(.02,0,.18),(-.01,0,.38)],.065,.045,tr,n=5,k=.02);m.seg((0,0,.28),(.16,.02,.46),.03,.02,tr);m.seg((0,0,.28),(-.15,.04,.45),.03,.02,tr)
    P=[(0,0,.68,.27),(-.20,.03,.55,.19),(.21,.02,.56,.20),(.02,.17,.54,.18),(0,-.14,.62,.20),(-.10,.06,.82,.17),(.11,-.02,.83,.16)]
    for x,y,z,r in P:
        m.sph(x,y,z,r,c1,k=.03)
        for i in range(26):
            u=random.random()*2-1;a=random.random()*6.28;s=math.sqrt(1-u*u)
            if u<-.5:continue
            m.sph(x+r*s*math.cos(a),y+r*s*math.sin(a),z+r*u,.040+random.random()*.032,c2 if random.random()<.5+.4*u else c1,k=.012)
I['tree']=treef
def dio(m,sky,sunc,gr,wat=0):
    m.push(yaw=25);m.box(0,-.16,.42,.44,.03,.40,sky,rd=.03);m.push(0,-.10,.40);m.push(pitch=-90);m.cyl(0,0,-.03,.21,.21,.06,sunc,rd=.02,gloss=.2);m.pop();m.pop();m.box(0,.06,.09,.44,.24,.09,gr,rd=.02,gloss=.7 if wat else .05);m.pop()
@ic('sunrise')
def _(m):
    dio(m,'#f6cf9a','#f8a02c','#6a9a4c')
    for x,h,r in((-.25,.22,.16),(.22,.20,.19)):m.ell(x,.02,.16,r,.12,h*.6,'#5a8a42',k=.03)
    m.push(yaw=25);[m.seg((.26*math.cos(a),-.10,.40+.26*math.sin(a)),(.35*math.cos(a),-.10,.40+.35*math.sin(a)),.022,.010,'#f8b83a') for a in[.35+i*.61 for i in range(5)]];m.pop();arrow(m,0,.0,.20,.32)
@ic('sunset')
def _(m):
    dio(m,'#b04a72','#f8a02c','#2a6a94',1);m.push(yaw=25)
    for i,w in enumerate((.16,.11,.06)):m.box(0,.0+i*.10,.185,w,.014,.008,'#f8b85a',rd=.006)
    m.box(0,-.125,.70,.44,.02,.10,'#6a3a7c',rd=.02);m.pop()
@ic('mosquito')
def _(m):
    m.push(0,0,.42,yaw=60);m.ell(0,-.14,-.02,.055,.21,.055,'#4a3c50',tex=6 if 0 else 0,rt=(0,14,0));m.sph(0,.06,.03,.085,'#5a4a60',k=.02);m.sph(0,.18,.02,.070,'#3a2e40',k=.01);m.seg((0,.23,0),(0,.42,-.12),.014,.005,'#2a2030')
    for s in(-1,1):m.sph(s*.045,.215,.035,.036,'#c8342c',gloss=.8);m.ell(s*.17,-.05,.18,.15,.065,.008,'#ffffff',glass=1,rt=(s*-30,0,-s*38));m.ell(s*.15,-.10,.16,.13,.05,.006,'#dfeef6',rt=(s*-30,0,-s*38));[m.tube([(s*.04,.06-j*.06,0),(s*.20,.08-j*.10,.02),(s*.24,.10-j*.14,-.28)],.011,.006,'#2a2030',n=6) for j in range(3)]
    for y in(-.22,-.14):m.tor(0,y,-.02+(y+.14)*-.25,.050,.012,'#d8ccd8',rt=(0,90,0))
    m.pop()
I['jump']=lambda m:None
if __name__=='__main__':
    import sys,time;t=time.time();ims=[]
    for n,f in I.items():
        if n in('jump',) or n.startswith('g_') and n not in('g_4','g_7','g_13'):continue
        m=M();f(m);ims.append((n,*m.render(S=150,ss=2)))
    print(time.time()-t);W=1500;C=Image.new('RGB',(W,1500),'#cdd8c0');x=y=0
    for n,i,ox,oy in ims:
        i=Image.fromarray(i)
        if x+150>W:x=0;y+=162
        C.paste(i,(x+75-i.width//2,y+156-i.height),i);x+=150
    C.crop((0,0,W,y+165)).save('/tmp/c.png')
