import os,ctypes,numpy as np,math
from PIL import Image
L_=ctypes.CDLL(os.path.join(os.path.dirname(os.path.abspath(__file__)),'r.so'))
class Part(ctypes.Structure):
    _fields_=[('type',ctypes.c_int),('op',ctypes.c_int),('glass',ctypes.c_int),('tex',ctypes.c_int),('k',ctypes.c_float),('gloss',ctypes.c_float),('R',ctypes.c_float*9),('p',ctypes.c_float*3),('a',ctypes.c_float*8),('c',ctypes.c_float*3),('c2',ctypes.c_float*3),('tf',ctypes.c_float),('bc',ctypes.c_float*3),('br',ctypes.c_float)]
def lin(h):
    h=h.lstrip('#');h=''.join(x*2 for x in h) if len(h)==3 else h
    return [((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4)]
def rot(yaw=0,pitch=0,roll=0): # degrees: about z, x, y
    a,b,c=[math.radians(v) for v in(yaw,pitch,roll)]
    Z=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]);X=np.array([[1,0,0],[0,math.cos(b),-math.sin(b)],[0,math.sin(b),math.cos(b)]]);Y=np.array([[math.cos(c),0,math.sin(c)],[0,1,0],[-math.sin(c),0,math.cos(c)]])
    return Z@X@Y
class M:
    def __init__(s): s.ps=[];s.pts=[];s.st=[(np.eye(3),np.zeros(3),1.)]
    def push(s,x=0,y=0,z=0,yaw=0,pitch=0,roll=0,sc=1):
        R,p,k=s.st[-1];s.st.append((R@rot(yaw,pitch,roll),p+R@np.array([x,y,z],float)*k,k*sc));return s
    def pop(s): s.st.pop();return s
    def __enter__(s): return s
    def __exit__(s,*a): s.pop()
    def add(s,t,pos,a,col,r,rt=(0,0,0),k=0,gloss=.08,op=0,glass=0,tex=0,c2=None,tf=1,off=(0,0,0),scale=None):
        R,p,sc=s.st[-1];R2=R@rot(*rt);q=Part();q.type=t;q.op=op;q.glass=glass;q.tex=tex;q.k=k*sc;q.gloss=gloss;q.tf=tf/sc
        q.R[:]=R2.flatten();w=p+R@np.array(pos,float)*sc;q.p[:]=w
        n=scale if scale is not None else len(a);q.a[:]=[v*sc if i in (range(n) if isinstance(n,int) else n) else v for i,v in enumerate(a)]+[0]*(8-len(a))
        q.c[:]=lin(col);q.c2[:]=lin(c2 or col);q.bc[:]=w+R2@np.array(off,float)*sc;q.br=r*sc;s.ps.append(q)
    def ell(s,x,y,z,rx,ry,rz,col,zmin=None,**o): s.add(0,(x,y,z),[rx,ry,rz]+([1,zmin] if zmin is not None else []),col,max(rx,ry,rz)*1.01,scale=[0,1,2,4],**o)
    def sph(s,x,y,z,r,col,**o): s.ell(x,y,z,r,r,r,col,**o)
    def box(s,x,y,z,hx,hy,hz,col,rd=.02,**o): s.add(1,(x,y,z),[hx,hy,hz,min(rd,hx*.99,hy*.99,hz*.99)],col,math.sqrt(hx*hx+hy*hy+hz*hz),**o)
    def cyl(s,x,y,z,r1,r2,h,col,rd=.015,**o): h2=h/2;s.add(2,(x,y,z+h2),[r1,r2,h2,min(rd,h2*.95,r1*.95,r2*.95)],col,math.hypot(max(r1,r2),h2),**o)
    def seg(s,a,b,r1,r2,col,**o): d=np.array(b,float)-np.array(a,float);s.add(3,a,[*d,r1,r2],col,np.linalg.norm(d)/2+max(r1,r2),off=d/2,**o)
    def tor(s,x,y,z,R,r,col,**o): s.add(4,(x,y,z),[R,r],col,R+r,**o)
    def hip(s,x,y,z,hx,hy,tx,ty,h,col,rd=.02,**o): s.add(5,(x,y,z),[hx,hy,tx,ty,h,rd],col,math.sqrt(hx*hx+hy*hy+h*h)+rd,off=(0,0,0),**o)
    def ext(s,x,y,z,pts,th,col,rd=.02,**o):
        sc=s.st[-1][2];i=len(s.pts);s.pts+=[(a*sc,b*sc) for a,b in pts];s.add(6,(x,y,z),[i,len(pts),th,rd],col,max(math.hypot(a,b) for a,b in pts)+th,scale=[2,3],**o)
    def bowl(s,x,y,z,r,t,h,col,**o): s.add(7,(x,y,z),[r,t,h],col,r+t,**o)
    def hull(s,L,W,H,up,wall,col,**o): s.add(8,(0,0,0),[L,W,H,up,wall],col,L*1.1+up,**o)
    def tube(s,pts,r1,r2,col,n=10,**o): # smooth curve through control points (bezier)
        pts=[np.array(p,float) for p in pts];Q=[]
        for i in range(n+1):
            t=i/n;q=pts
            while len(q)>1:q=[a*(1-t)+b*t for a,b in zip(q,q[1:])]
            Q.append(q[0])
        for i in range(n): s.seg(Q[i],Q[i+1],r1+(r2-r1)*i/n,r1+(r2-r1)*(i+1)/n,col,**{'k':.0,**o})
        return Q
    def render(s,S=200,pad=6,ss=3,ground=False,ao=1.,shadow_pad=0,raw=False):
        se,ce=.57735,.8165;x0=y0=1e9;x1=y1=-1e9
        for q in s.ps:
            if q.op: continue
            X,Y,Z=q.bc;px=X;py=-(-se*Y+ce*Z);r=q.br;x0=min(x0,px-r);x1=max(x1,px+r);y0=min(y0,py-r);y1=max(y1,py+r)
        if ground or raw: x1+=shadow_pad;y0-=0;x0-=.05;y1+=.08
        ox=int(-x0*S)+pad;oy=int(-y0*S)+pad;w=int((x1)*S)+ox+pad;h=int(y1*S)+oy+pad
        A=(Part*len(s.ps))(*s.ps);pt=np.array(s.pts or [(0,0)],np.float32);out=np.zeros((h,w,4),np.float32)
        L_.render(A,len(s.ps),pt.ctypes.data_as(ctypes.c_void_p),w,h,ctypes.c_float(S),ctypes.c_float(ox),ctypes.c_float(oy),ss,int(ground),ctypes.c_float(ao),out.ctypes.data_as(ctypes.c_void_p))
        im=(np.clip(out,0,1)*255+.5).astype(np.uint8)
        if raw:return im,ox,oy
        a=im[...,3]>3;ys=np.where(a.any(1))[0];xs=np.where(a.any(0))[0]
        if len(ys)==0:return im,ox,oy
        t,b,l,r=max(0,ys[0]-2),min(h,ys[-1]+3),max(0,xs[0]-2),min(w,xs[-1]+3);return im[t:b,l:r],ox-l,oy-t

def trim(im,ox,oy,th=3):
    a=im[...,3]>th;ys=np.where(a.any(1))[0];xs=np.where(a.any(0))[0];h,w=a.shape;t,b,l,r=max(0,ys[0]-2),min(h,ys[-1]+3),max(0,xs[0]-2),min(w,xs[-1]+3);return im[t:b,l:r],ox-l,oy-t
