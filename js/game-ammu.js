// Game 1: Ammu and the Elephant. Two friends on the way to the temple festival.
'use strict';
const isBack=(x,y,k,m=4)=>x<k[0]||y<k[1]||Math.max(x-k[2],y-k[3])>=m;
function meadow(keep,o={}){E.patches(o.p||'#6bb256');E.patches(o.p2||'#86c96b',.14,8);E.scatter(keep,(x,y,h)=>{const b=isBack(x,y,keep);
  if(b&&h<.06)palm(x+.5,y+.5,.95+h*2,1);else if(b&&h<.095)tree(x+.5,y+.5,.95);else if(h<.2)bush(x+.5,y+.5,.85,'#3f9a48',h<.16?'#ff8fb4':h<.18?'#ffe14d':0);else if(h<.42)grass(x+.5,y+.5);else if(h>.982)rock(x+.5,y+.5,.8)})}
const G1BG='#79c267';
const yard=(x0,y0,x1,y1)=>{const l=[];for(let x=x0;x<x1;x++)for(let y=y0;y<y1;y++)l.push([x,y]);return l};
const drawP=(id,x,y,o={},size=66)=>E.bill(()=>person(PEOPLE[id],o),x,y,o.z||0,size,o);
const drawE=(x,y,o={},size=92)=>E.bill(()=>elephant(o),x,y,o.z||0,size,{shadow:.42,...o});
function walker(x,y,w,h,blocked){ // grid walking by tap or keys
  const k=(a,b)=>a+','+b,ok=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&!blocked(a,b);
  return{x,y,path:[],ph:0,flip:false,get moving(){return this.path.length>0},cell(){return[Math.round(this.x),Math.round(this.y)]},
    go(tx,ty){tx=clamp(Math.floor(tx),0,w-1);ty=clamp(Math.floor(ty),0,h-1);const s=this.path[0]||this.cell(),seen={[k(...s)]:null},q=[s];let best=s,bd=1e9;while(q.length){const n=q.shift(),d=Math.abs(n[0]-tx)+Math.abs(n[1]-ty);if(d<bd){bd=d;best=n}if(!d)break;for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){const m=[n[0]+a,n[1]+b];if(ok(...m)&&!(k(...m)in seen)){seen[k(...m)]=n;q.push(m)}}}
      const p=[];for(let n=best;n&&n!==s;n=seen[k(...n)])p.unshift(n);this.path=this.path[0]?[this.path[0],...p]:p},
    step(dt,d,sp=3.6){if(!this.path.length&&d&&(d[0]||d[1])){const[a,b]=this.cell(),m=d[0]?[a+d[0],b]:[a,b+d[1]];if(ok(...m))this.path=[m]}if(!this.path.length){this.ph=0;return}
      const[a,b]=this.path[0],dx=a-this.x,dy=b-this.y,l=Math.hypot(dx,dy),q=sp*dt;this.ph+=dt*11;if(Math.abs(dx-dy)>.01)this.flip=dx-dy<0;if(l<=q){this.x=a;this.y=b;this.path.shift()}else{this.x+=dx/l*q;this.y+=dy/l*q}}}}
const D4=[[1,0],[0,1],[-1,0],[0,-1]];

const AMMU=[];
AMMU.push({name:'Good morning, village',learn:'Greetings',pic:'p:ammini',goal:6,words:['namaskaram','sukhamaano','sukhamaanu','perentha','entepru','nanni','kshamikkanam','pinnekaanaam'],
  how:'Walk Ammu up to her neighbours and choose the right thing to say. Tap the ground, or use the arrow keys.',
  make(G){
    const V=[['raju',2,1,'namaskaram','namaskaram','Raju says hello'],['ammini',6,2,'sukhamaano','sukhamaanu','Ammini asks how you are'],['teacher',1,5,'perentha','entepru','Your new teacher asks your name'],['chettan',5,6,null,'nanni','He gives your elephant a banana'],['potter',7,5,null,'kshamikkanam','Oops! Your elephant knocked over his pot'],['chechi',3,3,'pinnekaanaam','pinnekaanaam','She is leaving and says goodbye']].map(v=>({id:v[0],x:v[1],y:v[2],q:v[3],a:v[4],en:v[5]}));
    const huts=[[0,-2.4],[4,-2.6]],bl=(a,b)=>V.some(v=>!v.gone&&v.x===a&&v.y===b),me=walker(4,4,8,8,bl),el_={x:4,y:5,ph:0};let talk=null,want=null,cur=0;
    const go=v=>{want=v;me.go(v.x,v.y)},meet=v=>{talk=v;G.say(v.q||{ml:'',ro:''},{lead:v.q?'':undefined,en:v.en});v.opts=G.others(v.a,G.L.words.filter(w=>w!=='sukhamaano'&&w!=='perentha'),2);G.buttons(v.opts.map(o=>({w:o,on:()=>ans(o)})))};
    const ans=o=>{if(!talk||G.busy)return;const v=talk;if(o===v.a){v.done=1;G.good([v.x+.5,v.y+.5,.6],v.a);G.busy=1;G.after(1.1,()=>{G.busy=0;talk=null;v.gone=v.id==='chechi';want=null;G.buttons([]);next()})}else G.bad(G.not(o))};
    const next=()=>{const v=V.find(v=>!v.done);if(v)G.say({ml:'',ro:'',en:'Find someone with a speech bubble'},{en:'Walk to someone with a speech bubble'})};
    return{bounds:[0,0,8,8],h:2,bg:G1BG,start:next,
      ground(){meadow([-1,-3,9,9]);tiles(yard(0,0,8,8),'#d9854f',7);tiles(yard(0,0,8,8).filter(([x,y])=>hash(x,y,5)<.3),'#e0935d')},
      draw(){hut(0,-3,2.4,2);hut(4.4,-3.2,2.6,2.2,'#f7dfa4');palm(-.6,3.4,1);palm(8.7,1,1);bush(-.4,6.4,1,'#3f9a48','#ff8fb4');bush(8.4,7,1,'#3f9a48','#ffe14d');
        for(const v of V){if(v.gone)continue;if(v.id==='potter')E.bill(()=>draw(v.done?'potnew':'potold'),v.x+.5,v.y+1.15,0,42);drawP(v.id,v.x+.5,v.y+.5,{mood:v.id==='potter'&&!v.done?'sad':'happy',arms:v.done&&talk===v,flip:me.x>v.x});if(!v.done&&talk!==v)E.sign('…',v.x+.5,v.y+.5,1.95+Math.sin(E.t*4)*.06,{tail:1,size:20});else if(talk===v&&v.q&&!v.done)E.sign(word(v.q).ro,v.x+.5,v.y+.5,1.95,{tail:1})}
        drawP('ammu',me.x+.5,me.y+.5,{walk:me.moving?me.ph:0,flip:me.flip,arms:G.busy});drawE(el_.x+.5,el_.y+.5,{walk:el_.mv?el_.ph:0,flip:el_.flip,trunk:G.busy?1:0,gz:0},84)},
      update(dt){me.step(dt,talk?null:G.dir());const d=dist(me.x,me.y,el_.x,el_.y);el_.mv=d>1.15;if(el_.mv){const q=3.3*dt,dx=me.x-el_.x,dy=me.y-el_.y;el_.x+=dx/d*q;el_.y+=dy/d*q;el_.ph+=dt*9;el_.flip=dx-dy<0}
        if(!talk&&!me.moving&&!G.over){const v=V.find(v=>!v.done&&Math.abs(v.x-me.x)+Math.abs(v.y-me.y)<1.2);if(v)meet(v)}},
      tap(p){if(talk)return;const v=G.hit(p,V.filter(v=>!v.done).map(v=>({x:v.x+.5,y:v.y+.5,z:.4,v})),60);S.tap();v?go(v.v):me.go(p.x,p.y)},
      aim(){if(talk)return G.busy?null:{b:talk.opts.indexOf(talk.a)};const v=V.find(v=>!v.done);return v?{w:[v.x+.5,v.y+.5,.7]}:null}}}});

