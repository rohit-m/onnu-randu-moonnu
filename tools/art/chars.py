import math
from sdf import *
def person(d,walk=None,arms=0,sit=0,mood='happy',yaw=-22,blink=0,hold=0):
    m=M();sk,hr,top,bot=d['skin'],d['hair'],d['top'],d['bot'];girl=d.get('girl');s=d.get('s',1);kid=d.get('kid');bare=d.get('bare')
    w=math.sin(walk) if walk is not None else 0;cw=math.cos(walk) if walk is not None else 0;bob=abs(cw)*.032 if walk is not None else 0;mv=walk is not None
    m.push(yaw=yaw,sc=s);H=.50+(.0 if not sit else -.16) # hip height
    K=dict(gloss=.12);dark=lambda c,f=.72:'#%02x%02x%02x'%tuple(int(int(c[1:3+0] if 0 else c.lstrip('#')[i:i+2],16)*f) for i in(0,2,4))
    long=bot in('#ffffff','#fff7e2','#f4f0e6','#f2f2f2') or girl
    m.push(z=bob+(-.17 if sit else 0))
    for sd,ph,lf in((-1,w,max(0,cw)),(1,-w,max(0,-cw))): # a foot lifts while it swings forward, and stays down while it pushes back
        fx=sd*.066
        if sit: m.seg((fx,.0,.30),(fx*1.25,.21,.29),.06,.05,bot if not girl else bot,k=.03,**K);m.seg((fx*1.25,.22,.27),(fx*1.25,.25,.16),.036,.032,sk,**K);continue
        fy=ph*(.145 if long else .165)+(.02 if mv else 0);fz=lf*(.055 if long else .075);kn=(fx,fy*.45+(.0 if long else .035+lf*.075),.20+(0 if long else lf*.03)) if mv else None
        lc=sk if long or girl else bot
        if mv:m.seg((fx,0,.30),kn,.050,.042,lc,**K);m.seg(kn,(fx,fy,.075+fz),.042,.035,lc,k=.02,**K)
        else:m.seg((fx,0,.30),(fx,fy,.075+fz),.05,.036,lc,**K)
        m.ell(fx,fy+.028,.034+fz,.040,.070,.030,sk if girl else '#4a2f22',rt=(0,(-26*lf+(14 if ph>.6 else 0)) if mv else 0,0),**K)
    if mv:m.push(0,0,.30,pitch=-4 if hold else -7,roll=2.2*w);m.push(0,0,-.30)
    # skirt / mundu
    if not sit:
        if long: m.cyl(0,.012 if mv else 0,.095,.176 if mv else .158,.108,.33,bot,rd=.03,k=0 if mv else .02,tex=0,**K);m.tor(0,.012 if mv else 0,.115,.164 if mv else .146,.010,d.get('sari') or ('#c9962b' if not kid else '#ffcf3a'),k=.006,gloss=.4)
        else: m.cyl(0,0,.20,.125,.112,.22,bot,rd=.03,k=.03,**K)
    else: m.ell(0,.02,.32,.135,.13,.09,bot,k=.04,**K)
    # torso
    T=sk if bare else top
    m.ell(0,0,.50,.108,.080,.145,T,k=.035,**K);m.ell(0,.0,.585,.118,.070,.060,T,k=.04,**K)
    if d.get('sari'): m.tube([(-.10,.03,.63),(-.03,.11,.56),(.08,.09,.42),(.12,-.01,.38)],.032,.038,bot,n=14,k=.03,**K);m.tube([(-.075,.055,.645),(.0,.128,.565),(.105,.10,.43),(.135,.0,.39)],.011,.011,d['sari'],n=8,gloss=.4)
    if d.get('towel') or bare:
        tc=d.get('towel') or '#ffffff';m.tube([(.07,-.06,.62),(.09,.0,.70),(.085,.085,.62),(.08,.10,.42)],.030,.036,tc,n=8,k=.01,**K)
    for sd in(-1,1):
        a=(w if sd<0 else -w)
        sh=(sd*.125,0,.60)
        if arms: el=(sd*.205,.02,.70);ha=(sd*.185,.035,.86)
        elif hold: el=(sd*.175,.05,.47);ha=(sd*.135,.215,.475)
        elif sit: el=(sd*.165,.04,.49);ha=(sd*.10,.17,.42)
        else: el=(sd*.170,-a*(.075 if mv else .05)+.005,.49);ha=(sd*.168,-a*(.165 if mv else .12)+(.06 if mv else .035),.40+(abs(a)*.03 if mv else -.015))
        m.seg(sh,el,.040,.034,sk if bare else top,k=.02,**K);m.seg(el,ha,.030,.026,sk,k=.008,**K);m.sph(ha[0],ha[1],ha[2]-(.012 if not arms else -.015),.036,sk,k=.015,**K)
        if girl:m.push(*ha,pitch=0);m.tor(0,0,.045 if not arms else -.045,.031,.008,'#e8b02c',gloss=.6);m.pop()
    if hold: m.cyl(0,.27,.478,.185,.20,.022,'#b8801c',rd=.008,gloss=.7);m.tor(0,.27,.497,.192,.012,'#d8a030',gloss=.8)
    m.seg((0,0,.62),(0,.005,.70),.036,.036,sk,k=.03,**K)
    if girl:m.tor(0,.012,.645,.062,.008,'#e8b02c',gloss=.6,rt=(0,22,0))
    # head
    hs=1.10 if kid else 1.0;m.push(0,.005,.665,sc=hs,pitch=17)
    m.ell(0,0,.165,.148,.142,.158,sk,**K);m.ell(0,.035,.105,.110,.105,.090,sk,k=.05,**K)
    for sd in(-1,1): m.ell(sd*.148,-.005,.140,.024,.032,.040,sk,k=.015,**K);girl and m.sph(sd*.158,.012,.096,.013,'#e8b02c',gloss=.7)
    m.ell(0,.142,.128,.019,.022,.019,sk,k=.016,**K)
    st=d['style'];hg=dict(gloss=.35)
    if st!='bald':
        m.ell(0,-.020,.205,.160,.150,.135,hr,**hg)
        m.add(1,(0,.165,.100),[.165,.095,.115,.06],sk,.3,op=1);m.ell(0,.022,.150,.134,.122,.122,sk,k=.03,**K)
    else:
        for sd in(-1,1): m.ell(sd*.128,-.045,.135,.036,.075,.060,hr,k=.02,**hg)
    if st=='long': m.ell(0,-.085,.06,.150,.085,.190,hr,k=.04,**hg);m.ell(0,-.095,-.09,.115,.060,.110,hr,k=.05,**hg)
    if st=='bun': m.sph(0,-.165,.215,.075,hr,k=.01,**hg);[m.sph(.082*math.cos(t),-.165+.02+.03*0,.215+.082*math.sin(t),.021,'#fffdf5') for t in[i*math.pi/5 for i in range(10)]]
    if st=='plaits':
        for sd in(-1,1):
            for i in range(5): m.sph(sd*(.150+.018*math.sin(i*.7)),-.035,.085-i*.052,.040-.003*i,hr,k=.006,**hg)
            m.sph(sd*.163,-.02,.10,.027,'#ffd23a',gloss=.2);m.sph(sd*.158,-.03,-.165,.028,'#ffd23a')
    if st in('short','quiff'): m.ell(-.03,.095,.268,.120,.060,.045,hr,k=.03,rt=(0,0,-8),**hg)
    if st=='quiff': m.ell(.045,.105,.315,.095,.060,.050,hr,k=.03,rt=(0,0,16),**hg)
    # face
    ey=.142
    for sd in(-1,1):
        x=sd*.056
        if blink or mood=='sleep': m.tube([(x-.022,ey+.006,.146),(x,ey+.018,.136),(x+.022,ey+.002,.146)],.0065,.0065,'#1c1114',n=4)
        else: m.ell(x,ey-.004,.148,.0205,.016,.027,'#1a1014',gloss=.9);m.sph(x+.007 -(.003),ey+.0115,.158,.0065,'#ffffff')
        bz=.200;r_={'sad':-sd*16,'cross':sd*22}.get(mood,sd*4);m.ell(x*1.03,ey-.008,bz-(0.008 if mood=='cross' else 0),.030,.012,.0075,hr if hr[1]<'8' else '#8a8488',rt=(0,0,r_))
        m.ell(sd*.088,ey-.030,.108,.026,.014,.018,'#d8705a' if (girl or s<.6 or kid) else sk,k=.012)
    if girl:m.ell(0,ey+.0,.205,.0095,.007,.0095,'#c2182b',gloss=.5)
    if d.get('specs'):
        for sd in(-1,1):m.tor(sd*.056,ey+.014,.147,.041,.0055,'#2a2024',rt=(0,90,0),gloss=.7)
        m.seg((-.016,ey+.018,.152),(.016,ey+.018,.152),.005,.005,'#2a2024')
    if d.get('tash'):
        tc='#ece8ea' if d['tash']>1 else '#22161a'
        for sd in(-1,1):m.seg((sd*.004,.146,.100),(sd*.050,.122,.092),.0135,.006,tc,k=.004)
    mz=.075
    if mood=='open': m.ell(0,.132,mz-.002,.024,.018,.021,'#5a1a1c')
    elif mood in('sad','cross'): m.tube([(-.028,.128,mz-.012),(0,.146,mz+.014),(.028,.128,mz-.012)],.006,.006,'#6b2320',n=5)
    else: m.tube([(-.034,.126,mz+.012),(0,.148,mz-.018),(.034,.126,mz+.012)],.0065,.0065,'#6b2320',n=6)
    if mv:m.pop();m.pop()
    m.pop();m.pop();m.pop();return m
