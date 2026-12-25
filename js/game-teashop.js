// Game 2: The Tea Shop. Ten jobs in one busy chaaya kada.
'use strict';
const G2BG='#e6bd80';
function street(keep){E.patches('#dcae6c');E.patches('#eecb94',.14,8);E.scatter(keep,(x,y,h)=>{const b=isBack(x,y,keep);if(b&&h<.07)palm(x+.5,y+.5,.95+h*2,1);else if(b&&h<.1)tree(x+.5,y+.5,.95,'#7fae3e');else if(h<.15)bush(x+.5,y+.5,.85,'#5f9e44',h<.12?'#ff8a1f':0);else if(h<.25)grass(x+.5,y+.5,'#7c9a3a');else if(h>.985)rock(x+.5,y+.5,.8)})}
// Back corner room: floor, two walls, shelf, window, door
function room(w,d,o={}){const H=2.7,A='#1d8a84',B='#ffe9bd';street([-1,-1,w+1,d+1]);
  tiles(yard(0,0,w,d),'#b23f2c',10);tiles(yard(0,0,w,d).filter(([x,y])=>(x+y)%2),'#c04c36');
  const X=(a,b,z,h,k)=>poly(k,P(a,0,z),P(b,0,z),P(b,0,z+h),P(a,0,z+h)),Y=(a,b,z,h,k)=>poly(k,P(0,a,z),P(0,b,z),P(0,b,z+h),P(0,a,z+h));
  X(0,w,0,H,B);X(0,w,0,1,A);X(0,w,1,.07,'#ffc91f');Y(0,d,0,H,shade(B,-.12));Y(0,d,0,1,shade(A,-.2));Y(0,d,1,.07,'#d99f10');
  poly('#8a5430',P(-.22,-.22,H),P(w,-.22,H),P(w,0,H),P(0,0,H),P(0,d,H),P(-.22,d,H));
  // window with a view, shelf of jars, poster, door
  const wx=o.win??w*.56;X(wx,wx+1.7,1.25,1.05,'#8a5430');X(wx+.1,wx+1.6,1.33,.88,'#9fdcec');X(wx+.1,wx+1.6,1.33,.28,'#79c267');X(wx+.8,wx+.9,1.33,.88,'#8a5430');
  X(.5,2.6,1.5,.09,'#7a4a24');for(let i=0;i<5;i++){const p=P(.75+i*.4,0,1.59);c.save();c.translate(p[0],p[1]+2);c.scale(.25,.27);draw(['j:turmeric','j:chilli','j:pepper','j:cardamom','j:cinnamon'][i]);c.restore()}
  const dy=o.door??d*.62;Y(dy,dy+1.35,0,2.15,'#6b3d22');Y(dy+.12,dy+1.23,0,2.02,'#94603a');Y(dy+.25,dy+1.1,.2,.7,'#7d4d2b');Y(dy+.25,dy+1.1,1.1,.7,'#7d4d2b');
  Y(.9,2.1,1.35,.95,'#5a2f18');Y(.98,2.02,1.42,.8,'#2c4a3f');
  for(let i=0;i<3;i++)Y(1.08,1.75-i*.12,1.55+i*.2,.06,'#e8f0d8')}
const RM=(n=7)=>({bounds:[-.1,-.1,n,n],h:2.2,bg:G2BG});
const cust=(o,size=74)=>drawP(o.id,o.x,o.y,{mood:o.mood,walk:o.w||0,flip:o.flip,arms:o.arms,a:o.a,z:o.z||0},size);
const thing=(n,x,y,z,size=44,o={})=>E.bill(()=>draw(n),x,y,z,size,{shadow:0,...o});
const table=(x,y,w,d,h,col='#8a5430',top='#c98f4c')=>E.add(x+w/2+y+d/2,()=>{shadow(x+w/2+.1,y+d/2+.1,Math.max(w,d)*.55);box(x+.1,y+.1,0,w-.2,d-.2,h-.12,col);box(x,y,h-.12,w,d,.12,shade(top,-.15),top)});
const TEA=[];
TEA.push({name:'First customers',learn:'Drinks and snacks',pic:'tea',goal:10,words:['chaaya','kaappi','vellam','paal','pazham','vada','venam','venda'],
  how:'Hand each customer what they ask for. Listen for venam, “I want”, and venda, “I don\'t want”.',
  make(G){
    const ids=['chaaya','kaappi','vellam','paal','pazham','vada'],deck=G.deck(ids),sp=[[1.3,1.7],[2.9,1.7],[4.5,1.7],[1.3,3.2],[2.9,3.2],[4.5,3.2]],it=ids.map((id,i)=>({id,x:sp[i][0],y:sp[i][1],z:.92}));let who=0,cu=null,t,no,pat=1,fly=null;
    const next=()=>{cu={id:CROWD[who++%CROWD.length],x:7.6,y:5.4,w:1,a:1};t=deck();no=G.n>=5?pickOne(ids.filter(i=>i!==t)):null;pat=1;G.tween(.7,k=>{cu.x=lerp(8.4,5.6,k);cu.w=k<1?k*18:0},()=>{const w=word(t),one=t==='vellam'||t==='paal'?['','']:['ഒരു ','oru '];cu.on=1;G.say(no?{ml:`${W[no][0]} വേണ്ട, ${w.ml} വേണം`,ro:`${W[no][1]} venda, ${w.ro} venam`,en:`No ${W[no][2]}, I want ${w.en}`}:{ml:one[0]+w.ml+' വേണം',ro:one[1]+w.ro+' venam',en:'I want '+w.en})})};
    const give=o=>{if(!cu||!cu.on||fly||G.over)return;S.slide();const ok=o.id===t;fly={id:o.id,k:0};G.tween(.35,k=>{fly.x=lerp(o.x,cu.x-.3,k);fly.y=lerp(o.y,cu.y-.1,k);fly.z=.92+Math.sin(k*3.14)*.6},()=>{if(ok){cu.on=0;cu.mood='happy';cu.arms=1;G.learn(no?'venda':'venam');G.good([cu.x,cu.y,.8],t);G.after(.8,()=>{fly=null;if(!G.over)G.tween(.6,k=>{cu.y=lerp(5.4,8.4,k);cu.w=k*16;cu.a=1-k*.8;cu.arms=0},next)})}else{cu.mood='cross';G.bad(o.id===no?`Venda means “don't want”`:G.not(o.id));G.after(.6,()=>{fly=null;cu.mood='happy'})}})};
    return{...RM(),start:next,ground(){room(7,7)},
      draw(){table(.6,1,4.7,3,.9);for(const o of it)thing(W[o.id][3],o.x,o.y,.92,50,{b:5.6-(o.x+o.y)*.98});drawP('ammini',2.4,.55,{},74);if(cu){cust(cu,82);if(cu.on){const k=cu;E.over.push(()=>{const p=P(k.x,k.y,2.35),q=1/E.cam.s;c.save();c.translate(p[0],p[1]);c.scale(q,q);c.fillStyle='#33172a';rr(-28,-8,56,11,6);c.fillStyle=pat>.35?'#7ed957':'#ff6a50';rr(-26,-6,52*Math.max(.04,pat),7,4);c.restore()})}}if(fly)thing(W[fly.id][3],fly.x,fly.y,fly.z,46,{b:.4});palm(8.4,1.2)},
      update(dt){if(cu&&cu.on&&!fly){pat-=dt/18;if(pat<=0){pat=1;cu.mood='cross';G.bad(`Still waiting! ${word(t).ro} is ${word(t).en}`)}}},
      tap(p){const o=G.hit(p,it,44);if(o)give(o)},key(k){if(/^[1-6]$/.test(k)){give(it[k-1]);return true}},aim(){if(!cu||!cu.on||fly)return null;const o=it.find(o=>o.id===t);return{w:[o.x,o.y,1.3]}}}}});