AMMU.push({name:'Grandmother\'s voice',learn:'Directions',pic:'aleft',goal:10,words:['left','right','straight','stop'],
  how:'It is dark in the tea garden. Listen to Grandmother and step the way she tells you. Left and right are from where the elephant is facing.',
  make(G){
    let path;for(;;){path=[[4,8]];let d=3,ok=1;const dirs=[];while(path.length<11){const o=shuffle([d,d,(d+1)%4,(d+3)%4]).find(k=>{const n=[path.at(-1)[0]+D4[k][0],path.at(-1)[1]+D4[k][1]];return n[0]>=0&&n[1]>=0&&n[0]<9&&n[1]<9&&!path.some(q=>q[0]===n[0]&&q[1]===n[1])});if(o===undefined){ok=0;break}dirs.push(o);d=o;path.push([path.at(-1)[0]+D4[o][0],path.at(-1)[1]+D4[o][1]])}
      if(!ok)continue;const r=dirs.map((k,i)=>(k-(i?dirs[i-1]:3)+4)%4);if(new Set(r).size===3)break}
    const me={x:4,y:8,d:3,i:0,ph:0};let cow=null,cmd,since=0,moving=0;const cows=new Set([2,5,8]);
    const NM=['straight','right',null,'left'];
    const ask=()=>{if(G.over)return;if(cows.has(me.i)&&!cow){cow={t:0};cmd='stop'}else{const n=path[me.i+1];if(!n)return;const k=D4.findIndex(d=>d[0]===n[0]-me.x&&d[1]===n[1]-me.y);cmd=NM[(k-me.d+4)%4]}G.say(cmd,{lead:'Grandmother calls'})};
    const act=a=>{if(moving||G.over||!cmd)return;if(a!==cmd)return G.bad(`She said ${word(cmd).ro}, ${word(cmd).en}`);
      const did=cmd;cmd=null;if(did==='stop'){moving=1;S.tap();G.learn('stop');cow.go=1;E.floater('stop',me.x+.5,me.y+.5,1.4);G.tween(1.5,k=>cow.t=k,()=>{cow=null;cows.delete(me.i);moving=0;ask()});return}
      const nd=(me.d+{straight:0,right:1,left:3}[a])%4,sx=me.x,sy=me.y;me.d=nd;moving=1;S.hop();G.tween(.55,k=>{me.x=sx+D4[nd][0]*k;me.y=sy+D4[nd][1]*k;me.ph+=.35},()=>{me.x=sx+D4[nd][0];me.y=sy+D4[nd][1];me.i++;moving=0;me.ph=0;G.good([me.x+.5,me.y+.5],a);if(!G.over)G.after(.25,ask)})};
    const end=path.at(-1);
    return{bounds:[0,0,9,9],h:1.2,bg:'#4f8f52',start(){G.buttons([{pic:'aleft',w:'left',picOnly:1,k:['1','ArrowLeft','a'],on:()=>act('left')},{pic:'aup',w:'straight',picOnly:1,k:['2','ArrowUp','w'],on:()=>act('straight')},{pic:'aright',w:'right',picOnly:1,k:['3','ArrowRight','d'],on:()=>act('right')},{pic:'stop',w:'stop',picOnly:1,k:['4',' ','s','ArrowDown'],on:()=>act('stop')}],'four');ask()},
      ground(){meadow([-1,-1,10,10],{p:'#478549',p2:'#5a9c5b'});tiles(yard(0,0,9,9),'#c9b27c',6);tiles(yard(0,0,9,9).filter(([x,y])=>(x+y)%2),'#d6c08a');
        if(!moving&&cmd&&cmd!=='stop')for(const r of[3,0,1]){const d=(me.d+r)%4,x=me.x+D4[d][0],y=me.y+D4[d][1];if(x<0||y<0||x>8||y>8)continue;quad(x+.06,y+.06,0,.88,.88,'#fff0b8');const a=P(x+.5+D4[d][0]*.28,y+.5+D4[d][1]*.28),b=P(x+.5-D4[d][0]*.15+D4[d][1]*.26,y+.5-D4[d][1]*.15+D4[d][0]*.26),e=P(x+.5-D4[d][0]*.15-D4[d][1]*.26,y+.5-D4[d][1]*.15-D4[d][0]*.26);poly('#d6246a',a,b,e)}},
      draw(){for(const[x,y]of yard(-1,-1,10,10))if(x<0||y<0||x>8||y>8)bush(x+.5,y+.5,.95,'#2f8a4a');drawP('ammoomma',end[0]+.5,end[1]+.5,{arms:G.over},66);E.bill(()=>draw('lamp'),end[0]+.95,end[1]+.6,0,40);
        const f=D4[me.d][0]-D4[me.d][1]<0;drawE(me.x+.5,me.y+.5,{fix:1,walk:me.ph,flip:f},88);E.bill(()=>person(PEOPLE.ammu,{sit:1}),me.x+.5,me.y+.5,1.2,50,{fix:1,shadow:0,b:.1,flip:f});
        if(cow){const d=D4[me.d],s=D4[(me.d+1)%4],k=(cow.t-.32)*6;E.bill(()=>draw('cow'),me.x+.5+d[0]*1.1+s[0]*k,me.y+.5+d[1]*1.1+s[1]*k,0,66,{flip:s[0]-s[1]>0})}},
      overlay(){E.night('rgba(14,20,64,.8)',[[me.x+.5,me.y+.5,.4,3.3],[end[0]+.5,end[1]+.5,.4,1.5,.9]])},
      tap(p){if(moving)return;const x=Math.floor(p.x),y=Math.floor(p.y),k=D4.findIndex(d=>d[0]===x-me.x&&d[1]===y-me.y),a=NM[(k-me.d+4)%4];if(k>=0&&a)act(a)},
      aim(){return moving||!cmd?null:{b:['left','straight','right','stop'].indexOf(cmd)}}}}});

