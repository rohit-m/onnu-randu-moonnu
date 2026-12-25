// Game 3: The Long Boat Home. Ten kinds of water on one trip down the backwaters.
'use strict';
const G3BG='#27a3b0';
const SNAKE={'#e2452f':0,'#1d6f9a':1,'#3a8a3f':2};
function hull(x,y,a,L=1.5,o={}){const z=Math.sin(E.t*2+x)*.03,i=((Math.round(a/Math.PI*16)%16)+16)%16;E.add(x+y+(o.b||0),()=>{disc(x,y,0,L*.5,'rgba(8,40,50,.16)');L===3.3?now('w_snake'+SNAKE[o.trim],x,y,z):L>3?now('w_bigboat',x,y,z,1.1):now('w_boat'+i,x,y,z,L/1.5)})}
const paddle=(x,y,side,k,b=.3)=>E.add(x+y+b,()=>{const w=Math.sin(k*Math.PI)*.5,a=P(x-.1,y+side*.12,1.0),e=P(x+.55-k*1.1,y+side*.78,.1+(k>0&&k<1?-.05:.35)-w*.1),l=Math.hypot(e[0]-a[0],e[1]-a[1]);c.save();c.translate((a[0]+e[0])/2,(a[1]+e[1])/2);c.rotate(Math.atan2(e[1]-a[1],e[0]-a[0]));c.scale(l/62,.9);blit('w_oar',1);c.restore()});
const lily=(x,y,f)=>prop(f?'w_lilyf':'w_lily',x,y,{b:-1.5});
function lagoon(keep){E.scatter(keep,(x,y,h)=>{const b=isBack(x,y,keep),i=hash(x>>2,y>>2,5);if(b&&i<.17){const cx=(x>>2)*4+1.5,cy=(y>>2)*4+1.5,d=dist(x,y,cx,cy);if(d<1.9){E.add(x+y-3,()=>{tiles([[x,y]],'#5fb552',7)});if(h<.3)palm(x+.5,y+.5,1,1);else if(h<.6)bush(x+.5,y+.5,.85,'#3f9a48',h<.45?'#ff8fb4':0);else grass(x+.5,y+.5)}}else if(h>.91)lily(x+.5,y+.5,h>.96)})}
// Endless river along x. off = distance travelled
function river(off,y0,y1){E.flow=off;const f=Math.floor(off),fr=off-f,[a,b,e,d]=E.visible(),g1=[],g2=[];for(let x=a;x<=e+1;x++)for(let y=b;y<=d;y++){if(y>=y0&&y<y1)continue;const s=E.screen(x,y);if(s[0]<-90||s[0]>E.W+90||s[1]<-60||s[1]>E.H+170*E.cam.s)continue;(hash(x+f>>1,y>>1,3)<.35?g1:g2).push([x-fr,y]);const h=hash(x+f,y,2),X=x+.5-fr;if(y<y0){if(h<.045)palm(X,y+.5,1.05);else if(h<.085&&y<y0-1)tree(X,y+.5);else if(h<.2)bush(X,y+.5,.85,'#3f9a48',h<.15?'#ff8fb4':0);else if(h<.4)grass(X,y+.5)}else{if(y>y1+4&&h<.045)palm(X,y+.5,1.05);else if(h<.18)bush(X,y+.5,.85,'#3f9a48',h<.12?'#ffe14d':0);else if(h<.36)grass(X,y+.5)}}tiles(g2.concat(g1),'#6cbb58',9,0,-off%4);
  for(let i=-3;i<14;i++){const h=hash(i+f>>0,7);if(h<.14)lily(i-fr,h<.07?y0+.5:y1-.5,h<.04)}}
const BOAT=[];
BOAT.push({name:'Find the beat',learn:'Left, right, both',pic:'both',goal:14,words:['idathu','valathu','randum','stop'],
  how:'Row to the drum. When a float reaches the white ring, paddle on the side it says. If it says nilkkoo, don\'t paddle at all.',
  make(G){
    const ids=G.L.words,deck=G.deck(ids),X=3.2;let B=[],off=0,pd=[0,0],nx=1,bt=0,go=1;const spawn=()=>B.push({id:deck(),x:11.5});
    const row=a=>{const s=a==='randum'?[1,1]:a==='idathu'?[1,0]:[0,1];S.splash();s.forEach((v,i)=>v&&G.tween(.45,k=>pd[i]=k<1?k:0));const b=B.find(b=>!b.done&&Math.abs(b.x-X)<1.05);if(!b)return;b.done=1;hit(b,a)};
    const hit=(b,a)=>{if(a===b.id){go=2;G.good([b.x,4,.5],b.id);G.after(.4,()=>go=1)}else{go=.4;G.bad(`${word(b.id).ro} means ${b.id==='stop'?'stop, so keep still':word(b.id).en}`);G.after(.6,()=>go=1)}};
    return{bounds:[0,1.2,9,6.8],h:1.8,bg:G3BG,start(){G.buttons([['idathu','aleft',['1','ArrowLeft','a']],['randum','both',['2','ArrowUp','w',' ']],['valathu','aright',['3','ArrowRight','d']]].map(([w,p,k])=>({w,pic:p,picOnly:1,size:50,k,on:()=>row(w)})));G.say({ml:'',ro:'',en:'Paddle when a float is in the ring'},{en:'Paddle when a float is in the ring'})},
      ground(){river(off,1,7);ring(X,4,.02,1.05+Math.max(0,.18-bt)*.8,'#fff',5)},
      draw(){hull(X-1.2,4,0,1.7,{w:.45});drawP('ammu',X-.8,4,{fix:1,sit:1,z:.35,shadow:0,b:.2},62);drawE(X-1.75,4,{fix:1,z:.2,shadow:0,b:.1,trunk:go>1?1:.1},74);paddle(X-.75,4,-1,pd[0],-.6);paddle(X-.75,4,1,pd[1],.5);
        for(const b of B){const w=word(b.id);E.add(b.x+3.9,()=>{const z=Math.sin(E.t*3+b.x)*.04;now(b.done?'w_buoyon':'w_buoy',b.x,4,z,1.15)});if(!b.done)E.sign([w.ro,w.ml],b.x,4,.55,{tail:1,size:16.5})}},
      update(dt){const v=(1.9+G.n*.07)*(go>1?1.25:go<1?.7:1);off+=v*dt;bt+=dt;if(bt>.62){bt=0;S.drum(G.bt=!G.bt)}nx-=dt*v;if(nx<=0&&!G.over){nx=3.7;spawn()}for(const b of B)b.x-=v*dt;const m=B.find(b=>!b.done&&b.x<X-1.05);if(m){m.done=1;m.id==='stop'?hit(m,'stop'):(G.bad(`That one said ${word(m.id).ro}, ${word(m.id).en}`))}B=B.filter(b=>b.x>-2)},
      tip:()=>(B.find(b=>!b.done)||{}).id,aim(){const b=B.find(b=>!b.done&&b.x>X-1);if(!b||b.id==='stop'||(b.x>X+.5&&!(G.hintT>0)))return null;return{b:['idathu','randum','valathu'].indexOf(b.id)}}}}});