TEA.push({name:'The long pour',learn:'How much',pic:'g2',goal:9,words:['kurachu','pakuthi','niraye','mathi'],
  how:'Hold to pour tea from up high, and let go at the right moment. If the customer says mathi, stop at once.',
  make(G){
    const deck=G.deck(['kurachu','pakuthi','niraye','mathi']);let t,lv=0,on=0,ph='',stopAt=0,late=0,cu=0;const R_={kurachu:[.14,.38],pakuthi:[.42,.65],niraye:[.84,1.01]};
    const ask=()=>{t=deck();lv=0;ph='go';late=0;cu++;stopAt=rnd(.3,.8);t==='mathi'?G.say({ml:'ചായ വേണം',ro:'chaaya venam',en:'Tea, please. Keep pouring until she says enough'},{lead:'Pour until you hear “enough”'}):G.say({ml:word(t).ml+' ചായ',ro:word(t).ro+' chaaya',en:{kurachu:'a little tea',pakuthi:'half a glass of tea',niraye:'a full glass of tea'}[t]})};
    const hold=v=>{if(ph!=='go'||G.over)return;if(v){on=1;return}if(!on)return;on=0;if(lv<.06)return;done()};
    const done=()=>{ph='x';on=0;const ok=t==='mathi'?late&&lv<=stopAt+.3:lv>=R_[t][0]&&lv<=R_[t][1];if(ok)G.good([3.4,3.4,2.4],t);else G.bad(t==='mathi'?late?'Mathi means enough. Let go sooner!':'Keep going until you hear mathi':`${word(t).ro} means ${word(t).en}. That was ${lv>1?'an overflow':lv<R_[t][0]?'too little':'too much'}`);if(!G.over)G.after(1.3,()=>{G.tween(.3,k=>lv*=1-k,ask)})};
    return{...RM(6.6),h:4.7,start(){G.buttons([{t:'Hold to pour',cls:'hot',hold,k:[' ','1']}]);ask()},ground(){room(7,7)},
      draw(){table(1.9,1.9,3,3,.8);drawP(CROWD[cu%CROWD.length],6.1,3.9,{flip:true,mood:late?'open':'happy',arms:ph==='x'&&lv>.1},84);drawP('raju',1.2,2.3,{arms:1},98);
        E.add(7.4,()=>{const b=P(3.4,3.4,.8),s=1.5;c.save();c.translate(b[0],b[1]+6);ell(0,0,46,16,'#d3dde2');ell(0,-3,46,16,'#fff');c.translate(0,-4);c.scale(s,s);
          const top=-4-62*Math.min(1,lv);if(on){c.fillStyle='#b8692e';const w=3+Math.sin(E.t*30)*.6;c.fillRect(-w/2,-158,w,158+top);for(let i=0;i<4;i++)el(rnd(-9,9),top-rnd(8),1.6,1.6,'#dca066')}glassy(lv);if(lv>.05)for(let i=0;i<7;i++)el(-12+i*4,top+Math.sin(E.t*4+i)*.8,3,1.7,'#f0c898');
          for(const[k,y]of[['g1',.26],['g2',.53],['g3',.93]]){const yy=-4-62*y;c.fillStyle='rgba(51,23,42,.55)';c.fillRect(17+y*4,yy,7,1.6)}if(lv>1.02){el(-19,-20,3,12,'#b8692e');el(18,-34,3,16,'#b8692e')}
          c.save();c.translate(-6,-160);c.rotate(on?.5:.05);pa('#aab4be','M-28 -22 L6 -22 L10 -2 L2 14 L-22 14 L-30 -2Z');pa('#d3dbe2','M-28 -22 L-10 -22 L-12 14 L-22 14 L-30 -2Z');st('#8a94a0',4,'M-30 -14 Q-46 -10 -28 6');el(-11,-22,17,4,'#b8692e');c.restore();c.restore()});
        if(late&&ph==='go')E.sign([word('mathi').ro+'!',word('mathi').ml+'!'],6.1,3.9,2.5,{tail:1,size:19,bg:'#ffe36a'})},
      update(dt){if(on&&ph==='go'){lv+=dt*(.26+G.n*.02);if(Math.random()<.25)S.noise(.08,.05,1500+lv*1800);if(t==='mathi'&&!late&&lv>=stopAt){late=1;Speech.say('മതി');S.pop();G.say('mathi',{lead:'Stop!'})}if(lv>1.08){S.splash();E.burst(3.4,3.4,1.6,['#b8692e','#dca066'],16);done()}}},
      press(){hold(1)},release(){hold(0)},
      aim(){if(ph!=='go'||G.over)return null;const e=t==='mathi'?late:lv>=(R_[t][0]+R_[t][1])/2;return{b:0,hold:!e}}}}});