AMMU.push({name:'Ten stepping stones',learn:'Numbers 1 to 10',pic:'#5',goal:12,words:['n1','n2','n3','n4','n5','n6','n7','n8','n9','n10'],
  how:'The frog calls a number. Hop to that stone. Tap it, or press the number key (0 for ten).',
  make(G){
    const pos=shuffle([[1.2,1.4],[3.3,.9],[5.6,1.2],[.9,3.6],[3.2,3.2],[5.4,3.5],[1.3,5.6],[3.5,5.4],[5.7,5.7],[6.9,2.5]]).map((p,i)=>({x:p[0],y:p[1],n:i+1,dip:0,z:0})),me={x:3.4,y:7.2,z:0};let t,busy=0;const d1=G.deck([1,2,3,4,5]),d2=G.deck([6,7,8,9,10]),d3=G.deck([1,2,3,4,5,6,7,8,9,10]);
    const ask=()=>{let n;do n=G.n<4?d1():G.n<8?d2():d3();while(n===me.n);t=n;G.say('n'+n,{lead:'Hop to'})};
    const hop=s=>{if(busy||G.over||!t||s.n===me.n)return;busy=1;S.hop();const x=me.x,y=me.y;me.flip=s.x-s.y<x-y;G.tween(.45,k=>{me.x=lerp(x,s.x,k);me.y=lerp(y,s.y,k);me.z=Math.sin(k*Math.PI)*1.2},()=>{me.z=0;if(s.n===t){busy=0;me.n=s.n;G.tween(.4,k=>s.dip=Math.sin(k*Math.PI)*.12);G.good([s.x,s.y],'n'+t,{text:String(t)});t=0;if(!G.over)G.after(.5,ask)}
      else{S.splash();G.bad(G.not('n'+s.n));E.burst(s.x,s.y,.1,['#d6f4ff','#8fd8f0'],18);G.tween(.7,k=>{s.dip=Math.sin(k*Math.PI)*.55;me.z=-s.dip},()=>{G.tween(.4,k=>{me.x=lerp(s.x,x,k);me.y=lerp(s.y,y,k);me.z=Math.sin(k*Math.PI)},()=>{me.z=0;busy=0})})}})};
    return{bounds:[0,0,8,8],h:1,bg:G1BG,start:ask,
      ground(){meadow([-1,-1,9,9]);tiles(yard(-1,-1,9,9),'#c99a62',5);tiles(yard(0,0,8,7),'#2fa3c4');c.save();const a=P(0,0),b=P(8,0),e=P(8,7),f=P(0,7);poly('#1f86a8',a,b,[b[0],b[1]+8],[a[0],a[1]+9],[f[0],f[1]+8],f);c.beginPath();for(const q of[a,b,e,f])c.lineTo(...q);c.clip();E.waves('rgba(255,255,255,.4)');c.restore()},
      draw(){for(const s of pos)E.add(s.x+s.y-.6,()=>{const z=-s.dip+Math.sin(E.t*1.5+s.n)*.02;disc(s.x,s.y+.06,-.1,.72,'rgba(10,70,100,.35)');cyl(s.x,s.y,z-.05,.6,.2,s.n===me.n?'#ffc91f':'#a9adba');const p=P(s.x,s.y,z+.15);c.save();c.translate(p[0],p[1]);c.scale(1,.78);txt(s.n,0,1,29,'#33172a',800);c.restore()});
        for(const[x,y]of[[2.2,2.4],[6.6,4.6],[4.5,6.3],[.6,6.4]])E.add(x+y-1,()=>{disc(x,y,0,.32,'#3fae5a');disc(x+.05,y-.04,0,.12,'#79d08a')});E.bill(()=>draw('flower'),6.6,4.55,0,30,{shadow:0});
        drawP('ammu',me.x,me.y,{z:Math.max(-.4,me.z)+(me.n||busy?.14:0),arms:me.z>.1,flip:me.flip,shadow:0},62);drawE(5.8,7.7,{flip:true,trunk:busy?.8:0},84);palm(-.4,1.5,.95);bush(8.5,6.2,1,'#3f9a48','#ff8fb4')},
      tap(p){const s=G.hit(p,pos.map(s=>({x:s.x,y:s.y,hz:.1,s})),46);if(s)hop(s.s)},
      key(k){const n=/^[0-9]$/.test(k)?+k||10:0;if(n){hop(pos[n-1]);return true}},
      aim(){if(busy||!t)return null;const s=pos[t-1];return s&&{w:[s.x,s.y,.2]}}}}});

AMMU.push({name:'The flower carpet',learn:'Colours',pic:'flower',goal:10,words:['red','yellow','blue','green','white','black'],
  how:'Make a pookkalam, a carpet of petals. Pick the basket with the colour you hear, then sweep it over the glowing petals.',
  make(G){
    const cols=['red','yellow','blue','green','white','black'],hex=k=>W[k][3].slice(1),R=[0,.95,1.65,2.35,3.05,3.75],N=[6,8,12,14,16],cells=[],cx=4,cy=4;
    N.forEach((n,r)=>{for(let i=0;i<n;i++)cells.push({r,i,a:(i+.5)/n*TAU,n,p:i%2,m:(R[r]+R[r+1])/2,col:null,k:0})});
    const deck=G.deck(cols);let stage=0,sel=null,want,prev;const cur=()=>cells.filter(q=>q.r===(stage>>1)&&q.p===stage%2);
    const ask=()=>{do want=deck();while(want===prev);prev=want;G.say(want,{lead:'Fill the glowing petals with'})};
    const pick=k=>{sel=k;S.tap();G.btns.forEach((b,i)=>b.classList.toggle('on',cols[i]===k))};
    const at=q=>[cx+Math.cos(q.a)*q.m,cy+Math.sin(q.a)*q.m];
    const paint_=(p,first)=>{if(G.over||G.busy)return;const d=Math.hypot(p.x-cx,p.y-cy),a=(Math.atan2(p.y-cy,p.x-cx)+TAU)%TAU;let q=cells.find(q=>d>=R[q.r]&&d<R[q.r+1]&&Math.floor(a/TAU*q.n)===q.i),list=cur();if(!list.includes(q)){const n=list.filter(q=>!q.col).sort((a,b)=>dist(p.x,p.y,...at(a))-dist(p.x,p.y,...at(b)))[0];q=n&&dist(p.x,p.y,...at(n))<.45?n:null}if(!q||q.col)return;
      if(!sel){if(first)G.toast('Pick a basket first');return}if(sel!==want){if(first)G.bad(`${word(sel).ro} is ${word(sel).en}. Which one is ${word(want).ro}?`);return}
      q.col=hex(want);G.tween(.3,k=>q.k=k);S.pop();const w=at(q);E.burst(w[0],w[1],.1,q.col,4,{v:1,up:2});if(list.every(q=>q.col)){G.good([cx,cy,.5],want);stage++;pick(null);G.busy=1;if(!G.over)G.after(.6,()=>{G.busy=0;ask()})}};
    const seg=(q,r0,r1,col)=>{const a0=q.i/q.n*TAU+.015,a1=(q.i+1)/q.n*TAU-.015;c.fillStyle=col;c.beginPath();for(let i=0;i<=5;i++){const t=i/5,a=lerp(a0,a1,t),r=r1-.13+Math.sin(t*Math.PI)*.16,p=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.lineTo(p[0],p[1])}for(let i=5;i>=0;i--){const t=i/5,a=lerp(a0,a1,t),r=Math.max(0,r0-.1+Math.sin(t*Math.PI)*.16*(q.r?1:0)),p=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.lineTo(p[0],p[1])}c.closePath();c.fill()};
    return{bounds:[0,0,8,8],h:.9,bg:G1BG,start(){G.buttons(cols.map(k=>({w:k,pic:W[k][3],picOnly:1,on:()=>pick(k)})),'many');ask()},
      ground(){meadow([-1,-1,9,9]);tiles(yard(-1,-1,9,9),'#a8442e',6);tiles(yard(-1,-1,9,9).filter(([x,y])=>(x+y)%2),'#b04c34');disc(cx,cy,0,3.95,'#7a2c1c');const L=G.over?[]:cur(),gl=.5+Math.sin(E.t*5)*.5;
        for(const q of cells){seg(q,R[q.r],R[q.r+1],L.includes(q)&&!G.busy?shade('#ffe9a8',gl*.8):'#93402c');if(q.col&&q.k){const[x,y]=at(q);seg(q,lerp(q.m,R[q.r],q.k),lerp(q.m,R[q.r+1],q.k),q.col);for(let j=0;j<5;j++){const h=hash(q.i,q.r,j),a=q.a+(h-.5)*.7*TAU/q.n,r=q.m+(hash(j,q.i,q.r)-.5)*.42,p=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ell(p[0],p[1],4,2.6,shade(q.col,j%2?.28:-.14))}}}},
      draw(){drawP('ammu',.1,7.2,{arms:G.busy},60);drawE(7.8,.9,{flip:true,trunk:G.busy},80);E.bill(()=>draw('lamp'),-.4,.0,0,64);E.bill(()=>draw('lamp'),8.4,8.4,0,46);palm(-1.6,3,1);},
      press(p){paint_(p,true)},drag(p){paint_(p,false)},
      key(k){if(k===' '){const q=cur().find(q=>!q.col);if(q){const w=at(q);paint_({x:w[0],y:w[1]},true)}return true}},
      aim(){if(G.busy||G.over)return null;if(sel!==want)return{b:cols.indexOf(want)};const q=cur().find(q=>!q.col);return q&&{w:[...at(q),0]}}}}});