BOAT.push({name:'Cast the net',learn:'Describing words',pic:'f:#e23b2e',goal:10,words:['a_red','a_yellow','a_blue','a_green','a_black','valiya','cheriya'],
  how:'Tap the water to throw your net. It takes a moment to land, so aim just ahead of the right fish.',
  make(G){
    const C={a_red:'#e23b2e',a_yellow:'#ffc91f',a_blue:'#2f6fe0',a_green:'#3fa647',a_black:'#2a2530'},deck=G.deck(G.L.words),F=[];let t,net=null,busy=0;
    const mkf=(col,big)=>{const a=rnd(TAU);return{col,big,x:rnd(1.5,7),y:rnd(1,6.5),a,v:rnd(.5,.9),p:rnd(6)}};Object.keys(C).forEach((k,i)=>{F.push(mkf(k,i%2===0),mkf(k,i%2===1))});
    const is=f=>t==='valiya'?f.big:t==='cheriya'?!f.big:f.col===t;const ask=()=>{t=deck();G.say(t,{lead:'Catch a'});};
    const cast=(x,y)=>{if(net||G.over)return;net={x,y,k:0,r:0};S.hop();G.tween(.5,k=>net.k=k,()=>{S.splash();E.burst(x,y,.1,['#d6f4ff','#8fd8f0'],12);G.tween(.25,k=>net.r=k);const inn=F.filter(f=>dist(f.x,f.y,x,y)<1);const ok=inn.find(is);if(ok){ok.got=1;G.good([x,y,.5],t);G.after(.8,()=>{Object.assign(ok,mkf(ok.col,ok.big),{got:0,x:pickOne([.4,7.6])});net=null;if(!G.over)ask()})}else{const f=inn[0];if(f)G.bad(t==='valiya'||t==='cheriya'?`${word(t).ro} means ${word(t).en}`:G.not(f.col));else G.toast('Empty net. Aim a little ahead.');G.after(.6,()=>net=null)}})};
    return{bounds:[0,0,8,8.4],h:.9,bg:G3BG,start:ask,ground(){lagoon([-1,-1,9,9]);disc(4,4,0,4.4,'rgba(255,255,255,.08)');disc(4,4,0,4.1,'rgba(150,240,240,.12)')},
      draw(){for(const f of F){if(f.got&&!net)continue;const s=f.big?66:36;E.add(f.x+f.y-2,()=>ell(...P(f.x,f.y,-.12),s*.3,s*.13,'rgba(8,60,90,.35)'));E.bill(()=>{c.translate(0,36);fishy(C[f.col])},f.x,f.y,f.got?Math.min(1.2,net.r*1.2):Math.sin(E.t*3+f.p)*.03,s,{shadow:0,flip:Math.cos(f.a)-Math.sin(f.a)<0,rot:Math.sin(E.t*6+f.p)*.07})}
        hull(7.1,7.1,-.785,1.35,{w:.42});drawP('boatman',7.0,7.2,{arms:net&&net.k<1,z:.3,shadow:0,b:.3,flip:1},76);
        if(net)E.over.push(()=>{const k=net.k,x=lerp(7,net.x,k),y=lerp(7,net.y,k),z=k<1?1+Math.sin(k*3.14)*1.6-k:0,r=k<1?.35+k*.6:1-net.r*.15,p=P(x,y,z);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.ellipse(p[0],p[1],r*RX,r*RY,0,0,TAU);c.stroke();c.lineWidth=1.2;for(let i=0;i<6;i++){const a=i/6*Math.PI;c.beginPath();c.moveTo(p[0]+Math.cos(a)*r*RX,p[1]+Math.sin(a)*r*RY);c.lineTo(p[0]-Math.cos(a)*r*RX,p[1]-Math.sin(a)*r*RY);c.stroke()}for(const q of[.35,.68]){c.beginPath();c.ellipse(p[0],p[1],r*q*RX,r*q*RY,0,0,TAU);c.stroke()}})},
      update(dt){for(const f of F){if(f.got)continue;f.x+=Math.cos(f.a)*f.v*dt;f.y+=Math.sin(f.a)*f.v*dt;f.a+=Math.sin(E.t*.7+f.p)*.5*dt;const d=dist(f.x,f.y,4,4);if(d>3.3){const w=Math.atan2(4-f.y,4-f.x);let q=((w-f.a+Math.PI*3)%TAU)-Math.PI;f.a+=q*2.2*dt}}},
      tap(p){if(dist(p.x,p.y,4,4)<4.4)cast(p.x,p.y)},aim(){if(net||G.over)return null;const f=F.filter(f=>is(f)&&!f.got).sort((a,b)=>dist(a.x,a.y,4,4)-dist(b.x,b.y,4,4))[0];return{w:[f.x+Math.cos(f.a)*f.v*.5,f.y+Math.sin(f.a)*f.v*.5,0]}}}}});

