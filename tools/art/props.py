# World-scale models: +x goes down-right on screen, +y down-left, 1 unit = 1 game tile
import math,random
from sdf import *
from icons import marig,treef,arrow,I,pi,jar,ballc,house
from chars import *
P={};
def pr(n,ground=1,S=90.5,**o):
    def d(f):P[n]=(f,ground,S,o);return f
    return d
def palm(m,seed,bend):
    random.seed(seed);H=3.45+.25*(seed%2);bx,by=bend
    Q=m.tube([(0,0,-.05),(bx*-.25,by*-.25,H*.45),(bx,by,H)],.125,.070,'#8a6a4c',n=16,k=.0,tex=6,c2='#5f4632',tf=26);m.sph(0,0,.02,.19,'#7a5a40',k=.1)
    x,y,z=Q[-1];m.push(x,y,z);m.sph(0,0,.02,.11,'#6a7a34')
    for i in range(5):a=i*1.26;m.sph(.13*math.cos(a),.13*math.sin(a),-.09,.092,'#7c5a2c' if i%2 else '#8a8a34',gloss=.2)
    N=11
    for i in range(N):
        a=i*2*pi/N+random.random()*.25;L=1.15+random.random()*.25;up=.42 if i%3 else .72;dr=-.55 if i%3 else -.02
        g=('#4a7434','#58823a','#3c662e')[i%3];pts=[(0,0,0),(L*.45,0,up),(L*.95,0,up*.4),(L*1.12,0,dr)];m.push(yaw=math.degrees(a))
        B=[]
        for t in[j/13 for j in range(14)]:
            q=[np.array(p,float) for p in pts]
            while len(q)>1:q=[u*(1-t)+v*t for u,v in zip(q,q[1:])]
            B.append(q[0])
        for j in range(0,13,2):m.seg(B[j],B[min(13,j+2)],.022-.001*j,.020-.001*j,'#9aa84a')
        for j in range(1,14):
            t=j/13;l=.34*math.sin(pi*(t*.80+.16))+.05;d=B[j]-B[j-1];pit=math.degrees(math.atan2(d[2],d[0]))
            for s in(-1,1):m.push(*B[j],yaw=s*(62-24*t),roll=-pit*.6);m.ell(l*.5,0,-l*.20,l*.56,.036,.012,g,rt=(0,0,22),gloss=.25);m.pop()
        m.pop()
    m.pop()
for i,b in enumerate(((.55,-.35),(-.45,.40),(.35,-.75))):P['palm%d'%i]=((lambda i,b:lambda m:palm(m,i+3,b))(i,b),1,90.5,dict(shadow_pad=2.7,ss=2))
P['treeg']=(lambda m:(m.push(sc=1.75),treef(m),m.pop()),1,90.5,dict(shadow_pad=1.1));P['treeo']=(lambda m:(m.push(sc=1.75),treef(m,'#7c9434','#9cb048',seed=4),m.pop()),1,90.5,dict(shadow_pad=1.1))
P['treem']=(lambda m:(m.push(sc=1.6),treef(m,'#3f7f3c','#5a9a48',seed=9),m.pop()),1,90.5,dict(shadow_pad=1.1))
def bush(m,c1,c2,fl=None,s=1):
    random.seed(len(c1+str(fl)));m.push(sc=.95)
    for x,y,z,r in((-.17,.14,.14,.21),(.18,-.12,.15,.22),(0,0,.24,.24),(.12,.18,.12,.18),(-.16,-.13,.13,.18)):
        m.sph(x,y,z,r,c1,k=.02)
        for i in range(34):
            u=random.random()*1.3-.3;a=random.random()*6.28;q=math.sqrt(max(0,1-u*u));m.ell(x+r*q*math.cos(a),y+r*q*math.sin(a),z+r*u,.050,.030,.030,c2 if random.random()<.4+.4*u else c1,rt=(math.degrees(a),0,random.random()*60),k=.006)
        if fl:
            for i in range(4):u=.35+random.random()*.6;a=random.random()*6.28;q=math.sqrt(1-u*u);X,Y,Z=x+(r+.03)*q*math.cos(a),y+(r+.03)*q*math.sin(a),z+(r+.03)*u;[m.sph(X+.030*math.cos(t),Y+.030*math.sin(t),Z,.026,fl) for t in[b*1.257 for b in range(5)]];m.sph(X,Y,Z+.018,.018,'#fff0b0')
    m.pop()
for n,a in dict(bushg=('#46703a','#5a8844'),bushp=('#46703a','#5a8844','#e87ca4'),bushy=('#46703a','#5a8844','#f2c838'),busho=('#74843a','#94a24a'),bushm=('#74843a','#94a24a','#e8862a'),bushd=('#2c5a38','#386c42')).items():P[n]=((lambda a:lambda m:bush(m,*a))(a),1,90.5,dict(shadow_pad=.35))
@pr('rock',shadow_pad=.3)
def _(m):
    m.push(yaw=20)
    for x,y,s,a in((0,0,.24,10),(.24,.10,.13,40),(-.18,.16,.10,70)):m.box(x,y,s*.55,s,s*.8,s*.7,'#8a8a90',rd=s*.42,rt=(a,8,12),k=.02,tex=8,c2='#7a7a82',tf=20)
    m.pop()
def grass(m,c,c2):
    random.seed(3)
    for i in range(13):a=random.random()*6.28;r=random.random()*.10;l=.16+random.random()*.14;x,y=r*math.cos(a),r*math.sin(a);m.tube([(x,y,0),(x*1.5,y*1.5,l*.7),(x*1.5+l*.45*math.cos(a),y*1.5+l*.45*math.sin(a),l)],.017,.004,c if i%2 else c2,n=4)