TEA.push({name:'Counting coins',learn:'Prices, 1 to 20',pic:'coin',goal:10,words:['n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','n15','n20','roopa'],
  how:'Hear the price, put that many rupees in the dish, then ring the bell. Tap the dish to empty it.',
  make(G){
    const d1=G.deck([2,3,4,5,6,7]),d2=G.deck([8,9,10,11,12]),d3=G.deck([7,9,12,15,20,11]);let t,co=[],busy=0,cu=0;const sum=()=>co.reduce((a,b)=>a+b.v,0);
    const ask=()=>{t=(G.n<4?d1:G.n<7?d2:d3)();co=[];busy=0;cu++;const w=word('n'+t);G.say({ml:w.ml+' രൂപ',ro:w.ro+' roopa',en:t+' rupees'})};
    const add=v=>{if(busy||co.length>13)return;const o={v,k:0,a:rnd(TAU),r:rnd(.1,.7)};co.push(o);S.tone(1200+v*40,0,.18,.12,'sine');S.tone(1800,0.03,.12,.06,'sine');G.tween(.25,k=>o.k=k)};
    const bell=()=>{if(busy)return;S.tone(1568,0,.7,.2,'sine');if(sum()===t){busy=1;G.learn('roopa');G.good([3.4,3.2,1.2],'n'+t,{text:'₹'+t});if(!G.over)G.after(1,ask)}else G.bad(`You have ₹${sum()}. ${word('n'+t).ro} is ${t}.`)};
    return{...RM(),h:2.4,start(){G.buttons([1,2,5,10].map(v=>({t:'₹'+v,on:()=>add(v)})).concat({t:'Ring the bell',cls:'hot',k:['5',' '],on:bell}),'dirs');ask()},ground(){room(7,7)},
      draw(){table(1.3,1.7,4.2,3,.95);drawP('ammini',2.2,1.1,{arms:busy},84);drawP(CROWD[cu%CROWD.length],6.1,5.4,{flip:true},84);
        E.add(6.9,()=>{cyl(3.4,3.2,.95,1.15,.1,'#c9962b','#e6b93c',1.25);disc(3.4,3.2,1.05,1.02,'#b5811f');co.forEach((o,i)=>{const z=1.06+i*.055+(1-o.k)*1.2,x=3.4+Math.cos(o.a)*o.r,y=3.2+Math.sin(o.a)*o.r,big=.26+Math.log2(o.v+1)*.045,k=o.v>5?'#e0a526':o.v>2?'#d98f4a':'#c5ced6';cyl(x,y,z,big,.07,k);const p=P(x,y,z+.07);c.save();c.translate(p[0],p[1]);c.scale(1,.62);txt(o.v,0,1,15,'#33172a',800);c.restore()})});if(co.length)E.sign('₹'+sum(),3.4,3.2,2.3,{size:21,tail:1})},
      tap(p){if(!busy&&G.near(p,3.4,3.2,1.1,60)&&co.length){co=[];S.slide()}},
      aim(){if(busy)return null;const r=t-sum();return r===0?{b:4}:r<0?{w:[3.4,3.2,1.1]}:{b:r>=10?3:r>=5?2:r>=2?1:0}}}}});

TEA.push({name:'Dosa for three',learn:'Cooking words',pic:'dosa',goal:14,words:['ozhikkoo','parathoo','marikkoo','edukkoo','dosha'],
  how:'Three pans, one cook. Read what each pan needs, pick up that tool, then tap the pan before it burns.',
  make(G){
    const acts=['ozhikkoo','parathoo','marikkoo','edukkoo'],pans=[[1.5,4.9],[3.2,3.2],[4.9,1.5]].map(([x,y],i)=>({x,y,st:0,want:'ozhikkoo',wait:.4+i*2.2,left:1,f:0,burn:0}));let tool=null;
    const pick=a=>{tool=a;S.tap();G.btns.forEach((b,i)=>b.classList.toggle('on',acts[i]===a))};
    const use=p=>{if(G.over||p.wait>0)return;if(!tool)return G.toast('Pick up a tool first');if(tool!==p.want)return G.bad(`This pan needs ${word(p.want).ro}: ${word(p.want).en}`);
      const w=p.want;G.good([p.x,p.y,.9],w);S.noise(.4,.15,3200);p.left=1;p.wait=rnd(1.6,2.8);p.bad=0;if(w==='ozhikkoo'){p.st=1;p.want='parathoo'}else if(w==='parathoo'){p.st=2;p.want='marikkoo'}else if(w==='marikkoo'){G.tween(.5,k=>p.f=k<1?k:0);p.st=3;p.want=!p.tw&&Math.random()<.4?(p.tw=1,'marikkoo'):'edukkoo'}else{p.st=0;p.tw=0;p.want='ozhikkoo';p.wait=rnd(.8,1.5)}};
    return{...RM(),h:2.3,start(){G.buttons(acts.map(a=>({w:a,pic:W[a][3],picOnly:1,size:50,on:()=>pick(a)})),'four');G.say({ml:'ദോശ വേണം',ro:'dosha venam',en:'I want dosa'},{lead:'Everyone says'})},ground(){room(7,7)},
      draw(){drawP('raju',1.6,1.6,{arms:0},86);for(const p of pans){E.add(p.x+p.y,()=>{box(p.x-.95,p.y-.95,0,1.9,1.9,.55,'#a8442e','#7a3423');for(let i=0;i<3;i++){const q=P(p.x-.5+i*.45,p.y+.95,.12);ell(q[0],q[1]-4,7,9+Math.sin(E.t*9+i)*2,'#ff8a1f');ell(q[0],q[1]-2,3.5,5,'#ffe36a')}cyl(p.x,p.y,.55,.82,.1,'#3a3f48','#4a505c');
          const b=P(p.x,p.y,.66),k=p.st===3?'#d99a40':'#fff1cf';if(p.st===1)ell(b[0],b[1],17,9.5,k);if(p.st>1){const z=p.f?Math.sin(p.f*3.14)*46:0,sq=p.f?Math.abs(Math.cos(p.f*3.14)):1;ell(b[0],b[1]-z,34,19*Math.max(.15,sq),shade(k,-.12));ell(b[0],b[1]-z-1.5,31,16.5*Math.max(.15,sq),k);if(p.st===3&&!p.f)for(let i=0;i<9;i++)ell(b[0]-20+hash(i,1)*40,b[1]-10+hash(i,2)*17,2.6,1.6,'#a8611c')}
          if(p.st&&Math.random()<.12)E.parts.push({x:p.x+rnd(-.4,.4),y:p.y+rnd(-.4,.4),z:.8,vx:0,vy:0,vz:.9,g:0,l:1,t:0,r:p.left<.3?6:4,col:p.left<.3?'#5a4a50':'#fff6e6'})});
          if(p.wait<=0){const w=word(p.want);E.sign([w.ro,w.ml],p.x,p.y,1.35,{tail:1,bg:p.left<.35?'#ffb3a0':'#fff',size:16})}}},
      update(dt){if(G.over)return;for(const p of pans){if(p.wait>0){p.wait-=dt;if(p.wait<=0)S.pop()}else{p.left-=dt/(15-G.n*.35);if(p.left<=0){p.left=1;G.bad(`Smoke! ${word(p.want).ro} means ${word(p.want).en}`,[p.x,p.y,.8])}}}},
      tap(p){const o=G.hit(p,pans,62);if(o)use(o)},key(k){const i={q:0,w:1,e:2}[k];if(i!==undefined){use(pans[i]);return true}},
      aim(){const p=pans.filter(p=>p.wait<=0).sort((a,b)=>a.left-b.left)[0];if(!p||G.over)return null;return tool!==p.want?{b:acts.indexOf(p.want)}:{w:[p.x,p.y,.6]}}}}});

