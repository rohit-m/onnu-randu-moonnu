# Models for the tea shop game
from props import *
from icons import ic,cup,treef
br='#c8901e';st='#b4bcc2'
@pr('k_tea',1,shadow_pad=.5)
def _(m):
    m.box(0,0,.30,.48,.46,.30,'#a8492c',rd=.03,tex=2,c2='#7c3420',tf=8);m.box(0,0,.61,.52,.50,.03,'#8f8478',rd=.02);m.box(.0,.44,.22,.20,.06,.13,'#1c0c08',rd=.04)
    for i,x in enumerate((-.10,0,.10)):m.ell(x,.50,.18,.05,.03,.09,'#f8902c' if i%2 else '#ffc84a',gloss=0)
    m.cyl(-.08,-.06,.64,.27,.27,.44,br,rd=.05,gloss=.75);m.tor(-.08,-.06,.72,.275,.018,'#e0b040',gloss=.8);m.tor(-.08,-.06,1.0,.275,.018,'#e0b040',gloss=.8);m.ell(-.08,-.06,1.08,.26,.26,.15,br,gloss=.75,k=.02);m.cyl(-.08,-.06,1.18,.05,.05,.12,br,gloss=.7);m.sph(-.08,-.06,1.32,.055,'#7a3a1c')
    m.seg((-.08,.18,.74),(-.08,.34,.74),.028,.022,'#e0b040',gloss=.8);m.seg((-.08,.29,.74),(-.08,.29,.84),.014,.022,'#7a3a1c');m.cyl(.32,.18,.64,.10,.12,.10,st,gloss=.8)
@pr('k_coffee',1,shadow_pad=.5)
def _(m):
    m.box(0,0,.32,.46,.42,.32,'#7a4a28',rd=.03);m.box(0,.41,.32,.36,.02,.22,'#905c34',rd=.015);m.box(.45,0,.32,.02,.32,.22,'#905c34',rd=.015);m.box(0,0,.66,.52,.48,.04,'#c08c52',rd=.02,tex=1,c2='#9c6a36',tf=1.1)
    m.cyl(-.10,-.05,.70,.21,.21,.27,st,rd=.03,gloss=.9);m.tor(-.10,-.05,.97,.225,.016,'#d4dade',gloss=.9);m.cyl(-.10,-.05,.97,.20,.20,.25,st,rd=.03,gloss=.9);m.ell(-.10,-.05,1.22,.20,.20,.07,'#c4ccd2',gloss=.9);m.sph(-.10,-.05,1.31,.045,'#2a2024',gloss=.6)
    m.cyl(.30,.20,.70,.12,.15,.07,st,gloss=.9);m.cyl(.30,.20,.72,.08,.10,.14,'#d4dade',gloss=.9);m.cyl(.30,.20,.85,.085,.085,.012,'#4a2614')
@pr('k_island',1,shadow_pad=.4)
def _(m):
    m.box(0,0,.36,1.22,.48,.36,'#1f6f6a',rd=.03);m.box(0,0,.10,1.25,.51,.10,'#184f4c',rd=.02)
    for i in range(5):m.box(-.96+i*.48,.49,.42,.19,.015,.22,'#2f8a84',rd=.015)
    m.box(1.23,0,.42,.015,.36,.22,'#2f8a84',rd=.015);m.box(0,0,.76,1.32,.58,.045,'#c08c52',rd=.025,tex=1,c2='#9c6a36',tf=1.1,gloss=.2)