function solve(n,e,cr,pad){ // shortest pushes for up to 3 crates; a crate on its own pad stays put
  const id=(e,c)=>e+','+c.join(),q=[[e,cr,null,null]],seen=new Set([id(e,cr)]);for(let h=0;h<q.length;h++){const[u,b]=q[h];if(b.every((v,i)=>v===pad[i])){let k=h,r=[];while(q[k][2]!==null){r.unshift(q[k][3]);k=q[k][2]}return r}
    const x=u%n,y=u/n|0;for(let d=0;d<4;d++){const X=x+D4[d][0],Y=y+D4[d][1];if(X<0||Y<0||X>=n||Y>=n)continue;const t=Y*n+X,i=b.indexOf(t);let nb=b;if(i>=0){if(b[i]===pad[i])continue;const X2=X+D4[d][0],Y2=Y+D4[d][1];if(X2<0||Y2<0||X2>=n||Y2>=n)continue;const t2=Y2*n+X2;if(b.includes(t2))continue;nb=b.slice();nb[i]=t2}const s=id(t,nb);if(!seen.has(s)){seen.add(s);q.push([t,nb,h,d])}}}return null}
AMMU.push({name:'Heavy lifting',learn:'Things at home',pic:'elephant',goal:6,words:['veedu','vilakku','kuda','thaakkol','pusthakam','poovu'],
  how:'The elephant can push boxes but not pull them. Push each box onto the mat with its name. Tap where to walk, or tap a box next to you to push it.',
  make(G){
    const N=6,deck=G.deck(G.L.words);let cr,pad,ids,e,init,busy=0,vis,flip=false,lock,stuck=0;const deal=()=>{ids=[deck(),deck()];for(;;){const a=shuffle([...Array(N*N).keys()]);const inner=a.filter(i=>{const x=i%N,y=i/N|0;return x>0&&y>0&&x<N-1&&y<N-1});cr=inner.slice(0,2);const r=a.filter(i=>!cr.includes(i));pad=r.slice(0,2);e=r[2];const s=solve(N,e,cr,pad);if(s&&s.length>5&&s.length<(G.n<2?12:G.n<4?17:24)&&dist(pad[0]%N,pad[0]/N|0,pad[1]%N,pad[1]/N|0)>1.6)break}init=[e,cr.slice()];lock=[0,0];reset(1)};
    const xy=i=>[i%N,i/N|0],reset=q=>{e=init[0];cr=init[1].slice();if(!q){G.n-=lock.filter(Boolean).length;pips()}lock=[0,0];stuck=0;busy=0;vis={e:xy(e),c:cr.map(xy)}};
    const ask=()=>G.say({ml:'',ro:'',en:'Match the boxes to the names'},{en:'Push each box to the mat with its name'});
    const mv=(d,then)=>{if(busy||G.over)return;const[x,y]=xy(e),X=x+D4[d][0],Y=y+D4[d][1];if(D4[d][0]-D4[d][1])flip=D4[d][0]-D4[d][1]<0;if(X<0||Y<0||X>=N||Y>=N)return;const t=Y*N+X,i=cr.indexOf(t);if(i>=0){const X2=X+D4[d][0],Y2=Y+D4[d][1],t2=Y2*N+X2;if(lock[i]||X2<0||Y2<0||X2>=N||Y2>=N||cr.includes(t2)){S.bad();return}cr[i]=t2;S.slide()}
      e=t;busy=1;const a=vis.e,b=xy(t),f=i>=0?vis.c[i]:0;G.tween(i>=0?.3:.18,k=>{vis.e=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];vis.ph=(vis.ph||0)+.3;if(i>=0)vis.c[i]=[f[0]+D4[d][0]*k,f[1]+D4[d][1]*k]},()=>{busy=0;vis.ph=0;if(i>=0){const j=pad.indexOf(cr[i]);if(j===i){lock[i]=1;const w=xy(cr[i]);G.good([w[0]+.5,w[1]+.5,.6],ids[i]);if(lock.every(Boolean)&&!G.over){busy=1;G.after(1.1,deal)}}else if(j>=0)G.bad(`That mat says ${word(ids[j]).ro}, ${word(ids[j]).en}`);
        if(!G.over&&!lock.every(Boolean)&&!solve(N,e,cr,pad)){stuck=1;G.toast('That box is stuck. Tap Start again.',4);G.btns[4]&&G.btns[4].classList.add('hot')}}then&&then()})};
    const walk=(tx,ty)=>{const s=e,seen={[s]:-1},q=[s];while(q.length){const u=q.shift();if(u===ty*N+tx)break;const[x,y]=xy(u);D4.forEach((d,k)=>{const X=x+d[0],Y=y+d[1],t=Y*N+X;if(X>=0&&Y>=0&&X<N&&Y<N&&!cr.includes(t)&&!(t in seen)){seen[t]=[u,k];q.push(t)}})}let t=ty*N+tx;if(!(t in seen))return;const p=[];while(seen[t]!==-1){p.unshift(seen[t][1]);t=seen[t][0]}const nx=()=>{if(p.length)mv(p.shift(),nx)};nx()};
    deal();const btn=()=>G.buttons([['nw',2],['sw',1],['se',0],['ne',3]].map(([t,d])=>({pic:t,on:()=>mv(d)})).concat({t:'Start again',on:()=>{reset();G.btns[4].classList.remove('hot')}}),'dirs');
    return{bounds:[0,0,N,N],h:1.2,bg:G1BG,start(){btn();ask()},
      ground(){meadow([-1,-1,N+1,N+1]);tiles(yard(0,0,N,N),'#dca66a',9);tiles(yard(0,0,N,N).filter(([x,y])=>(x+y)%2),'#e6b47c');pad.forEach((p,i)=>{const[x,y]=xy(p);quad(x+.05,y+.05,0,.9,.9,lock[i]?'#ffd23c':'#d6246a');quad(x+.14,y+.14,0,.72,.72,lock[i]?'#ffe98f':'#f7a8c4')})},
      draw(){for(let i=0;i<=N;i+=1){bush(-.5,i-.1,.8);bush(i-.1,-.5,.8)}pad.forEach((p,i)=>{const[x,y]=xy(p),w=word(ids[i]);if(!lock[i])E.sign([w.ro,w.ml],x+.5,y+.62,cr.includes(p)?1.35:.04,{line:'#d6246a'})});
        cr.forEach((_,i)=>{const[x,y]=vis.c[i];E.add(x+y+1.02,()=>{shadow(x+.5,y+.5,.5);box(x+.12,y+.12,0,.76,.76,.62,lock[i]?'#e0a526':'#b9773f');const a=P(x+.12,y+.88,.62),b=P(x+.88,y+.88,.62),d=P(x+.88,y+.12,.62);line([[a[0],a[1]+4],[b[0],b[1]+4],[d[0],d[1]+4]],'#7a4a24',3);const p=P(x+.5,y+.5,.62);c.save();c.translate(p[0],p[1]+8);c.scale(.46,.46);draw(W[ids[i]][3]);c.restore()})});
        drawE(vis.e[0]+.5,vis.e[1]+.5,{walk:vis.ph,flip,trunk:busy?.5:0},84);drawP('ammu',-.6,N-.4,{arms:lock[0]&&lock[1]},58)},
      tap(p){if(busy)return;const x=Math.floor(p.x),y=Math.floor(p.y),[ex,ey]=xy(e);const k=D4.findIndex(d=>ex+d[0]===x&&ey+d[1]===y);if(k>=0)return mv(k);if(x>=0&&y>=0&&x<N&&y<N)walk(x,y)},
      key(k){const m={ArrowRight:0,d:0,ArrowDown:1,s:1,ArrowLeft:2,a:2,ArrowUp:3,w:3}[k];if(m!==undefined){mv(m);return true}if(k==='r'){reset();return true}},
      hint(){const s=solve(N,e,cr,pad);G.toast(s?ids.map(i=>`${word(i).ro}: ${word(i).en}`).join(', '):'Tap Start again');return true},
      aim(){if(busy||G.over)return null;const s=solve(N,e,cr,pad);return s?s.length?{b:[2,1,0,3].indexOf(s[0])}:null:{b:4}}}}});