TEA.push({name:'Fruit in the air',learn:'Fruit and veg',pic:'mango',goal:14,words:['maanga','thenga','naaranga','thakkaali','thannimathan','kaithachakka'],
  how:'Raju is throwing the shopping around. Swipe through the fruit you are asked for and leave the rest alone.',
  make(G){
    const ids=G.L.words,deck=G.deck(ids);let t,F=[],H=[],nx=.3,cnt=0,trail=[],since=0;const ask=()=>{t=deck();cnt=0;G.say(t,{lead:'Slice the'})};
    const at=f=>[3.4+f.u,3.4-f.u,f.z];
    const cut=f=>{f.cut=1;const p=at(f);E.burst(p[0],p[1],p[2],{maanga:'#ffb01f',thenga:'#fff',naaranga:'#9acb34',thakkaali:'#e8392c',thannimathan:'#ef4256',kaithachakka:'#f2b01f'}[f.id],14);S.noise(.1,.25,2600);for(const s of[-1,1])H.push({...f,s,vu:f.vu+s*.9,r:0,vz:Math.max(f.vz,1.5)});if(f.id===t){G.good(p,t);if(!G.over&&++cnt>=2)ask()}else G.bad(G.not(f.id))};
    const sw=p=>{if(G.over)return;for(const f of F){if(f.cut)continue;const q=at(f);if(G.near(p,q[0],q[1],q[2]+.55,36)){cut(f);break}}F=F.filter(f=>!f.cut)};
    return{...RM(6.8),h:3.8,start:ask,ground(){room(7,7)},
      draw(){table(2.2,2.2,2.6,2.6,.7);drawP('raju',1.2,3.4,{arms:1},90);drawP('ammini',6.2,5.2,{flip:true},78);thing('dosa',3.5,3.6,.72,40);
        for(const f of F)E.over.push(()=>{const p=P(...at(f));c.save();c.translate(p[0],p[1]-22);c.rotate(f.r);c.translate(0,27);c.scale(.58,.58);draw(W[f.id][3]);c.restore()});
        for(const h of H)E.over.push(()=>{const p=P(...at(h));c.save();c.translate(p[0]+h.s*4,p[1]-22);c.rotate(h.r*h.s);c.beginPath();c.rect(h.s<0?-60:0,-60,60,120);c.clip();c.translate(0,27);c.scale(.58,.58);draw(W[h.id][3]);c.restore()});
        if(trail.length>1)E.over.push(()=>{c.lineCap='round';for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];c.strokeStyle='#fff';c.lineWidth=i*1.1/E.cam.s;c.beginPath();c.moveTo(...P(a[0],a[1]));c.lineTo(...P(b[0],b[1]));c.stroke()}})},
      update(dt){nx-=dt;since++;if(nx<=0&&!G.over){nx=Math.max(.62,1.05-G.n*.03);const has=F.some(f=>f.id===t),id=!has&&Math.random()<.65?t:pickOne(ids),u=rnd(-2,2);F.push({id,u,z:-.6,vu:-u*rnd(.2,.55),vz:rnd(7.2,8.4),r:rnd(-.5,.5),vr:rnd(-2,2)})}for(const f of[...F,...H]){f.u+=f.vu*dt;f.z+=f.vz*dt;f.vz-=6.8*dt;f.r+=(f.vr||2)*dt}F=F.filter(f=>f.z>-1.2);H=H.filter(f=>f.z>-1.5);if(trail.length&&(!pointer.down||trail.length>9))trail.shift()},
      press(p){trail=[[p.x,p.y]];sw(p)},drag(p){trail.push([p.x,p.y]);sw(p)},
      key(k){if(k===' '){const f=F.filter(f=>!f.cut&&f.z>.3).sort((a,b)=>b.z-a.z)[0];if(f){cut(f);F=F.filter(f=>!f.cut)}return true}},
      aim(){const f=F.find(f=>f.id===t&&f.z>.6);if(!f||G.over)return null;const q=at(f);return{w:[q[0],q[1],q[2]+.55]}}}}});