@pr('k_milk',1,shadow_pad=.4)
def _(m):m.box(0,0,.10,.40,.40,.10,'#7a4a28',rd=.02);m.cyl(0,0,.20,.30,.30,.46,st,rd=.05,gloss=.85);m.cyl(0,0,.62,.29,.16,.16,st,rd=.03,gloss=.85,k=.03);m.cyl(0,0,.76,.17,.19,.12,'#cdd4d8',rd=.03,gloss=.9);m.ell(0,0,.89,.17,.17,.05,'#dfe4e8',gloss=.9);m.tor(0,0,.40,.305,.014,'#d8dee2',gloss=.9);[m.push(s*.30,0,.56,roll=90) and m.tor(0,0,0,.07,.018,'#9aa2a8',gloss=.8) or m.pop() for s in(-1,1)]
def kudam(m,c=br):m.ell(0,0,.28,.32,.32,.26,c,gloss=.75);m.cyl(0,0,.46,.17,.13,.12,c,k=.05,gloss=.75);m.tor(0,0,.60,.17,.028,'#e0b040',gloss=.85);m.cyl(0,0,.545,.13,.13,.06,'#7cc4dc',gloss=.9);m.tor(0,0,.28,.315,.012,'#e0b040',gloss=.85)
@pr('k_water',1,shadow_pad=.4)
def _(m):m.box(0,0,.12,.42,.42,.12,'#7a4a28',rd=.02);m.push(0,0,.22);kudam(m);m.pop()
@pr('k_uruli',1,shadow_pad=.5)
def _(m):
    m.box(0,0,.24,.50,.50,.24,'#a8492c',rd=.03,tex=2,c2='#7c3420',tf=8);[m.ell(x,.52,.16,.05,.03,.09,'#ffb030',gloss=0) for x in(-.12,0,.12)];m.cyl(0,0,.48,.30,.58,.24,br,rd=.03,gloss=.75);m.cyl(0,0,.56,.30,.545,.24,'#000',op=1);m.cyl(0,0,.55,.35,.50,.12,'#f0d8a8',gloss=.6);m.tor(0,0,.72,.575,.026,'#e0b040',gloss=.8)
    random.seed(3);[m.ell(.36*random.random()*math.cos(a),.36*random.random()*math.sin(a),.675,.05,.03,.02,('#b8702c','#6a2a1c')[i%2],rt=(i*40,0,0)) for i,a in enumerate([random.random()*6.28 for _ in range(12)])];m.seg((.15,.1,.68),(.55,-.35,1.1),.025,.02,'#7a4a28')
@pr('k_cafe',1,shadow_pad=.3)
def _(m):m.cyl(0,0,0,.26,.24,.05,'#6a4024',rd=.02);m.cyl(0,0,.03,.06,.05,.50,'#7a4a28',k=.03);m.cyl(0,0,.52,.47,.47,.06,'#c08c52',rd=.025,tex=1,c2='#a8743c',tf=1.2,gloss=.3);m.tor(0,0,.555,.455,.014,'#9c6a36')
@pr('k_seat',1)
def _(m):
    m.cyl(0,0,.26,.23,.23,.06,'#b83a30',rd=.03,gloss=.2)
    for i in range(4):a=i*pi/2+.4;m.seg((.14*math.cos(a),.14*math.sin(a),.27),(.20*math.cos(a),.20*math.sin(a),.02),.026,.022,'#6a4024')
@pr('k_well',1,shadow_pad=1.)
def _(m):
    for j in range(4):m.tor(0,0,.08+j*.15,.66,.115,'#a09a92' if j%2 else '#8e8880',tex=7,c2='#7a746c',tf=14)
    m.cyl(0,0,-.02,.58,.58,.42,'#2a6a84',gloss=.9)
    for s in(-1,1):m.seg((s*.70,0,.0),(s*.70,0,1.65),.065,.055,'#7a4a28')
    m.seg((-.85,0,1.60),(.85,0,1.60),.055,.055,'#8a5a34');m.push(0,0,1.60,yaw=0,roll=90);m.tor(0,0,0,.13,.035,'#4a4a50',gloss=.5);m.pop();m.seg((0,.12,1.55),(0,.12,.95),.012,.012,'#d8c090');m.cyl(0,.12,.72,.11,.14,.22,st,gloss=.8);m.hip(0,0,1.72,.98,.55,.80,.01,.40,'#a8492c',tex=2,c2='#6e2818',tf=9)
@pr('k_plant',1,shadow_pad=1.3,ss=2)
def _(m):
    m.tube([(0,0,0),(.02,0,.8),(-.03,0,1.5)],.13,.075,'#8a9a4c',n=8,tex=8,c2='#6a7434',tf=6)
    for i in range(8):
        a=i*2*pi/8+.3;L=1.0+.15*(i%2);g=('#5a8a38','#6c9a44')[i%2];B=[]
        for t in[j/9 for j in range(10)]:B.append(np.array([L*t*math.cos(a),L*t*math.sin(a),1.45+.62*math.sin(t*2.1)-.45*t*t]))
        for j in range(9):
            m.seg(B[j],B[j+1],.018,.014,'#b8c870');d=B[j+1]-B[j];w=.19*math.sin(pi*(.12+.82*j/9))+.02;mid=(B[j]+B[j+1])/2
            m.push(*mid,yaw=math.degrees(a),roll=-math.degrees(math.atan2(d[2],math.hypot(d[0],d[1]))));m.ell(0,0,0,.115,w,.012,g,gloss=.3,k=.01);m.pop()
    m.tube([(0,.05,1.4),(.12,.30,1.35),(.14,.38,.95)],.030,.022,'#6a7a34',n=6)
    for j in range(4):
        for i in range(8):a=i*pi/4+j*.3;m.seg((.14+.05*math.cos(a),.36+.05*math.sin(a),1.12-j*.12),(.14+.13*math.cos(a),.36+.13*math.sin(a),1.19-j*.12),.030,.018,'#f0c42e' if j<3 else '#c8c040',gloss=.2)
    m.ell(.14,.38,.60,.05,.05,.10,'#8a2a4a')