const OPP={valuthu:'cheruthu',cheruthu:'valuthu',choodu:'thanuppu',thanuppu:'choodu',mukalil:'thaazhe',thaazhe:'mukalil',puthiyathu:'pazhayathu',pazhayathu:'puthiyathu'};
AMMU.push({name:'Better together',learn:'Opposites',pic:'potnew',goal:8,words:['valuthu','cheruthu','choodu','thanuppu','mukalil','thaazhe','puthiyathu','pazhayathu'],
  how:'Open the gate as a team. Stand one friend on the word you hear and the other on its opposite. Tap Swap to change who moves. With two players: WASD for Ammu, arrows for the elephant.',
  make(G){
    const spots=[[1,1],[4,0],[7,1],[1,4],[4,3],[7,4]],bl=()=>false,A=walker(3,6,9,7,bl),B=walker(5,6,9,7,bl),deck=G.deck(Object.keys(OPP));let act=0,plates=[],t,gate=0,tried='';const ch=[A,B];
    const ask=()=>{t=deck();const rest=shuffle(Object.keys(OPP).filter(k=>k!==t&&k!==OPP[t])).slice(0,4),w=shuffle([t,OPP[t],...rest]);plates=spots.map((s,i)=>({x:s[0],y:s[1],id:w[i]}));tried='';A.go(3,6);B.go(5,6);G.say(t,{lead:'This word and its opposite'})};
    const on=o=>o.moving?null:plates.find(p=>Math.abs(p.x-o.x)<.1&&Math.abs(p.y-o.y)<.1);
    const swap=()=>{act=1-act;S.tap();btn()},btn=()=>G.buttons([{t:act?'Swap to Ammu':'Swap to the elephant',pic:act?'p:ammu':'elephant',size:44,k:['1',' ','Tab'],on:swap}]);
    return{bounds:[0,-1,9,7],h:1.6,bg:G1BG,start(){btn();ask()},
      ground(){meadow([-1,-3,10,8]);tiles(yard(0,-1,9,7),'#cfc3b0',8);tiles(yard(0,-1,9,7).filter(([x,y])=>(x+y)%2),'#dad0bf')},
      draw(){box;for(let x=0;x<9;x++)if(x<3||x>5)E.add(x-1.6,()=>box(x,-1.6,0,1,.5,.95,'#c4573a'));E.add(1.7,()=>{box(2.8,-1.65,0,.4,.6,1.7,'#f4ead6');box(5.8,-1.65,0,.4,.6,1.7,'#f4ead6');if(gate<.95)box(3.2,-1.5,gate*1.3,2.6,.25,1.15,'#8a5430');box(2.6,-1.7,1.7,3.8,.7,.22,'#c4522e')});
        for(const p of plates){const o=ch.find(q=>on(q)===p),w=word(p.id);E.add(p.x+p.y-.4,()=>{cyl(p.x+.5,p.y+.5,0,.62,o?.05:.14,o?'#ffd23c':'#d6246a')});E.sign([w.ro,w.ml],p.x+.5,p.y+.5,-.8,{bg:o?'#ffe98f':'#fff'})}
        ch.forEach((o,i)=>{if(i===act)E.add(o.x+o.y+.2,()=>ring(o.x+.5,o.y+.5,.15,.55+Math.sin(E.t*5)*.04,'#fff',4))});
        drawP('ammu',A.x+.5,A.y+.5,{walk:A.moving?A.ph:0,flip:A.flip,z:on(A)?.08:0,arms:gate>0},64);drawE(B.x+.5,B.y+.5,{walk:B.moving?B.ph:0,flip:B.flip,z:on(B)?.08:0,trunk:gate>0?1:0},86)},
      update(dt){const k=G.keys,f=(a,b,c,d)=>[(k.has(b)?1:0)-(k.has(a)?1:0),(k.has(d)?1:0)-(k.has(c)?1:0)];A.step(dt,f('a','d','w','s'),4.4);B.step(dt,f('ArrowLeft','ArrowRight','ArrowUp','ArrowDown'),4.4);if(gate||G.over)return;const a=on(A),b=on(B);if(a&&b&&a!==b&&!G.dir()[0]&&!G.dir()[1]){const s=a.id+b.id;if(s===tried)return;tried=s;if((a.id===t&&b.id===OPP[t])||(b.id===t&&a.id===OPP[t])){G.learn(OPP[t]);G.good([4.5,2,1],t,{text:`${word(t).en} and ${word(OPP[t]).en}`});G.tween(.6,k=>gate=k,()=>G.after(.7,()=>{gate=0;if(!G.over)ask()}))}else G.bad(a.id===OPP[b.id]?`Those are opposites, but look for ${word(t).ro}`:`${word(a.id).ro} is ${word(a.id).en}, ${word(b.id).ro} is ${word(b.id).en}`)}},
      tap(p){if(gate)return;const h=G.hit(p,[{x:A.x+.5,y:A.y+.5,i:0},{x:B.x+.5,y:B.y+.5,i:1}],34);if(h&&h.i!==act)return swap();const q=G.hit(p,plates.map(q=>({x:q.x+.5,y:q.y+.5,hz:.2,q})),44);S.tap();q?ch[act].go(q.q.x,q.q.y):ch[act].go(p.x,p.y)},
      aim(){if(gate||G.over||A.moving||B.moving)return null;const me=ch[act],ot=ch[1-act],good=[t,OPP[t]],m=on(me),o=on(ot);if(m&&good.includes(m.id)&&!(o&&o.id===m.id))return{b:0};const free=plates.find(p=>good.includes(p.id)&&!(o&&o.id===p.id));return{w:[free.x+.5,free.y+.5,.2]}}}}});