TEA.push({name:'The spice belt',learn:'Spices',pic:'j:turmeric',goal:12,words:['kurumulaku','elakka','manjal','karuvappatta','uppu','mulaku'],
  how:'Tap a basket to push the jar in front of it off the belt. Only push when the name matches the jar.',
  make(G){
    const ids=G.L.words,sl=[[1.5,1],[2.7,-1],[4.6,1],[5.7,-1]];let bins=[],J=[],nx=.2,deck;const deal=()=>{const w=shuffle(ids).slice(0,4);bins=sl.map((s,i)=>({x:s[0],s:s[1],id:w[i],push:0}));deck=G.deck(w)};deal();
    const by=b=>3.1+b.s*1.75;
    const push=b=>{if(G.over||b.busy)return;b.busy=1;S.slide();G.tween(.35,k=>b.push=Math.sin(k*Math.PI),()=>b.busy=0);const j=J.filter(j=>!j.off).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(!j||Math.abs(j.x-b.x)>.72)return;j.off=1;const x=j.x;if(j.id===b.id)G.tween(.4,k=>{j.x=lerp(x,b.x,k);j.y=lerp(3.1,by(b),k);j.z=.75+Math.sin(k*3)*.5-k*.35},()=>{J=J.filter(q=>q!==j);G.good([b.x,by(b),.5],b.id);if(!G.over&&G.n%4===0){J=[];nx=1;deal()}});else{G.bad(`That jar is ${word(j.id).ro}, ${word(j.id).en}`);G.tween(.4,k=>{j.y=3.1+Math.sin(k*3.14)*.7*b.s},()=>{j.off=0;j.y=3.1})}};
    return{bounds:[-.2,0,7.4,6.4],h:1.9,bg:G2BG,start(){G.say({ml:'',ro:'',en:'Push each jar into the basket with its name'},{en:'Push each jar into its own basket'})},ground(){room(8,7,{door:4.6})},
      draw(){E.add(4.5,()=>{shadow(4,3.4,2,0,.1);box(-.2,2.55,0,8,1.1,.6,'#5a6472');box(-.2,2.5,.6,8,1.2,.12,'#3a424e','#4c5664');c.strokeStyle='#5f6b7a';c.lineWidth=2;c.beginPath();const o=(E.t*.95)%.6;for(let x=o;x<7.8;x+=.6){const a=P(x,2.55,.72),b=P(x,3.65,.72);c.moveTo(...a);c.lineTo(...b)}c.stroke()});
        for(const b of bins){const y=by(b),w=word(b.id);E.add(b.s>0?b.x+y:b.x+y-1,()=>{shadow(b.x,y,.6);cyl(b.x,y,0,.46,.42,'#c98f4c','#7a4a24',.58);const p=P(b.x,y,.42);c.strokeStyle='#e6b77a';c.lineWidth=4;c.beginPath();c.ellipse(p[0],p[1],.58*RX,.58*RY,0,0,TAU);c.stroke()});E.add(b.s>0?4.2:5.6+b.x*.2,()=>{const y0=3.1-b.s*(.95-b.push*.8);box(b.x-.36,y0-.08,.74,.72,.16,.34,'#d6246a')});E.sign([w.ro,w.ml],b.x,y,b.s>0?-.85:1.02,{line:'#d6246a'})}
        for(const j of J)E.bill(()=>draw(W[j.id][3]),j.x,j.y,j.z,54,{shadow:0,b:j.off?1:4.4-j.x*.5-1+j.x*.6});},
      update(dt){nx-=dt;const v=.85+G.n*.03;for(const j of J)if(!j.off)j.x+=v*dt;if(nx<=0&&!G.over){nx=2.5/v;J.push({id:deck(),x:0,y:3.1,z:.72})}const out=J.find(j=>j.x>7.2&&!j.off);if(out){J=J.filter(j=>j!==out);G.bad(`Missed one! That was ${word(out.id).ro}, ${word(out.id).en}`)}},
      tap(p){const b=G.hit(p,bins.map(b=>({x:b.x,y:by(b),hz:b.s>0?0:.6,b})),52);if(b)push(b.b)},key(k){if(/^[1-4]$/.test(k)){push(bins[k-1]);return true}},
      hint(){const j=J.find(j=>!j.off);if(j)G.toast(`This jar is ${word(j.id).ro}, ${word(j.id).en}`,3);return true},
      aim(){for(const j of J){if(j.off)continue;const b=bins.find(b=>b.id===j.id);if(b&&Math.abs(b.x-j.x)<(G.hintT>0?9:.35)&&!b.busy)return{w:[b.x,by(b),b.s>0?0:.6]}}return null}}}});

TEA.push({name:'A feast on a leaf',learn:'Sadya dishes',pic:'payasam',goal:5,words:['choru','saambaar','pappadam','achaar','thoran','paayasam'],
  how:'Grandmother says which dishes to serve, in order. Remember them, then serve them the same way. The list gets longer.',
  make(G){
    const ids=G.L.words,sp=[[.9,3.9],[2,2.6],[3.3,1.5],[4.6,.8],[5.3,2],[1.9,5.1]],D=ids.map((id,i)=>({id,x:sp[i][0],y:sp[i][1],z:.45,k:0})),LEN=[2,3,3,4,5];let seq=[],i=0,ph='',on=[];const slots=[[3.3,4.3],[3.9,4],[4.5,3.6],[3.8,4.7],[4.6,4.3]];
    const say=()=>{ph='say';on=[];i=0;let k=0;const n=()=>{if(k>=seq.length){ph='go';G.say({ml:'',ro:'',en:'Serve '+seq.length+' dishes in that order'},{en:'Your turn. Serve them in order.'});return}const d=D.find(d=>d.id===seq[k]);G.say(d.id,{lead:`${k+1} of ${seq.length}`});S.tone(392*2**(k/6),0,.3,.14);k++;G.after(Speech.v&&S.on?1.6:1.15,n)};G.after(.2,n)};
    const deal=()=>{seq=shuffle(ids).slice(0,LEN[G.n]);say()};
    const serve=d=>{if(ph!=='go'||G.over)return;G.tween(.3,k=>d.k=Math.sin(k*3.14));if(d.id===seq[i]){on.push(d.id);G.learn(d.id);S.pop();const p=slots[i];E.burst(p[0],p[1],.3,'#fff',6,{v:1});E.floater(word(d.id).en,d.x,d.y,1.4);if(++i===seq.length){ph='x';G.good([3.9,4.2,.6],null,{text:'Kollaam!'});if(!G.over)G.after(1.4,deal)}}else{G.bad(`${G.not(d.id)}. Next was ${word(seq[i]).ro}.`);ph='x';G.after(1.6,say)}};
    return{...RM(),start(){G.buttons([{t:'Hear it again',on:()=>{if(ph==='go')say()}}]);deal()},ground(){room(7,7,{win:4.6,door:5.2})},
      draw(){for(const d of D){E.add(d.x+d.y-.2,()=>{cyl(d.x,d.y,0,.5,.45,'#8a5430','#c98f4c')});thing(W[d.id][3],d.x,d.y,.45+d.k*.4,58)}
        E.add(5.5,()=>{const f=(k,s,o)=>{c.fillStyle=k;c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,x=3.95+Math.cos(a)*1.75*s+Math.sin(a)*.9*s,y=4.2-Math.cos(a)*1.35*s+Math.sin(a)*.9*s,p=P(x,y,.05);c.lineTo(p[0],p[1]+o)}c.fill()};f('rgba(20,20,40,.2)',1.02,7);f('#2f8a3f',1,2);f('#4fb053',.94,0);line([P(2.2,5.55,.06),P(5.7,2.85,.06)],'#8fd47a',4);c.strokeStyle='rgba(30,110,50,.4)';c.lineWidth=1.5;c.beginPath();for(let i=-5;i<6;i++){const a=P(3.95+i*.28,4.2-i*.22,.06),b=P(3.95+i*.28+.62,4.2-i*.22+.75,.06),e=P(3.95+i*.28-.62,4.2-i*.22-.75,.06);c.moveTo(...e);c.lineTo(...a);c.lineTo(...b)}c.stroke()});
        on.forEach((id,i)=>{const p=slots[i];thing(W[id][3],p[0],p[1],.05,40)});drawP('ammoomma',6.35,3.6,{mood:ph==='say'?'open':'happy',arms:ph==='x'&&i===seq.length,flip:true},86);
      },
      tap(p){const d=G.hit(p,D,46);if(d)serve(d)},key(k){if(/^[1-6]$/.test(k)){serve(D[k-1]);return true}},
      hint(){if(ph==='go')G.toast(`Next: ${word(seq[i]).ro}, ${word(seq[i]).en}`,3);return true},aim(){if(ph!=='go'||G.over)return null;const d=D.find(d=>d.id===seq[i]);return{w:[d.x,d.y,.85]}}}}});