BOAT.push({name:'Which gate?',learn:'Sky and land',pic:'sun',goal:12,words:['sooryan','chandran','nakshathram','megham','mazha','mala','maram'],
  how:'Steer through the gate with the right picture. Tap a gate or a lane, or use the up and down arrows.',
  make(G){
    const ids=G.L.words,deck=G.deck(ids),LN=[2,4,6],X=1.7;let off=0,y=4,lane=1,row=null,t,wob=0;const next=()=>{t=deck();row={x:9.8,ids:G.others(t,ids,2)};G.say(t,{lead:'Steer for the'})};
    const set=l=>{l=clamp(l,0,2);if(l!==lane){lane=l;S.tap()}};
    return{bounds:[-.2,.6,9,7.4],h:1.6,bg:G3BG,start:next,ground(){river(off,1,7)},
      draw(){hull(X,y,Math.atan2(LN[lane]-y,3)*.8,1.5,{});drawP('boatman',X-.45,y,{fix:1,z:.3,shadow:0,b:.2,mood:wob>0?'open':'happy'},66);paddle(X-.35,y,1,(E.t*1.3)%1,.4);drawP('ammu',X+.35,y,{fix:1,sit:1,z:.35,shadow:0,b:.3},52);
        if(row)row.ids.forEach((id,i)=>{const x=row.x,q=LN[i];for(const s of[-.85,.85])E.add(x+q+s-.2,()=>{now('w_post',x,q+s,Math.sin(E.t*2.4+i+s)*.05)});E.add(x+q+.7,()=>{const a=P(x,q-.85,1.55),b=P(x,q+.85,1.55);line([a,b],'#ffc91f',5);const m=P(x,q,1.0),k=row.done===i?1.25:1;el(m[0],m[1],27*k,27*k,'#fff');c.save();c.translate(m[0],m[1]+20*k);c.scale(.42*k,.42*k);draw(W[id][3]);c.restore()})})},
      update(dt){const v=1.75+G.n*.1;off+=v*dt;wob-=dt;y+=clamp(LN[lane]-y,-3.4*dt,3.4*dt);if(!row)return;row.x-=v*dt;if(row.done===undefined&&row.x<X+.6){const i=y<3?0:y<5?1:2;row.done=i;if(row.ids[i]===t)G.good([X,y,1],t);else{wob=.6;S.splash();G.bad(G.not(row.ids[i]))}}if(row.x<-1.2)G.over?row=null:next()},
      tap(p){const w=E.world(p.sx,p.sy,.7);let b=0,bd=9;LN.forEach((l,i)=>{const d=Math.abs(w[1]-l);if(d<bd){bd=d;b=i}});set(b)},drag(p){this.tap(p)},key(k){if(k==='ArrowUp'||k==='w'||k==='ArrowRight'||k==='d'){set(lane-1);return true}if(k==='ArrowDown'||k==='s'||k==='ArrowLeft'||k==='a'){set(lane+1);return true}if(/^[1-3]$/.test(k)){set(k-1);return true}},
      aim(){if(!row||row.done!==undefined||G.over)return null;const i=row.ids.indexOf(t);return i===lane&&!(G.hintT>0)?null:{w:[Math.min(row.x,5.5),LN[i],.7]}}}}});

BOAT.push({name:'Monkey business',learn:'Counting things',pic:'monkey',goal:7,words:['n1','n2','n3','n4','n5','thenga','maanga','naaranga','pazham','mathi'],
  how:'Monkeys are throwing fruit. Catch exactly the number you are asked for, and nothing else. Then press mathi, “enough”.',
  make(G){
    const kinds=['thenga','maanga','naaranga','pazham'],dk=G.deck(kinds),dn=G.deck([1,2,3,4,5]);let u=0,tu=0,F=[],got=[],t,n,nx=.6,busy=0;const pos=(u,z=0)=>[4.2+u,4.2-u,z];
    const ask=()=>{t=dk();n=G.n<1?2:dn();got=[];busy=0;const num=n===1?W.oru:W['n'+n];G.say({ml:num[0]+' '+W[t][0],ro:num[1]+' '+W[t][1],en:n+' '+W[t][2]+(n>1?(W[t][2].endsWith('o')?'es':'s'):'')},{lead:'Catch'})};
    const enough=()=>{if(busy||G.over)return;if(got.length===n){busy=1;G.learn('mathi');G.learn(t);G.good(pos(u,.8),'n'+n,{text:n+' '+W[t][2]});if(!G.over)G.after(1.1,ask)}else G.bad(`You have ${got.length}. ${word('n'+n).ro} is ${n}.`)};
    return{bounds:[.8,.8,7.6,7.6],h:3.4,bg:G3BG,start(){G.buttons([{w:'mathi',cls:'hot',k:['1',' '],on:enough}]);ask()},ground(){lagoon([-1,-1,9,9])},
      draw(){for(let i=0;i<4;i++){const q=(i-1.5)*1.75,x=2.2+q,y=2.2-q;E.add(x+y-2,()=>{now('w_isle',x,y,0,.95)});palm(x,y,1.05);E.bill(()=>draw('monkey'),x+.1,y+.1,3.55,38,{shadow:0,b:.6,rot:Math.sin(E.t*3+i*2)*.12})}
        const p=pos(u);hull(p[0],p[1],-.785,1.25,{w:.5});drawP('ammu',p[0]-.45,p[1]+.45,{fix:1,z:.3,sit:0,shadow:0,b:.2,arms:1},58);got.forEach((k,i)=>E.bill(()=>draw(W[k][3]),p[0]+.05+(i%3)*.27,p[1]-.05-(i%3)*.27,.32+(i/3|0)*.3,30,{fix:1,shadow:0,b:.4+i*.01}));
        for(const f of F){const q=pos(f.u,f.z);E.add(q[0]+q[1]-.5,()=>disc(q[0],q[1],0,.18+.12*(1-f.z/4),'rgba(8,60,80,.35)'));E.bill(()=>draw(W[f.id][3]),q[0],q[1],f.z,40,{fix:1,shadow:0,b:.5,rot:f.r})}},
      update(dt){const d=G.dir();if(d[0])tu=clamp(u+d[0]*.6,-2.7,2.7);u+=clamp(tu-u,-5.5*dt,5.5*dt);nx-=dt;if(nx<=0&&!G.over){nx=Math.max(.6,1-G.n*.04);F.push({id:Math.random()<.5?t:pickOne(kinds),u:rnd(-2.6,2.6),z:3.6,vz:0,r:rnd(6),vr:rnd(-3,3)})}
        for(const f of F){f.vz=Math.min(2.7,f.vz+dt*3);f.z-=f.vz*dt;f.r+=f.vr*dt;if(!f.x&&f.z<.6&&f.z>.1&&Math.abs(f.u-u-.12)<.62&&!busy){f.x=1;if(f.id!==t)G.bad(`That was ${word(f.id).ro}, ${word(f.id).en}`);else{got.push(f.id);S.pop();if(got.length>n){G.bad(`Too many! ${word('n'+n).ro} is ${n}.`);got=[]}}}else if(!f.x&&f.z<=0){f.x=1;const q=pos(f.u);S.noise(.12,.1,800);E.burst(q[0],q[1],.05,['#d6f4ff','#8fd8f0'],7,{v:1})}}F=F.filter(f=>!f.x)},
      press(p){this.drag(p)},drag(p){tu=clamp((p.x-p.y)/2-.12,-2.7,2.7)},hover(p){if(!pointer.down)this.drag(p)},
      tip:()=>({n,got:got.length}),aim(){if(busy||G.over)return null;if(got.length===n)return{b:0};const f=F.filter(f=>f.id===t&&!f.x&&f.z>.5).sort((a,b)=>a.z-b.z)[0],bad=F.find(f=>f.id!==t&&f.z<1.7&&Math.abs(f.u-(f?f.u:u)-.0)<.8);let q=f?f.u-.12:u;if(bad)q=clamp(bad.u+(bad.u>0?-1.3:1.3),-2.7,2.7);return{at:[...pos(q+.12),0],w:[...pos(q),1]}}}}});