P['grassg']=(lambda m:grass(m,'#587f3a','#6c9446'),1,90.5,{});P['grasso']=(lambda m:grass(m,'#a09a48','#8a9440'),1,90.5,{})
def hut(m,wall):
    w,d,h=1.2,1.0,1.15;r,r2='#a8492c','#6e2818';m.push(w,d,0) # origin at back corner, like the game code
    m.box(0,0,.06,w+.18,d+.18,.06,'#8c5240',rd=.02);m.box(0,0,.12+h/2,w,d,h/2,wall,rd=.015)
    m.box(0,0,h+.13,w+.30,d+.30,.02,'#4a2a1c');m.hip(0,0,h+.15,w+.36,d+.36,w*.42,.01,.98,r,tex=2,c2=r2,tf=7.5,rd=.012);m.box(0,0,h+1.12,w*.44,.035,.03,r2,rd=.02)
    for s in(-1,1):m.seg((s*w*.44,0,h+1.12),(s*(w+.36),d+.36,h+.17),.032,.032,r2);m.seg((s*w*.44,0,h+1.12),(s*(w+.36),-d-.36,h+.17),.032,.032,r2);m.cyl(s*(w+.10),d+.12,.12,.045,.045,h,'#7c4e2c')
    m.box(0,d,.62,.27,.03,.50,'#4a2a18');m.box(-.01,d+.02,.60,.22,.025,.46,'#7c4a2a',tex=1,c2='#5a3018',tf=1);m.sph(.15,d+.06,.60,.03,'#d8a030',gloss=.8)
    for x in(-.75,.75):m.box(x,d,.78,.22,.03,.20,'#4a2a18');m.box(x,d+.018,.78,.18,.02,.16,'#8cc0cc',gloss=.9);m.box(x,d+.035,.78,.012,.015,.16,'#4a2a18')
    m.box(w,0,.78,.03,.26,.20,'#4a2a18');m.box(w+.018,0,.78,.02,.22,.16,'#8cc0cc',gloss=.9);m.box(w+.035,0,.78,.015,.012,.16,'#4a2a18');m.box(0,d+.28,.05,.34,.12,.05,'#9c6a54',rd=.02)
    m.pop()
for i,c in enumerate(('#efe4cc','#ecd394','#c4d8d2')):P['hut%d'%i]=((lambda c:lambda m:hut(m,c))(c),1,90.5,dict(shadow_pad=1.7))
def lily(m,f):
    m.cyl(0,0,-.01,.34,.35,.035,'#4a8a48',rd=.015,gloss=.35);m.tor(0,0,.018,.335,.018,'#3f7840');[m.seg((0,0,.024),(.30*math.cos(a),.30*math.sin(a),.022),.010,.005,'#74ac5c') for a in[i*pi/4+.2 for i in range(8)]];m.box(.24,.24,0,.17,.05,.09,'#4a8a48',rd=.01,op=1,rt=(45,0,0))
    if f:
        for j,(n,r,t,l) in enumerate(((8,.10,25,.13),(7,.07,48,.12),(5,.03,70,.10))):
            for i in range(n):a=360*i/n+j*22;m.push(yaw=a);m.ell(r+.03,0,.07+j*.035,l*.62,.042,.020,'#e890b4' if j<1 else '#f4b4cc',rt=(0,0,-t));m.pop()
        m.sph(0,0,.13,.035,'#f2c838')
P['lily']=(lambda m:lily(m,0),0,90.5,{});P['lilyf']=(lambda m:lily(m,1),0,90.5,{})
def boat(m,a,L=1.5,W=.43,up=.36,col='#6a3c22',trim='#d09a2c',seats=(-.45,.1,.6),H=.33):
    m.push(yaw=a);m.hull(L,W,H,up,.055,col,gloss=.3,tex=8,c2='#54301c',tf=26)
    for s in(-1,1): # gunwale
        q=[];
        for i in range(17):u=-1+i/8;au=abs(u);w=W*max(1-au**2.2,.0004)**.75;q.append((u*L*.995,s*(w-.02),H+up*au**4))
        for i in range(16):m.seg(q[i],q[i+1],.030,.030,trim,gloss=.45)
        m.sph(s*L*.99,0,H+up+.02,.055,trim,gloss=.6)
    for u in seats:w=W*max(1-abs(u)**2.2,.0004)**.75;m.box(u*L,0,H*.80+up*abs(u)**4,.085,w-.035,.020,'#b8824a',rd=.01,tex=1,c2='#94622e',tf=1.2)
    m.pop()
for i in range(16):P['boat%d'%i]=((lambda i:lambda m:boat(m,i*11.25))(i),0,90.5,{})
for i,t in enumerate(('#c8452e','#2a6a94','#3a7a3c')):P['snake%d'%i]=((lambda t:lambda m:(boat(m,0,3.3,.36,1.05,'#33201a',t,()),m.push(-3.1,0,1.1),m.seg((0,0,0),(-.1,0,.45),.05,.02,'#d0a030',gloss=.7),m.pop()))(t),0,80,{})
P['bigboat']=(lambda m:boat(m,-45,2.9,1.05,.45,'#6a3c22','#d09a2c',(),.42),0,80,{})
@pr('oar',0,S=90.5) # lies along screen right
def _(m):m.push(yaw=-45);m.seg((-.75,0,0),(.55,0,0),.026,.030,'#b8824a');m.ell(.78,0,0,.27,.10,.030,'#d8a868',k=.03);m.pop()
P['isle']=(lambda m:(m.cyl(0,0,-.03,1.02,.98,.12,'#c8a468',rd=.05),m.cyl(0,0,.03,.92,.86,.12,'#648a44',rd=.05,k=.03),random.seed(2),[m.sph(r*math.cos(a),r*math.sin(a),.145,.035,'#749c50',k=.03) for r,a in[(random.random()**.5*.8,random.random()*6.28) for _ in range(44)]]),0,90.5,{})
def stone(m,c,g=.12):
    m.cyl(0,0,-.10,.55,.58,.26,c,rd=.07,gloss=g,tex=8,c2='#8e8e96' if c[1]!='e' else '#d09a20',tf=16)