def elephant(walk=None,trunk=0,yaw=-45,gold=0,cloth=None):
    m=M();G='#8f8f9c';G2='#7c7b8a';K=dict(k=.05,gloss=.06);w=walk if walk is not None else 0
    # model faces +y; yaw turns it. body centre at origin
    m.push(yaw=yaw)
    b=.01*math.sin(w*2) if walk is not None else 0
    for i,(x,y) in enumerate([(-.125,.17),(.125,.17),(-.125,-.20),(.125,-.20)]):
        ph=math.sin(w+(0,math.pi,math.pi,0)[i])*(1 if walk is not None else 0);fy=y+ph*.105;fz=max(0,math.cos(w+(0,math.pi,math.pi,0)[i]))*.055*(walk is not None)
        m.seg((x,y,.34),(x,fy,.075+fz),.098,.080,G2,k=.05,gloss=.05);m.cyl(x,fy,.0+fz,.088,.083,.07,G2,rd=.02,k=.02,gloss=.05)
        for t in(-.045,0,.045):m.ell(x+t,fy+.078-abs(t)*.35,.026+fz,.018,.012,.018,'#e9ddcc',gloss=.3)
    m.ell(0,-.03,.46+b,.225,.335,.235,G,**K);m.ell(0,.10,.50+b,.205,.21,.215,G,**K)
    m.tube([(0,-.34,.52),(0,-.42,.45),(.02,-.40,.27)],.020,.012,G2,n=5,k=.01);m.ell(.02,-.40,.25,.018,.018,.032,'#3a3038')
    m.push(0,.33,.63+b)
    m.ell(0,.02,.0,.180,.175,.190,G,**K);m.ell(-.062,.0,.125,.09,.10,.075,G,k=.05,gloss=.06);m.ell(.062,.0,.125,.09,.10,.075,G,k=.05,gloss=.06)
    for sd in(-1,1):
        m.push(sd*.165,-.045,.02,yaw=sd*-28,roll=sd*6);m.ell(sd*.115,0,-.015,.150,.026,.185,G2,k=.025);m.ell(sd*.118,.020,-.02,.112,.015,.145,'#c98f8c',k=.01);m.pop()
        m.ell(sd*.108,.150,.045,.0195,.018,.025,'#160e12',gloss=.95);m.sph(sd*.110,.168,.054,.006,'#fff')
        m.ell(sd*.100,.146,.088,.030,.016,.012,G,k=.016,rt=(0,0,sd*14))
        m.tube([(sd*.082,.135,-.085),(sd*.105,.24,-.145),(sd*.095,.30,-.065)],.025,.009,'#fff4dc',n=6,gloss=.5)
    T=trunk
    A=[(0,.13,-.02),(0,.30,-.05),(0,.27,-.33),(0,.31,-.47),(0,.40,-.44)];B=[(0,.13,-.02),(0,.34,-.08),(0,.44,-.02),(0,.42,.24),(0,.34,.36)]
    m.tube([tuple(a*(1-T)+c*T for a,c in zip(p,q)) for p,q in zip(A,B)],.086,.036,G,n=14,k=.02,gloss=.06)
    if gold:
        m.ell(0,.105,.085,.100,.105,.150,'#e0a01c',k=.0,gloss=.55);m.ell(0,.185,-.02,.062,.080,.125,'#e0a01c',gloss=.55,k=.03)
        for x,z,y in[(0,.17,.17),(-.05,.13,.178),(.05,.13,.178),(0,.10,.205),(-.045,.05,.205),(.045,.05,.205),(0,.02,.265),(-.03,-.04,.255),(.03,-.04,.255),(0,-.08,.262)]:m.sph(x,y,z,.0165,'#ffdf8a' if x else '#b8202c',gloss=.8)
    m.pop()
    if cloth:
        m.ell(0,-.07,.468+b,.245,.225,.250,cloth,gloss=.12,zmin=-.09)
        m.ell(0,-.07,.468+b,.250,.040,.256,'#e0a01c',gloss=.5,zmin=-.09)
        for sd in(-1,1):
            for i in range(7):
                y=-.255+i*.062;X=.245*math.sqrt(max(.05,1-((y+.07)/.225)**2-.13));m.sph(sd*X,y,.372+b,.019,'#f0c24a',gloss=.6)
    m.pop();return m