BOAT.push({name:'Turn the canals',learn:'Going to places',pic:'temple',goal:6,words:['veettilekku','kadayilekku','skoolilekku','ambalathilekku','pokaam'],
  how:'Tap the canal pieces to turn them until the water leads from the boat to the right place. Then press pokaam, “let\'s go”.',
  make(G){
    const N=5,docks=[{cx:0,cy:1,d:2},{cx:0,cy:3,d:2},{cx:1,cy:0,d:3},{cx:3,cy:0,d:3}],dw=shuffle(G.L.words.slice(0,4));docks.forEach((d,i)=>d.id=dw[i]);const deck=G.deck(dw),ST=[2,4],id=(x,y)=>y*N+x;let T=Array.from({length:N*N},(_,i)=>({p:i%3?[0,1]:[0,2],r:i%4,a:0})),sol={},t,boat=null,busy=0;
    const deal=()=>{t=deck();const D=docks.find(d=>d.id===t);let best=null;for(let k=0;k<400&&!best;k++){const p=[[...ST]],s=new Set([id(...ST)]);while(p.length<13){const[x,y]=p.at(-1);if(x===D.cx&&y===D.cy)break;const o=shuffle(D4).map(d=>[x+d[0],y+d[1]]).find(q=>q[0]>=0&&q[1]>=0&&q[0]<N&&q[1]<N&&!s.has(id(...q)));if(!o)break;p.push(o);s.add(id(...o))}const e=p.at(-1);if(e[0]===D.cx&&e[1]===D.cy&&p.length>=(G.n<2?4:6)&&p.length<=(G.n<2?7:12))best=p}
      if(!best)return deal();sol={};T=Array.from({length:N*N},()=>({p:Math.random()<.6?[0,1]:[0,2],r:Math.floor(rnd(4)),a:0}));best.forEach((q,i)=>{const dir=(a,b)=>D4.findIndex(d=>d[0]===b[0]-a[0]&&d[1]===b[1]-a[1]),i0=i?dir(q,best[i-1]):1,o=i<best.length-1?dir(q,best[i+1]):D.d,s=[i0,o].sort();const st_=(s[1]-s[0])===2;T[id(...q)]={p:st_?[0,2]:[0,1],r:Math.floor(rnd(4)),a:0};sol[id(...q)]=s.join()});
      busy=0;boat={x:ST[0]+.5,y:N+.6,a:-1.57};const w=word(t);G.say({ml:w.ml+' പോകാം',ro:w.ro+' pokaam',en:'Let\'s go '+w.en})};
    const dirs=q=>q.p.map(d=>(d+q.r)%4).sort(),trace=()=>{let x=ST[0],y=ST[1],f=1;const p=[];for(let k=0;k<30;k++){if(x<0||y<0||x>=N||y>=N)return{p,out:docks.find(d=>d.cx===p.at(-1)[0]&&d.cy===p.at(-1)[1]&&d.d===(f+2)%4)};const s=dirs(T[id(x,y)]);if(!s.includes(f))return{p};if(p.some(q=>q[0]===x&&q[1]===y))return{p};p.push([x,y]);const o=s[0]===f?s[1]:s[0];x+=D4[o][0];y+=D4[o][1];f=(o+2)%4}return{p}};
    const turn=(x,y)=>{const q=T[id(x,y)];if(busy||!q||q.a)return;S.slide();q.r=(q.r+1)%4;G.tween(.18,k=>q.a=1-k)};
    const go=()=>{if(busy||G.over)return;const r=trace();if(!r.out)return G.toast('The canal is blocked. Keep turning.');busy=1;const D=r.out,pts=[[ST[0]+.5,N+.3],...r.p.map(q=>[q[0]+.5,q[1]+.5]),[D.cx+.5+D4[D.d][0]*.9,D.cy+.5+D4[D.d][1]*.9]];let i=0;const seg=()=>{if(i>=pts.length-1){if(D.id===t){G.learn('pokaam');G.good([D.cx+.5+D4[D.d][0],D.cy+.5+D4[D.d][1],1],t);if(!G.over)G.after(1.1,deal)}else{G.bad(`This is ${word(D.id).ro}, ${word(D.id).en}`);G.after(1,()=>{boat={x:ST[0]+.5,y:N+.6,a:-1.57};busy=0})}return}const a=pts[i],b=pts[++i];boat.a=Math.atan2(b[1]-a[1],b[0]-a[0]);if(i%2)S.splash();G.tween(.2,k=>{boat.x=lerp(a[0],b[0],k);boat.y=lerp(a[1],b[1],k)},seg)};seg()};
    return{bounds:[-1.3,-1.3,5.4,5.7],h:1.3,bg:'#6cbb58',start(){G.buttons([{w:'pokaam',cls:'hot',k:['1',' '],on:go}]);deal()},
      ground(){E.scatter([-2,-2,6,7],(x,y,h)=>{const b=isBack(x,y,[-2,-2,6,7]);if(b&&h<.045)palm(x+.5,y+.5,1,1);else if(h<.18)bush(x+.5,y+.5,.85,'#3f9a48',h<.12?'#ff8fb4':0);else if(h<.4)grass(x+.5,y+.5)});tiles(yard(0,0,N,N),'#c9a45c',10);const wet=new Set(trace().p.map(q=>id(...q)));
        const a=P(ST[0]+.24,N),b=P(ST[0]+.76,N),e=P(ST[0]+.76,N+1.6),f=P(ST[0]+.24,N+1.6);poly('water',a,b,e,f);disc(ST[0]+.5,N+1.6,0,.95,'water');
        for(const d of docks){const x=d.cx+(d.d===2?-.9:.24),y=d.cy+(d.d===2?.24:-.9);quad(x,y,0,d.d===2?.9:.52,d.d===2?.52:.9,'water')}
        T.forEach((q,i)=>{const x=i%N,y=i/N|0,m=(u,v)=>P(x+.5+u,y+.5+v);quad(x+.03,y+.03,0,.94,.94,(x+y)%2?'grass':'grass2');const k=wet.has(i)?'water':'soil',ca=Math.cos(-q.a*Math.PI/2),sa=Math.sin(-q.a*Math.PI/2),R=(u,v)=>m(u*ca-v*sa,u*sa+v*ca);const s=q.p.map(d=>D4[(d+q.r)%4]);for(const[w,kk]of[[.21,'#6a4c2e'],[.145,k]]){const A=[],B=[];for(let j=0;j<=12;j++){const t=j/12,h=.485,px=((1-t)**2*s[0][0]+t*t*s[1][0])*h,py=((1-t)**2*s[0][1]+t*t*s[1][1])*h,dx=-2*(1-t)*s[0][0]+2*t*s[1][0],dy=-2*(1-t)*s[0][1]+2*t*s[1][1],l=Math.hypot(dx,dy)||1,mx=l>1e-3?-dy/l:-(s[1][1]),my=l>1e-3?dx/l:s[1][0];if(Math.hypot(dx,dy)<1e-3)continue;A.push(R(px+mx*w,py+my*w));B.unshift(R(px-mx*w,py-my*w))}poly(kk,...A,...B)}})},
      draw(){for(const d of docks){const x=d.cx+.5+D4[d.d][0]*1.75,y=d.cy+.5+D4[d.d][1]*1.75;E.bill(()=>draw(W[d.id][3]),x+(d.d===2?.2:.1),y+(d.d===2?.1:.2),0,84,{shadow:.5})}
        if(boat){hull(boat.x,boat.y,boat.a,.62,{w:.24,up:.2,seats:[0],b:1});drawP('ammu',boat.x,boat.y,{z:.2,sit:1,shadow:0,b:1.2},34)}},
      tap(p){const x=Math.floor(p.x),y=Math.floor(p.y);if(x>=0&&y>=0&&x<N&&y<N)turn(x,y)},
      aim(){if(busy||G.over)return null;for(const k in sol)if(dirs(T[k]).join()!==sol[k])return{w:[k%N+.5,(k/N|0)+.5,0]};return{b:0}}}}});