P['stone']=(lambda m:stone(m,'#a6a6ac'),0,90.5,{});P['stoneon']=(lambda m:stone(m,'#e8b42c',.4),0,90.5,{})
def crate(m,c,c2):
    m.push(.5,.5,.31);m.box(0,0,0,.34,.34,.27,c,rd=.01,tex=8,c2=c2,tf=24)
    for a in(-1,1):
        for b in(-1,1):m.box(a*.355,b*.355,0,.045,.045,.31,c2,rd=.012);m.box(a*.355,0,b*.275,.040,.36,.040,c2,rd=.012);m.box(0,a*.355,b*.275,.36,.040,.040,c2,rd=.012)
    m.pop()
P['crate']=(lambda m:crate(m,'#b8844c','#8a5a2e'),1,90.5,dict(shadow_pad=.3));P['crateon']=(lambda m:crate(m,'#e8b83c','#b8841c'),1,90.5,dict(shadow_pad=.3))
P['pad']=(lambda m:(m.box(.5,.5,.015,.45,.45,.022,'#b82a50',rd=.02),m.box(.5,.5,.030,.38,.38,.014,'#e8a4b8',rd=.012),m.box(.5,.5,.036,.31,.31,.014,'#d86a8c',rd=.012)),1,90.5,{});P['padon']=(lambda m:(m.box(.5,.5,.015,.45,.45,.022,'#c8901c',rd=.02),m.box(.5,.5,.030,.38,.38,.014,'#f6dc8c',rd=.012)),1,90.5,{})
def plate(m,c,h):m.cyl(0,0,0,.62,.62,.05,'#8c8478',rd=.02);m.cyl(0,0,.03,.52,.50,h,c,rd=.03,gloss=.35)
P['plate']=(lambda m:plate(m,'#c8324f',.12),1,90.5,{});P['plateon']=(lambda m:plate(m,'#f0b428',.05),1,90.5,{})
@pr('basket',0)
def _(m):
    for j in range(9):
        t=j/8;r=.53*(1-t*.30)-.06*t*t;m.tor(0,0,.05+j*.085,r,.052,'#c89a54' if j%2 else '#b0823e',tex=7,c2='#8c6028',tf=20)
    m.ell(0,0,.76,.33,.33,.10,'#c89a54',tex=7,c2='#94682c',tf=16);m.sph(0,0,.89,.075,'#b82a50',gloss=.4)
@pr('wall',1,shadow_pad=.5)
def _(m):m.box(1.5,.25,.42,1.5,.20,.42,'#b8543a',rd=.02,tex=2,c2='#8a3a26',tf=6);m.box(1.5,.25,.88,1.55,.27,.06,'#d8c8a8',rd=.03)
@pr('gate',1,shadow_pad=.6)
def _(m):
    for x in(.2,3.2):m.box(x,.3,.85,.20,.28,.85,'#ecdfc4',rd=.02);m.box(x,.3,.06,.26,.34,.06,'#b8a890',rd=.02);m.box(x,.3,1.62,.25,.33,.05,'#d8c8a8',rd=.02)
    m.box(1.7,.3,1.74,1.85,.36,.05,'#4a2a1c');m.hip(1.7,.3,1.78,1.98,.48,1.5,.01,.50,'#a8492c',tex=2,c2='#6e2818',tf=9);m.box(1.7,.3,2.28,1.5,.03,.03,'#6e2818',rd=.02)
    for x in(.9,1.7,2.5):m.sph(x,.62,1.60,.06,'#e0a01c',gloss=.7)
@pr('door',0)
def _(m):
    m.box(1.3,.12,.58,1.30,.07,.56,'#7c4a2a',rd=.02,tex=8,c2='#5f3620',tf=14)
    for i in range(9):m.box(.15+i*.2875,.19,.58,.028,.03,.54,'#5a3018',rd=.01)
    for z in(.18,.98):m.box(1.3,.20,z,1.28,.03,.045,'#c8901e',rd=.01,gloss=.6)
    for x in(1.12,1.48):m.push(x,.26,.60,pitch=90);m.tor(0,0,0,.07,.018,'#e0a01c',gloss=.8);m.pop()
@pr('hay',1,shadow_pad=.4)
def _(m):
    for y in(0,1.1,2.2):
        for z,w,o in((.30,.46,0),(.86,.42,.05)):m.box(.5,.55+y,z,w,.50-o,.27,'#dcb44c',rd=.09,tex=1,c2='#b88c2c',tf=3.2);[m.box(.5,.55+y+q,z,w+.012,.025,.28,'#8a5a2e',rd=.02) for q in(-.22,.22)]
