# Seamless ground textures, 4 x 4 game tiles each
import numpy as np
from PIL import Image
N=512;rng=np.random.default_rng(4)
def noise(lo,hi,ax=1,ay=1,seed=0):
    r=np.random.default_rng(seed).standard_normal((N,N));f=np.fft.fft2(r);fy=np.fft.fftfreq(N)*N*ay;fx=np.fft.fftfreq(N)*N*ax;k=np.hypot(*np.meshgrid(fx,fy));f*=np.exp(-(np.log((k+1e-6)/np.sqrt(lo*hi))/np.log(hi/lo)*1.6)**2);f[0,0]=0;x=np.fft.ifft2(f).real;return x/x.std()
def light(h,s):return (np.roll(h,1,1)-np.roll(h,-1,1))*-.75*s+(np.roll(h,1,0)-np.roll(h,-1,0))*.35*s
def out(n,c,L,alpha=None):
    c=np.array(c,float) if np.ndim(c)==1 else c;im=np.clip(c*(1+L[...,None]),0,255).astype(np.uint8)
    if alpha is not None:im=np.dstack([im,(np.clip(alpha,0,1)*255).astype(np.uint8)])
    Image.fromarray(im).save(f'out/{n}.webp',quality=86,method=6)
def mix(a,b,t):t=np.clip(t,0,1)[...,None];return np.array(a,float)*(1-t)+np.array(b,float)*t
import os;os.makedirs('out',exist_ok=True)
big=noise(1,5,seed=1);mid=noise(6,24,seed=2);fine=noise(40,130,seed=3);bl=noise(30,120,1,.32,seed=4)
out('grass',mix((112,142,68),(134,160,80),.5+big*.28+mid*.10),light(bl,.10)+bl*.045+mid*.02)
out('ngrass',mix((52,54,104),(62,64,120),.5+big*.28+mid*.10),light(bl,.10)+bl*.045)
peb=noise(18,60,seed=6);out('sand',mix((214,178,122),(228,196,142),.5+big*.3+mid*.12),light(mid,.12)+light(peb,.05)+fine*.022)
out('soil',mix((190,108,68),(206,126,82),.5+big*.3+mid*.12),light(mid,.14)+light(peb,.06)+fine*.025)
y,x=np.mgrid[0:N,0:N];u=(x%128)/128;v=(y%128)/128;e=np.minimum(np.minimum(u,1-u),np.minimum(v,1-v));g=np.clip((e-.018)/.02,0,1);tid=np.random.default_rng(5).random((4,4))[(y//128),(x//128)]
def slab(n,a,b,gr,s=.06):
    c=mix(a,b,tid*.7+mid*.10+.15);c=mix(gr,(0,0,0),np.zeros((N,N)))*(1-g[...,None])+c*g[...,None];ed=np.clip((e-.02)/.05,0,1);L=light(peb,s)+fine*.02+((u<.07)*(1-ed)*.10-(u>.93)*(1-ed)*.16-(v>.93)*(1-ed)*-.05-(v<.07)*(1-ed)*.08)*g;out(n,c,L)
slab('stone',(196,184,166),(214,204,186),(138,126,112));slab('clay',(164,72,50),(182,86,60),(104,42,30));slab('wood',(202,152,96),(218,170,112),(138,94,56),.08);slab('night',(122,70,78),(140,82,84),(70,38,54))
cobble=noise(9,16,seed=9);out('gravel',mix((132,122,114),(166,156,146),.5+peb*.35),light(peb,.22)+fine*.04)
w=noise(3,10,seed=11);w2=noise(3,10,seed=12)
def water(n,a,b,hi):
    r=1-np.abs(noise(4,9,seed=13))*.9;c=mix(a,b,.5+big*.28+w*.12);c=c+np.clip(r-.72,0,1)[...,None]*np.array(hi)*.6;out(n,c,light(w,.05))
water('water',(38,128,138),(54,150,156),(120,150,140));water('nwater',(20,46,82),(28,60,100),(60,70,90))
r=1-np.abs(noise(5,11,seed=14))*1.0;out('glint',np.full((N,N,3),255.),np.zeros((N,N)),np.clip(r-.80,0,1)*2.2*np.clip(.5+w2*.7,0,1))