BOAT.push({name:'Floating lanterns',learn:'Times and days',pic:'sunset',goal:7,words:['raavile','ucha','vaikunneram','raathri','innu','naale','innale'],
  how:'Open two lanterns at a time. Match each Malayalam word with what it means. You only lose stars for forgetting a lantern you have already seen.',
  make(G){
    const L=shuffle(G.L.words.flatMap(id=>[{id,w:1},{id,w:0}])).map((o,i)=>{const r=i/4|0,q=r===3?i%4+1:i%4,u=(q-1.5)*1.16,v=(r-1.5)*1.08;return{...o,x:4+u+v,y:4-u+v,k:0,seen:0,p:rnd(6)}});let op=[],busy=0;
    const open=l=>{if(busy||l.on||l.gone||G.over)return;l.on=1;S.tone(l.w?440:554,0,.4,.14);G.tween(.25,k=>l.k=k);if(l.w)Speech.say(word(l.id).ml);op.push(l);if(op.length<2)return;busy=1;const[a,b]=op,ok=a.id===b.id;G.after(ok?.5:1.15,()=>{if(ok){G.good([b.x,b.y,.6],a.id,{text:`${word(a.id).ro}: ${word(a.id).en}`});a.gone=b.gone=1;G.tween(1.2,k=>{a.f=b.f=k})}else{const pr=q=>L.find(o=>o!==q&&o.id===q.id);if(b.seen||pr(a).seen){G.bad(`${word(a.id).ro} is ${word(a.id).en}`)}else S.slide();G.tween(.25,k=>a.k=b.k=1-k);a.on=b.on=0}a.seen=b.seen=1;op=[];busy=0})};
    return{bounds:[.6,.6,7.4,7.4],h:1.2,bg:'#143a5e',start(){G.say({ml:'',ro:'',en:'Match each word to its meaning'},{en:'Match each word to its meaning'})},
      ground(){E.scatter([-1,-1,9,9],(x,y,h)=>{if(h>.93)lily(x+.5,y+.5,h>.965)});for(const l of L)if(!l.gone)disc(l.x,l.y,0,.66+Math.sin(E.t*2+l.p)*.03,'rgba(255,180,80,.22)')},
      draw(){for(const l of L){if(l.f>=1)continue;const z=Math.sin(E.t*1.6+l.p)*.05+(l.f||0)*4,o=l.k;E.add(l.x+l.y,()=>{c.globalAlpha=1-(l.f||0);now(o>.5?'w_lotus1':'w_lotus0',l.x,l.y,z,1+Math.sin(o*Math.PI)*.12);c.globalAlpha=1});
          if(l.k>.5&&!l.gone){const w=word(l.id);l.w?E.sign([w.ro,w.ml],l.x,l.y,.75,{tail:1,bg:'#fff'}):E.sign(w.en,l.x,l.y,.75,{tail:1,bg:'#ffe36a',size:17})}}
        hull(7.7,7.7,-.785,1.2);drawP('ammu',7.6,7.8,{z:.3,sit:1,shadow:0,b:.3},56)},
      tap(p){const l=G.hit(p,L.filter(l=>!l.gone&&!l.on).map(l=>({x:l.x,y:l.y,hz:.25,l})),40);if(l)open(l.l)},
      hint(){if(op[0]){const w=word(op[0].id);G.toast(`${w.ro} means ${w.en}`,3)}return true},
      tip:()=>op[0],aim(){if(busy||G.over)return null;const l=op[0]?L.find(l=>l!==op[0]&&l.id===op[0].id):L.find(l=>!l.gone);return l&&{w:[l.x,l.y,.25]}}}}});