P['logs']=(lambda m:[(m.push(0,.35+i*.62,.24),m.seg((0,-.24,0),(0,.24,0),.23,.23,'#7a5236',tex=1,c2='#5a3a24',tf=1),m.pop()) for i in range(6)],1,90.5,dict(shadow_pad=.4))
@pr('branch',1,shadow_pad=1.5)
def _(m):
    for y in(.05,4.85):m.seg((0,y,0),(0,y,1.95),.10,.085,'#7a5236')
    m.tube([(0,0,1.95),(0,2.4,1.70),(0,4.9,1.95)],.115,.105,'#7a5236',n=10);random.seed(5)
    for i in range(130):y=.2+random.random()*4.5;a=random.random()*6.28;r=.12+random.random()*.20;m.ell(r*math.cos(a),y,1.76+r*math.sin(a)*.8,.10,.055,.025,('#4f8a34','#64a044','#3f7a34')[i%3],rt=(random.random()*360,0,random.random()*80-40),gloss=.2)
P['puff']=(lambda m:[m.sph(x,y,z,r,'#ecd6b0',k=.10) for x,y,z,r in((0,0,.4,.42),(.3,-.1,.3,.30),(-.3,.12,.32,.32),(.05,.32,.28,.30),(0,-.3,.34,.30),(.1,.05,.70,.28))],0,60,{})
def btemple(m):
    w,r,r2='#dcc49a','#94502c','#5a2a14'
    m.box(0,0,.10,1.65,1.65,.10,'#a89880',rd=.02);m.box(0,0,.27,1.45,1.45,.08,'#c4b498',rd=.02);m.box(0,0,.85,1.0,1.0,.52,w)
    for a in range(-1,2):
        for q in(0,90,180,270):m.push(yaw=q);m.cyl(a*1.22,1.22,.35,.07,.07,1.05,'#8a5630');m.pop()
    m.box(0,0,1.40,1.55,1.55,.03,'#4a2a1c');m.hip(0,0,1.43,1.70,1.70,.68,.68,.85,r,tex=2,c2=r2,tf=7);m.box(0,0,2.38,.62,.62,.20,w);m.hip(0,0,2.56,1.10,1.10,.02,.02,1.15,r,tex=2,c2=r2,tf=7)
    for q in(0,90,180,270):m.push(yaw=q);m.seg((1.70,1.70,1.45),(.68,.68,2.28),.05,.05,r2);m.seg((1.10,1.10,2.58),(.02,.02,3.70),.045,.04,r2);m.pop()
    m.cyl(0,0,3.62,.13,.05,.16,'#d8a020',gloss=.8);m.sph(0,0,3.86,.11,'#d8a020',gloss=.8);m.seg((0,0,3.9),(0,0,4.25),.05,.012,'#d8a020',gloss=.8)
    for q in(0,-90):m.push(yaw=q);m.box(0,1.01,.80,.30,.03,.46,'#3a1c10');m.box(0,1.03,.78,.22,.03,.40,'#ffc860');[m.box(x,1.01,.95,.13,.03,.18,'#ffc860') for x in(-.65,.65)];[m.cyl(x,1.36,.35,.05,.03,.05,'#d8a020',gloss=.8) or m.sph(x,1.36,.44,.04,'#ffd070') for x in(-.9,-.5,.5,.9)];m.pop()
P['temple']=(btemple,1,90.5,dict(ss=2,shadow_pad=2.6))
def parasol(m,c,c2):
    m.seg((0,0,-.5),(0,0,.42),.025,.025,'#d8a020',gloss=.7);m.ell(0,0,.12,.52,.52,.34,c,gloss=.35,zmin=0,tex=7,c2=c2,tf=8);m.sph(0,0,.48,.05,'#d8a020',gloss=.8)
    for i in range(18):a=i*pi/9;m.ell(.52*math.cos(a),.52*math.sin(a),.07,.045,.045,.085,'#f0d078',gloss=.5)