@pr('k_lime',1,shadow_pad=.9)
def _(m):
    m.push(sc=1.45);treef(m,'#4a7a38','#5f9444',seed=12);m.pop();random.seed(5)
    for i in range(17):a=random.random()*6.28;z=.55+random.random()*.75;r=.50*math.sqrt(max(.1,1-((z-.95)/.62)**2))+.03;m.sph(r*math.cos(a),r*math.sin(a),z,.075,'#a8cc3a',gloss=.5)
@pr('k_shed',1,shadow_pad=1.6)
def _(m):
    for x in(-1.2,1.2):
        for y in(-.95,.95):m.seg((x,y,0),(x,y,1.45),.075,.065,'#7a5236')
    m.hip(0,0,1.42,1.60,1.35,1.0,.01,.85,'#b8944c',tex=2,c2='#8a6a30',tf=8,rd=.03);m.box(0,0,1.41,1.55,1.30,.03,'#6a4a28')
    m.box(0,-.95,.45,1.2,.03,.04,'#8a5a34');m.box(0,-.95,.80,1.2,.03,.04,'#8a5a34');m.box(-1.2,0,.45,.03,.95,.04,'#8a5a34');random.seed(4)
    for i in range(40):a=random.random()*6.28;m.seg((-.75+.3*random.random(),-.5+.3*random.random(),.05+random.random()*.25),(-.75+.4*random.random()+.1*math.cos(a),-.5+.4*random.random(),.08+random.random()*.25),.018,.010,'#d8b04a')
@pr('k_sign',1,shadow_pad=.5)
def _(m):
    m.push(yaw=-45)
    for x in(-.75,.75):m.seg((x,0,0),(x,0,1.75),.05,.045,'#6a4024')
    m.box(0,.03,1.30,.95,.05,.42,'#7a4a28',rd=.05);m.box(0,.07,1.30,.86,.03,.34,'#b82a50',rd=.04,gloss=.2);m.tor(0,0,1.76,.03,.02,br);m.pop()
@pr('k_fan',1,shadow_pad=.3)
def _(m):
    m.cyl(0,0,0,.24,.22,.05,'#3a4450',gloss=.4);m.seg((0,0,.04),(0,0,1.15),.028,.024,st,gloss=.8);m.push(0,0,1.28,yaw=-45,pitch=90-20)
    m.tor(0,0,0,.30,.018,st,gloss=.8);m.tor(0,0,.10,.24,.010,st,gloss=.8);[m.push(yaw=i*120) or m.pop() for i in()];[m.ell(.15*math.cos(a),.15*math.sin(a),.02,.13,.075,.012,'#5fb4bc',rt=(math.degrees(a),0,14),gloss=.4) for a in(0,2.09,4.19)];m.sph(0,0,.05,.055,'#3a4450',gloss=.5);[m.seg((0,0,.10),(.24*math.cos(a),.24*math.sin(a),.10),.006,.006,st) for a in[i*pi/6 for i in range(12)]];m.pop()
@pr('k_radio',1)
def _(m):
    m.cyl(0,0,0,.36,.36,.42,'#7a4a28',rd=.03);m.cyl(0,0,.40,.40,.40,.05,'#c08c52',rd=.02);m.push(0,0,.45,yaw=-30);m.box(0,0,.17,.26,.11,.16,'#a8321f',rd=.05,gloss=.4);m.push(-.10,.11,.17,pitch=-90);m.cyl(0,0,-.01,.085,.085,.03,'#e8dcc0',tex=5,c2='#8a7a5a',tf=60);m.pop();m.box(.11,.115,.21,.09,.01,.04,'#f4ecd0');m.seg((.18,0,.32),(.34,0,.62),.008,.006,st,gloss=.9);m.pop()