BOAT.push({name:'Ducks in a row',learn:'Feelings',pic:'d:happy',goal:10,words:['santhosham','sankadam','deshyam','pedi'],
  how:'Touch a duck and it follows your boat. Look at its face, then lead it to the island named after that feeling. Hold and drag to steer, or use the arrows.',
  make(G){
    const m={santhosham:'happy',sankadam:'sad',deshyam:'angry',pedi:'scared'},isl=[[1,1],[7.6,1],[1,7.6],[7.6,7.6]],w=shuffle(G.L.words),N=isl.map(([x,y],i)=>({x,y,id:w[i],home:[]})),deck=G.deck(G.L.words),D=[],b={x:4.3,y:4.3,a:0,v:0};let F=[],hist=[],inside=null;
    const mkd=()=>{let x,y;do{x=rnd(2,6.6);y=rnd(2,6.6)}while(dist(x,y,b.x,b.y)<1.5||N.some(n=>dist(x,y,n.x,n.y)<1.9)||D.some(d=>dist(x,y,d.x,d.y)<.9));D.push({x,y,id:deck(),p:rnd(6),f:0,k:0})};for(let i=0;i<4;i++)mkd();
    return{bounds:[0,0,8.6,8.6],h:1,bg:G3BG,start(){G.say({ml:'',ro:'',en:'Lead each duck to the island that matches how it feels'},{en:'Take each duck to its feeling'})},ground(){lagoon([-1,-1,10,10])},
      draw(){for(const n of N){E.add(n.x+n.y-2,()=>{now('w_isle',n.x,n.y,0,1.14);if(inside===n)ring(n.x,n.y,.13,1.0,'#fff',4)});n.home.forEach((h,i)=>E.bill(()=>duck(m[n.id]),n.x-.4+(i%3)*.4,n.y+.4-(i%3)*.4+(i/3|0)*.3,.12,38,{b:.2}));bush(n.x-.55,n.y-.55,.8,'#3f9a48','#ff8fb4');const q=word(n.id);E.sign([q.ro,q.ml],n.x,n.y,n.y>4&&n.x>4?-.95:1.15,{line:'#e2452f',size:16})}
        for(const d of D)if(!d.out)E.bill(()=>duck(m[d.id],{p:d.p}),d.x,d.y,Math.sin(E.t*2+d.p)*.03,50,{flip:d.fl,shadow:.28});hull(b.x,b.y,b.a,1,{w:.36});drawP('ammu',b.x,b.y,{z:.3,sit:1,shadow:0,b:.2,flip:Math.cos(b.a)-Math.sin(b.a)<0},52)},
      update(dt){let[dx,dy]=G.dir(),l=0;if(dx||dy){const u=dx/TW*2,v=dy/TH*2;dx=u+v;dy=v-u;l=Math.hypot(dx,dy)}else if(pointer.down){dx=pointer.x-b.x;dy=pointer.y-b.y;l=Math.hypot(dx,dy);if(l<.25)l=0}const sp=l?3.1:0;b.v=lerp(b.v,sp,1-Math.exp(-dt*7));if(l){let q=((Math.atan2(dy,dx)-b.a+Math.PI*3)%TAU)-Math.PI;b.a+=q*Math.min(1,dt*9)}b.x=clamp(b.x+Math.cos(b.a)*b.v*dt,.2,8.4);b.y=clamp(b.y+Math.sin(b.a)*b.v*dt,.2,8.4);
        if(!hist[0]||dist(hist[0][0],hist[0][1],b.x,b.y)>.1){hist.unshift([b.x,b.y]);hist.length=Math.min(hist.length,70)}
        for(const d of D){if(d.f||d.out)continue;d.x+=Math.sin(E.t*.5+d.p)*.1*dt;if(dist(d.x,d.y,b.x,b.y)<.75&&F.length<3){d.f=1;F.push(d);S.tone(700,0,.09,.18,'square',420);S.tone(620,.11,.1,.16,'square',380)}}
        F.forEach((d,i)=>{const h=hist[Math.min(hist.length-1,(i+1)*8)];if(h){const q=h[0]-d.x-(h[1]-d.y);if(Math.abs(q)>.05)d.fl=q<0;d.x=lerp(d.x,h[0],1-Math.exp(-dt*7));d.y=lerp(d.y,h[1],1-Math.exp(-dt*7))}});
        const n=N.find(n=>dist(n.x,n.y,b.x,b.y)<1.35)||null;if(n&&n!==inside&&F.length&&!G.over){const ok=F.filter(d=>d.id===n.id);if(ok.length){ok.forEach(d=>{d.out=1;if(!G.over){n.home.push(d);G.good([n.x,n.y,.5],n.id)}});F=F.filter(d=>!d.out);for(let i=D.length-1;i>=0;i--)if(D[i].out)D.splice(i,1);while(D.length<4&&!G.over)mkd()}else G.bad(`${word(n.id).ro} means ${word(n.id).en}. This duck looks ${m[F[0].id]}.`)}inside=n},
      hint(){const d=F[0]||D[0];G.toast(`${word(d.id).ro}: ${word(d.id).en}`,3);return true},
      tip:()=>F[0]&&F[0].id,aim(){if(G.over)return null;let q;if(F.length){const n=N.find(n=>n.id===F[0].id);q=[n.x,n.y]}else{const d=D.filter(d=>!d.f).sort((a,c)=>dist(a.x,a.y,b.x,b.y)-dist(c.x,c.y,b.x,b.y))[0];q=[d.x,d.y]}return{w:[q[0],q[1],.4],at:[q[0],q[1],0]}}}}});

const QA=[['evide2','വീട്ടിൽ','veettil','At home'],['evide2','അമ്പലത്തിൽ','ambalathil','At the temple'],['aaru','എന്റെ അമ്മ','ente amma','My mother'],['aaru','ടീച്ചർ','teacher','The teacher'],['eppol','നാളെ രാവിലെ','naale raavile','Tomorrow morning'],['eppol','ഇന്ന് രാത്രി','innu raathri','Tonight'],['enthu','ഒരു പുസ്തകം','oru pusthakam','A book'],['enthu','ചായ','chaaya','Tea'],['ethra','പത്ത് രൂപ','pathu roopa','Ten rupees'],['ethra','മൂന്ന് തേങ്ങ','moonnu thenga','Three coconuts'],['enthukondu','കാരണം മഴയാണ്','kaaranam mazhayaanu','Because it is raining'],['enthukondu','കാരണം ചൂടാണ്','kaaranam choodaanu','Because it is hot']];
BOAT.push({name:'The snake boat race',learn:'Question words',pic:'run',goal:12,words:['enthu','evide2','aaru','eppol','ethra','enthukondu'],
  how:'Your crew shouts an answer. Pick the question word it belongs to and the whole boat surges ahead. Wrong answers slow you down.',
  make(G){
    const qs=shuffle(QA.map((_,i)=>i));let qi=0,q,opts,me=0,v=1,boost=0,rv=[{p:.5,v:0,col:'#1d6f9a',s:.46},{p:-.4,v:0,col:'#3a8a3f',s:.38}],off=0,bt=0,k_=0,lock=0,done=0;
    const ask=()=>{q=QA[qs[qi++%qs.length]];opts=G.others(q[0],G.L.words,2);lock=0;G.say({ml:q[1],ro:q[2],en:q[3]},{lead:'The answer is',en:'“'+q[3]+'”'});G.buttons(opts.map(o=>({w:o,on:()=>ans(o)})))};
    const ans=o=>{if(lock||G.over)return;if(o===q[0]){lock=1;boost=1.1;S.noise(.5,.25,700);G.good([3.5,4,.8],q[0]);if(!G.over)G.after(.75,ask);else{const r=1+rv.filter(r=>r.p>me).length;G.after(.2,()=>G.toast(['You won the race!','Second place!','Third place!'][r-1],3))}}else{boost=-1;G.bad(`${word(o).ro} means ${word(o).en}`)}};
    const crew=(x,y,col,t)=>{hull(x,y,0,3.3,{w:.36,up:1.1,col:'#2a1a14',trim:col,seats:[]});for(let i=0;i<6;i++){const X=x-2+i*.72;E.bill(()=>blit('row'+SNAKE[col],1.15),X,y,.25,48,{fix:1,shadow:0,b:.15+i*.01,rot:Math.sin(t)*.13});paddle(X+.1,y,1,((t/TAU)%1+1)%1,.5+i*.01)}};
    return{bounds:[.2,1,8.8,7.2],h:1.5,bg:G3BG,start:ask,ground(){river(off,1,7.5);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.setLineDash([10,14]);c.lineDashOffset=0;for(const y of[3.2,5.2]){const a=-(off%1);c.beginPath();c.moveTo(...P(-3+a,y));c.lineTo(...P(14+a,y));c.stroke()}c.setLineDash([])},
      draw(){k_;rv.forEach((r,i)=>{const x=4+clamp((r.p-me)*1.6,-6,7);crew(x,i?6.3:2.1,r.col,r.p*8)});crew(4,4.2,'#e2452f',k_);drawP('ammu',1.3,4.2,{fix:1,z:.55,shadow:0,b:.1,arms:boost>0},54);if(boost>0&&Math.random()<.6)E.parts.push({x:rnd(1.6,6),y:4.8,z:.1,vx:-2,vy:rnd(.6),vz:2,g:7,l:.5,t:0,r:4,col:'#e8fbff'})},
      update(dt){boost=boost>0?Math.max(0,boost-dt):Math.min(0,boost+dt);v=lerp(v,boost>0?1.15:boost<0?.12:.3,1-Math.exp(-dt*5));me+=v*dt;off+=(v*3.4+.5)*dt;k_+=dt*(5+v*9);for(const r of rv)r.p+=r.s*(1+Math.sin(E.t*.6+r.s*9)*.15)*dt*(r.p-me>3?.75:r.p-me<-3?1.2:1);bt+=dt*(1+v);if(bt>.7){bt=0;S.drum(G.bt=!G.bt)}},
      hint(){G.toast(`${word(q[0]).ro} means ${word(q[0]).en}`,3);return true},aim(){return lock||G.over||!q?null:{b:opts.indexOf(q[0])}}}}});