P['paraR']=(lambda m:parasol(m,'#c8321f','#e8b02c'),0,90.5,{});P['paraY']=(lambda m:parasol(m,'#e8b02c','#b82a50'),0,90.5,{})
def room(m,w,d,door,win,pal=0):
    H=2.7;A,B=('#c23a5e','#f6e6c4') if pal else ('#2a7f7a','#ecd6a8');m.box(w/2,d/2,-.10,w/2,d/2,.10,'#a8442e',rd=.01)
    n=.5
    for i in range(int(w)):
        for j in range(int(d)):
            if not pal:m.box(i+.5,j+.5,-.02,.485,.485,.025,'#b04a34' if (i+j)%2 else '#a03e2a',rd=.012,gloss=.25);continue
            q=(i+j)%2;m.box(i+.5,j+.5,-.02,.49,.49,.025,'#efe0bc' if q else '#2f7f8e',rd=.008,gloss=.4);f='#2f7f8e' if q else '#efe0bc'
            for t in range(4):a=t*pi/2+pi/4;m.ell(i+.5+.17*math.cos(a),j+.5+.17*math.sin(a),.004,.16,.062,.006,f,rt=(math.degrees(a),0,0),gloss=.4)
            m.ell(i+.5,j+.5,.006,.06,.06,.007,'#c23a5e',gloss=.4)
    for ax in(0,1):
        L=w if ax==0 else d;m.push(yaw=0 if ax==0 else 90,sc=1)
        # wall lies along local x from 0..L; inner face towards +y for ax0; for ax1 inner face is towards -y local
        s=1 if ax==0 else -1;m.box(L/2,-s*.11,H/2,L/2+.11,.11,H/2,B,rd=.01);m.box(L/2,s*.012,.50,L/2,.02,.50,A,rd=.008);m.box(L/2,s*.02,1.02,L/2,.03,.035,'#c8901e',rd=.01);m.box(L/2,s*.02,.06,L/2,.03,.06,'#8a2444' if pal else '#1c5a58',rd=.01);m.box(L/2,-s*.10,H+.04,L/2+.16,.17,.06,'#7a4a2c',rd=.02)
        if ax==0:
            x=win+.85;m.box(x,.0,1.72,.88,.05,.55,'#7a4a2c',rd=.02);m.box(x,.02,1.72,.78,.045,.45,'#a8dce8',gloss=.6);m.ell(x,.03,1.32,.7,.06,.20,'#7cac58',zmin=-.02);m.box(x,.06,1.72,.03,.03,.46,'#7a4a2c');m.box(x,.06,1.72,.78,.03,.025,'#7a4a2c');m.box(x,.12,1.15,.95,.12,.035,'#8a5a34',rd=.02)
            m.box(1.55,.16,1.50,1.12,.17,.035,'#8a5a34',rd=.015,tex=1,c2='#6a4020',tf=1);[m.box(xx,.10,1.40,.03,.10,.09,'#6a4020') for xx in(.7,2.4)]
            fs=[('#e8a014',),('#b82a1c',),('#2a201c',),('#8aa050',),('#a86a3a',)]
            for i,(c,) in enumerate(fs):xx=.72+i*.42;m.cyl(xx,.17,1.54,.125,.125,.27,c,gloss=.5);m.cyl(xx,.17,1.80,.135,.135,.07,'#8a5a34')
        else:
            x=door+.67;m.box(x,0,1.05,.70,.05,1.08,'#5a3420',rd=.02);m.box(x,-.04,1.02,.60,.04,1.0,'#94603a',rd=.02,tex=8,c2='#7a4a2a',tf=9)
            for z in(.55,1.45):m.box(x,-.075,z,.42,.02,.34,'#7a4a2a',rd=.02);m.box(x,-.09,z,.36,.02,.28,'#8e5a34',rd=.02)
            m.sph(x-.48,-.12,1.0,.05,'#d8a030',gloss=.8);m.box(1.5,-.01,1.82,.68,.04,.48,'#7a4a2c',rd=.02);m.box(1.5,-.04,1.82,.60,.03,.40,'#2a4038')
            for i in range(4):m.box(1.5-.1*(i%2),-.075,2.05-i*.15,.40-.08*(i%3),.006,.018,'#dce4d4')
        m.pop()
P['room7']=(lambda m:room(m,7,7,4.4,4),0,90.5,dict(ss=2));P['room86']=(lambda m:room(m,8,7,4.6,4.5),0,90.5,dict(ss=2));P['room8b']=(lambda m:room(m,8,8,5.6,5,1),0,90.5,dict(ss=2));P['room8']=(lambda m:room(m,8,8,5.6,5),0,90.5,dict(ss=2))
def table(m,w,d,h,legs=1):
    if legs:
        for x in(.18,w-.18):
            for y in(.18,d-.18):m.box(x,y,h/2-.05,.075,.075,h/2-.05,'#7a4a28',rd=.02)
        m.box(w/2,d/2,h-.20,w/2-.16,d/2-.16,.09,'#7a4a28',rd=.02)
    else:
        m.box(w/2,d/2,h/2,w/2-.12,d/2-.12,h/2-.05,'#7a4a28',rd=.02)
        for i in range(int(w/.7)):m.box((i+.5)*w/int(w/.7),d-.11,h/2-.02,w/int(w/.7)/2-.07,.02,h/2-.16,'#905c34',rd=.015)
        for i in range(int(d/.7)):m.box(w-.11,(i+.5)*d/int(d/.7),h/2-.02,.02,d/int(d/.7)/2-.07,h/2-.16,'#905c34',rd=.015)
    n=max(3,round(d/.5))
    for i in range(n):m.box(w/2,(i+.5)*d/n,h-.05,w/2,d/n/2-.006,.05,'#c08c52' if i%2 else '#b8824a',rd=.018,tex=1,c2='#9c6a36',tf=1.1,gloss=.2)
for n,a in dict(t_4730=(4.7,3,.9,0),t_3030=(3,3,.8,0),t_4230=(4.2,3,.95,0),t_2626=(2.6,2.6,.7,0),t_2622=(2.6,2.2,.7,0),t_4024=(4,2.4,.95,0),t_leg=(2.5,1.9,.94,1)).items():P[n]=((lambda a:lambda m:table(m,*a))(a),1,90.5,dict(shadow_pad=.7))
@pr('stove',1,shadow_pad=.4)
def _(m):
    m.box(0,0,.27,.95,.95,.27,'#a8492c',rd=.03,tex=2,c2='#7c3420',tf=7);m.box(0,0,.545,.92,.92,.03,'#8a3c26',rd=.02)
    for y,yaw in((.95,0),):m.box(0,y,.20,.62,.10,.13,'#1c0c08',rd=.05);[m.ell(x,y+.10,.17,.07,.05,.11,'#f8902c' if i%2 else '#ffc84a',gloss=0) for i,x in enumerate((-.42,-.2,0,.22,.44))]
    m.cyl(0,0,.55,.84,.88,.07,'#26292e',rd=.02,gloss=.5);m.cyl(0,0,.60,.80,.80,.025,'#3c4148',gloss=.35)