@pr('k_post',1,shadow_pad=.3)
def _(m):m.seg((0,0,0),(0,0,1.7),.05,.04,'#3a3440');m.cyl(0,0,1.68,.10,.14,.05,'#3a3440');m.cyl(0,0,1.73,.12,.15,.24,'#ffe090',gloss=0,rd=.03);m.cyl(0,0,1.97,.17,.04,.10,'#3a3440')
# things to carry
@ic('pail')
def _(m):m.cyl(0,0,0,.22,.32,.44,st,rd=.02,gloss=.85);m.cyl(0,0,.10,.2,.285,.40,'#000',op=1);m.cyl(0,0,.10,.20,.275,.28,'#fdfaf0',gloss=.4);m.tor(0,0,.44,.315,.018,'#d4dade',gloss=.9);m.tube([(-.31,0,.42),(-.30,0,.95),(.30,0,.95),(.31,0,.42)],.014,.014,'#8a9298',n=12,gloss=.8)
I['kudam']=lambda m:(m.push(sc=1.25),kudam(m),m.pop())
@ic('tiffin')
def _(m):
    for i in range(3):m.cyl(0,0,.02+i*.20,.25,.25,.185,st,rd=.035,gloss=.9);m.tor(0,0,.205+i*.20,.255,.014,'#dfe4e8',gloss=.95)
    m.ell(0,0,.62,.25,.25,.07,'#c8d0d4',gloss=.9);[m.box(s*.275,0,.36,.015,.035,.34,'#9aa2a8',rd=.01,gloss=.8) for s in(-1,1)];m.tube([(-.275,0,.68),(-.26,0,.92),(.26,0,.92),(.275,0,.68)],.022,.022,'#9aa2a8',n=10,gloss=.8)
@ic('limewater')
def _(m):cup(m,'#dcecb0',.80);m.push(.15,.05,.74,roll=30,pitch=60);m.cyl(0,0,-.015,.12,.12,.03,'#86b82e');m.cyl(0,0,-.005,.10,.10,.03,'#d8ec9c',tex=7,c2='#eef6cc',tf=8);m.pop()
@ic('teas')
def _(m):cup(m,'#b06a34',.82,'#dcae7c');[m.box(x,y,z,.062,.062,.062,'#ffffff',rd=.012,rt=(a,0,0)) for x,y,z,a in((.30,.12,.065,20),(.24,.26,.065,50),(.28,.17,.19,35))]
@ic('mop')
def _(m):m.seg((.28,0,1.0),(-.05,0,.22),.026,.026,'#b07a42');[m.tube([(-.05,0,.24),(-.05+.16*math.cos(a),.12*math.sin(a),.14),(-.05+.24*math.cos(a),.18*math.sin(a),.03)],.036,.026,'#e8e4d8' if i%2 else '#c8c4b8',n=5) for i,a in enumerate([j*pi/6 for j in range(12)])]
@ic('shoes')
def _(m):[(m.push(x,y,0,yaw=-35),m.ell(0,.05,.10,.10,.24,.09,'#c8324f',zmin=-.07,gloss=.3),m.ell(0,-.08,.16,.09,.11,.12,'#c8324f',k=.04,gloss=.3),m.box(0,.03,.03,.10,.26,.03,'#f6f2ea',rd=.03),[m.seg((-.05,.10+i*.06,.18-i*.02),(.05,.10+i*.06,.18-i*.02),.012,.012,'#fff') for i in range(3)],m.pop()) for x,y in((-.18,-.05),(.18,.10))]
@ic('tray')
def _(m):m.cyl(0,0,.10,.40,.44,.05,br,rd=.02,gloss=.8);m.cyl(0,0,.13,.38,.42,.06,'#a87414',op=1);m.tor(0,0,.15,.425,.022,'#e0b040',gloss=.85);[(m.push(x,y,.14,sc=.55),f(m),m.pop()) for x,y,f in((-.18,0,I['tea']),(.12,-.12,I['coffee']),(.14,.16,I['vada']))]
if __name__=='__main__':
    ims=[]
    for n,(f,g,S,o) in P.items():
        if n.startswith('k_'):m=M();m.push(yaw=45);f(m);ims.append(m.render(S=S*1.3,ground=bool(g),**{'ss':2,**o,'ss':2})[0])
    for n in('pail','kudam','tiffin','limewater','teas','mop','shoes','tray'):m=M();I[n](m);ims.append(m.render(S=190,ss=2)[0])
    d=PEOPLE
    for q in(person(d['ammu'],hold=1),person(d['ammu'],hold=1,walk=1.2,yaw=-45),person(d['unni'],sit=1,yaw=-5),person(d['minu']),person(d['farmer'],walk=1,yaw=-135),person(d['nurse']),person(d['mash'],sit=1,yaw=-5)):ims.append(q.render(S=190,ss=2)[0])
    W=1700;C=Image.new('RGB',(W,2000),'#a8b890');x=y=rh=0
    for i in ims:
        i=Image.fromarray(i)
        if x+i.width>W:x=0;y+=rh+4;rh=0
        C.paste(i,(x,y),i);x+=i.width+4;rh=max(rh,i.height)
    C.crop((0,0,W,y+rh)).save('/tmp/c.png')