BOAT.push({name:'Don\'t wake the boatman',learn:'The body',pic:'mosquito',goal:12,words:['thala','kannu','mookku','vaaya','chevi','kai','vayaru','kaal'],
  how:'He is fast asleep and the mosquitoes have found him. Swat only the part you are told, or he will wake up.',
  make(G){
    const PT={kai: [-32, 6], vayaru: [0, -5], kaal: [20, 29], thala: [-6, -99], kannu: [-13, -62], mookku: [0, -56], vaaya: [0, -44], chevi: [31, -66]},SZ=310,deck=G.deck(G.L.words),M=[];let t,grump=0,sw=null,busy=0;const wp=(u,v)=>{const k=SZ/100;return[4+u*k/TW,4-u*k/TW,-v*k/TZ]};
    const place=()=>{const f=shuffle(G.L.words.filter(w=>w!==t)).slice(0,3);return[t,...f]};
    const ask=()=>{t=deck();busy=0;const p=place();p.forEach((id,i)=>{if(!M[i])M[i]={u:rnd(-80,80),v:-120};M[i].id=id;M[i].dead=0});G.say(t,{lead:'Swat his'})};
    const hit=id=>{if(busy||G.over)return;sw={id,k:0};S.noise(.08,.4,1800);S.drum(1);G.tween(.35,k=>sw&&(sw.k=k),()=>sw=null);const m=M.find(m=>m.id===id&&!m.dead);if(id===t){busy=1;m.dead=1;G.good(wp(...PT[id]),t);if(!G.over)G.after(.8,ask)}else{grump=1.2;G.bad(G.not(id))}};
    const man=()=>{const br=Math.round(Math.sin(E.t*1.8)+1);blit(grump>0?'w_sleepx':'w_sleep'+br,1.9);for(let i=0;i<3;i++){const k=(E.t*.35+i/3)%1;c.globalAlpha=Math.sin(k*3.14);txt(grump>0?'!':'z',34+k*24+Math.sin(k*6)*3,-84-k*30,8+k*10,'#fff',800);c.globalAlpha=1}};
    return{bounds:[1.2,1.2,6.4,6.4],h:5.6,bg:G3BG,start:ask,ground(){lagoon([0,0,8,8])},
      draw(){hull(4,4,-.785,3.2,{w:1.15,up:.5,seats:[]});E.add(10,()=>{const p=P(4,4);c.save();c.translate(p[0],p[1]);c.scale(SZ/100,SZ/100);man();for(const m of M){if(m.dead)continue;const f=E.t*5+m.v;c.save();c.translate(m.u+Math.sin(f)*.6,m.v+Math.cos(f*.8)*.6+5);c.scale(.17,.17);draw('mosquito');c.restore()}if(sw){const[u,v]=PT[sw.id];c.save();c.translate(u,v);c.globalAlpha=1-sw.k;c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.arc(0,0,5+sw.k*8,0,TAU);c.stroke();c.rotate(-.5+sw.k*.5);blit('w_racket',.75);c.restore()}c.restore()})},
      update(dt){grump-=dt;for(const m of M){const[u,v]=PT[m.id];m.u=lerp(m.u,u,1-Math.exp(-dt*4));m.v=lerp(m.v,v,1-Math.exp(-dt*4))}},
      tap(p){const l=Object.entries(PT).map(([id,q])=>{const w=wp(...q);return{x:w[0],y:w[1],z:w[2],hz:0,id}}),h=G.hit(p,l,44);if(h)hit(h.id)},key(k){if(/^[1-8]$/.test(k)){hit(G.L.words[k-1]);return true}},
      aim(){return busy||G.over?null:{w:wp(...PT[t])}}}}});