P['ds1']=(lambda m:(m.ell(0,0,.0,.42,.40,.055,'#fbf0d2',gloss=.3),m.ell(.2,.2,.0,.18,.16,.04,'#fbf0d2',k=.05)),0,90.5,{})
P['ds2']=(lambda m:(m.cyl(0,0,0,.70,.68,.030,'#fbf0d2',rd=.012),[m.tor(0,0,.030,r,.012,'#ecd8a4',k=.01) for r in(.15,.30,.45,.58)]),0,90.5,{})
P['ds3']=(lambda m:m.cyl(0,0,0,.70,.69,.035,'#d8984a',rd=.014,tex=3,c2='#a8642a',tf=17),0,90.5,{})
@pr('jug',0,S=150) # screen-facing, tilts left spout
def _(m):
    m.push(yaw=-45);m.push(0,0,0);m.cyl(0,0,0,.24,.20,.34,'#b8c0c6',rd=.04,gloss=.9);m.cyl(0,0,.30,.20,.25,.10,'#b8c0c6',k=.02,gloss=.9);m.cyl(0,0,.34,.17,.215,.10,'#1a1a1a',op=1);m.cyl(0,0,.10,.18,.20,.27,'#b06a34',gloss=.6);m.tor(0,0,.40,.250,.018,'#d0d8dc',gloss=.9);m.seg((.20,0,.36),(.34,0,.41),.06,.03,'#b8c0c6',k=.05,gloss=.9);m.tube([(-.22,0,.34),(-.46,0,.32),(-.42,0,.08),(-.22,0,.08)],.026,.026,'#8a9298',n=10,gloss=.8);m.pop();m.pop()
@pr('dish',1)
def _(m):m.cyl(0,0,0,.95,1.22,.12,'#b8801c',rd=.04,gloss=.8);m.cyl(0,0,.06,.95,1.10,.12,'#8a5a10',op=1);m.cyl(0,0,.03,1.02,1.04,.03,'#d8a030',gloss=.8);m.tor(0,0,.11,1.17,.05,'#e0ac34',gloss=.85)
for v,r,c in((1,.27,'#b8c0c8'),(2,.31,'#c8803c'),(5,.36,'#c0c8d0'),(10,.42,'#dca42c')):P['coin%d'%v]=((lambda r,c:lambda m:(m.cyl(0,0,0,r,r,.065,c,rd=.018,gloss=.8,tex=0),m.tor(0,0,.062,r*.84,.014,c,gloss=.9)))(r,c),0,90.5,{})
@pr('belt',1,shadow_pad=.3)
def _(m):
    m.box(3.9,3.1,.30,4.0,.50,.30,'#4a5866',rd=.03);m.box(3.9,3.1,.62,4.1,.62,.075,'#3a4450',rd=.05,gloss=.3);m.box(3.9,3.1,.695,4.05,.50,.012,'#2a2e34',rd=.008)
    for s in(-1,1):m.box(3.9,3.1+s*.57,.72,4.1,.045,.05,'#8a98a4',rd=.03,gloss=.6);[m.sph(.3+i*.72,3.1+s*.51,.42,.035,'#c0ccd4',gloss=.7) for i in range(11)]
P['push']=(lambda m:(m.box(0,0,.17,.36,.08,.17,'#c8324f',rd=.05,gloss=.35),m.box(0,0,.17,.24,.10,.06,'#f0b8c4',rd=.03)),0,90.5,{})
@pr('sbasket',1,shadow_pad=.2)
def _(m):
    for j in range(6):m.tor(0,0,.05+j*.072,.40+j*.034,.045,'#c89a54' if j%2 else '#b0823e',tex=7,c2='#8c6028',tf=20)
    m.cyl(0,0,.0,.40,.44,.12,'#6a4420');m.tor(0,0,.47,.585,.055,'#d8ac64',tex=7,c2='#94682c',tf=26)
@pr('leaf',1)
def _(m):
    m.push(3.95,4.2,0,yaw=-38.5);m.ell(0,0,.0,2.20,1.05,.045,'#45803a',gloss=.45,tex=1 if 0 else 0);
    for i in range(-15,16):
        x=i*.135;w=1.05*math.sqrt(max(0,1-(x/2.2)**2))
        for s in(-1,1):m.seg((x,0,.040),(x+.16,s*w*.96,.012),.022,.014,'#58944a',k=.03,gloss=.4)
    m.seg((-2.25,0,.045),(2.2,0,.045),.045,.028,'#a8cc74',gloss=.4);m.pop()
def stump(m,h,r,c,t,c2):m.cyl(0,0,0,r,r,h,c,rd=.03,tex=1,c2='#5a3018',tf=1);m.cyl(0,0,h-.04,r+.03,r+.03,.06,t,rd=.025,tex=5 if 0 else 0,c2=c2,gloss=.3)
P['stump']=(lambda m:stump(m,.45,.48,'#7a4a28','#c08c52','#a8703a'),1,90.5,dict(shadow_pad=.2));P['seat']=(lambda m:stump(m,.10,.55,'#7a4a28','#c08c52','#a8703a'),1,90.5,{});P['ped']=(lambda m:stump(m,.30,.60,'#1f6f6a','#6cc0b8','#fff'),1,90.5,dict(shadow_pad=.2));P['pedon']=(lambda m:stump(m,.30,.60,'#1f6f6a','#f2c438','#fff'),1,90.5,dict(shadow_pad=.2))
@pr('obox',1,shadow_pad=.4)
def _(m):
    m.push(.6,.6,0);m.box(0,0,.33,.60,.60,.33,'#b07c44',rd=.02,tex=8,c2='#8a5a2e',tf=15);m.box(0,0,.45,.51,.51,.40,'#5a3418',op=1,rd=.01);m.box(0,0,.06,.52,.52,.03,'#4a2a16')
    for z in(.12,.54):m.box(0,.60,z,.62,.022,.045,'#7a4a24',rd=.01);m.box(.60,0,z,.022,.62,.045,'#7a4a24',rd=.01)
    m.push(0,-.60,.66,pitch=-62);m.box(0,-.32,0,.60,.32,.03,'#c08c52',rd=.015,tex=8,c2='#94622e',tf=15);m.pop();m.pop()