TEA.push({name:'Lights out',learn:'Where things are',pic:'key',goal:10,words:['onmesha','undermesha','inpetti','behindpetti','frontpetti','nearvaathil'],
  how:'Power cut! Drag the torch around the shop. When you know the place you are told, tap it to find the lost thing. Mesha is table, petti is box, vaathil is door.',
  make(G){
    const S_=[{id:'onmesha',x:2.9,y:1.9,z:.95},{id:'undermesha',x:3.5,y:2.9,z:.05},{id:'inpetti',x:4.7,y:4.9,z:.6},{id:'behindpetti',x:3.75,y:3.95,z:.05},{id:'frontpetti',x:5.7,y:5.9,z:0},{id:'nearvaathil',x:.75,y:5.5,z:0}],deck=G.deck(G.L.words),TH_=['thaakkol','pusthakam','kuda','vilakku'],d2=G.deck(TH_);let t,th,li=[3.4,3.4],found=null,sx=0,sy=0,mv=0,busy=0;
    const ask=()=>{t=deck();th=d2();found=null;busy=0;const w=word(t);G.say(t,{lead:`${word(th).ro} evide? (Where is the ${word(th).en}?)`})};
    const pick=s=>{if(busy||G.over)return;if(s.id===t){busy=1;found=s;S.pop();G.learn('evide');G.good([s.x,s.y,s.z],t);if(!G.over)G.after(1.3,ask)}else{G.bad(`This is ${word(s.id).ro}, ${word(s.id).en}`);E.burst(s.x,s.y,s.z+.2,'#8a7a90',6)}};
    return{...RM(),start:ask,ground(){room(7,7,{door:4.4,win:4})},
      draw(){E.add(4.6,()=>{shadow(3.1,2.2,1.4,0,.12);for(const[x,y]of[[1.9,1.3],[4,1.3],[1.9,2.8],[4,2.8]])box(x-.08,y-.08,0,.16,.16,.85,'#6b3d22');box(1.7,1.1,.82,2.5,1.9,.12,'#a8713f','#c98f4c')});
        E.add(9.5,()=>{box(4.1,4.3,0,1.2,1.2,.66,'#b9773f','#5a3418');poly('#3a2010',P(4.2,4.4,.66),P(5.2,4.4,.66),P(5.2,5.4,.66),P(4.2,5.4,.66));poly('#d99a5a',P(4.1,4.3,.66),P(5.3,4.3,.66),P(5.1,3.9,1.1),P(3.9,3.9,1.1));line([P(4.1,5.5,.4),P(5.3,5.5,.4),P(5.3,4.3,.4)],'#7a4a24',3)});
        for(const s of S_){const f=found===s;if(f)thing(W[th][3],s.x,s.y,s.z+.05,44,{b:s.id==='undermesha'?.2:.6});else E.add(s.x+s.y+2,()=>{const p=P(s.x,s.y,s.z+.25),q=3+Math.sin(E.t*4+s.x*3)*1.4;c.fillStyle='#ffe36a';c.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,r=i%2?q*.7:q*2.6;c.lineTo(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r)}c.fill()})}
        E.bill(()=>draw('cat'),1.4+Math.sin(E.t*.4)*.3,3.6,0,40);drawP('ammini',6.3,2.2,{mood:'open',flip:true},78)},
      overlay(){E.night('rgba(16,10,44,.9)',[[...li,0,2.6],[6.3,2.2,.8,.8,.5]])},
      press(p){sx=p.sx;sy=p.sy;mv=0;li=[p.x,p.y]},hover(p){if(!pointer.down)li=[p.x,p.y]},drag(p){li=[p.x,p.y];if(Math.hypot(p.sx-sx,p.sy-sy)>14)mv=1},
      release(p){if(mv)return;const s=G.hit(p,S_.map(s=>({x:s.x,y:s.y,z:s.z,hz:.25,s})),46);if(s)pick(s.s)},
      key(k){if(/^[1-6]$/.test(k)){li=[S_[k-1].x,S_[k-1].y];pick(S_[k-1]);return true}},
      aim(){if(busy||G.over)return null;const s=S_.find(s=>s.id===t);return{w:[s.x,s.y,s.z+.25]}}}}});