const HOME=[{en:'Rain is coming',w:['mazha2','varunnu']},{en:'I am hungry',w:['enikku','vishakkunnu']},{en:'Where is my mother?',w:['ente','amma','evide']},{en:'I don\'t want coffee',w:['enikku','kaappi','venda']},{en:'I am going home',w:['njaan','veettil','pokunnu']},{en:'Today I am going home',w:['innu','njaan','veettil','pokunnu']}];
BOAT.push({name:'The last crossing',learn:'Whole sentences',pic:'house',goal:6,words:['mazha2','varunnu','enikku','ente','amma','evide','njaan','veettil','pokunnu','innu'],
  how:'Home is just over the water. Hop across the logs so the words make the sentence, one row at a time. The wrong log sinks.',
  make(G){
    let si=0,R=[],at=-1,busy=0;const me={x:4,y:7.6,z:0};const pool=['nanni','thenga','raathri','pashu','kuda','moonu','pusthakam','aana','naale','choodu','poocha','maram','n3','puthiyathu'].filter(k=>W[k]);
    const ly=i=>{const n=R.length;return 6-(i)*(4.6/Math.max(1,n-1||1))-(n===2?.4:0)};
    const ask=()=>{const s=HOME[si];const p=shuffle(pool);R=s.w.map((w,i)=>({ids:shuffle([w,p[i*2],p[i*2+1]]),ph:i*2.1,v:(i%2?1:-1),sk:[0,0,0]}));R.forEach((r,i)=>r.y=R.length===2?[5.1,2.6][i]:R.length===3?[5.8,4,2.2][i]:[6.1,4.7,3.3,1.9][i]);at=-1;busy=0;head()};
    const head=()=>{const s=HOME[si],q=s.w.slice(0,at+1);G.say({ml:q.map(i=>W[i][0]).join(' '),ro:q.map(i=>W[i][1]).join(' '),en:s.en},{en:'“'+s.en+'”',quiet:at<s.w.length-1})};
    const lx=(r,j)=>4+(j-1)*2.9+Math.sin(E.t*.55+r.ph)*.85*r.v;
    const jump=(x,y,z,f)=>{const a=me.x,b=me.y;me.flip=x-y<a-b;S.hop();busy=1;G.tween(.42,k=>{me.x=lerp(a,typeof x==='function'?x():x,k);me.y=lerp(b,y,k);me.z=z*k+Math.sin(k*3.14)*1.1},f)};
    const hop=(i,j)=>{if(busy||G.over||i!==at+1)return;const r=R[i],id=r.ids[j],s=HOME[si];if(id===s.w[i])jump(()=>lx(r,j),r.y,.28,()=>{at=i;r.on=j;busy=0;S.good();G.learn(id);E.floater(word(id).en,me.x,me.y,1.6);head();if(i===s.w.length-1){busy=1;G.after(.7,()=>jump(4,.2,0,()=>{me.up=1;G.good([4,.2,1],null,{text:s.en,wait:1.8});if(!G.over)G.after(1.5,()=>{me.up=0;G.tween(.4,k=>me.a=1-k,()=>{si++;me.x=4;me.y=7.6;me.z=0;ask();G.tween(.3,k=>me.a=k)})})}))}});
      else jump(()=>lx(r,j),r.y,.28,()=>{S.splash();const w=word(id);G.bad(`${w.ro} means “${w.en}”`);E.burst(me.x,me.y,.1,['#d6f4ff','#8fd8f0'],18);G.tween(.5,k=>{r.sk[j]=Math.sin(k*3.14)*.6;me.z=.28-r.sk[j]},()=>{const b=at>=0?()=>lx(R[at],R[at].on):4;jump(b,at>=0?R[at].y:7.6,at>=0?.28:0,()=>busy=0)})})};
    return{bounds:[.3,-.6,7.8,8.4],h:1.6,bg:G3BG,start:ask,
      ground(){const[a,b,e,d]=E.visible(),g=[];for(let x=a;x<=e;x++)for(let y=b;y<=d;y++)if(y<1||y>=7){const s=E.screen(x+.5,y+.5);if(s[0]>-60&&s[0]<E.W+60&&s[1]>-60&&s[1]<E.H+160*E.cam.s){g.push([x,y]);const h=hash(x,y,6);if(x>1&&x<7&&y>-3&&y<9)continue;if(h<.05&&(y<0||y>12))palm(x+.5,y+.5,1,1);else if(h<.18)bush(x+.5,y+.5,.85,'#3f9a48',h<.12?'#ff8fb4':0);else if(h<.36)grass(x+.5,y+.5)}}tiles(g,'#6cbb58',9);0},
      draw(){hut(4.6,-2.6,2.6,2.1);drawP('amma',3.1,.1,{arms:me.up},68);R.forEach((r,i)=>r.ids.forEach((id,j)=>{const x=lx(r,j),z=-r.sk[j]+Math.sin(E.t*2+i+j)*.03,on=r.on===j&&at>=i,cur=i===at+1;E.add(x+r.y-.8,()=>{now(on?'w_logon':'w_log',x,r.y,z)});const w=word(id);if(!on||at!==i)E.sign([w.ro,w.ml],x,r.y,z-.42,{a:cur||on?1:.6,bg:on?'#ffe98f':'#fff'})}));
        drawP('ammu',me.x,me.y,{z:me.z,shadow:me.z>.05?0:.3,arms:me.up||me.z>.6,flip:me.flip,a:me.a,b:.4},66);if(si<5||!G.over)drawE(1.6,7.9,{trunk:me.up?1:.1},86)},
      update(){if(!busy&&at>=0){me.x=lx(R[at],R[at].on);me.z=.28}},
      tap(p){const i=at+1;if(!R[i])return;const l=R[i].ids.map((_,j)=>({x:lx(R[i],j),y:R[i].y,hz:0,j})),h=G.hit(p,l,58);if(h)hop(i,h.j)},key(k){if(/^[1-3]$/.test(k)){hop(at+1,k-1);return true}},
      hint(){const w=word(HOME[si].w[at+1]||HOME[si].w[at]);G.toast(`Next: ${w.ro}, ${w.en}`,3);return true},
      tip:()=>HOME[si].w[at+1],aim(){if(busy||G.over||!R[at+1])return null;const r=R[at+1],j=r.ids.indexOf(HOME[si].w[at+1]);return{w:[lx(r,j),r.y,.1]}}}}});

GAMES.push({id:'boat',name:'The long boat home',tag:'Row, fish, race and drift down the backwaters. Every bend is a new kind of trouble.',root:330,levels:BOAT,scene(){
  E.fit([0,0,7.4,7.4],2.2);E.begin(G3BG);lagoon([-1,-1,9,9]);prop('w_isle',1.4,1.4,{s:2.25,b:-4});hut(.3,.3,2.2,1.9);palm(-.4,2.6,1.1);palm(2.9,-.3,1.1);bush(2.9,1.8,.9,'#3f9a48','#ff8fb4');const x=4.7+Math.sin(E.t*.4)*.15,y=4.5;hull(x,y,-.5,2.5,{w:.6,up:.9});drawE(x-.95,y+.5,{z:.25,shadow:0,b:.2,trunk:.6+Math.sin(E.t)*.4,gold:1},96);drawP('ammu',x+.25,y-.1,{z:.33,shadow:0,b:.4,arms:Math.sin(E.t*1.2)>.5},74);drawP('boatman',x+1.3,y-.7,{z:.4,shadow:0,b:.3,flip:1},80);
  E.bill(()=>duck('happy'),2.6,6.3,0,56);E.bill(()=>duck('happy',{p:2}),1.7,5.9,0,42);lily(6.6,6.2,1);lily(6.9,2.4,1);lily(3.9,7.3,0)}});