AMMU.push({name:'Under the baskets',learn:'Animals',pic:'cat',goal:8,words:['poocha','patti','kozhi','pashu','kurangan','kaakka','evide'],
  how:'Watch where the animals hide, keep your eye on the baskets, then find the one you are asked for.',
  make(G){
    const all=['poocha','patti','kozhi','pashu','kurangan','kaakka'],deck=G.deck(all);let B=[],phase='',t;const slot=(i,n)=>{const o=(i-(n-1)/2)*1.12;return[4+o,4-o]};
    const deal=()=>{t=deck();const n=G.n<2?3:G.n<5?4:5,ids=G.others(t,all,n-1);B=ids.map((id,i)=>({id,x:slot(i,n)[0],y:slot(i,n)[1],i,up:1.75}));phase='look';G.say({ml:'',ro:'',en:'Watch closely'},{en:'Watch closely'});
      G.after(1.7,()=>{S.slide();G.tween(.4,k=>B.forEach(b=>b.up=1.75*(1-k)),()=>shuf(3+Math.min(5,G.n)))})};
    const shuf=n=>{phase='mix';if(!n){phase='ask';const w=word(t);G.say({ml:w.ml+' '+W.evide[0],ro:w.ro+' evide?',en:'Where is the '+w.en+'?'});return}const[a,b]=shuffle(B),[ax,ay,bx,by]=[a.x,a.y,b.x,b.y];S.slide();G.tween(Math.max(.28,.55-G.n*.035),k=>{const e=k*k*(3-2*k),q=Math.sin(k*Math.PI)*.75;a.x=lerp(ax,bx,e)+q;a.y=lerp(ay,by,e)+q;b.x=lerp(bx,ax,e)-q;b.y=lerp(by,ay,e)-q},()=>{a.x=bx;a.y=by;b.x=ax;b.y=ay;shuf(n-1)})};
    const pick=b=>{if(phase!=='ask')return;const right=b.id===t;phase='show';S.pop();G.tween(.3,k=>b.up=1.75*k,()=>{if(right){G.learn('evide');G.good([b.x,b.y,.5],t);if(!G.over)G.after(1.1,()=>{G.tween(.3,k=>B.forEach(o=>o.up=Math.max(o.up,1.75*k)),()=>G.after(.5,deal))})}else{G.bad(G.not(b.id));G.after(.9,()=>G.tween(.3,k=>b.up=1.75*(1-k),()=>phase='ask'))}})};
    return{bounds:[1,1,7,7],h:2.2,bg:G1BG,start:deal,
      ground(){meadow([0,0,8,8]);tiles(yard(0,0,8,8),'#d9854f',7);tiles(yard(0,0,8,8).filter(([x,y])=>(x+y)%2),'#df9059');disc(4,4,0,3.3,'rgba(120,50,20,.16)')},
      draw(){for(const b of B){E.bill(()=>draw(W[b.id][3]),b.x,b.y,0,52,{shadow:.3});E.add(b.x+b.y+.3,()=>{const z=b.up;cyl(b.x,b.y,z,.56,.86,'#d9a350','#e8bd74',.36);for(const h of[.2,.45,.68]){const p=P(b.x,b.y,z+h),r=lerp(.56,.36,h/.86);c.strokeStyle='#a87430';c.lineWidth=3;c.beginPath();c.ellipse(p[0],p[1],r*RX,r*RY,0,.05,Math.PI-.05);c.stroke()}const q=P(b.x,b.y,z+.88);ell(q[0],q[1]-3,8,6,'#d6246a')})}
        drawP('ammu',1.2,1.8,{},60);drawE(6.6,1.4,{flip:true,trunk:phase==='show'?.7:0},82);palm(-.4,2.6);bush(.6,6.9,1,'#3f9a48','#ffe14d');bush(7.2,7,1,'#3f9a48','#ff8fb4')},
      tap(p){const b=G.hit(p,B.map(b=>({x:b.x,y:b.y,hz:.4,b})),42);if(b)pick(b.b)},key(k){if(/^[1-5]$/.test(k)){const b=B.slice().sort((a,b)=>a.x-a.y-b.x+b.y)[k-1];b&&pick(b);return true}},
      aim(){if(phase!=='ask')return null;const b=B.find(b=>b.id===t);return{w:[b.x,b.y,.5]}}}}});

AMMU.push({name:'Run, elephant, run',learn:'Action words',pic:'run',goal:12,words:['chaadoo','kuniyoo','odoo','stop'],
  how:'You are late for the festival. Read what is shouted and do it before you reach the dust cloud: jump, duck, run hard, or stop.',
  make(G){
    const acts=['chaadoo','kuniyoo','odoo','stop'],deck=G.deck(acts);let ob=null,off=0,pose='',pt=0,speed=1,stopT=0,lz=0;const X=2.2;
    const spawn=()=>{ob={id:deck(),x:10.5,open:0,ans:0};G.say(ob.id,{lead:'Ammu shouts'})};
    const act=a=>{if(!ob||ob.ans||G.over)return;ob.ans=1;ob.open=1;S.noise(.2,.15,700);if(a===ob.id){ob.ok=1;S.tap()}else{ob.ok=0;G.bad(`${word(ob.id).ro} means ${word(ob.id).en}`)}};
    const doit=()=>{pose=ob.ok?ob.id:'trip';pt=0;if(ob.ok){if(pose==='chaadoo')S.hop();if(pose==='odoo')S.boom();if(pose==='stop')stopT=1.15;G.good([X,4,1],ob.id)}else E.burst(X+.5,4,.3,'#c9a06a',12)};
    return{bounds:[0,1,9.5,6.5],h:1.9,bg:G1BG,start(){G.buttons(acts.map(a=>({w:a,pic:W[a][3],picOnly:1,on:()=>act(a),k:{chaadoo:['1','ArrowUp','w'],kuniyoo:['2','ArrowDown','s'],odoo:['3','ArrowRight','d'],stop:['4','ArrowLeft',' ']}[a]})),'four');G.after(.7,spawn)},
      ground(){const o=off%64,f=Math.floor(off);const l=[],m=[];const[a,,b]=E.visible();for(let x=a;x<=b;x++)for(let y=2;y<6;y++)(hash(x+f,y,4)<.3?m:l).push([x-(off-f),y]);E.patches('#6bb256',.0);tiles(l.concat(m),'#d9854f',6);tiles(m,'#cf7a45')},
      draw(){const f=Math.floor(off),fr=off-f;E.scatter([-99,1,99,7],(x,y,_)=>{const h=hash(x+f,y,2),X_=x+.5-fr;if(y<1&&h<.1)palm(X_,y+.5,1);else if(y<1&&h<.15)tree(X_,y+.5);else if(y>10&&h<.08)palm(X_,y+.5,1);else if(h<.25)bush(X_,y+.5,.85,'#3f9a48',h<.2?'#ff8fb4':0);else if(h<.45)grass(X_,y+.5)});
        for(let i=-2;i<16;i++){const x=i*1.0-(off%1);if((i+f)%7===0)hut(x*1,-1.6,2.2,1.8,['#f4ead6','#f7dfa4','#cfe6e2'][Math.abs((i+f)/7)%3])}
        if(ob){const x=ob.x;if(ob.open){if(ob.id==='chaadoo')E.add(x+4.4,()=>{for(let i=0;i<6;i++)ball(x,2.4+i*.6,.2,.24,'#8a5a34')});else if(ob.id==='kuniyoo')E.add(x+4.6,()=>{line([P(x,1.6),P(x,1.6,1.9)],'#7a5236',9);line([P(x,1.6,1.9),P(x,6.4,1.55)],'#7a5236',11);line([P(x,6.4),P(x,6.4,1.55)],'#7a5236',9);for(let i=0;i<8;i++){const p=P(x,1.9+i*.55,1.75);ell(p[0],p[1],15,10,i%2?'#3f9a48':'#2f8a3f')}});else if(ob.id==='odoo'){if(!ob.hit)E.add(x+4.6,()=>{for(let y=2.3;y<5.6;y+=1.1){box(x-.4,y,0,.8,1,.6,'#e6b93c');box(x-.35,y+.1,.6,.7,.8,.45,'#f0c953')}})}else E.bill(()=>draw('cow'),x+.2,3+(ob.w||0),0,74,{flip:false})}
          else{for(const[a,b,r]of[[0,2.8,.55],[.2,4,.7],[0,5.1,.55],[-.2,3.5,.6],[.1,4.6,.6]])E.add(x+b,()=>ball(x+a,b,.45+Math.sin(E.t*5+b)*.06,r,'#ecd2a8'))}const w=word(ob.id);if(!ob.ans)E.sign([w.ro,w.ml],x,4,1.7,{tail:1,size:17})}
        const j=pose==='chaadoo'?Math.sin(clamp(pt/.75,0,1)*Math.PI)*1.5:0,dk=pose==='kuniyoo'&&pt<.8,tr=pose==='trip'&&pt<.6;drawE(X,4,{fix:1,walk:stopT>0?0:E.t*13,z:j,gz:0,sy:dk?.62:1,sx:dk?1.12:1,rot:tr?Math.sin(pt*10)*.2:pose==='odoo'&&pt<.6?.08:0,trunk:pose==='odoo'?.8:.1,cloth:'#d6246a',gold:1},100);E.bill(()=>person(PEOPLE.ammu,{sit:1,arms:j>.1,mood:tr?'open':'happy'}),X-.12,4,j+(dk?.72:1.32),54,{fix:1,shadow:0,b:.1})},
      update(dt){speed=2.5+G.n*.1;const v=stopT>0?0:speed*(pose==='odoo'&&pt<.6?1.8:1)*(pose==='trip'&&pt<.6?.3:1);stopT-=dt;pt+=dt;off+=v*dt;if(Math.random()<dt*7&&v)E.parts.push({x:X-.5,y:4.2,z:.1,vx:-1,vy:rnd(-.4,.4),vz:1,g:2,l:.5,t:0,r:4,col:'#ecc89a'});
        if(!ob)return;ob.x-=v*dt;if(ob.w!==undefined)ob.w+=dt*2.6;if(!ob.ans&&ob.x<X+1.5){ob.ans=1;ob.ok=0;ob.open=1;G.bad(`Too slow! ${word(ob.id).ro} means ${word(ob.id).en}`)}const tr=ob.id==='stop'?1.6:ob.id==='chaadoo'?1:.8;if(!ob.done&&ob.ans&&ob.x<X+tr){ob.done=1;if(ob.id==='stop')ob.w=0;doit()}if(ob.done&&ob.id==='odoo'&&ob.x<X+.7&&!ob.hit){ob.hit=1;E.burst(ob.x,4,.6,['#e6b93c','#f0c953'],22)}if(ob.x<X-3||(ob.id==='stop'&&ob.done&&stopT<-.4)){ob=null;if(!G.over)G.after(.35,spawn)}},
      aim(){return ob&&!ob.ans?{b:acts.indexOf(ob.id)}:null}}}});