@pr('train',1,shadow_pad=1.9,ss=2)
def _(m): # one carriage, x 0..8.9, near side at y=1.5
    m.box(4.45,.1,.32,4.35,1.25,.13,'#2a2a30',rd=.03);m.box(4.45,.1,.75,4.42,1.40,.38,'#24688c',rd=.06,gloss=.4);m.box(4.45,.1,1.70,4.42,1.40,.58,'#3080a8',rd=.06,gloss=.4);m.box(4.45,.1,1.17,4.44,1.42,.05,'#e8b83c',rd=.02,gloss=.4);m.box(4.45,.1,2.32,4.46,1.46,.07,'#e8e0cc',rd=.06);m.ell(4.45,.1,2.32,4.40,1.40,.26,'#f0eadc',zmin=0)
    for k in range(3):
        x=1.45+k*3;m.box(x,1.52,1.74,1.0,.03,.50,'#1a4a64',rd=.03);m.box(x,1.45,1.74,.90,.40,.42,'#102a3a',op=1,rd=.03);m.box(x,1.02,1.74,.95,.03,.48,'#1a3444');m.box(x,1.56,1.27,.98,.05,.035,'#d8c8a0',rd=.02)
        for u in(-.75,.75):m.push(x+u,1.42,.20,pitch=90);m.cyl(0,0,-.06,.20,.20,.12,'#3a3a42',rd=.03,gloss=.5);m.cyl(0,0,-.10,.09,.09,.08,'#9aa0a8',gloss=.8);m.pop()
        if k<2:m.box(x+1.5,1.51,1.50,.26,.02,.72,'#1f5a78',rd=.02);m.box(x+1.5,1.53,1.85,.16,.015,.22,'#8cc0cc',gloss=.9)
    for x in(-.02,8.92):m.box(x,.1,.6,.10,.35,.15,'#1a1a20')
def buoy(m,c):m.tor(0,0,.10,.34,.13,c,tex=7,c2='#f6f2e8',tf=4,gloss=.4);m.cyl(0,0,.05,.26,.20,.20,'#f6f2e8',rd=.04,gloss=.3);m.sph(0,0,.30,.10,c,gloss=.5)
P['buoy']=(lambda m:buoy(m,'#d0402c'),0,90.5,{});P['buoyon']=(lambda m:buoy(m,'#f0b428'),0,90.5,{})
@pr('post',0)
def _(m):m.seg((0,0,.1),(0,0,1.55),.045,.045,'#f6f2e8');[m.box(0,0,z,.05,.05,.09,'#d0402c',rd=.04) for z in(.55,.95,1.35)];m.sph(0,0,.10,.24,'#d0402c',gloss=.5);m.tor(0,0,.10,.235,.035,'#f6f2e8');m.sph(0,0,1.6,.065,'#e8b02c',gloss=.7)
def lotus(m,o):
    m.cyl(0,0,-.03,.50,.52,.05,'#3f7f48',rd=.02,gloss=.3)
    for j,(n,r,l) in enumerate(((9,.15,.27),(8,.10,.25),(6,.05,.21))):
        t=(24,42,60)[j] if o else (72,80,86)[j]
        for i in range(n):m.push(yaw=360*i/n+j*21);m.push(r,0,.05+j*.02,roll=-t);m.ell(l*.8,0,0,l*.85,.115 if o else .13,.028,('#d8608c','#e884a8','#f4b0c8')[j],gloss=.2);m.pop();m.pop()
    if o:m.cyl(0,0,.08,.12,.10,.10,'#f0c838');m.ell(0,0,.30,.045,.045,.12,'#ffa838',gloss=0);m.ell(0,0,.32,.022,.022,.07,'#fff2b0')
P['lotus0']=(lambda m:lotus(m,0),0,90.5,{});P['lotus1']=(lambda m:lotus(m,1),0,90.5,{})
def log(m,c,c2):m.seg((-.95,0,.06),(.95,0,.06),.27,.27,c,tex=1,c2=c2,tf=1);m.box(1.12,0,.06,.16,.4,.4,c,op=1);m.box(-1.12,0,.06,.16,.4,.4,c,op=1);m.push(.955,0,.06,roll=90);m.cyl(0,0,-.02,.24,.23,.04,'#dcb27c');[m.tor(0,0,.02,r,.008,'#a8763c') for r in(.08,.15,.21)];m.pop();m.sph(-.3,.18,.24,.07,c2,k=.05)
P['log']=(lambda m:log(m,'#8a5a36','#5f3c22'),0,90.5,{});P['logon']=(lambda m:log(m,'#e0aa30','#b07c1c'),0,90.5,{})
for k,(a,b) in dict(red=('#c8281f','#e04a34'),yellow=('#f0b01c','#f8cc48'),blue=('#2a56b8','#4a7ad8'),green=('#3f8a34','#64ac4c'),white=('#ece8de','#ffffff'),black=('#26222c','#46404e')).items():P['mari_'+k]=((lambda a,b:lambda m:marig(m,0,0,.03,.17,a,b))(a,b),0,90.5,{})
P['lantern']=(lambda m:(m.push(yaw=-45),m.box(0,0,0,.95,.16,.40,'#f0a04a',rd=.15,gloss=.1),m.box(0,0,.43,.26,.10,.05,'#7c2a1c',rd=.03),m.box(0,0,-.43,.26,.10,.05,'#7c2a1c',rd=.03),m.tor(0,0,.56,.07,.015,'#d8a020',rt=(0,90,0)),[m.seg((x,0,-.46),(x,0,-.66),.018,.010,'#c8324f') for x in(-.12,0,.12)],m.pop()),0,90.5,{})
@pr('racket',0,S=150)
def _(m):
    m.push(yaw=-45);m.push(pitch=90-35);
    m.tor(0,0,0,.30,.028,'#1f7f7a',gloss=.4)
    for i in range(-4,5):w=.30*math.sqrt(1-(i/4.6)**2);m.seg((i*.065,-w,0),(i*.065,w,0),.007,.007,'#e8f0ea');m.seg((-w,i*.065,0),(w,i*.065,0),.007,.007,'#e8f0ea')
    m.seg((0,.31,0),(0,.95,0),.035,.045,'#7a4a28');m.pop();m.pop()
