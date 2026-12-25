// Small SDF renderer: isometric camera, soft sun shadow, sky AO, bounce, gloss, glass. RGBA float out.
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V;
typedef struct{int type,op,glass,tex;float k,gloss,R[9],p[3],a[8],c[3],c2[3],tf,bc[3],br;}Part;
static inline V v(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float len(V a){return sqrtf(dot(a,a));} static inline V norm(V a){return mul(a,1/(len(a)+1e-9f));}
#define cl(x,a,b) ((x)<(a)?(a):(x)>(b)?(b):(x))
#define mx(a,b) ((a)>(b)?(a):(b))
#define mn(a,b) ((a)<(b)?(a):(b))
static const float *PT;
static float poly(const float*q,int n,float x,float y){float d=1e9f,s=1;for(int i=0,j=n-1;i<n;j=i,i++){float ex=q[2*j]-q[2*i],ey=q[2*j+1]-q[2*i+1],wx=x-q[2*i],wy=y-q[2*i+1],t=cl((wx*ex+wy*ey)/(ex*ex+ey*ey+1e-12f),0,1),bx=wx-ex*t,by=wy-ey*t;d=mn(d,bx*bx+by*by);int c1=y>=q[2*i+1],c2=y<q[2*j+1],c3=ex*wy>ey*wx;if((c1&&c2&&c3)||(!c1&&!c2&&!c3))s=-s;}return s*sqrtf(d);}
static inline V loc(const Part*q,V p){float x=p.x-q->p[0],y=p.y-q->p[1],z=p.z-q->p[2];const float*R=q->R;return v(R[0]*x+R[3]*y+R[6]*z,R[1]*x+R[4]*y+R[7]*z,R[2]*x+R[5]*y+R[8]*z);}
static float sd(const Part*q,V p){const float*a=q->a;V l=loc(q,p);switch(q->type){
 case 0:{float k0=sqrtf(l.x*l.x/(a[0]*a[0])+l.y*l.y/(a[1]*a[1])+l.z*l.z/(a[2]*a[2])),k1=sqrtf(l.x*l.x/powf(a[0],4)+l.y*l.y/powf(a[1],4)+l.z*l.z/powf(a[2],4));float e=k1<1e-6f?-mn(a[0],mn(a[1],a[2])):k0*(k0-1)/k1;return a[3]>.5f?mx(e,a[4]-l.z):e;}
 case 1:{float r=a[3],x=fabsf(l.x)-a[0]+r,y=fabsf(l.y)-a[1]+r,z=fabsf(l.z)-a[2]+r;return sqrtf(mx(x,0)*mx(x,0)+mx(y,0)*mx(y,0)+mx(z,0)*mx(z,0))+mn(mx(x,mx(y,z)),0)-r;}
 case 2:{float r=a[3],r1=a[0]-r,r2=a[1]-r,h=a[2]-r,q0=sqrtf(l.x*l.x+l.y*l.y),y=l.z,k2x=r2-r1,k2y=2*h,cax=q0-mn(q0,y<0?r1:r2),cay=fabsf(y)-h,t=cl(((r2-q0)*k2x+(h-y)*k2y)/(k2x*k2x+k2y*k2y),0,1),cbx=q0-r2+k2x*t,cby=y-h+k2y*t,s=(cbx<0&&cay<0)?-1:1;return s*sqrtf(mn(cax*cax+cay*cay,cbx*cbx+cby*cby))-r;}
 case 3:{V b=v(a[0],a[1],a[2]);float h=cl(dot(l,b)/(dot(b,b)+1e-9f),0,1);return len(sub(l,mul(b,h)))-(a[3]+(a[4]-a[3])*h);}
 case 4:{float x=sqrtf(l.x*l.x+l.y*l.y)-a[0];return sqrtf(x*x+l.z*l.z)-a[1];}
 case 5:{float h=a[4],r=a[5],sx=(a[0]-a[2]),sy=(a[1]-a[3]),nx=sqrtf(h*h+sx*sx),ny=sqrtf(h*h+sy*sy);float dx=((fabsf(l.x)-a[0])*h+l.z*sx)/nx,dy=((fabsf(l.y)-a[1])*h+l.z*sy)/ny;return mx(mx(dx,dy),mx(l.z-h,-l.z))-r;}
 case 6:{float d=poly(PT+2*(int)a[0],(int)a[1],l.x,l.z)+a[3],w=fabsf(l.y)-a[2]+a[3];return mn(mx(d,w),0)+sqrtf(mx(d,0)*mx(d,0)+mx(w,0)*mx(w,0))-a[3];}
 case 7:{float r=a[0],t=a[1],h=a[2],w=sqrtf(r*r-h*h),q0=sqrtf(l.x*l.x+l.y*l.y);if(h*q0<w*l.z)return sqrtf((q0-w)*(q0-w)+(l.z-h)*(l.z-h))-t;return fabsf(sqrtf(q0*q0+l.z*l.z)-r)-t;}
 case 8:{/*boat hull: a0 L,a1 W,a2 H,a3 up,a4 wall*/float u=cl(l.x/a[0],-1,1),au=fabsf(u),w=a[1]*powf(mx(1-powf(au,2.2f),0.0004f),.75f),up=a[3]*au*au*au*au,z=l.z-up,zz=cl(z/a[2],0,1),ww=w*(.55f+.45f*sqrtf(zz));float o=mx(mx(fabsf(l.y)-ww,-z),mx(z-a[2],fabsf(l.x)-a[0]));float in=mx(fabsf(l.y)-ww+a[4],a[4]*1.3f-z);return mx(o,-in)*.6f;}
 }return 1e9f;}
#define CL 6
static const Part*PS;static int N;static float CB[4096][4];static int NC;
static float smin(float a,float b,float k,float*h){if(k<=0){*h=b<a;return mn(a,b);}*h=cl(.5f+.5f*(a-b)/k,0,1);return a+(b-a)*(*h)-k*(*h)*(1-*h);}
static float map(V p,int glass,float far,int*id,float*col){float d=far;if(id)*id=-1;for(int c=0;c<NC;c++){float dx=p.x-CB[c][0],dy=p.y-CB[c][1],dz=p.z-CB[c][2];float lb=sqrtf(dx*dx+dy*dy+dz*dz)-CB[c][3];if(lb>mx(d,0)+.0f&&lb>.0f)continue;int e=mn(N,(c+1)*CL);for(int i=c*CL;i<e;i++){const Part*q=PS+i;if(q->glass!=glass)continue;float x=p.x-q->bc[0],y=p.y-q->bc[1],z=p.z-q->bc[2],b=sqrtf(x*x+y*y+z*z)-q->br;if(q->op==0&&b>d+q->k)continue;if(q->op==1&&b>.05f)continue;float s=sd(q,p),h;if(q->op==1){d=mx(d,-s);continue;}d=smin(d,s,q->k,&h);if(id&&h>0){if(h>.5f)*id=i;if(col){V l=loc(q,p);float m=1;const float*C=q->c;float cc[3]={C[0],C[1],C[2]};
 if(q->tex){float f=q->tf,t=0;if(q->tex==1){t=.5f+.5f*sinf((l.y*9+l.z*7+sinf(l.x*3)*.6f+sinf(l.y*23+l.x*2)*.3f)*f);t=t*t*.8f;}else if(q->tex==2){float r=l.z*f,fr=r-floorf(r);t=fr<.22f?1-fr/.22f:0;float o=((int)floorf(r)&1)*.5f;float ux=(fabsf(l.x)+fabsf(l.y))*f*.8f+o;ux-=floorf(ux);if(ux<.14f)t=mx(t,.6f);}else if(q->tex==3){t=sinf(l.x*f)*sinf(l.y*f*1.1f+1)*sinf(l.z*f*.9f+2);t=t>.35f?1:0;}else if(q->tex==4){t=sinf(l.x*f)>0;}else if(q->tex==5){t=(sinf(l.x*f)*sinf(l.y*f))>0;}else if(q->tex==6){t=sinf(l.z*f)>.6f;}else if(q->tex==7){t=sinf(atan2f(l.y,l.x)*f)>0;}else if(q->tex==8){t=.5f+.5f*sinf(l.z*f+sinf(l.x*f*.4f)*2);}
 for(int j=0;j<3;j++)cc[j]+=(q->c2[j]-cc[j])*t;}
 for(int j=0;j<3;j++)col[j]+=(cc[j]-col[j])*h;(void)m;}}}}return d;}
static V SUN={0};static int GR;
static float shadow(V p,V n){V o=add(p,mul(n,.012f));float r=1,t=.01f;for(int i=0;i<44&&t<9;i++){float d=map(add(o,mul(SUN,t)),0,.6f,0,0);if(d<.0008f)return 0;if(d<.59f)r=mn(r,11*d/t);t+=cl(d*.85f,.012f,.5f);}r=cl(r,0,1);return r*r*(3-2*r);}
static float ao(V p,V n,float sc){float o=0,w=1;for(int i=1;i<=5;i++){float h=.035f*i*i*.45f*sc+.01f,d=map(add(p,mul(n,h)),0,h*1.01f,0,0);if(GR){float gz=p.z+n.z*h;d=mn(d,mx(gz,0));}o+=(h-d)*w/h*.28f;w*=.82f;}return cl(1-o,0,1);}
static V grad(V p,int g){float e=.0016f;V a=v(1,-1,-1),b=v(-1,-1,1),c=v(-1,1,-1),d=v(1,1,1);return norm(add(add(mul(a,map(add(p,mul(a,e)),g,1,0,0)),mul(b,map(add(p,mul(b,e)),g,1,0,0))),add(mul(c,map(add(p,mul(c,e)),g,1,0,0)),mul(d,map(add(p,mul(d,e)),g,1,0,0)))));}
static float h3(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffff)/65535.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);float r=0;for(int i=0;i<8;i++)r+=h3(x+(i&1),y+(i>>1&1),z+(i>>2))*((i&1)?a:1-a)*((i&2)?b:1-b)*((i&4)?c:1-c);return r;}
static float tone(float x){x=mx(0,x*.92f);return powf(cl((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f)*1.02f,0,1),1/2.2f);}
void render(const Part*ps,int n,const float*pts,int w,int h,float S,float ox,float oy,int ss,int ground,float aosc,float*out){
 PS=ps;N=n;PT=pts;GR=ground;NC=(n+CL-1)/CL;SUN=norm(v(-.62f,.42f,1.02f));
 for(int c=0;c<NC;c++){float lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9};int e=mn(n,(c+1)*CL);for(int i=c*CL;i<e;i++)for(int j=0;j<3;j++){lo[j]=mn(lo[j],ps[i].bc[j]-ps[i].br-ps[i].k);hi[j]=mx(hi[j],ps[i].bc[j]+ps[i].br+ps[i].k);}float r=0;for(int j=0;j<3;j++){CB[c][j]=(lo[j]+hi[j])/2;}for(int i=c*CL;i<e;i++){float x=ps[i].bc[0]-CB[c][0],y=ps[i].bc[1]-CB[c][1],z=ps[i].bc[2]-CB[c][2];r=mx(r,sqrtf(x*x+y*y+z*z)+ps[i].br+ps[i].k);}CB[c][3]=r;}
 const float se=.57735f,ce=.81650f;V R=v(1,0,0),U=v(0,-se,ce),F=v(0,-ce,-se);int anyg=0;for(int i=0;i<n;i++)anyg|=ps[i].glass;
 #pragma omp parallel for schedule(dynamic,2)
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){float A[4]={0,0,0,0};for(int s=0;s<ss*ss;s++){float px=(x+(s%ss+.5f)/ss-ox)/S,py=-(y+(s/ss+.5f)/ss-oy)/S;V o=add(add(mul(R,px),mul(U,py)),mul(F,-17.f));float t=0,d=1;int hit=0;V p=o;float tg=(ground&&F.z<0)?-o.z/F.z:1e9f;
  for(int i=0;i<190&&t<36;i++){p=add(o,mul(F,t));d=map(p,0,2.f,0,0);if(d<.0007f){hit=1;break;}t+=d*.9f;}
  if(hit&&t>tg+.002f)hit=0;float c[3]={0,0,0},a=0;
  if(hit){int id;float col[3]={.5,.5,.5};map(p,0,.05f,&id,col);if(id<0)id=0;V nn=grad(p,0);float sh=dot(nn,SUN)>-.1f?shadow(p,nn):0,oc=ao(p,nn,aosc),df=mx(0,(dot(nn,SUN)+.12f)/1.12f),sk=.55f+.45f*nn.z,bn=mx(0,-nn.z*.6f+.3f);V H=norm(sub(SUN,F));float g=ps[id].gloss,sp=powf(mx(0,dot(nn,H)),10+g*110)*(.05f+g*1.1f)*sh,fr=powf(1-mx(0,-dot(nn,F)),4);float nz=.955f+.09f*ns(mul(p,34));
   float sun[3]={2.62f,2.22f,1.72f},sky[3]={.66f,.76f,.98f},bo[3]={.55f,.42f,.26f};for(int j=0;j<3;j++){float l=sun[j]*df*sh+sky[j]*sk*oc*.95f+bo[j]*bn*oc;float cc=col[j]*nz;c[j]=cc*l*.62f+sp*sun[j]*.5f+fr*sky[j]*.16f*oc*(g*2+.4f)+cc*cc*.10f*(1-sh*df);}a=1;}
  else if(ground&&tg<1e8f){V q=add(o,mul(F,tg));float s1=shadow(add(q,v(0,0,.004f)),v(0,0,1)),o1=ao(q,v(0,0,1),aosc*1.6f);float k=1-(.42f+.58f*s1)*(.35f+.65f*o1);a=cl(k*.62f,0,.6f);if(a<.012f)a=0;c[0]=.012f;c[1]=.012f;c[2]=.035f;}
  if(anyg){float tt=0;V q;int hg=0;for(int i=0;i<90&&tt<(hit?t:36);i++){q=add(o,mul(F,tt));float dd=map(q,1,2.f,0,0);if(dd<.0008f){hg=1;break;}tt+=dd*.9f;}if(hg&&tt<(hit?t:1e9f)){V nn=grad(q,1);V H=norm(sub(SUN,F));float fr=powf(1-fabsf(dot(nn,F)),2.2f),sp=powf(mx(0,dot(nn,H)),90)*2.2f,ga=cl(.045f+fr*.42f+sp,0,.95f);float gc[3]={.80f+sp,.93f+sp,1.0f+sp};for(int j=0;j<3;j++)c[j]=(c[j]*a*(1-ga)+gc[j]*ga);a=a+ga-a*ga;for(int j=0;j<3;j++)c[j]/=mx(a,1e-4f);}}
  {float t0=tone(c[0]),t1=tone(c[1]),t2=tone(c[2]),lu=.3f*t0+.59f*t1+.11f*t2,ds=hit?.17f:0;A[0]+=(t0+(lu-t0)*ds)*a;A[1]+=(t1+(lu-t1)*ds)*a;A[2]+=(t2+(lu-t2)*ds)*a;}A[3]+=a;}
  float*q=out+4*(y*w+x);float al=A[3]/(ss*ss);for(int j=0;j<3;j++)q[j]=A[3]>0?A[j]/A[3]:0;q[3]=al;}
}