TEA.push({name:'Full house',learn:'How people feel',pic:'fan',goal:12,words:['vishakkunnu','daahikkunnu','choodaanu','thanukkunnu','ksheenamaanu'],
  how:'Everyone needs something at once. Drag the right thing to each customer: food, water, a fan, a blanket or a stool.',
  make(G){
    const ids=G.L.words,deck=G.deck(ids),C=[[.9,3.4],[2.3,1.9],[3.8,.9],[3.6,3.5]].map(([x,y],i)=>({id:['teacher','raju','chechi','achan'][i],x,y,need:null,wait:.3+i*1.6,left:1})),I=ids.map((id,i)=>({id,x:4.6+(i-2)*1.12,y:5.7-(i-2)*1.12,z:.4}));let held=null,sel=null,hp=null;
    const give=(it,p)=>{if(!p.need||G.over)return;if(it.id===p.need){p.need=null;p.got=it.id;p.wait=1.6+rnd(.8);p.left=1;G.good([p.x,p.y,1],it.id)}else{p.mad=.8;G.bad(`${word(p.need).ro} means “${word(p.need).en}”`)}};
    return{...RM(7.6),start(){G.say({ml:'എന്ത് വേണം?',ro:'enthu venam?',en:'What do you want?'},{lead:'You ask',en:'What do you want?'})},ground(){room(8,8,{win:5,door:5.6})},
      draw(){for(const p of C){E.add(p.x+p.y-.3,()=>{cyl(p.x,p.y,0,.55,.12,'#c98f4c')});drawP(p.id,p.x,p.y,{z:.1,mood:p.mad>0?'cross':p.need?(p.left<.4?'sad':'open'):'happy',arms:p.got&&p.wait>.6},78);if(p.need){const w=word(p.need);E.sign([w.ro,w.ml],p.x,p.y,2.25,{tail:1,size:15.5,bg:p.left<.35?'#ffb3a0':'#fff'})}else if(p.got&&p.wait>.4)thing(W[p.got][3],p.x+.45,p.y+.45,.1,40)}
        for(const o of I){E.add(o.x+o.y-.3,()=>cyl(o.x,o.y,0,.62,.32,'#1d8a84',sel===o?'#ffd23c':'#5fc4bc'));if(held!==o)thing(W[o.id][3],o.x,o.y,.34,52)}if(held&&hp)E.over.push(()=>{const q=P(hp.x,hp.y);c.save();c.translate(q[0],q[1]-4);c.scale(.62,.62);draw(W[held.id][3]);c.restore()})},
      update(dt){if(G.over)return;for(const p of C){p.mad-=dt;if(!p.need){p.wait-=dt;if(p.wait<=0){let n=deck();if(C.some(q=>q.need===n))n=deck();p.need=n;p.got=null;p.left=1;S.pop()}}else{p.left-=dt/(20-G.n*.6);if(p.left<=0){p.left=1;p.mad=1;G.bad(`Still waiting: ${word(p.need).ro} means “${word(p.need).en}”`)}}}},
      press(p){const o=G.hit(p,I,44);if(o){held=o;hp={x:p.x,y:p.y};S.tap();return}const q=G.hit(p,C.map(q=>({x:q.x,y:q.y,hz:.8,q})),58);if(q&&sel){give(sel,q.q);sel=null}},drag(p){if(held)hp={x:p.x,y:p.y}},
      release(p){if(!held)return;const q=G.hit(p,C.map(q=>({x:q.x,y:q.y,hz:.8,q})),66);if(q)give(held,q.q),sel=null;else if(G.hit(p,[held],50))sel=sel===held?null:held;held=null},
      key(k){if(/^[1-5]$/.test(k)){sel=I[k-1];S.tap();return true}const i={q:0,w:1,e:2,r:3}[k];if(i!==undefined&&sel){give(sel,C[i]);sel=null;return true}},
      hint(){const p=C.find(p=>p.need);if(p)G.toast(`${word(p.need).ro}: ${word(p.need).en}`,3);return true},
      aim(){const p=C.filter(p=>p.need).sort((a,b)=>a.left-b.left)[0];if(!p||G.over)return null;const o=I.find(o=>o.id===p.need);return{w:[o.x,o.y,.9],drag:[[o.x-.28,o.y-.28],[p.x-.75,p.y-.75]]}}}}});