def sleeper(m,grump=0,br=0):
    m.push(yaw=-45);sk='#94592f';D='#7c4826';hr='#181012';K=dict(gloss=.14)
    m.box(0,-.10,.30,.60,.10,.42,'#a8321f',rd=.09,rt=(0,-14,0));m.box(0,.12,.06,.62,.36,.08,'#b83a24',rd=.07);m.box(0,.12,.10,.52,.30,.075,'#1f7f7a',rd=.06);m.box(0,-.01,.32,.50,.07,.36,'#1f7f7a',rd=.07,rt=(0,-14,0))
    m.ell(0,.13,.36,.245+br*.01,.20+br*.012,.26,sk,**K);m.ell(0,.17,.27,.235,.20+br*.012,.17,sk,k=.06,**K);m.sph(0,.375+br*.012,.27,.012,'#5a3018',k=.01)
    m.ell(0,.20,.15,.26,.24,.10,'#f6f2ea',k=.02);m.tor(0,.20,.115,.245,.012,'#c9962b')
    for s in(-1,1):
        m.seg((s*.13,.26,.12),(s*.21,.50,.10),.085,.075,'#f6f2ea',k=.03);m.seg((s*.21,.50,.10),(s*.22,.66,.075),.052,.042,sk,**K);m.ell(s*.235,.72,.10,.050,.045,.085,sk,k=.02,**K);[m.sph(s*.235+(t-1.5)*.024,.735,.185,.0165,sk,k=.008,**K) for t in range(4)]
        m.seg((s*.235,.08,.50),(s*.36,.16,.32),.068,.056,sk,k=.03,**K);m.seg((s*.36,.16,.32),(s*.38,.32,.18),.052,.044,sk,**K);m.ell(s*.375,.355,.165,.050,.058,.042,sk,k=.02,**K)
    m.tube([(.16,.02,.60),(.20,.20,.56),(.17,.31,.36),(.15,.30,.24)],.050,.055,'#c8452e',n=10,k=.02);m.seg((0,.10,.55),(0,.12,.66),.075,.075,sk,k=.04,**K)
    m.push(0,.12,.655,pitch=22,sc=2.25);m.ell(0,0,.165,.152,.142,.158,sk,**K);m.ell(0,.035,.095,.118,.108,.090,sk,k=.05,**K)
    for s in(-1,1):m.ell(s*.155,-.005,.140,.028,.034,.045,sk,k=.015,**K);m.ell(s*.163,.012,.140,.014,.018,.026,D)
    m.ell(0,-.020,.205,.162,.150,.135,hr,gloss=.5);m.add(1,(0,.165,.100),[.165,.095,.115,.06],sk,.3,op=1);m.ell(0,.022,.150,.134,.122,.122,sk,k=.03,**K)
    m.ell(0,.150,.125,.030,.032,.027,sk,k=.018,**K)
    for s in(-1,1):
        x=s*.058;m.ell(x,.122,.150,.034,.022,.026,sk,k=.01,**K);m.tube([(x-.030,.140,.150),(x,.158,.130),(x+.030,.138,.150)],.0055,.0055,'#1c1014',n=6)
        m.ell(x*1.03,.134,.198-(.010 if grump else 0),.034,.012,.0085,hr,rt=(0,0,s*(24 if grump else -6)));m.seg((s*.004,.156,.092),(s*.062,.128,.080),.017,.007,'#1c1216',k=.004)
    m.ell(0,.138,.060,.018+br*.010,.018,.012+br*.010,'#4a1418');m.pop();m.pop()
for i in range(3):P['sleep%d'%i]=((lambda i:lambda m:sleeper(m,0,i-1))(i),0,300,dict(ss=3))
P['sleepx']=(lambda m:sleeper(m,1,-1),0,300,dict(ss=3))
if __name__=='__main__':
    import sys,time;t=time.time();ims=[]
    for n,(f,g,S,o) in P.items():
        if n.startswith('boat') and n not in('boat0','boat4','boat7') or n.startswith('mari_') and n!='mari_red' or n in('sleep0','sleep2','hut1','hut2','room86','room8','room8b','snake1','snake2','bushy','bushm'):continue
        m=M();m.push(yaw=45);f(m);t1=time.time();i,ox,oy=m.render(S=S*.8 if S<200 else S*.7,ground=bool(g),**{'ss':2,**o,'ss':2});ims.append((n,i));dt=time.time()-t1
        if dt>4:print(n,round(dt,1))
    print(time.time()-t);W=2000;C=Image.new('RGB',(W,3600),'#a8b890');x=y=rh=0
    ims.sort(key=lambda q:-q[1].shape[0])
    for n,i in ims:
        i=Image.fromarray(i)
        if x+i.width>W:x=0;y+=rh+4;rh=0
        C.paste(i,(x,y),i);x+=i.width+4;rh=max(rh,i.height)
    C.crop((0,0,W,y+rh)).save('/tmp/c.png')