AMMU.push({name:'Special delivery',learn:'Family',pic:'gift',goal:9,words:['to_amma','to_achan','to_chechi','to_chettan','to_ammoomma','to_appooppan'],
  how:'Sling each gift to the right person. Drag back and let go. On a keyboard, move the target with the arrows and press space.',
  make(G){
    const fam=['amma','achan','chechi','chettan','ammoomma','appooppan'],sp=[[1.1,6.1],[.9,3.7],[1.6,1.6],[3.7,.9],[6.1,1.1],[3.9,3.9]],deck=G.deck(fam),E0=[6.9,6.9];let who=shuffle(fam).map((id,i)=>({id,x:sp[i][0],y:sp[i][1],m:0})),t,pull=null,land=[4,4],fly=null,kb=0;
    const ask=()=>{t=deck();const w=word('to_'+t);G.say({ml:W.ithu[0]+' '+w.ml,ro:'ithu '+w.ro,en:'This is '+w.en})};
    const shuf=()=>{t=null;const s=shuffle(sp),o=who.map(w=>[w.x,w.y]);S.slide();G.tween(.8,k=>who.forEach((w,i)=>{w.x=lerp(o[i][0],s[i][0],k);w.y=lerp(o[i][1],s[i][1],k);w.w=k<1?k*20:0}))};
    const fire=()=>{const[x,y]=land;fly={x:E0[0],y:E0[1],z:1};pull=null;S.hop();S.noise(.12,.2,900);G.tween(.75,k=>{fly.x=lerp(E0[0],x,k);fly.y=lerp(E0[1],y,k);fly.z=1+Math.sin(k*Math.PI)*2.4-k*.8;fly.r=k*6},()=>{const h=who.slice().sort((a,b)=>dist(a.x,a.y,x,y)-dist(b.x,b.y,x,y))[0];if(dist(h.x,h.y,x,y)<1.05){if(h.id===t){h.m=1;G.good([h.x,h.y,.8],'to_'+t,{text:word(t).en});G.after(1,()=>{h.m=0;fly=null;t=null;if(G.over)return;if(G.n%3===0)shuf();G.after(G.n%3?0:.8,ask)})}else{G.bad(`That is ${word(h.id).ro}, ${word(h.id).en}`);G.after(.5,()=>fly=null)}}else{E.burst(x,y,.1,'#e6b47c',8);S.slide();G.toast('Nobody there. Try again.');G.after(.4,()=>fly=null)}})};
    return{bounds:[0,0,8,8.4],h:1.7,bg:G1BG,start:ask,
      ground(){meadow([-1,-3,9,9]);tiles(yard(0,0,8,8),'#d9854f',7);tiles(yard(0,0,8,8).filter(([x,y])=>hash(x,y,5)<.3),'#e0935d');for(const w of who)disc(w.x,w.y,0,.62,'rgba(255,240,200,.4)');if((pull||kb)&&!fly){ring(...land,0,.55,'#fff',5);ring(...land,0,.28,'#d6246a',5)}},
      draw(){hut(.4,-2.9,3,2.3);palm(5.6,-1.6,1.05);palm(-1.4,.8,1);for(const w of who)drawP(w.id,w.x,w.y,{arms:w.m,walk:w.w},70);
        const a=pull||kb?1:0;drawE(...E0,{flip:true,trunk:a?.9:.2,sx:a?.95:1},98);if(!fly&&t)E.bill(()=>draw('gift'),E0[0]-.35,E0[1]+.05,1.05,34,{shadow:0,b:.2});if(fly){E.bill(()=>draw('gift'),fly.x,fly.y,Math.max(0,fly.z),36,{rot:fly.z>.3?fly.r:0,gz:0})}
        if((pull||kb)&&!fly)E.over.push(()=>{for(let i=1;i<9;i++){const k=i/9,p=P(lerp(E0[0],land[0],k),lerp(E0[1],land[1],k),1+Math.sin(k*Math.PI)*2.4-k*.8);ell(p[0],p[1],4.5,4.5,'#fff')}})},
      press(p){if(!fly&&t)pull={x:p.x,y:p.y};kb=0},drag(p){if(pull&&!fly){land=[clamp(E0[0]+(pull.x-p.x)*1.9,-.5,8),clamp(E0[1]+(pull.y-p.y)*1.9,-.5,8)]}},
      release(p){if(!pull||fly)return;if(Math.hypot(p.x-pull.x,p.y-pull.y)<.5){pull=null;G.toast('Drag back, then let go');return}fire()},
      update(dt){const[a,b]=G.dir();if((a||b)&&!fly){kb=1;land=[clamp(land[0]+a*dt*4,-.5,8),clamp(land[1]+b*dt*4,-.5,8)]}},key(k){if(k===' '&&kb&&!fly){kb=0;fire();return true}},
      hint(){const w=word(t);G.toast(`${word('to_'+t).ro}: for ${w.ro}, ${w.en}`,3);return true},
      aim(){if(fly||!t||G.over)return null;const w=who.find(w=>w.id===t);return{w:[w.x,w.y,1.3],drag:[[5,5],[5-(w.x-E0[0])/1.9,5-(w.y-E0[1])/1.9]]}}}}});

const SENT=[ // free: the words before the verb may come in any order, as they can in Malayalam
  {en:'See you tomorrow',w:['naale','kaanaam'],x:['innu']},{en:'I want water',w:['enikku','vellam','venam'],free:1,x:['kaanaam']},{en:'I know Malayalam',w:['enikku','malayalam','ariyaam'],free:1,x:['venda']},
  {en:'I like this',w:['enikku','ithu','ishtamaanu'],free:1,x:['njaan']},{en:'This is my house',w:['ithu','ente','veedu','aanu'],x:['enikku']},{en:'I love you',w:['njaan','ninne','snehikkunnu'],free:1,x:['enikku','venam']}];