PEOPLE=dict(
 ammu=dict(skin='#b57a4e',hair='#1f1416',top='#e8862a',bot='#b52a5a',style='plaits',girl=1,s=.86,kid=1),
 amma=dict(skin='#a86a42',hair='#1c1214',top='#1f7a56',bot='#fff7e2',style='bun',girl=1,sari='#d99e1c'),
 achan=dict(skin='#965a36',hair='#1a1113',top='#3a68b0',bot='#ffffff',style='short',tash=1),
 chechi=dict(skin='#b57a4e',hair='#1f1416',top='#d8486f',bot='#6a3a94',style='long',girl=1,s=.96),
 chettan=dict(skin='#a0643c',hair='#1a1113',top='#e8b02c',bot='#35506e',style='quiff',s=.98),
 ammoomma=dict(skin='#a0643c',hair='#dcd8de',top='#f6f2ea',bot='#fff7e2',style='bun',girl=1,sari='#b98a28',specs=1,s=.9),
 appooppan=dict(skin='#91583a',hair='#eceaec',top='#fff',bot='#ffffff',style='bald',tash=2,s=.93,bare=1,specs=1),
 ammini=dict(skin='#a86a42',hair='#1c1214',top='#6a3a94',bot='#e8b02c',style='bun',girl=1),
 raju=dict(skin='#8a5030',hair='#181012',top='#c8452e',bot='#f4f0e6',style='short',tash=1),
 potter=dict(skin='#84502f',hair='#cfcacf',top='#7f8c3c',bot='#ffffff',style='short',tash=2,s=.95),
 teacher=dict(skin='#b57a4e',hair='#1f1416',top='#1f8a90',bot='#0f5a60',style='long',girl=1,specs=1),
 boatman=dict(skin='#84502f',hair='#181012',top='#fff',bot='#f2f2f2',style='short',tash=1,bare=1,towel='#c8452e'),
 big=dict(skin='#965a36',hair='#1a1113',top='#c8452e',bot='#ffffff',style='short',tash=1,s=1.05),
 unni=dict(skin='#a86a42',hair='#1a1113',top='#4a8ac8',bot='#2a3a5a',style='short',s=.68,kid=1),
 minu=dict(skin='#b57a4e',hair='#1f1416',top='#f4f0e6',bot='#2a5a94',style='plaits',girl=1,s=.70,kid=1),
 farmer=dict(skin='#7c4a2a',hair='#181012',top='#b89a5a',bot='#7a8a4a',style='short',tash=1,towel='#e8e0d0'),
 nurse=dict(skin='#a86a42',hair='#1c1214',top='#f6f6f6',bot='#e8eef2',style='bun',girl=1),
 mash=dict(skin='#965a36',hair='#cfcacf',top='#e8dcc0',bot='#ffffff',style='short',tash=2,specs=1),
 small=dict(skin='#b57a4e',hair='#1a1113',top='#4a9a4c',bot='#35506e',style='short',s=.5,kid=1))
if __name__=='__main__':
    im=[]
    for n in('ammu','amma','ammoomma','boatman'):im.append(person(PEOPLE[n]).render(S=420,ss=3)[0])
    im.append(person(PEOPLE['raju'],mood='cross').render(S=420,ss=3)[0]);im.append(person(PEOPLE['achan'],mood='open',walk=1.4,yaw=-45).render(S=420,ss=3)[0])
    im.append(elephant().render(S=420,ss=3)[0]);im.append(elephant(gold=1,cloth='#a82848',trunk=1).render(S=420,ss=3)[0]);im.append(person(PEOPLE['ammu'],sit=1).render(S=420,ss=3)[0])
    W=1500;C=Image.new('RGB',(W,860),'#8fae6a');x=y=0;rh=0
    for i in im:
        i=Image.fromarray(i)
        if x+i.width>W:x=0;y+=rh+6;rh=0
        C.paste(i,(x,y),i);x+=i.width+4;rh=max(rh,i.height)
    C.save('/tmp/c.png')