TEA.push({name:'The train is leaving',learn:'Whole orders',pic:'idli',goal:6,words:['chaaya','kaappi','dosha','iddali','vada','panchasaara','oru','n2','n3','venam','venda'],
  how:'The train stops for a moment. Fill the tray with exactly what each passenger orders, check the sugar, then hand it over.',
  make(G){
    const it=['chaaya','kaappi','dosha','iddali','vada'],pw=['raju','teacher','appooppan','chechi','chettan','amma','ammini'];let or=null,tray=[],sug=false,off=9,busy=1,left=1;const num=n=>n===1?'oru':'n'+n;
    const ask=()=>{const dr=pickOne(['chaaya','kaappi']),n=G.n,fo=pickOne(['dosha','iddali','vada']);const a={[dr]:1+Math.floor(rnd(n<1?1:3))};if(n>0)a[fo]=1+Math.floor(rnd(n<3?2:3));or={a,s:Math.random()<.5};tray=[];sug=!or.s&&Math.random()<.5;left=1;busy=0;tog();const L=Object.entries(a);
      G.say({ml:L.map(([k,v])=>W[num(v)][0]+' '+W[k][0]).join(', ')+` വേണം. പഞ്ചസാര ${or.s?'വേണം':'വേണ്ട'}.`,ro:L.map(([k,v])=>W[num(v)][1]+' '+W[k][1]).join(', ')+` venam. Panchasaara ${or.s?'venam':'venda'}.`,en:L.map(([k,v])=>v+' '+W[k][2]).join(', ')+(or.s?', with sugar':', no sugar')})};
    const tog=()=>{const b=G.btns[5];if(b){b.classList.toggle('on',sug);b.lastChild.textContent=sug?'Sugar: yes':'Sugar: no'}};
    const cnt=k=>tray.filter(x=>x===k).length;
    const move=()=>{busy=1;const f=off;S.noise(.5,.12,300);G.tween(1.3,k=>off=lerp(f,f-3,k*k*(3-2*k)),ask)};
    const give=()=>{if(busy||G.over)return;for(const k of it){const w=or.a[k]||0,h=cnt(k);if(h!==w){const n=word(num(w||1));return G.bad(w?`${n.ro} ${word(k).ro} is ${w} ${word(k).en}. You have ${h}.`:`Nobody asked for ${word(k).ro}, ${word(k).en}`)}}if(sug!==or.s)return G.bad(`Panchasaara ${or.s?'venam':'venda'}: ${or.s?'with':'no'} sugar`);
      for(const k in or.a){G.learn(k);G.learn(num(or.a[k]))}G.learn(or.s?'venam':'venda');busy=1;G.good([3.4,2.6,1.4],'panchasaara',{text:'Kollaam!'});if(!G.over)G.after(1,()=>{tray=[];move()})};
    return{bounds:[0,.2,7,6.6],h:2.6,bg:G2BG,start(){G.buttons(it.map(k=>({pic:W[k][3],w:k,picOnly:1,size:44,on:()=>{if(busy)return;if(tray.length>9)return;tray.push(k);S.pop()}})).concat({pic:'sugar',size:30,t:'Sugar: no',on:()=>{sug=!sug;tog();S.tap()}},{t:'Empty tray',on:()=>{tray=[];S.slide()}},{t:'Hand it over',cls:'hot',k:['8',' '],on:give}),'four');G.say({ml:'',ro:'',en:'Here comes the train'},{en:'Here comes the train'});move()},
      ground(){E.patches('#dcae6c');E.patches('#eecb94',.14,8);E.scatter([-99,-3,99,9],(x,y,h)=>{if(y<0&&h<.12)palm(x+.5,y+.5,1.05,1);else if(h<.2)bush(x+.5,y+.5,.85,'#5f9e44',h<.16?'#ff8a1f':0);else if(h<.3)grass(x+.5,y+.5,'#7c9a3a')});const[a,,b]=E.visible(),l=[],m=[],r=[];for(let x=a;x<=b;x++){for(let y=2;y<7;y++)((x+y)%2?l:m).push([x,y]);for(let y=-2;y<2;y++)r.push([x,y])}tiles(r,'#9a8a80');tiles(l.concat(m),'#c9b8a4',10);tiles(m,'#d6c7b4');c.strokeStyle='#ffc91f';c.lineWidth=5;c.beginPath();c.moveTo(...P(a,2.25));c.lineTo(...P(b,2.25));c.stroke()},
      draw(){const[a,,b]=E.visible();E.add(-6,()=>{for(let i=-2;i<9;i++){const x0=off-9+i*9-0;if(x0>b+2||x0+8.8<a-2)continue;box(x0+.1,-1.2,.15,8.7,2.6,.2,'#3a3540');box(x0,-1.3,.35,8.9,2.8,.75,'#1f6f9a');box(x0,-1.3,1.1,8.9,2.8,.12,'#ffc91f');box(x0,-1.3,1.22,8.9,2.8,1.05,'#2b86b8');box(x0,-1.3,2.27,8.9,2.8,.16,'#e6e0d4','#f2ede2');
          for(let k=0;k<3;k++){const wx=x0+.55+k*3,f=(u,z,w,h,q)=>poly(q,P(u,1.5,z),P(u+w,1.5,z),P(u+w,1.5,z+h),P(u,1.5,z+h));f(wx,1.28,1.8,.9,'#17354a');const n=((i*3+k)%7+7)%7,p=P(wx+.9,1.5,1.28);c.save();c.beginPath();const q=[P(wx+.06,1.5,1.3),P(wx+1.74,1.5,1.3),P(wx+1.74,1.5,2.14),P(wx+.06,1.5,2.14)];q.forEach(v=>c.lineTo(...v));c.closePath();c.clip();c.translate(p[0],p[1]+30);c.scale(.68,.68);person(PEOPLE[pw[n]],{mood:'happy'});c.restore();f(wx,1.28,1.8,.05,'#ffe9bd');
            for(const u of[.35,2.45]){const w=P(x0+k*3+u+.1,1.4,.16);ell(w[0],w[1],9,13,'#2a2530');ell(w[0]+1,w[1],5,8,'#7a7482')}}}});
        drawP('ammu',2.3,5.2,{arms:busy&&tray.length},78);table(3,3.1,2.6,2.2,.7);const n=tray.length;E.add(8.4,()=>{const p=P(4.3,4.2,.72);ell(p[0],p[1]+3,64,30,'#8a94a0');ell(p[0],p[1],64,30,'#dfe6ea');ell(p[0],p[1],54,24,'#c5ced6')});tray.forEach((k,i)=>{const r=i<5?0:1,o=(i%5-2)*.5;thing(W[k][3],4.05+o+r*.45,3.95-o+r*.45,.72,38,{b:.5+i*.01})});if(sug)thing('sugar',5.55,3.3,.7,34,{b:.9});palm(-1.2,7.6);},
      update(dt){if(!busy&&!G.over){left-=dt/45;if(left<=0){left=1;G.bad('The guard blows his whistle! Quick!')}}},
      aim(){if(busy||G.over)return null;for(const k of it){const w=or.a[k]||0,h=cnt(k);if(h>w)return{b:6};if(h<w)return{b:it.indexOf(k)}}return sug!==or.s?{b:5}:{b:7}}}}});

GAMES.push({id:'teashop',name:'The tea shop',tag:'Ten quick jobs in a roadside chaaya kada, from the long pour to the train rush.',root:262,levels:TEA,scene(){
  E.fit([-.2,-.2,7,7],2.6);E.begin(G2BG);room(7,7);table(1.2,1.5,4,2.4,.95);thing('tea',2,2.2,.95,46,{b:2.08});thing('vada',3.2,2.2,.95,46,{b:0.91});thing('banana',4.4,2.1,.95,46,{b:-0.17});thing('coffee',2.4,3.3,.95,46,{b:0.61});thing('dosa',4,3.3,.95,56,{b:-0.95});drawP('ammini',2.2,.8,{arms:Math.sin(E.t)>.7},90);drawP('raju',5.9,3.4,{flip:true},90);drawP('appooppan',3,5.6,{},84);drawP('chechi',5.2,5.5,{flip:true},86);palm(8.2,1.4,1.1)}});