AMMU.push({name:'Festival night',learn:'First sentences',pic:'lamp',goal:6,words:['enikku','venam','ariyaam','ishtamaanu','naale','kaanaam','ithu','ente','njaan','snehikkunnu'],
  how:'You made it to the pooram! Light the lanterns in order to say each sentence and set off the fireworks. In Malayalam the verb comes last.',
  make(G){
    let si=0,got=[],L=[],show_=0,rk=[];const cur=()=>SENT[si];
    const ask=()=>{got=[];const s=cur(),w=shuffle([...s.w,...s.x]);L=w.map((id,i)=>{const col=i%2,row=i>>1;return{id,x:0,y:0,sx:(col?1:-1)*1.62+(w.length%2&&i===w.length-1?(col?-1:1)*1.62:0),z:row,p:rnd(6),on:0}});head()};
    const head=()=>{const s=cur();G.say({ml:got.map(i=>W[i][0]).join(' '),ro:got.map(i=>W[i][1]).join(' '),en:s.en},{en:'“'+s.en+'”',quiet:got.length<s.w.length})};
    const next=()=>{const s=cur();return s.w.filter(w=>!got.includes(w)).filter((w,i,a)=>s.free?(w!==s.w.at(-1)||a.length===1):i===0)};
    const pos=l=>{const o=l.sx+Math.sin(E.t*.8+l.p)*.12;return[3+o,3-o,1.05+(2-l.z)*1.5+Math.sin(E.t*1.3+l.p)*.1]};
    const pick=l=>{if(show_||l.on||G.over)return;if(next().includes(l.id)){l.on=1;got.push(l.id);S.good();G.learn(l.id);const p=pos(l);E.burst(p[0],p[1],p[2],['#ffd23c','#ff8a1f'],10);head();if(got.length===cur().w.length){show_=1;boom(0);G.after(2.6,()=>{show_=0;G.good([3,3,3],null,{text:cur().en,wait:1.8});if(!G.over){si++;ask()}})}}
      else{const w=word(l.id);G.bad(cur().w.includes(l.id)&&l.id===cur().w.at(-1)?`${w.ro} (${w.en}) is the verb, so it goes last`:`${w.ro} means “${w.en}”`)}};
    const boom=i=>{if(i>8)return;const o=rnd(-2.6,2.6),x=1+o,y=1-o,z=rnd(4,6.6),col=pickOne([['#ff5a8a','#fff'],['#ffd23c','#fff3b0'],['#5ae0ff','#fff'],['#8aff7a','#fff']]);S.tone(400,0,.3,.06,'sine',1200);rk.push({x,y,z,t:0});G.after(.35,()=>{S.boom();E.burst(x,y,z,col,34,{v:2.2,up:3,g:2,l:1.5});E.burst(x,y,z-.2,col,14,{v:1,up:4,g:2,l:1.2})});G.after(.27,()=>boom(i+1))};
    return{bounds:[0,0,6,6],h:4.6,bg:'#2b2160',start:ask,
      ground(){const g_=[];E.patches('#33286c');tiles(yard(-1,-1,7,7),'#8a4a4a',8);tiles(yard(-1,-1,7,7).filter(([x,y])=>(x+y)%2),'#94524f');c.fillStyle='#fff';for(let i=0;i<60;i++){const s=E.world(hash(i,1)*E.W,hash(i,2)*E.H*.5),p=P(...s);c.globalAlpha=.4+Math.sin(E.t*2+i)*.35;c.fillRect(p[0],p[1],2.4,2.4)}c.globalAlpha=1},
      draw(){E.add(-4,()=>{const x=0,y=0;box(-1.4,-1.4,0,2.6,2.6,.3,'#e6c58c');box(-1,-1,.3,1.8,1.8,1.1,'#d9b070');const roof=(z,r,h,k)=>{const a=P(-.1-r,-.1+r,z),b=P(-.1+r,-.1+r,z),d=P(-.1+r,-.1-r,z),t=P(-.1,-.1,z+h);poly(shade(k,-.05),a,b,t);poly(shade(k,-.3),b,d,t)};roof(1.4,1.6,1,'#a8562a');box(-.6,-.6,2,1,1,.45,'#d9b070');roof(2.4,1,1.1,'#a8562a');const p=P(-.1,-.1,3.5);ell(p[0],p[1],5,7,'#ffd23c');const f=(a,z,w,h,k)=>poly(k,P(a,.8,z),P(a+w,.8,z),P(a+w,.8,z+h),P(a,.8,z+h));f(-.4,.3,.6,.9,'#ffcf5a')});
        for(let i=0;i<5;i++){const x=1.4+i*.95,y=5.8-i*.95;if(i!==2){drawE(x+.3,y+.3,{gold:1,cloth:i%2?'#d6246a':'#1d8a84',trunk:show_?.9:.05,flip:i>2},78);E.add(x+y+.7,()=>{const p=P(x+.3,y+.3,1.35),q=Math.sin(E.t*2+i)*2;c.save();c.translate(p[0],p[1]);line([[0,14],[0,-14]],'#e0a526',3);c.translate(0,-10+q);c.scale(.55,.4);pa(i%2?'#ffc91f':'#e23b2e','M-44 0 Q-38 -42 0 -44 Q38 -42 44 0Z');for(let j=-3;j<4;j++)ell(j*13,2,5,7,'#ffe98f');c.restore()})}}
        drawP('ammu',3.8,5,{arms:show_},62);drawE(4.9,4.1,{flip:true,trunk:show_?1:.2},84);for(const[x,y]of[[-.6,5.8],[5.8,-.6],[6.4,6.4]])E.bill(()=>draw('lamp'),x,y,0,58);palm(-2.4,2.2,1.1);palm(2.6,-2.4,1.1);
        if(!show_)for(const l of L){const w=word(l.id),p=pos(l);E.over.push(()=>{const q=P(...p),k=1/E.cam.s,s=Math.max(.85,Math.min(1.1,E.cam.s));c.save();c.translate(q[0],q[1]);c.scale(k*s,k*s);c.font=`700 18px ${fontF}`;const W1=Math.max(c.measureText(w.ro).width,c.measureText(w.ml).width*.9)+26;c.fillStyle=l.on?'rgba(255,220,90,.35)':'rgba(255,150,60,.25)';rr(-W1/2-7,-59,W1+14,70,22);c.fillStyle='#8a2a1a';rr(-14,-60,28,10,4);rr(-12,3,24,8,3);c.fillStyle=l.on?'#ffe36a':'#ff9f4a';rr(-W1/2,-53,W1,58,18);c.fillStyle=l.on?'#fff6c0':'#ffc48a';rr(-W1/2+5,-49,W1-10,18,10);txt(w.ro,0,-32,18,'#4a1420',800);txt(w.ml,0,-11,15.5,'#7a2030',600);c.restore()})}},
      tap(p){const l=G.hit(p,L.filter(l=>!l.on).map(l=>{const q=pos(l);return{x:q[0],y:q[1],z:q[2],hz:.55,l}}),58);if(l)pick(l.l)},key(k){if(/^[1-7]$/.test(k)&&L[k-1]){pick(L[k-1]);return true}},
      hint(){if(show_)return true;const w=word(next()[0]);G.toast(`Next: ${w.ro}, ${w.en}`,3);return true},
      aim(){if(show_||G.over)return null;const n=next()[0],l=L.find(l=>l.id===n&&!l.on);return l&&{w:[...pos(l).slice(0,2),pos(l)[2]+.5]}}}}});

GAMES.push({id:'ammu',name:'Ammu and the elephant',tag:'A puzzle walk through a Kerala village for two friends who need each other.',root:294,levels:AMMU,scene(){
  E.fit([0,0,7,7],2.6);E.begin(G1BG);meadow([-1,-1,8,8]);tiles(yard(0,0,7,7),'#d9854f',8);tiles(yard(0,0,7,7).filter(([x,y])=>hash(x,y,5)<.3),'#e0935d');
  const C=['#ffffff','#e23b2e','#ffc91f','#3fa647','#ff8a1f','#d6246a'];for(let r=6;r>0;r--){c.fillStyle=C[r-1];c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU,R=r*.33+Math.abs(Math.sin(a*(r+3)))*.13,p=P(4.6+Math.cos(a)*R,4.6+Math.sin(a)*R);c.lineTo(p[0],p[1])}c.fill()}
  hut(.4,.2,2.6,2.2);palm(-.7,3.6,1.1);palm(4.6,-.5,1.1);drawE(5.2,1.9,{flip:true,trunk:.5+Math.sin(E.t)*.4,gold:1,cloth:'#d6246a'},118);drawP('ammu',2.1,4.6,{arms:Math.sin(E.t*1.5)>.6},82);bush(-.4,6.6,1.1,'#3f9a48','#ff8fb4');bush(6.6,6.4,1.1,'#3f9a48','#ffe14d')}});
