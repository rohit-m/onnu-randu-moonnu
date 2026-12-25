// Ammu's Chaayakkada: run the tea shop. One village, ten days, orders in Malayalam.
'use strict';
Object.assign(W,{
  teaS:['പഞ്ചസാര ഇട്ട ചായ','panchasaara itta chaaya','tea with sugar in it','teas'],limew:['നാരങ്ങാവെള്ളം','naarangaavellam','lime water','limewater'],
  nalla:['നല്ല ചായ!','nalla chaaya!','good tea!'],adipoli:['അടിപൊളി!','adipoli!','brilliant!'],vegam:['വേഗം!','vegam!','quickly!'],ithalla:['ഇതല്ല','ithalla','not this one'],leaving:['ഞാൻ പോകുന്നു','njaan pokunnu','I\'m leaving'],
  opened:['കട തുറന്നു','kada thurannu','the shop is open'],closed:['കട അടച്ചു','kada adachu','the shop is closed'],nomilk:['പാൽ തീർന്നു','paal theernnu','the milk has run out'],nowater:['വെള്ളം തീർന്നു','vellam theernnu','the water has run out'],
  nobanana:['പഴം തീർന്നു','pazham theernnu','the bananas have run out'],nolime:['നാരങ്ങ തീർന്നു','naaranga theernnu','the limes have run out'],train:['ട്രെയിൻ വന്നു','train vannu','the train has come'],
  ariyaamo:['മലയാളം അറിയാമോ?','malayaalam ariyaamo?','do you know Malayalam?'],kurachuari:['കുറച്ച് അറിയാം','kurachu ariyaam','I know a little'],evidepo:['എവിടെ പോകുന്നു?','evide pokunnu?','where are you going?'],
  ethraroopa:['ഇത് എത്ര രൂപ?','ithu ethra roopa?','how much is this?'],pathuroopa:['പത്ത് രൂപ','pathu roopa','ten rupees'],naalevarumo:['നാളെ വരുമോ?','naale varumo?','will you come tomorrow?'],varaam:['വരാം','varaam','I\'ll come'],
  ishtamaano:['ചായ ഇഷ്ടമാണോ?','chaaya ishtamaano?','do you like tea?'],atheishtam:['അതെ, ഇഷ്ടമാണ്','athe, ishtamaanu','yes, I like it'],
});
const MENU={chaaya:{p:10},kaappi:{p:12},pazham:{p:6},vada:{p:8},vellam:{p:4},dosha:{p:25},limew:{p:16},teaS:{p:14},paayasam:{p:30}};
const FETCH={pail:'milk',kudam:'water',bunch:'banana',limes:'lime'},FPIC={pail:'pail',kudam:'kudam',bunch:'banana',limes:'lime'},CAP={milk:10,water:12,banana:8,lime:8};
const PLAIN=new Set(['vellam','limew','teaS','paayasam']); // no "oru" in front
const UPS=[
  {id:'tray',name:'Bigger tray',pic:'tray',cost:[80,220],d:['Carry 3 things at once','Carry 4 things at once']},
  {id:'shoes',name:'Running shoes',pic:'shoes',cost:[70,200],d:['Walk faster','Walk faster still']},
  {id:'tea',name:'Second samovar',pic:'tea',cost:[120],d:['Brew two teas at once']},
  {id:'coffee',name:'Second coffee filter',pic:'coffee',cost:[150],d:['Two coffees at once'],day:2},
  {id:'pan',name:'Second dosa pan',pic:'dosa',cost:[180],d:['Two dosas at once'],day:4},
  {id:'fan',name:'Fan for the customers',pic:'fan',cost:[140,300],d:['Customers wait longer','Customers wait longer still']},
  {id:'radio',name:'A radio',pic:'star',cost:[160],d:['Happier customers, bigger tips']},
  {id:'helper',name:'Train the elephant',pic:'elephant',cost:[260],d:['She fetches milk and water for you'],day:3}];
// things that make the shop yours: each one is there to see and earns 6% more in tips
const DECOR=[
  {id:'pots',name:'Marigold pots',pic:'w:w_d_pot',cost:60,d:'Flowers around the shop'},
  {id:'pook',name:'Pookkalam',pic:'w:w_d_pookkalam',cost:90,d:'A flower carpet to welcome people'},
  {id:'cat',name:'Shop cat',pic:'cat',cost:110,d:'Poocha. She does nothing, beautifully'},
  {id:'garland',name:'Flower garlands',pic:'w:w_d_garx',cost:150,d:'Marigolds along the walls'},
  {id:'lights',name:'String lights',pic:'lamp',cost:180,d:'Coloured lights along the walls'},
  {id:'parrot',name:'Talking parrot',pic:'w:w_d_parrot',cost:240,d:'She repeats orders and says what they mean'},
  {id:'paint',name:'Paint and new tiles',pic:'w:w_room8b',cost:400,d:'Pink walls and patterned floor tiles'}];
const roomArt=()=>lvl('paint')?'w_room8b':'w_room8',charm=()=>DECOR.filter(d=>lvl(d.id)).length;
const LIGHT=['#ff6a5a','#ffe36a','#6ad8ff','#8cf08a','#ff9ae0'];
function wallDecor(X,Y){ // drawn straight onto the walls of the 8 x 8 room at X,Y
  if(lvl('garland'))for(let i=0;i<5;i++){now('w_d_garx',X+.8+i*1.6,Y+.1,2.5);now('w_d_gary',X+.1,Y+.8+i*1.6,2.5)}
  if(lvl('lights'))for(const s of[0,1])for(let i=0;i<5;i++){const at=t=>{const u=(i+t)*1.6,z=2.72-Math.sin(t*Math.PI)*.16;return s?P(X+.12,Y+u,z):P(X+u,Y+.12,z)};c.strokeStyle='#2a2030';c.lineWidth=1.2;c.beginPath();for(let t=0;t<=1.01;t+=.125){const p=at(t);t?c.lineTo(...p):c.moveTo(...p)}c.stroke();
    for(let k=0;k<4;k++){const p=at((k+.5)/4),n=i*4+k+s*3,on=.55+.45*Math.sin(E.t*3+n*2.1);c.globalAlpha=.32*on;c.fillStyle=LIGHT[n%5];c.beginPath();c.arc(p[0],p[1]+3,8,0,TAU);c.fill();c.globalAlpha=.6+.4*on;c.beginPath();c.arc(p[0],p[1]+3,3.1,0,TAU);c.fill();c.globalAlpha=1}}}
const K=()=>SV.kada||(SV.kada={money:0,up:{}}),lvl=u=>K().up[u]||0;

/* ---------- the village ---------- */
const VW=30,VH=30,SX=12,SY=8; // shop floor is 8 x 8 from here
const solid=new Uint8Array(VW*VH),cellAt=(x,y)=>y*VW+x,isSolid=(x,y)=>x<0||y<2||x>=VW||y>=28||solid[cellAt(x,y)]===1;
const fillSolid=(x0,y0,x1,y1)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)solid[cellAt(x,y)]=1};
const DECO=[],put=(x,y,f,block)=>{DECO.push({x,y,f});if(block)solid[cellAt(Math.floor(x),Math.floor(y))]=1};
const HOUSES=[{id:'ammoomma',w:'to_ammoomma',x:4,y:24,who:'ammoomma'},{id:'school',w:'skoolilekku',x:12,y:24.4,who:'mash'},{id:'temple',w:'ambalathilekku',x:20.5,y:25,who:'appooppan'}];
{ // walls and the hidden strip behind them
  fillSolid(8,5,19,7);fillSolid(10,5,11,15);
  // west: cowshed; east: garden
  put(5.5,9,()=>prop('w_k_shed',5.5,9,{b:.6}));fillSolid(4,8,6,9);
  for(const[x,y]of[[25.5,8.5],[27.5,10.5],[25.5,12.5]])put(x,y,()=>prop('w_k_plant',x,y),1);
  put(28.5,13.5,()=>prop('w_k_lime',28.5,13.5),1);put(23.5,10.5,()=>prop('w_k_well',23.5,10.5),1);
  put(2.6,22.6,()=>hut(2.6,22.6,2.4,2));fillSolid(2,22,4,24);
  put(12,24.4,()=>{cast('w_hut0',11,23.4,.8);E.bill(()=>draw('school'),12,24.6,0,190,{shadow:0,fix:1})});fillSolid(11,23,12,24);
  put(20.5,25,()=>prop('w_temple',20.5,25,{s:.8}));fillSolid(19,23,21,26);
  put(27,24.5,()=>{cast('w_hut0',26,23.5,.8);E.bill(()=>draw('shop'),27,24.6,0,180,{shadow:0,fix:1})});fillSolid(26,23,27,24);
  put(10.6,17.4,()=>prop('w_k_sign',10.6,17.4),1);
  const cells=[[1.5,4.5],[8.5,2.5],[2.5,14.5],[1.5,11.5],[28.5,16.5],[29.5,6.5],[23.5,6.5],[7.5,26.5],[16,27.5],[24.5,27.4],[0.5,18.5],[8.5,23.5],[29.5,21.5]];
  cells.forEach(([x,y],i)=>put(x,y,i%5===2?()=>tree(x,y,1):()=>palm(x,y,.95+hash(i,3)*.15),1));
  for(let i=0;i<46;i++){const x=Math.floor(hash(i,11)*30),y=3+Math.floor(hash(i,12)*24);const inShop=x>=10&&x<24&&y>=5&&y<19,road=y>=19&&y<22,plat=y<5;if(inShop||road||plat||solid[cellAt(x,y)])continue;const q=hash(i,13);put(x+.5,y+.5,q<.3?()=>bush(x+.5,y+.5,.8,'#3f9a48',q<.12?'#ff8fb4':q<.2?'#ffe14d':0):()=>grass(x+.5,y+.5),q<.3)}
  for(let x=9;x<19;x+=1.6)put(x,6.4,()=>bush(x,6.4,.95));for(const y of[7.5,9.5,11.5])put(9.9,y,()=>bush(9.9,y,.9,'#3f9a48','#ff8fb4'));
}
const behind=(x,y)=>(x<SX&&y<SY+8&&x+y<30)||(y<SY&&x<20);
function gridPath(sx,sy,tx,ty,near=false){ // A* over the village squares, eight ways; ends next to the target when it is solid
  let a=Math.floor(sx),b=Math.floor(sy);const gx=Math.floor(tx),gy=Math.floor(ty);if(isSolid(a,b)){let bd=99;for(let x=a-2;x<=a+2;x++)for(let y=b-2;y<=b+2;y++)if(!isSolid(x,y)){const d=dist(x+.5,y+.5,sx,sy);if(d<bd){bd=d;[a,b]=[x,y]}}}
  const s=cellAt(a,b),from=new Int32Array(VW*VH).fill(-1),cost=new Float32Array(VW*VH).fill(1e9),open=[[0,s]];cost[s]=0;let best=s,bh=1e9;
  while(open.length){let m=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[m][0])m=i;const[,u]=open.splice(m,1)[0],x=u%VW,y=u/VW|0,h=dist(x+.5,y+.5,tx,ty);if(h<bh-.01){bh=h;best=u}if((x===gx&&y===gy)||(near&&h<1.15))break;if(from[u]===-2)continue;
    for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(isSolid(X,Y)||(dx&&dy&&(isSolid(X,y)||isSolid(x,Y))))continue;const v=cellAt(X,Y),q=cost[u]+(dx&&dy?1.41:1);if(q<cost[v]-.001){cost[v]=q;from[v]=u;open.push([q+dist(X+.5,Y+.5,tx,ty),v])}}}
  const p=[];for(let u=best;u!==s&&u>=0;u=from[u])p.unshift([u%VW+.5,(u/VW|0)+.5]);return p}
// can someone walk straight from a to b without brushing against anything?
const clear=(ax,ay,bx,by,r=.3)=>{const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,nx=-dy/l*r,ny=dx/l*r,n=Math.ceil(l/.12);for(let i=0;i<=n;i++){const x=ax+dx*i/n,y=ay+dy*i/n;if(isSolid(Math.floor(x),Math.floor(y))||isSolid(Math.floor(x+nx),Math.floor(y+ny))||isSolid(Math.floor(x-nx),Math.floor(y-ny)))return false}return true};
// A* gives a zigzag of squares; pull it tight like a string so people walk in straight lines and only turn at corners
function route(sx,sy,tx,ty,near=false){const p=gridPath(sx,sy,tx,ty,near),gx=Math.floor(tx),gy=Math.floor(ty),e=p[p.length-1];
  if(!near&&!isSolid(gx,gy)&&(e?Math.floor(e[0])===gx&&Math.floor(e[1])===gy:Math.floor(sx)===gx&&Math.floor(sy)===gy)){const q=[gx+clamp(tx-gx,.2,.8),gy+clamp(ty-gy,.2,.8)];if(e)p[p.length-1]=q;else p.push(q)}
  const out=[];let a=[sx,sy],i=0;while(i<p.length){let j=p.length-1;while(j>i&&!clear(...a,...p[j]))j--;out.push(p[j]);a=p[j];i=j+1}return out}
// move along a path; spare distance carries on round the corner, and the legs turn over with the ground covered
const stepPath=(q,d)=>{let m=0;while(d>1e-6&&q.path.length){const[a,b]=q.path[0],dx=a-q.x,dy=b-q.y,l=Math.hypot(dx,dy);if(l<=d){q.x=a;q.y=b;q.path.shift();d-=l;m+=l}else{q.x+=dx/l*d;q.y+=dy/l*d;m+=d;d=0}}if(q.ph!==undefined)q.ph+=m*GAIT;return m};
const TABLES=[{x:15,y:14},{x:18,y:14},{x:22,y:14},{x:16,y:18},{x:20,y:18}];
const SEATS=TABLES.flatMap((t,i)=>[{x:t.x-.5,y:t.y+.5,tx:t.x+.5,ty:t.y+.5,i},{x:t.x+.5,y:t.y-.5,tx:t.x+.5,ty:t.y+.5,i}]);
const BUILTIN=solid.slice(); // furniture is added per day

/* ---------- ten days ---------- */
const DAYS_=[
  {name:'Opening day',learn:'Tea and bananas',pic:'tea',items:['chaaya','pazham'],tb:2,len:75,gap:9,who:'ammoomma',words:['chaaya','pazham','oru','nanni'],story:'Grandmother has handed you the keys to her tea shop. Serve people before they get fed up, and save enough to bring the festival procession past your door in ten days.'},
  {name:'Coffee, please',learn:'Coffee, snacks and how many',pic:'coffee',items:['chaaya','pazham','kaappi','vada'],tb:2,len:90,gap:9,multi:1,who:'raju',words:['kaappi','vada','n2','adipoli'],story:'Word is getting round. Some people now want two of something, or two different things.'},
  {name:'The milk has run out',learn:'Fetching milk, water and fruit',pic:'pail',items:['chaaya','pazham','kaappi','vada','vellam'],tb:3,len:110,gap:10.5,multi:1,stock:1,who:'amma',words:['paal','vellam','nomilk','nowater'],story:'Supplies don\'t refill themselves. Milk comes from the cow, water from the well, and bananas from the garden.'},
  {name:'Dosa day',learn:'Cooking dosa',pic:'dosa',items:['chaaya','pazham','kaappi','vada','vellam','dosha'],tb:3,len:120,gap:9.5,multi:1,stock:1,who:'chettan',words:['dosha','ozhikkoo','marikkoo','edukkoo'],story:'You have a dosa pan! Pour, flip, then take it off before it burns. Dosas pay well.'},
  {name:'Monsoon',learn:'Rain and cold',pic:'rain',items:['chaaya','kaappi','vada','vellam','dosha'],hot:1,tb:3,len:120,gap:8.5,multi:1,stock:1,rain:1,who:'farmer',words:['mazha','thanukkunnu','vegam','n3'],story:'The rains are here and the roof leaks. Everyone wants something hot. Puddles slow you down, so mop them up.'},
  {name:'Home delivery',learn:'Delivering to people and places',pic:'tiffin',items:['chaaya','pazham','kaappi','vada','vellam','dosha'],tb:4,len:135,gap:10,multi:1,stock:1,deliver:1,who:'chechi',words:['to_ammoomma','skoolilekku','ambalathilekku','pokaam'],story:'People across the road want food brought to them. Grandmother, the school and the temple are all on your round.'},
  {name:'Monkey business',learn:'Lime water and a thief',pic:'monkey',items:['chaaya','pazham','kaappi','vada','limew','dosha'],tb:4,len:135,gap:9.5,multi:1,stock:1,deliver:1,monkey:1,who:'unni',words:['kurangan','limew','naaranga','nobanana'],story:'Someone has been stealing bananas. Chase the monkey off before he clears the stand. Lime water is new on the menu.'},
  {name:'School rush',learn:'With sugar',pic:'sugar',items:['chaaya','teaS','pazham','kaappi','vada','limew','dosha'],tb:5,len:140,gap:11,multi:2,stock:1,deliver:1,monkey:1,rush:1,who:'minu',words:['panchasaara','teaS','venam','leaving'],story:'The whole school wants a snack, and some people want sugar in their tea. Stir it in at the sugar jar before you serve.'},
  {name:'The express',learn:'Serving the train',pic:'run',items:['chaaya','pazham','kaappi','vada','limew','dosha','teaS'],tb:5,len:150,gap:13,multi:2,stock:1,deliver:1,train:1,who:'mash',words:['train','roopa','vegam','pinnekaanaam'],story:'The express now stops behind the shop. Run to the platform and serve the windows before it pulls out. Passengers pay double.'},
  {name:'Festival night',learn:'Everything at once',pic:'lamp',items:['chaaya','pazham','kaappi','vada','limew','dosha','teaS','paayasam'],tb:5,len:165,gap:10,multi:2,stock:1,deliver:1,monkey:1,train:1,night:1,who:'appooppan',words:['paayasam','santhosham','adipoli','closed'],story:'The procession is coming past your shop. The payasam is hot, the lamps are lit and the whole village is hungry.'},
  {name:'Open all hours',learn:'How long can you last?',pic:'star',items:['chaaya','pazham','kaappi','vada','limew','dosha','teaS','vellam'],tb:5,len:1e9,endless:1,gap:13,multi:2,stock:1,deliver:1,monkey:1,train:1,who:'raju',words:['nalla','pinnekaanaam','ishtamaano','atheishtam'],story:'No closing time. It starts gently and gets busier and busier. The day ends when five customers have left hungry.'}];
const GOALS=[[40,70,105],[70,140,210],[60,120,180],[100,190,300],[150,280,430],[150,280,430],[180,340,520],[220,430,700],[240,450,720],[300,600,950],[400,900,1600]];
const CHATS=[['sukhamaano','sukhamaanu'],['perentha','entepru'],['ariyaamo','kurachuari'],['ethraroopa','pathuroopa'],['naalevarumo','varaam'],['ishtamaano','atheishtam'],['evidepo','kadayilekku'],['sukhamaano','sukhamaanu'],['naalevarumo','varaam'],['ariyaamo','kurachuari'],['ishtamaano','atheishtam']];
let people=0;
const FOLK=['raju','teacher','chettan','potter','chechi','achan','amma','farmer','nurse','mash','ammini'];

function makeDay(G,di){
  const D=DAYS_[di],day=di+1;solid.set(BUILTIN);for(const k in trail)delete trail[k];
  const cap=2+lvl('tray'),speed=3.9+lvl('shoes')*.75,wait=(1+lvl('fan')*.28),tips=(lvl('radio')?1.5:1)*(1+charm()*.06),room8=roomArt();let streak=0,auto=null,autoT=6,parrot={t:9,say:null,sayT:0,x:20.6,y:12.9},heard=null;const hens=[0,1,2].map(i=>({x:5+i*1.4,y:14.5+i%2,tx:5+i,ty:15,t:i}));
  const me={x:16.5,y:12.5,path:[],ph:0,v:0,idle:9,look:null},hand=[],stock=D.stock?{...CAP,milk:di===2?4:8}:{milk:99,water:99,banana:99,lime:8},cust=[],puddles=[],ST=[];
  let earn=0,clock=0,task=null,busyT=0,busyMax=1,busyFn=null,spawnT=.6,nTick=0,closing=false,monkey=null,mkT=26,dlT=18,puT=9,chat=null,trainT=14,train=null,served=0,lost=0,helper=null,follow=0,reveal=0,dirty=true,rushT=38,chatDone=false,dragT=0,firstAim=di===0?22:0;
  if(D.endless){mkT=80;dlT=50;trainT=110}
  G.goal=1e9;G.hintT=0;let busyWith=null;
  /* stations */
  const add=(o)=>{ST.push(Object.assign({st:0,t:0,z:.9},o));if(o.block!==0)solid[cellAt(Math.floor(o.x),Math.floor(o.y))]=1;return o};
  const has=i=>D.items.includes(i);
  add({k:'make',item:'chaaya',x:14.5,y:8.7,m:'w_k_tea',time:2.6,need:['milk','water'],tag:'chaaya',z:1.5});if(lvl('tea'))add({k:'make',item:'chaaya',x:15.8,y:8.7,m:'w_k_tea',time:2.6,need:['milk','water'],z:1.5});
  if(has('kaappi')){add({k:'make',item:'kaappi',x:17.2,y:8.7,m:'w_k_coffee',time:3.6,need:['milk'],tag:'kaappi',z:1.5});if(lvl('coffee'))add({k:'make',item:'kaappi',x:18.5,y:8.7,m:'w_k_coffee',time:3.6,need:['milk'],z:1.5})}
  if(has('limew'))add({k:'make',item:'limew',x:19.5,y:10.4,m:'w_stump',top:'lime',time:2.2,need:['lime','water'],store:'limes',tag:'limew',z:1});
  if(has('teaS'))add({k:'sugar',x:12.9,y:8.8,m:'w_stump',top:'sugar',tag:'panchasaara',z:1});
  if(has('dosha')){add({k:'pan',x:12.9,y:10.6,m:'w_stove',tag:'dosha',z:.7});if(lvl('pan'))add({k:'pan',x:12.9,y:12.2,m:'w_stove',z:.7})}
  if(D.stock){add({k:'store',store:'pail',x:12.8,y:15.3,m:'w_k_milk',tag:'paal',z:.95});add({k:'inst',item:'vellam',store:'kudam',res:'water',x:12.8,y:13.7,m:'w_k_water',tag:'vellam',z:.95})}
  if(has('paayasam'))add({k:'inst',item:'paayasam',x:14.4,y:11.4,m:'w_k_uruli',tag:'paayasam',z:.8});
  solid[cellAt(16,11)]=solid[cellAt(17,11)]=1;add({k:'inst',item:'pazham',store:'bunch',res:'banana',x:16.45,y:11.5,tag:'pazham',z:.85,top2:'banana'});if(has('vada'))add({k:'inst',item:'vada',x:17.6,y:11.5,tag:'vada',z:.85,top2:'vada'});
  add({k:'bin',x:19.5,y:12.3,m:'w_sbasket',z:.5});if(lvl('parrot'))add({k:'parrot',x:20.6,y:12.9,z:1.3});
  if(D.stock){add({k:'src',give:'pail',x:6.6,y:11.6,m:0,tag:'pashu',z:.8,time:1.1});add({k:'src',give:'kudam',x:23.5,y:10.5,tag:'vellam',z:1.2,time:1});add({k:'src',give:'bunch',x:25.5,y:12.5,tag:'pazham',z:1.1,time:.8});if(has('limew'))add({k:'src',give:'limes',x:28.5,y:13.5,tag:'naaranga',z:1.3,time:.8})}
  const tables=TABLES.slice(0,D.tb);tables.forEach(t=>solid[cellAt(t.x,t.y)]=1);const seats=SEATS.filter(s=>s.i<D.tb).map(s=>({...s,used:0}));
  if(D.deliver)HOUSES.forEach(h=>ST.push({k:'house',h,x:h.x,y:h.y-(h.id==='ammoomma'?1:0),z:1.1,tag:h.w}));

  /* orders */
  const units=c=>c.order.filter(o=>!o.done),knows=id=>(SV.words[id]||0)>=3;
  const newOrder=(max=D.multi?D.multi+1:1)=>{if(D.endless)max=Math.min(max,clock<40?1:clock<120?2:3);const pool=D.hot&&Math.random()<.6?['chaaya','kaappi','dosha']:D.items,n=1+Math.floor(rnd(max)),ids=[];const kinds=n>1&&Math.random()<.55?2:1,a=shuffle(pool).slice(0,kinds);for(let i=0;i<n;i++)ids.push(a[i%kinds]);return ids.sort().map(id=>({id,done:0}))};
  const lines=c=>{const m={};for(const o of units(c))m[o.id]=(m[o.id]||0)+1;return Object.entries(m).map(([id,n])=>{const q=n>1?word('n'+n):PLAIN.has(id)?null:word('oru'),w=word(id);return{id,n,ro:(q?q.ro+' ':'')+w.ro,ml:(q?q.ml+' ':'')+w.ml,en:(n>1?n+' × ':'')+w.en,pic:w.pic,show:!knows(id)||reveal>0||c.pat<.4||(n>1&&!knows('n'+n))}})};
  const speak=c=>{const l=lines(c);heard=l[0];parrot.t=Math.min(parrot.t,3.5);Speech.say(l.map(x=>x.ml).join(', ')+' വേണം')};
  const patience=(c)=>(c.kid?1.15:1)*(34+c.order.length*7+(c.order.some(o=>o.id==='dosha')?10:0))*wait*(day<3?1.25:1);
  const enter=(o={})=>{const s=pickOne(seats.filter(s=>!s.used));if(!s)return false;s.used=1;const left=Math.random()<.5,c={id:o.id||pickOne(FOLK),x:left?-.5:29.5,y:20.5,seat:s,st:'in',order:o.order||newOrder(o.max),pat:1,kid:o.kid,ph:0,say:null,sayT:0};c.path=route(left?0:29,20.5,s.x,s.y);cust.push(c);return true};
  const talk=(c,id,t=2)=>{c.say=word(id);c.sayT=t};
  const pay=(c,k=1)=>{streak=c.pat>.45?streak+1:0;const base=c.order.reduce((a,o)=>a+MENU[o.id].p,0)*k|0,tip=Math.round(base*.5*c.pat*tips),run=Math.min(8,Math.max(0,streak-2)),v=base+tip+run;if(run)E.floater(`${streak} in a row!`,c.x,c.y,2.7,'#8cf08a');if(streak===5||streak===10||streak===20){G.toast(`Adipoli! ${streak} happy customers in a row.`,2.6);S.win()}earn+=v;served++;money();S.tone(1300,0,.16,.12,'sine');S.tone(1750,.07,.2,.1,'sine');const n=W['n'+v];E.floater('+₹'+v+(n?'  '+n[1]+' roopa':''),c.x,c.y,2,'#ffe36a');E.burst(c.x,c.y,1,['#ffd23c','#fff'],10)};
  const give=c=>{const got=[];for(const o of units(c)){const i=hand.indexOf(o.id);if(i>=0){hand.splice(i,1);o.done=1;got.push(o.id)}}
    if(!got.length){if(hand.some(h=>MENU[h])){talk(c,'ithalla');S.bad();c.pat=Math.max(.05,c.pat-.08);const l=lines(c)[0];G.toast(`${l.ro} is ${l.en}`,3)}else{speak(c);S.tap();const l=lines(c);G.toast(l.map(x=>`${x.ro}: ${x.en}`).join(', '),2.6)}return}
    got.forEach(id=>{G.learn(id);if(!PLAIN.has(id))G.learn('oru')});const m={};c.order.forEach(o=>m[o.id]=(m[o.id]||0)+1);for(const k in m)if(m[k]>1&&got.includes(k))G.learn('n'+m[k]);S.pop();dirty=true;E.burst(c.x,c.y,1.2,['#ffd23c','#f45a93','#fff'],9);
    if(!units(c).length){c.st=c.win!==undefined||c.home?'done':'eat';c.t=c.st==='eat'?3.4:.1;talk(c,c.pat>.6?pickOne(['nanni','adipoli',...(got.includes('chaaya')?['nalla']:[])]):'nanni',2.4);G.learn('nanni')}else c.pat=Math.min(1,c.pat+.18)};
  const leaveSeat=c=>{c.seat.used=0;c.st='out';c.tik=null;const l=Math.random()<.5;c.path=route(c.x,c.y,l?0:29,20.5);dirty=true};
  const room=()=>hand.length<cap;const full=()=>{G.toast('Your hands are full. Serve something or use the basket.');S.bad()};
  const OUT={milk:'nomilk',water:'nowater',banana:'nobanana',lime:'nolime'},WHERE={milk:'the cow, left of the shop',water:'the well, right of the shop',banana:'the banana plants on the right',lime:'the lime tree on the far right'};
  const short=r=>{const w=word(OUT[r]);G.toast(`${w.ro}: ${w.en}. Fetch more from ${WHERE[r]}.`,4);Speech.say(w.ml);S.bad();G.learn(OUT[r])};
  const refill=s=>{const i=hand.indexOf(s.store);if(i<0)return false;const r=FETCH[s.store];hand.splice(i,1);stock[r]=CAP[r];S.splash();E.floater('Full again',s.x,s.y,1.6);dirty=true;return true};
  const doing=(t,f)=>{busyT=busyMax=t;busyFn=f};
  const use=s=>{ // Ammu has reached it
    if(s.cust)return give(s.cust);
    if(s.k==='make'){if(s.store&&refill(s))return;if(s.st===2){if(!room())return full();hand.push(s.item);s.st=0;S.pop();dirty=true;return}if(s.st===1)return;const no=s.need.find(r=>stock[r]<=0);if(no)return short(no);s.need.forEach(r=>stock[r]--);s.st=1;s.t=s.time;S.noise(.3,.12,900);return}
    if(s.k==='inst'){if(s.store&&refill(s))return;if(!has(s.item))return;if(!room())return full();if(s.res&&stock[s.res]<=0)return short(s.res);if(s.res)stock[s.res]--;hand.push(s.item);S.pop();dirty=true;return}
    if(s.k==='store'){if(!refill(s))G.toast(stock.milk>0?`${stock.milk} cups of milk left (paal)`:'Fetch paal, milk, from the cow');return}
    if(s.k==='sugar'){const i=hand.indexOf('chaaya');if(i<0)return G.toast('Bring a tea here to add panchasaara, sugar');hand[i]='teaS';S.tone(900,0,.1,.1);dirty=true;G.learn('panchasaara');E.floater('panchasaara',s.x,s.y,1.6);return}
    if(s.k==='parrot')return squawk(1);
    if(s.k==='bin'){if(hand.length){hand.pop();S.slide();dirty=true}return}
    if(s.k==='src'){if(!room())return full();return doing(s.time,()=>{hand.push(s.give);S.pop();dirty=true;const w=word({pail:'paal',kudam:'vellam',bunch:'pazham',limes:'naaranga'}[s.give]);E.floater(w.ro,s.x,s.y,1.9);G.learn(w.id)})}
    if(s.k==='pan'){if(s.st===0){s.st=1;s.t=3;S.noise(.4,.18,3200);G.learn('ozhikkoo');return}if(s.st===2){s.st=3;s.t=2.6;s.f=1;G.tween(.45,k=>s.f=1-k);S.noise(.3,.15,3000);G.learn('marikkoo');return}if(s.st===4){if(!room())return full();hand.push('dosha');s.st=0;S.pop();dirty=true;G.learn('edukkoo');return}if(s.st===5){s.st=0;S.slide();E.burst(s.x,s.y,.9,'#4a4048',10)}return}
    if(s.k==='house'){const c=cust.find(c=>c.home===s.h);if(c)return give(c);return G.toast(`${word(s.h.w).ro}: ${word(s.h.w).en}. Nothing to deliver here yet.`)}
    if(s.pud)return doing(.7,()=>{const i=puddles.indexOf(s.pud);if(i>=0)puddles.splice(i,1);earn+=3;money();E.floater('+₹3',s.x,s.y,1);S.slide()});
    if(s.monk){if(monkey&&monkey.st!=='flee'){monkey.st='flee';earn+=10;money();S.tone(1200,0,.12,.15,'square',500);E.floater('kurangan! +₹10',monkey.x,monkey.y,1.5);G.learn('kurangan')}return}
    if(s.chat)return openChat()};
  const squawk=(tapped)=>{let w=heard;if(!w){const k=G.L.words.concat(D.items);w=word(pickOne(k))}parrot.say={ro:w.ro+'! '+w.ro+'!',en:w.en};parrot.sayT=3;parrot.t=rnd(13,20);[1500,1900,1300,1750].forEach((f,i)=>S.tone(f,i*.09,.07,.07,'square',f*.8));if(tapped)Speech.say(w.ml)};
  const reachOf=s=>s.k==='parrot'?4:s.monk?1.6:s.cust?1.75:s.k==='house'?2.6:s.k==='src'?2.1:1.75;
  const live=()=>[...ST,...cust.filter(c=>c.st==='wait'&&!c.home).map(c=>({cust:c,x:c.x,y:c.y,z:c.win!==undefined?1.5:.6,at:c.win!==undefined?[c.x,3.1]:0})),...puddles.map(p=>({pud:p,x:p.x,y:p.y,z:0})),...(monkey&&monkey.st!=='flee'?[{monk:1,x:monkey.x,y:monkey.y,z:.4}]:[]),...(chat?[{chat:1,x:chat.x,y:chat.y,z:.7}]:[])];
  const goto=s=>{if(busyT>0&&(s===busyWith||(s.pud&&busyWith&&s.pud===busyWith.pud)))return;task=s;busyT=0;const[tx,ty]=s.at||[s.x,s.y];me.path=dist(me.x,me.y,tx,ty)<reachOf(s)?[]:route(me.x,me.y,tx,ty,!s.at)};
  const pickAt=(sx,sy)=>{let h=null,bd=E.W<600||E.H<481?44:54; // the most useful thing near the finger wins
      for(const s of live()){if((s.k==='bin'&&!hand.length)||(s.k==='make'&&s.st===1)||(s.k==='sugar'&&!hand.includes('chaaya')))continue;const q=E.screen(s.x,s.y,(s.z||0)*(s.cust?1:.7)),f=s.cust?(units(s.cust).some(o=>hand.includes(o.id))?16:-20):(s.k==='make'&&s.st===2)||(s.k==='pan'&&s.st===4)?(room()?12:-20):s.k==='pan'&&s.st===2?12:s.k==='inst'&&!room()?-14:s.k==='bin'?-8:s.k==='parrot'?-18:0,d=Math.hypot(q[0]-sx,q[1]-sy)-f;if(d<bd){bd=d;h={s}}}
    const b=spoken.find(r=>r[4].order&&r[4].st==='wait'&&sx>r[0]&&sx<r[2]&&sy>r[1]&&sy<r[3]);const on=solids.some(k=>k[6]&&h&&h.s===k[6]&&sx>k[0]&&sx<k[2]&&sy>k[1]&&sy<k[3]);if(b&&!on&&!(h&&bd<14)){const q=b[4],s=q.home?ST.find(s=>s.h===q.home):live().find(s=>s.cust===q);if(s)return{s}}
    return h};
  /* the lesson: things happen one at a time and the clock never runs */
  const T=G.tut;let plan=T?T.plan.slice():[],step_=null,from=[me.x,me.y];if(T){clock=5;firstAim=0}
  const lessonStep=()=>{if(G.over)return;if(step_&&!step_.done())return;const s=plan.shift();if(!s){G.over=true;G.after(1.6,tutDone);return}const[k,...ids]=s,order=ids.map(id=>({id,done:0})),st={k};step_=st;
    if(k==='walk'){st.done=()=>dist(me.x,me.y,...from)>1.6}
    else if(k==='empty'){stock[ids[0]]=0;dirty=true;st.done=()=>true}
    else if(k==='cust'){enter({order});const q=cust[cust.length-1];q.x=16.5;q.y=20;q.path=route(q.x,q.y,q.seat.x,q.seat.y);st.q=q;st.done=()=>!['in','wait'].includes(q.st)}
    else if(k==='home'){const h=HOUSES[0],q={id:h.who,home:h,x:h.x,y:h.y,st:'wait',order,pat:1,max:75,said:1,sayT:0};cust.push(q);dirty=true;st.q=q;st.done=()=>q.st!=='wait'}
    else if(k==='puddle'){const p={x:15.5,y:12.5,k:1};puddles.push(p);st.done=()=>!puddles.includes(p)}
    else if(k==='monkey'){monkey={x:23.5,y:16.5,st:'come',vx:-1,path:route(23.5,16.5,18.5,12.6)};S.tone(900,0,.1,.14,'square',1300);st.done=()=>!monkey||monkey.st==='flee'}
    else if(k==='chat'){chat={id:D.who,x:16.5,y:20.5,ph:0,walk:1,t:1e9,path:route(16.5,20.5,14.5,17.5)};st.done=()=>!chat||chat.leave}
    else if(k==='train'){train={x:44,st:'in',t:0,order};st.done=()=>train&&train.st==='stop'&&!cust.some(q=>q.win!==undefined&&q.st==='wait')&&train.t>.5}};
  const coachSay=a=>{if(!step_)return null;const k=step_.k,q=step_.q||cust.find(q=>q.win!==undefined&&q.st==='wait');if(k==='walk')return matchMedia('(pointer:fine)').matches?'This is your tea shop. Click the floor and Ammu walks there. The arrow keys and space work too.':'This is your tea shop. Tap the floor and Ammu walks there.';if(k==='monkey'&&monkey)return'Kurangan! A monkey is coming for the bananas. Tap him to chase him off.';if(k==='puddle')return'The roof leaks in the monsoon. Tap a puddle to mop it up.';
    if(k==='chat')return !chat||chat.leave?'Good answer. That earns you a tip.':chat.open?`${Cap(word(CHATS[di][0]).ro)} means “${word(CHATS[di][0]).en}” Answer with ${word(CHATS[di][1]).ro}, “${word(CHATS[di][1]).en}”.`:'A yellow ! means someone wants to chat. A good answer earns a tip. Tap them.';
    if(k==='train'&&!q)return train&&train.st==='in'?'The train stops at the platform behind the shop. Here it comes.':null;if(!q)return null;if(q.st==='in')return'Here comes a customer. Wait for them to sit down.';if(q.st!=='wait'||!q.said)return null;
    const l=lines(q),what=l.map(x=>`${x.ro} is ${x.ro.startsWith('oru ')?'one ':''}${x.en}`).join(' and '),b=best(),where=q.home?`Grandmother's house`:q.win!==undefined?'the train window':'the customer';if(!b){const m=ST.find(s=>s.st===1||s.st===3);return m?m.k==='pan'?'It is cooking. The ring shows how long is left.':'It is brewing. The yellow ring shows how long is left.':null}
    if(b.k==='make')return b.st===2?`Ready! Tap it again to pick up the ${en(b.item)}.`:`${Cap(what)}. Tap the ${{chaaya:'tea samovar',kaappi:'coffee filter',limew:'limes'}[b.item]} to start making it.`;
    if(b.k==='inst')return`${Cap(what)}. ${ro(b.item)===l[0].ro||l.length>1?`Now tap the ${en(b.item)} to pick it up.`:'Tap it to pick it up.'}`;
    if(b.k==='pan')return b.st===0?`${Cap(what)}. Tap the dosa pan to pour the batter: ${ro('ozhikkoo')}.`:b.st===2?`${Cap(ro('marikkoo'))} means flip. Tap the pan now.`:b.st===4?`${Cap(ro('edukkoo'))} means take. Tap the pan to lift it off.`:'It burnt. Tap the pan to clear it, then start again.';
    if(b.k==='sugar')return'Panchasaara is sugar. Tap the sugar jar to stir some into the tea.';
    if(b.k==='bin')return'Your hands are full. Tap the basket to put something down.';if(b.k==='src')return b.give==='pail'?'The milk has run out, and paal is milk. Fetch more: tap the cow, pashu, left of the shop.':`Time to fetch more ${en({kudam:'vellam',bunch:'pazham',limes:'naaranga'}[b.give])}. Follow the hand.`;
    if(b.k==='store'||(b.store&&hand.includes(b.store)))return b.store==='pail'?'You have a pail of milk. Tap the milk can, paal, to fill it up.':'Take that back to the shop to fill up.';
    if(b.k==='house')return`Someone at home ordered this. Follow the hand to ${where}.`;
    if(b.cust)return`You have it. Tap ${where} to hand it over.`;return null};
  const money=()=>{const m=$('cash');if(m)m.textContent='₹'+earn};

  /* small conversations */
  function openChat(){const[q,a]=CHATS[di];chat.open=1;const others=['nanni','kshamikkanam','kadayilekku','sukhamaanu','varaam','pathuroopa'].filter(x=>x!==a),op=G.others(a,[a,...others],2);G.say(q,{lead:'A regular asks'});G.buttons(op.map(o=>({w:o,on:()=>{if(!chat)return;const ok=o===a;if(ok){earn+=15;G.learn(a);G.learn(q);S.good();E.floater('+₹15',chat.x,chat.y,2,'#ffe36a')}else{S.bad();earn+=3}money();G.toast(ok?`${word(q).ro} ${word(q).en} ${word(a).ro}: ${word(a).en}`:`Not quite. ${word(a).ro}, “${word(a).en}”, would fit.`,4);chat.leave=1;chat.open=0;chatDone=true;$('ask').textContent='';dirty=true}})),'')}

  /* tickets and hands */
  const hud=()=>{dirty=false;if(chat&&chat.open)return;const a=$('ask');a.textContent='';a.className='tix';const list=cust.filter(c=>c.st==='wait').sort((a,b)=>a.pat-b.pat);for(const c of list.slice(0,E.W<600?4:7)){const e=mk('button','tik');c.tik=e;if(c.home||c.win!==undefined)e.append(mk('span','to',c.home?word(c.home.w).ro:'train'));for(const l of lines(c)){const r=mk('span','ln');if(l.show)r.append(pic(l.pic,26));r.append(mk('b','',l.ro));e.append(r)}const b=mk('i');b.append(mk('u'));e.append(b);e.onclick=()=>{S.tap();speak(c);c.flash=2.5;G.toast(lines(c).map(x=>`${x.ro}: ${x.en}`).join(', ')+(c.home?', '+word(c.home.w).en:''),3)};a.append(e)}
    G.buttons(Array.from({length:cap},(_,i)=>hand[i]?{pic:FPIC[hand[i]]||word(hand[i]).pic,size:40,on:()=>{G.toast(FETCH[hand[i]]?'Take this back to the shop to refill':`${word(hand[i]).ro}: ${word(hand[i]).en}`)}}:{t:'',cls:'slot'}),'hands');bars()};
  const bars=()=>{for(const c of cust)if(c.tik){const u=c.tik.lastChild.firstChild;u.style.width=clamp(c.pat,0,1)*100+'%';u.className=c.pat<.35?'lo':''}};

  /* what a sensible person would do next: drives the arrow and the test player */
  const demand=()=>{const l=cust.filter(c=>c.st==='wait').sort((a,b)=>a.pat*(a.order.length+3)-b.pat*(b.order.length+3)).flatMap(c=>units(c).map(o=>o.id)),h=hand.slice();return l.filter(id=>{const i=h.indexOf(id);if(i>=0){h.splice(i,1);return false}return true})};
  const best=()=>{const near=l=>l.sort((a,b)=>dist(a.x,a.y,me.x,me.y)-dist(b.x,b.y,me.x,me.y))[0],L=live(),f=hand.find(h=>FETCH[h]);if(f)return ST.find(s=>s.store===f);
    if(monkey&&monkey.st!=='flee'&&dist(monkey.x,monkey.y,me.x,me.y)<7)return L.find(s=>s.monk);const pf=ST.find(s=>s.k==='pan'&&(s.st===2||s.st===5));if(pf)return pf;
    const dm=demand(),need=id=>dm.includes(id)||(id==='chaaya'&&dm.includes('teaS'));if(hand.includes('chaaya')&&dm.includes('teaS')&&!cust.some(c=>c.st==='wait'&&units(c).some(o=>o.id==='chaaya')))return ST.find(s=>s.k==='sugar');
    if(room()){const r=near(ST.filter(s=>(s.k==='make'&&s.st===2&&need(s.item))||(s.k==='pan'&&s.st===4)));if(r)return r;}
    const idle=ST.filter(s=>(s.k==='make'&&s.st===0&&need(s.item)&&s.need.every(r=>stock[r]>0)&&dm.filter(i=>i===s.item||(i==='teaS'&&s.item==='chaaya')).length>ST.filter(q=>q.item===s.item&&q.st>0).length)||(s.k==='pan'&&s.st===0&&dm.filter(i=>i==='dosha').length>ST.filter(q=>q.k==='pan'&&q.st>0).length));if(idle.length)return near(idle);
    if(room()){const r=near(ST.filter(s=>s.k==='inst'&&dm.includes(s.item)&&(!s.res||stock[s.res]>0)));if(r)return r}
    const c=cust.filter(c=>c.st==='wait'&&units(c).some(o=>hand.includes(o.id))).sort((a,b)=>a.pat-b.pat)[0];if(c)return c.home?ST.find(s=>s.h===c.home):L.find(s=>s.cust===c);
    if(room()&&D.stock){const lo=[['milk','pail'],['water','kudam'],['banana','bunch'],['lime','limes']].filter(([r])=>stock[r]<=1&&(r!=='lime'||has('limew'))&&!(helper&&r!=='banana'&&r!=='lime'));if(lo.length)return near(ST.filter(s=>lo.some(([,g])=>s.give===g)))}
    if(puddles.length)return near(L.filter(s=>s.pud));if(chat&&!chat.open&&!chat.leave)return L.find(s=>s.chat);if(!room()&&!hand.some(h=>dm.includes(h)||cust.some(c=>units(c).some(o=>o.id===h))))return ST.find(s=>s.k==='bin');return null};

  /* drawing */
  const A=[],B=[];const ent=(x,y,f)=>(behind(x,y)?A:B).push(f);
  const seen=(x,y,m=170)=>{const s=E.screen(x,y);return s[0]>-m&&s[0]<E.W+m&&s[1]>-60&&s[1]<E.H+m*1.5};
  const who=(c,x,y,o={},size=64)=>E.bill(()=>person(PEOPLE[c.id],o),x,y,o.z||0,size,o);
  /* Speech finds its own clear spot: it scores a few places around the speaker and keeps off stations, their name tags, Ammu, other customers and other speech */
  let solids=[],spoken=[];const tw=(t,f)=>{c0.font=f;return c0.measureText(t).width};
  const over2=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
  const tagZ=s=>s.k==='house'?2.45:s.k==='src'?s.z+.85:-.1;let tags=null,tagS=0;
  const tagAt=s=>{const m=E.cam.s;if(!tags||Math.abs(m-tagS)>.02){tagS=m;tags=new Map();c0=c;const L=ST.filter(t=>t.tag),done=[],rel=(x,y,z)=>{const p=P(x,y,z);return[p[0]*m,p[1]*m]},it=ST.filter(t=>t.k!=='house').map(t=>{const p=rel(t.x,t.y,(t.z||0)*.6);return[p[0]-17*m,p[1]-22*m,p[0]+17*m,p[1]+14*m,t]}).concat(seats.map(q=>{const p=rel(q.x,q.y,0);return[p[0]-15*m,p[1]-58*m,p[0]+15*m,p[1],0]}));
      for(const t of L){const p=rel(t.x,t.y,tagZ(t)),st=D.stock&&(t.res||t.k==='store'),w=tw(word(t.tag).ro+(st?' 10':''),`700 13px ${fontF}`)/2+9;let b=null,bv=1e9;
        for(const dy of[0,-8,8,16,24,34,44,-16,-44,-58,-70])for(const dx of[0,-12,12,-24,24,-38,38,-52,52]){const X=p[0]+dx,Y=p[1]+dy,r=[X-w,Y-12,X+w,Y+12];let v=Math.abs(dx)*2.2+Math.abs(dy)*2.5;for(const q of done)v+=over2(r,q)*3;for(const q of it)v+=over2(r,q)*(q[4]===t?.25:q[4]?1.1:.8);const near=q=>{const c=[(q[0]+q[2])/2,(q[1]+q[3])/2];return Math.hypot((c[0]-X)*.8,c[1]-Y)},own=it.find(q=>q[4]===t);if(own){const d=near(own);for(const q of it)if(q[4]&&q[4]!==t&&near(q)<d+8)v+=1500}if(v<bv){bv=v;b=[dx,dy,r]}}
        done.push(b[2]);tags.set(t,b)}}
    return tags.get(s)||[0,0]};
  const gather=()=>{solids=[];spoken=[];const m=E.cam.s,box=(x,y,z,l,t,r,b,w,o)=>{const q=E.screen(x,y,z);solids.push([q[0]-l,q[1]-t,q[0]+r,q[1]+b,w,o])};
    for(const t of ST){const h=t.k==='house';if(!seen(t.x,t.y))continue;if(!h){box(t.x,t.y,0,27*m,((t.z||0)*TZ+14)*m,27*m,14*m,4);solids.at(-1)[6]=t}
      if(t.tag){const n=tw(word(t.tag).ro,`700 13px ${fontF}`)/2+16,o=tagAt(t),q=E.screen(t.x,t.y,tagZ(t));solids.push([q[0]+o[0]-n,q[1]+o[1]-12,q[0]+o[0]+n,q[1]+o[1]+13,3])}
      if((t.k==='make'||t.k==='pan')&&t.st)box(t.x,t.y,t.k==='pan'?1:t.z,30,48,30,4,4)}
    box(me.x,me.y,0,20*m,66*m,20*m,4*m,3);
    for(const q of cust)if(!q.home&&q.win===undefined&&q.st!=='gone')box(q.x,q.y,0,18*m,62*m,18*m,4*m,2,q);
    if(chat)box(chat.x,chat.y,0,24*m,(chat.leave?66:110)*m,24*m,4*m,3);if(monkey)box(monkey.x,monkey.y,0,24*m,50*m,24*m,4,3)};
  const place=(o,slot,x,y,z,low,w,h)=>{const top=E.screen(x,y,z),foot=E.screen(x,y,low),s=o[slot]||(o[slot]={}),g=(E.H<481?8:9),mx=top[0],my=(top[1]+foot[1])/2,half=20*E.cam.s;
    const C=[],D=[],put=(l,t,d)=>{C.push([l,t]);D.push(d)};
    for(const e of[0,16,34,54,78])for(const k of[.5,.8,.2,.98,.02]){const u=Math.abs(k-.5)*40+e*4;put(mx-w*k,top[1]-h-g-e,u);put(mx-w*k,foot[1]+g+e,u+6)}
    for(const e of[0,18,40])for(const f of[.5,.15,.85]){const u=26+Math.abs(f-.5)*30+e*4,t=top[1]+(foot[1]-top[1])*f-h/2;put(mx-half-g-w-e,t,u);put(mx+half+g+e,t,u)}
    const cost=(i)=>{const[l,t]=C[i],b=[l-3,t-3,l+w+3,t+h+3];let v=D[i]*2.2;for(const k of solids)if(k[5]!==o)v+=over2(b,k)*k[4];else v+=over2(b,k)*.6;for(const k of spoken)v+=over2(b,k)*6;
      const n=E.inset;v+=(Math.max(0,4-b[0])+Math.max(0,b[2]-E.W+4))*h*4+(Math.max(0,n.t-b[1])+Math.max(0,b[3]-E.H+n.b))*w*3;if(E.H<481&&b[0]<205&&b[1]<330)v+=(205-b[0])*h*2;return v};
    let bi=0,bc=1e9;for(let i=0;i<C.length;i++){const v=cost(i);if(v<bc){bc=v;bi=i}}
    if(s.i===undefined||(E.t-(s.at||0)>.5&&cost(s.i)>bc+240)){s.i=bi;s.at=E.t}
    const[l,t]=C[s.i],dx=l+w/2-mx,dy=t+h/2-my,k=s.dx===undefined||E.t-s.seen>.3?1:Math.min(1,(E.t-s.seen)*9);s.seen=E.t;s.dx=s.dx===undefined?dx:s.dx+(dx-s.dx)*k;s.dy=s.dy===undefined?dy:s.dy+(dy-s.dy)*k;
    const cx=mx+s.dx,cy=my+s.dy,r=[cx-w/2,cy-h/2,cx+w/2,cy+h/2,o];spoken.push(r);
    // tail: from the nearest edge towards the speaker
    const ax=mx,ay=clamp(cy,top[1]+4,foot[1]-4);return{cx,cy,r,ax,ay}};
  const speech=(o,slot,x,y,z,low,w,h,bg,ink)=>{const b=place(o,slot,x,y,z,low,w,h);E.over.push(()=>{const p=P(x,y,z),t=E.screen(x,y,z),q=1/E.cam.s;c0.save();c0.translate(p[0],p[1]);c0.scale(q,q);c0.translate(b.cx-t[0],b.cy-t[1]);
      const X=b.ax-b.cx,Y=b.ay-b.cy;c0.fillStyle='rgba(20,15,30,.25)';rr(-w/2,-h/2+3,w,h,11);c0.fillStyle=bg;
      const vert=Math.abs(Y)-h/2>Math.abs(X)-w/2,sx=Math.sign(X)||1,sy=Math.sign(Y)||1;c0.beginPath();if(vert){const u=clamp(X,-w/2+14,w/2-14);c0.moveTo(u-6,sy*(h/2-1));c0.lineTo(u+6,sy*(h/2-1));c0.lineTo(u+clamp(X-u,-6,6),sy*(h/2+8))}else{const u=clamp(Y,-h/2+12,h/2-12);c0.moveTo(sx*(w/2-1),u-6);c0.lineTo(sx*(w/2-1),u+6);c0.lineTo(sx*(w/2+8),u+clamp(Y-u,-6,6))}c0.fill();
      rr(-w/2,-h/2,w,h,11);ink();c0.restore()})};
  /* an order is spoken in full, then shrinks to a small tag; the ticket at the top keeps it too */
  const mini=(c,x,y,z,low)=>{const l=lines(c)[0],r=34;if(!l)return;speech(c,'bM',x,y,z,low,r,r,c.pat<.35?'#ffe0d6':'#fff',()=>{c0.lineWidth=4;c0.strokeStyle='#33172a22';c0.beginPath();c0.arc(0,0,12.5,0,TAU);c0.stroke();c0.strokeStyle=c.pat>.6?'#4aa84a':c.pat>.35?'#e8a820':'#e0452c';c0.beginPath();c0.arc(0,0,12.5,-Math.PI/2,-Math.PI/2+TAU*clamp(c.pat,0,1));c0.stroke();if(l.show){c0.save();c0.translate(0,8.5);c0.scale(.19,.19);draw(l.pic);c0.restore()}else txt('…',0,-3,18,'#33172a',800)})};
  const bubble=(c,x,y,z,low=0)=>{if(!c.top&&!(c.flash>0)&&!(c.big&&(c.age||0)<3.2))return mini(c,x,y,z,low);let L=lines(c);const k=c.pat,full=c.flash>0||(c.big&&(c.age||0)<3.2),sm=E.H<481?.86:1,f1=`800 ${(full?16:13.5)*sm}px ${fontF}`,f2=`600 ${13*sm}px ${fontF}`,ro=(full?37:20)*sm,ic=(full?34:22)*sm;let w=0;if(!full)L=L.flatMap(l=>{const i=l.ro.lastIndexOf(' ');return l.ro.length>16&&i>0?[{ro:l.ro.slice(0,i),show:l.show,pic:l.pic},{ro:l.ro.slice(i+1),show:0,gap:l.show}]:[l]});
    for(const l of L)w=Math.max(w,Math.max(tw(l.ro,f1),full?tw(l.ml,f2):0)+(l.show||l.gap?ic:0));w+=16;const h=L.length*ro+(full?13:12);
    speech(c,full?'bF':'bS',x,y,z,low,w,h,c.flash>0&&Math.sin(E.t*14)>0?'#ffe36a':k<.35?'#ffe0d6':'#fff',()=>{
      L.forEach((l,i)=>{const y0=-h/2+3+i*ro,x0=l.show||l.gap?ic/2:0;if(l.show){const v=(full?.33:.21)*sm;c0.save();c0.translate(-w/2+7+ic/2-2,y0+ro*(full?.88:.9));c0.scale(v,v);draw(l.pic);c0.restore()}txt(l.ro,x0,y0+(full?12:10.5)*sm,(full?16:13.5)*sm,'#33172a',800);if(full)txt(l.ml,x0,y0+27*sm,13*sm,'#7a1734',600)});
      c0.fillStyle='#33172a22';rr(-w/2+7,h/2-8,w-14,4,2);c0.fillStyle=k>.6?'#4aa84a':k>.35?'#e8a820':'#e0452c';rr(-w/2+7,h/2-8,Math.max(3,(w-14)*k),4,2)})};
  let c0;const saySign=(o,x,y,z)=>{if(!(o.sayT>0&&o.say))return;const w=Math.max(tw(o.say.ro,`800 14.5px ${fontF}`),tw(o.say.en,`600 12.5px ${fontF}`))+18,h=40;speech(o,'sS',x,y,z,0,w,h,'#ffe98f',()=>{txt(o.say.ro,0,-8,14.5,'#33172a',800);txt(o.say.en,0,9,12.5,'#33172a',600)})};
  const over=(x,y,z,n,k)=>E.over.push(()=>{const p=P(x,y,z),q=1/E.cam.s;c.save();c.translate(p[0],p[1]);c.scale(q,q);if(k!==undefined){c.lineWidth=6;c.strokeStyle='rgba(30,15,30,.45)';c.beginPath();c.arc(0,-14,13,0,TAU);c.stroke();c.strokeStyle='#ffd23c';c.beginPath();c.arc(0,-14,13,-Math.PI/2,-Math.PI/2+TAU*clamp(k,0,1));c.stroke()}if(n){const b=Math.abs(Math.sin(E.t*4))*5;c.fillStyle='#fff';c.beginPath();c.arc(0,-20-b,20,0,TAU);c.fill();c.translate(0,-4-b);c.scale(.34,.34);draw(n)}c.restore()});
  const drawStation=s=>{if(s.m==='w_sbasket')prop(s.m,s.x,s.y,{s:.8});else if(s.m)prop(s.m,s.x,s.y,{s:s.m==='w_stove'?.62:1});const x=s.x,y=s.y;
    if(s.top)E.bill(()=>draw(s.top),x,y,.45,46,{shadow:0,b:.1,fix:1});
    if(s.k==='pan'){if(s.st>0){const z=.40+(s.f?Math.sin(s.f*3.14)*1.1:0);E.add(x+y+.1,()=>{c.save();if(s.st===5)c.filter='brightness(.3)';now(s.st<3?(s.st===1&&s.t>2.4?'w_ds1':'w_ds2'):'w_ds3',x,y,z,.62,{sy:s.f?Math.max(.12,Math.abs(Math.cos(s.f*3.14))):1});c.restore()});if(Math.random()<.1)E.parts.push({x:x+rnd(-.2,.2),y:y+rnd(-.2,.2),z:.6,vx:0,vy:0,vz:.9,g:0,l:1,t:0,r:s.st>3&&s.t<3?6:3.5,col:s.st===5?'#3a3038':'#fff6e6'})}
      if(s.st===1)over(x,y,1,0,1-s.t/3);if(s.st===3)over(x,y,1,0,1-s.t/2.6);if(s.st===2)E.sign([word('marikkoo').ro,'flip'],x,y,1,{tail:1,bg:s.t<3?'#ffb3a0':'#ffe36a'});if(s.st===4)E.sign([word('edukkoo').ro,'take'],x,y,1,{tail:1,bg:s.t<3?'#ffb3a0':'#c8f0a8'});if(s.st===5)E.sign('Burnt',x,y,1,{tail:1})}
    if(s.k==='make'){if(s.st===1){over(x,y,s.z,0,1-s.t/s.time);if(Math.random()<.12)E.parts.push({x,y,z:s.z,vx:0,vy:0,vz:.8,g:0,l:.9,t:0,r:3.5,col:'#fff'})}if(s.st===2)over(x,y,s.z-.1,word(s.item).pic)}
    if(s.tag&&!(s.k==='pan'&&s.st)&&!(s.k==='make'&&s.st)){const w=word(s.tag),r=s.res||(s.k==='store'?'milk':s.item==='limew'?'lime':0),n=D.stock&&r&&s.k!=='src'?stock[r]:null;const t=n!==null?`${w.ro} ${n}`:w.ro,o=tagAt(s),bg=n===0?'#ffb3a0':'#fffdf8';E.over.push(()=>{const p=P(x,y,tagZ(s)),q=1/E.cam.s,W=tw(t,`700 13px ${fontF}`)+16;c.save();c.translate(p[0],p[1]);c.scale(q,q);c.translate(o[0],o[1]);c.globalAlpha=.94;c.fillStyle='rgba(20,15,30,.22)';rr(-W/2,-9,W,22,9);c.fillStyle=bg;rr(-W/2,-11,W,22,9);txt(t,0,.8,13,'#33172a',700);c.restore()})}};
  const winX=i=>train.x+1.45+i*3;
  return{h:0,bg:D.night?'#2b2160':'#79c267',cam:()=>[me.x,me.y,E.H<481?.58:E.W<600?.74:E.W<1000?1:1.25],
    start(){$('pips').innerHTML='<i></i>';G.toast(`${word('opened').ro}: ${word('opened').en}!`,2.5);Speech.say(word('opened').ml);S.drum(1);S.drum(0);hud();if(lvl('helper')&&D.stock)helper={x:21,y:16,path:[],st:0,ph:0,t:3}},
    ground(){c0=c;const n=D.night,[a,b,e,d]=E.visible(),inr=(x0,y0,x1,y1)=>{const l=[];for(let x=Math.max(a,x0);x<Math.min(e+1,x1);x++)for(let y=Math.max(b,y0);y<Math.min(d+1,y1);y++)l.push([x,y]);return l};
      tiles(inr(a,30,e+1,d+1),n?'#143a5e':'#2fa3c4');tiles(inr(a,-1,e+1,2),'#9a8a80');tiles(inr(a,2,e+1,5),n?'#8a4a4a':'#c9b8a4',8);tiles(inr(a,19,e+1,22),'#d9854f');tiles(inr(11,16,25,19),'#d9854f');tiles(inr(20,5,23,19),'#d9854f');tiles(inr(3,10,11,13),'#c9b27c');tiles(inr(7,13,9,19),'#c9b27c');
      E.scatter([0,-3,30,29],(x,y,h)=>{if(y>=29){if(h>.93)prop(h>.965?'w_lilyf':'w_lily',x+.5,y+.5,{b:-1.5});return}if(y>=19&&y<22)return;if(y>=-3&&y<5)return;if(h<.09)palm(x+.5,y+.5,1);else if(h<.14)tree(x+.5,y+.5,1);else if(h<.26)bush(x+.5,y+.5,.85,'#3f9a48',h<.18?'#ff8fb4':0);else if(h<.4)grass(x+.5,y+.5)});
      const F=[];A.length=B.length=0;for(const o of DECO)if(seen(o.x,o.y,260))ent(o.x,o.y,o.f);
      if(D.train||D.night===2){}if(train)A.push(()=>{for(const i of[-1,0,1]){const x=train.x+i*9;if(x>-12&&x<42){cast('w_train',x,0);E.add(-20+x,()=>{now('w_train',x,0);if(i===0)for(const q of cust)if(q.win!==undefined&&q.st!=='gone'){const wx=x+.55+q.win*3,p=P(wx+.9,1.2,1.3);c.save();c.beginPath();[P(wx+.04,1.5,1.33),P(wx+1.76,1.5,1.33),P(wx+1.76,1.5,2.16),P(wx+.04,1.5,2.16)].forEach(v=>c.lineTo(...v));c.closePath();c.clip();c.translate(p[0],p[1]+30);c.scale(.74,.74);person(PEOPLE[q.id],{});c.restore()}})}}});
      for(const s of ST)if(seen(s.x,s.y))ent(s.x,s.y,()=>drawStation(s));if(D.stock)ent(6.6,11.6,()=>E.bill(()=>draw('cow'),6.6,11.6,0,78,{fix:1}));else ent(6.6,11.6,()=>E.bill(()=>draw('cow'),6.6,11.6,0,78,{fix:1}));
      B.push(()=>{cast('w_k_island',17,11.5);E.add(28.3,()=>now('w_k_island',17,11.5));});
      for(const s of ST)if(s.top2){const n=s.res?Math.min(3,Math.ceil(stock[s.res]/2)):3;for(let i=0;i<n;i++)B.push(()=>E.bill(()=>draw(s.top2),s.x+(i-1)*.22,s.y-(i-1)*.22,.80,38,{shadow:0,fix:1,b:1+i*.01}))}
      for(const t of tables)ent(t.x,t.y+3,()=>{prop('w_k_cafe',t.x+.5,t.y+.5,{b:.1})});for(const s of seats)ent(s.x,s.y+3,()=>prop('w_k_seat',s.x,s.y,{b:-.2}));
      if(lvl('fan'))B.push(()=>prop('w_k_fan',13.3,14.6));if(lvl('radio'))B.push(()=>prop('w_k_radio',19.4,14.2));if(D.night)for(const[x,y]of[[13,16.6],[19.6,16.6],[24.4,18.6],[9.5,18.6],[16,22.3],[21.5,8]])ent(x,y,()=>prop('w_k_post',x,y));
      if(lvl('pots'))for(const[x,y]of[[11.5,16.6],[20.6,16.7],[20.6,8.8]])if(seen(x,y))ent(x,y,()=>prop('w_d_pot',x,y));if(lvl('pook'))B.push(()=>E.add(-60,()=>now('w_d_pookkalam',13.3,17.7)));
      if(lvl('cat'))B.push(()=>E.bill(()=>draw('cat'),19.45,15.5,Math.max(0,Math.sin(E.t*1.6))*.012,46,{fix:1}));if(lvl('parrot'))B.push(()=>prop('w_d_parrot',20.6,12.9+(parrot.sayT>0?Math.sin(E.t*24)*.012:0)));
      for(const h of hens)if(seen(h.x,h.y))ent(h.x,h.y,()=>E.bill(()=>draw('hen'),h.x,h.y,h.go?Math.abs(Math.sin(E.t*11+h.x))*.06:0,30,{flip:h.f,fix:1}));
      if(auto&&seen(auto.x,auto.y,220))ent(auto.x,auto.y,()=>prop(auto.d>0?'w_d_autoR':'w_d_autoL',auto.x,auto.y+(auto.v>1?Math.sin(E.t*30)*.012:0),{b:.3}));
      if(D.night)for(let i=0;i<5;i++){const x=((E.t*.45+i*6)%34)-2;B.push(()=>{drawE(x,21.2,{gold:1,cloth:i%2?'#1d8a84':'#b82a50',walk:E.t*3+i},100);E.add(x+21.4,()=>now(i%2?'w_paraY':'w_paraR',x,21.2,1.75,.9))})}
      for(const p of puddles)B.push(()=>E.add(-50,()=>{disc(p.x,p.y,0,.5*p.k,'rgba(70,130,170,.55)');disc(p.x-.08,p.y-.08,0,.3*p.k,'rgba(190,230,250,.5)')}));
      for(const q of cust){if(q.home||q.win!==undefined||!seen(q.x,q.y))continue;const sit=q.st==='wait'||q.st==='eat';ent(q.x,q.y,()=>{const m=q.trail||(q.trail='q'+(++people));if(sit)return who(q,q.x,q.y,{sit:1,z:.16,shadow:0,mood:0});const o={walk:q.ph||.01};aimed(o,facing(m,q.x,q.y));who(q,q.x,q.y,o)});
        if(q.st==='eat'||q.order.some(o=>o.done)&&q.st==='wait')q.order.filter(o=>o.done).forEach((o,i)=>B.push(()=>E.bill(()=>draw(word(o.id).pic),q.seat.tx+(q.x-q.seat.tx)*.3+i*.16,q.seat.ty+(q.y-q.seat.ty)*.3-i*.16,.58,30,{shadow:0,fix:1,b:.6+i*.01})))}
      if(chat&&seen(chat.x,chat.y))ent(chat.x,chat.y,()=>{const m=facing(chat.trail||(chat.trail='q'+(++people)),chat.x,chat.y),o={};if(chat.walk){o.walk=chat.ph||.01;aimed(o,m)}who(chat,chat.x,chat.y,o)});
      if(monkey)ent(monkey.x,monkey.y,()=>{E.bill(()=>{draw('monkey');if(monkey.has){c.save();c.translate(18,-40);c.scale(.5,.5);draw('banana');c.restore()}},monkey.x,monkey.y,Math.abs(Math.sin(E.t*9))*.28,48,{flip:monkey.vx<0})});
      if(helper)ent(helper.x,helper.y,()=>drawE(helper.x,helper.y,{go:1,walk:helper.path.length?helper.ph||.01:0,trunk:helper.st===2?.5:0},88));
      const mv=me.path.length||me.kb,m=facing('me',me.x,me.y,8,me.look&&me.idle<1.6?headTo(me.look[0]-me.x,me.look[1]-me.y):Math.PI/8);ent(me.x,me.y,()=>{E.add(me.x+me.y-.4,()=>ring(me.x,me.y,.02,.42,'rgba(255,255,255,.75)',3));const k=m.k??1,side=m.s<0?-1:1,rest=!mv&&k===1&&side>0,an=k*Math.PI/8,bk=k>4,o={hold:hand.length>0,walk:mv?me.ph||.01:0,flip:side<0&&!rest};if(!rest)o.dir=k;E.bill(()=>{const it=()=>{const ox=26*Math.sin(an),oy=-39.5+15*Math.cos(an);hand.forEach((h,i)=>{c.save();const n=hand.length;c.translate(ox+(i-(n-1)/2)*13,oy+(i%2?3:0));c.scale(.27,.27);draw(FPIC[h]||word(h).pic);c.restore()})};if(bk)it();person(PEOPLE.ammu,o);if(!bk&&hand.length)it()},me.x,me.y,0,70,{flip:o.flip,shadow:.32})});
      for(const f of A)f();E.flush();now(room8,SX,SY);wallDecor(SX,SY)},
    draw(){for(const f of B)f();gather();{const l=cust.filter(q=>q.st==='wait'&&q.said),N=E.H<481?3:E.W<600?3:6;if(l.length>N+1){const s=l.slice().sort((a,b)=>a.pat-(a.top?.08:0)-b.pat+(b.top?.08:0));s.forEach((q,i)=>q.top=i<N)}else for(const q of l)q.top=1}
      if(parrot.sayT>0&&parrot.say&&lvl('parrot'))saySign(parrot,parrot.x,parrot.y,2);
      E.add(1e6,()=>{const p=P(10.6,17.4,1.42);c.save();c.translate(p[0],p[1]);txt('അമ്മുവിന്റെ ചായക്കട',0,2,8.2,'#fff',800);c.restore()});
      for(const q of cust){if(q.home){continue}const w=q.win!==undefined,z=w?2.5:q.st==='wait'||q.st==='eat'?1.55:1.75;if(q.st==='wait'&&q.said&&seen(q.x,q.y,60))bubble(q,q.x,w?1.5:q.y,z,w?1.2:0);if(q.sayT>0&&(q.st==='wait'||cust.length<6||E.W>900))saySign(q,q.x,w?1.5:q.y,z)}
      for(const h of HOUSES){const q=cust.find(q=>q.home===h);if(q&&seen(h.x,h.y,120))bubble(q,h.x,h.y,2.9,1.5)}if(chat&&!chat.open&&!chat.leave)E.sign('!',chat.x,chat.y,1.75+Math.sin(E.t*5)*.06,{tail:1,size:22,bg:'#ffe36a'});
      if(busyT>0)over(me.x,me.y,1.9,0,1-busyT/busyMax);if(monkey&&monkey.st==='come')E.sign('kurangan!',monkey.x,monkey.y,1.3,{tail:1,bg:'#ffb3a0'})},
    overlay(){if(D.night)E.night('rgba(18,12,64,.52)',[[16,12,0,7,.95],[me.x,me.y,.5,2.4,.8],...[[13,16.6],[19.6,16.6],[24.4,18.6],[9.5,18.6],[16,22.3],[21.5,8]].map(([x,y])=>[x,y,1,3,.9]),[20.5,25,1,4,.8]]);
      if(D.rain&&clock>4){c.save();c.setTransform(E.dpr,0,0,E.dpr,0,0);c.fillStyle='rgba(40,60,100,.2)';c.fillRect(0,0,E.W,E.H);c.strokeStyle='rgba(215,235,255,.55)';c.lineWidth=1.5;c.beginPath();for(let i=0;i<90;i++){const x=(hash(i,1)*1.3*E.W+E.t*-90*(1+hash(i,3)))%(E.W*1.3),y=(hash(i,2)*E.H+E.t*900*(.8+hash(i,4)*.4))%E.H,X=(x+E.W*1.3)%(E.W*1.3);c.moveTo(X,y);c.lineTo(X-3,y+17)}c.stroke();c.restore()}},
    update(dt){if(T)lessonStep();if(chat&&chat.open)return;if(!T)clock+=dt;if(reveal>0&&(reveal-=dt)<=0)dirty=true;const left=D.endless?Math.max(0,1-lost/5):Math.max(0,1-clock/D.len);
      if(parrot.sayT>0)parrot.sayT-=dt;if(!T&&lvl('parrot')&&(parrot.t-=dt)<=0){if(cust.filter(q=>q.st==='wait').length<4&&!cust.some(q=>q.sayT>0))squawk();else parrot.t=5}
      for(const h of hens){if(h.go){const dx=h.tx-h.x,dy=h.ty-h.y,l=Math.hypot(dx,dy),s=.9*dt;if(l<=s){h.go=0;h.t=rnd(1,4)}else{h.x+=dx/l*s;h.y+=dy/l*s;h.f=dx-dy<0}}else if((h.t-=dt)<=0){h.tx=rnd(3.5,8.5);h.ty=rnd(13.2,18.2);h.go=1}}
      if(!T&&!D.night){if(!auto){if((autoT-=dt)<=0){const d=Math.random()<.5?1:-1;auto={x:d>0?-5:35,y:21.4,d,v:4.5}}}else{const a=auto,near=[me,...cust.filter(q=>q.st==='in'||q.st==='out'),...(chat?[chat]:[]),...(monkey?[monkey]:[])].some(q=>{const f=(q.x-a.x)*a.d;return f>-.6&&f<2.9&&Math.abs(q.y-a.y)<1.05});if(near&&a.v>3&&!a.h){a.h=1;S.tone(520,0,.09,.07,'square');S.tone(520,.13,.12,.07,'square')}if(!near)a.h=0;a.v=near?Math.max(0,a.v-dt*14):Math.min(4.5,a.v+dt*4);a.x+=a.d*a.v*dt;if(a.x<-6||a.x>36){auto=null;autoT=rnd(12,24)}}}
      if((nTick+=dt)>.2){nTick=0;bars();const p=$('pips').firstChild;if(p){p.style.width=left*100+'%';p.style.background=left<.18?'#ff7a5a':''}}
      // Ammu
      const slow=puddles.some(p=>dist(p.x,p.y,me.x,me.y)<.5*p.k+.1),v=speed*(slow?.45:1);if(slow&&Math.random()<.15){S.noise(.06,.1,900);E.burst(me.x,me.y,.05,['#d6f4ff','#8fd8f0'],3,{v:1,up:2})}
      const[kx,ky]=G.dir();me.kb=0;if(busyT>0){busyT-=dt;if(busyT<=0){const f=busyFn;busyFn=null;f&&f()}}
      const going=kx||ky||me.path.length,tm=trail.me;let turn=0;if(going&&tm&&tm.a!==undefined){const h=me.path.length&&!(kx||ky)?headTo(me.path[0][0]-me.x,me.path[0][1]-me.y):Math.atan2(kx,ky),q=h-tm.a;turn=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))} // a sharp turn is made on the spot
      if(turn>.8)me.v=Math.min(me.v,v*.22);me.v=going?me.v+((turn>.8?v*.22:v)-me.v)*Math.min(1,dt*14):0;me.idle=going||busyT>0?0:me.idle+dt;
      if(kx||ky){me.path=[];task=null;busyT=0;me.kb=1;me.look=null;me.ph+=me.v*dt*GAIT;let a=kx/TW*2,b=ky/TH*2,x=a+b,y=b-a,l=Math.hypot(x,y);x=x/l*me.v*dt;y=y/l*me.v*dt;const ok=(X,Y)=>!isSolid(Math.floor(X),Math.floor(Y));if(ok(me.x+x+Math.sign(x)*.22,me.y))me.x+=x;if(ok(me.x,me.y+y+Math.sign(y)*.22))me.y+=y}
      else if(me.path.length){stepPath(me,me.v*dt);
        if(task&&!task.at&&dist(me.x,me.y,task.x,task.y)<reachOf(task)*.8&&task.k!=='house')me.path.length=0}
      if(task&&task.monk&&monkey){task.x=monkey.x;task.y=monkey.y;if((follow-=dt)<0){follow=.3;me.path=route(me.x,me.y,monkey.x,monkey.y,true)}}
      if(task&&!me.path.length&&busyT<=0){const s=task,[tx,ty]=s.at||[s.x,s.y];task=null;busyWith=s;me.look=[s.x,s.y];me.idle=0;if(dist(me.x,me.y,tx,ty)<reachOf(s)+.35)use(s)}
      if(pointer.down&&dragT>.28){if((follow-=dt)<0){follow=.16;task=null;me.path=route(me.x,me.y,clamp(pointer.x,0,29.9),clamp(pointer.y,2,27.9))}}else if(pointer.down)dragT+=dt;else dragT=0;
      // stations
      for(const s of ST){if(s.k==='make'&&s.st===1&&(s.t-=dt)<=0){s.st=2;S.tone(880,0,.12,.1,'sine');S.tone(1175,.09,.16,.1,'sine')}if(s.k==='pan'&&s.st>0&&s.st<5&&(s.t-=dt)<=0){if(s.st===1){s.st=2;s.t=9;S.tone(700,0,.12,.1)}else if(s.st===3){s.st=4;s.t=10;S.tone(988,0,.14,.1)}else{s.st=5;S.bad();G.toast('A dosa burnt! Tap the pan to clear it.')}}}
      // people
      const open=T||(D.endless?lost<5:clock<D.len);if(D.endless&&!T&&lost>=5&&!G.over){closing=true;G.over=true;G.after(1.6,()=>endDay(G,{earn,served,lost,time:clock}))}if(!T&&open&&(spawnT-=dt)<=0){spawnT=enter()?D.gap*rnd(.75,1.25)*(clock<12?.6:1)*(D.endless?Math.max(.45,1-clock/500):1):1.5}
      if(!T&&D.rush&&open&&(rushT-=dt)<=0){rushT=48;let n=0;for(let i=0;i<4;i++)n+=enter({id:i%2?'minu':'unni',kid:1,max:2})?1:0;if(n)G.toast('Here come the children!')}
      for(const q of cust){if(q.said&&q.st==='wait')q.age=(q.age||0)+dt;if(q.sayT>0)q.sayT-=dt;if(q.flash>0)q.flash-=dt;
        if(q.st==='in'||q.st==='out'){if(q.path.length)stepPath(q,(q.pace||(q.pace=rnd(2.2,2.8)))*dt);else if(q.st==='out')q.st='gone';else{q.st='wait';q.max=patience(q);q.t0=.4;dirty=true}}
        else if(q.st==='wait'){if(!q.said&&(q.t0=(q.t0||0)-dt)<=0){q.said=1;q.big=E.H<481?q.order.length<2&&cust.length<4:E.W>900||cust.filter(o=>o.st==='wait'&&!o.home&&o.win===undefined).length<4;speak(q);S.pop();dirty=true}const was=q.pat;if(!T)q.pat-=dt/q.max;if(was>=.35&&q.pat<.35){if(!q.home)talk(q,'vegam');dirty=true;S.tone(520,0,.1,.1,'square')}if(was>=.4&&q.pat<.4)dirty=true;if(q.pat<=0){lost++;streak=0;if(D.endless&&lost<5)G.toast(`${5-lost} more and the day is over.`,2.6);G.miss++;S.bad();dirty=true;if(q.home||q.win!==undefined){q.st='gone'}else{talk(q,'leaving',3);leaveSeat(q)}}}
        else if(q.st==='eat'){if((q.t-=dt)<=0){pay(q);if(Math.random()<.4)talk(q,'pinnekaanaam');leaveSeat(q)}}
        else if(q.st==='done'){if((q.t-=dt)<=0){pay(q,q.win!==undefined?2:1.5);q.st='gone';dirty=true}}}
      for(let i=cust.length-1;i>=0;i--)if(cust[i].st==='gone')cust.splice(i,1);
      if(!T&&D.deliver&&open&&(dlT-=dt)<=0){dlT=rnd(32,42);const f=HOUSES.filter(h=>!cust.some(q=>q.home===h));if(f.length){const h=pickOne(f),q={id:h.who,home:h,x:h.x,y:h.y,st:'wait',order:newOrder(2),pat:1,max:75*wait,said:1,sayT:0};cust.push(q);dirty=true;S.tone(1046,0,.12,.14);S.tone(1046,.16,.12,.14);const w=word(h.w);G.toast(`Delivery ${w.en}: ${w.ro}`,3.2);G.learn(h.w)}}
      if(!T&&D.rain){if((puT-=dt)<=0&&puddles.length<4&&clock>5){puT=rnd(7,11);for(let k=0;k<20;k++){const x=13+Math.floor(rnd(7)),y=10+Math.floor(rnd(6));if(!isSolid(x,y)&&!puddles.some(p=>dist(p.x,p.y,x+.5,y+.5)<1)){const p={x:x+.5,y:y+.5,k:0};puddles.push(p);G.tween(1.2,k=>p.k=k);break}}}}
      if(!T&&D.monkey&&open){if(!monkey&&(mkT-=dt)<=0){monkey={x:29,y:11,st:'come',vx:-1,path:route(29,11,17.5,12.6)};S.tone(900,0,.1,.14,'square',1300);S.tone(900,.16,.1,.14,'square',1300);G.toast('Kurangan! A monkey is after the bananas.',3)}}
      if(monkey){const s=(monkey.st==='flee'?5:2.3)*dt;if(monkey.st==='flee'&&!monkey.f){monkey.f=1;monkey.path=route(monkey.x,monkey.y,29,11)}if(monkey.path.length){const[a,b]=monkey.path[0];monkey.vx=(a-monkey.x)-(b-monkey.y);stepPath(monkey,s)}else if(T&&monkey.st==='come'){}else if(monkey.st==='flee'){monkey=null;mkT=rnd(28,40)}else{monkey.st='flee';monkey.has=stock.banana>0;stock.banana=0;S.bad();G.toast('He took the bananas! Fetch more from the garden.',3.5)}}
      if(D.train){if(!T&&!train&&open&&(trainT-=dt)<=0){train={x:44,st:'in',t:0};const w=word('train');G.toast(`${w.ro}: ${w.en}!`,3);G.learn('train');Speech.say(w.ml);S.tone(330,0,.7,.14,'square');S.tone(392,0,.7,.12,'square')}
        if(train){train.t+=dt;if(train.st==='in'){const k=Math.min(1,train.t/3),e=1-(1-k)*(1-k);train.x=lerp(44,19.5,e);if(k===1){train.st='stop';train.t=0;const n=T?1:2+(Math.random()<.5?1:0);for(let i=0;i<n;i++)cust.push({id:FOLK[(i*3+day+Math.floor(clock))%FOLK.length],win:i,x:winX(i),y:1.5,st:'wait',order:train.order||newOrder(2),pat:1,max:34*wait,said:1,sayT:0});dirty=true}}else if(train.st==='stop'){if((train.t>4&&!cust.some(q=>q.win!==undefined))||(!T&&train.t>34*wait+1)){train.st='out';train.t=0;S.tone(392,0,.5,.12,'square')}}else{train.x-=dt*(1+train.t*5);if(train.x<-24){train=null;trainT=22}}}}
      if(!T&&!chat&&!chatDone&&clock>20&&open){chat={id:D.who==='minu'||D.who==='unni'?'mash':D.who,x:-.5,y:20.5,ph:0,walk:1,t:32,path:route(0,20.5,14.5,17.5)}}
      if(chat){if(chat.leave&&!chat.out){chat.out=1;chat.walk=1;chat.path=route(chat.x,chat.y,29,20.5)}if(chat.path.length)stepPath(chat,2.4*dt);else{chat.walk=0;if(chat.out)chat=null;else if((chat.t-=dt)<=0){chat.leave=1;chatDone=true}}}
      if(helper){const h=helper,go=(x,y)=>h.path=route(h.x,h.y,x,y,true);if(h.path.length)stepPath(h,2.4*dt);else if((h.t-=dt)<=0){if(h.st===0){if(stock.milk<=4||stock.water<=5){h.want=stock.milk*1.2<=stock.water?'milk':'water';h.st=1;h.want==='milk'?go(7.5,12.5):go(22.5,11.5);h.t=1}else h.t=1}else if(h.st===1){h.st=2;go(14,16.5);h.t=.4}else{stock[h.want]=CAP[h.want];E.floater('Full again',13,15,1.6);S.splash();h.st=0;h.t=1.5}}}
      if(dirty)hud();if(firstAim>0){firstAim-=dt;const b=best();G.guide=b}else G.guide=null;
      if(!open&&!closing){closing=true;const w=word('closed');G.toast(`${w.ro}: ${w.en}. Finish serving the last few.`,3.5);G.learn('closed')}
      if(closing&&!G.over&&(!cust.some(q=>q.st==='wait'||q.st==='in'||q.st==='eat')||clock>D.len+30)){G.over=true;G.after(1,()=>endDay(G,{earn,served,lost}))}},
    press(){dragT=0},
    tap(p){if(chat&&chat.open)return;const h=pickAt(p.sx,p.sy);S.tap();if(h){goto(h.s)}else{task=null;busyT=0;me.look=null;me.path=route(me.x,me.y,clamp(p.x,0,29.9),clamp(p.y,2,27.9))}},
    key(k){if(k===' '||k==='Enter'){if(chat&&chat.open)return true;const l=live().map(s=>({s,d:dist(me.x,me.y,...(s.at||[s.x,s.y]))-(s.cust&&units(s.cust).some(o=>hand.includes(o.id))?1:0)-(s.k==='bin'?-1:0)})).filter(o=>o.d<2.3).sort((a,b)=>a.d-b.d)[0];if(l)goto(l.s);return true}},
    hint(){reveal=6;dirty=true;const b=best();G.guide=b;return true},
    aim(){if(T&&step_&&step_.k==='walk')return{w:[14.5,15.9,0]};if(chat&&chat.open)return{b:G.btns.findIndex(x=>x._b.w===CHATS[di][1])};if(G.hintT<=0&&(task||busyT>0))return null;const s=best();if(!s)return null;const q=E.screen(s.x,s.y,s.z||0),i=E.inset;if(q[0]>20&&q[0]<E.W-20&&q[1]>i.t+30&&q[1]<E.H-i.b-10)return{w:[s.x,s.y,s.z||0]};if(me.path.length&&G.hintT<=0)return null;let r=gridPath(me.x,me.y,...(s.at||[s.x,s.y]),!s.at),n=r.slice(0,9).reverse().find(v=>{const a=E.screen(v[0],v[1]);return a[0]>20&&a[0]<E.W-20&&a[1]>i.t&&a[1]<E.H-i.b&&!pickAt(a[0],a[1])});if(!n&&q[0]>8&&q[0]<E.W-8&&q[1]>8&&q[1]<E.H-8)return{w:[s.x,s.y,s.z||0]};n=n||r[Math.min(r.length-1,3)];return n?{w:[n[0],n[1],0]}:null},
    coach:T&&coachSay,
    peek:()=>({auto,parrot,solids,spoken,clock,earn,served,lost,hand,stock,cust,me,task})}}

function endDay(G,r){
  const di=G.li,T=GOALS[di],n=r.earn>=T[2]?3:r.earn>=T[1]?2:r.earn>=T[0]?1:0,id='kada'+(di+1);if(n)SV.stars[id]=Math.max(SV.stars[id]||0,n);K().money+=r.earn;const best=r.time?K().best=Math.max(K().best||0,r.earn):0;save();n?S.win():S.bad();G.ended=true;$('act').textContent='';$('ask').textContent='';
  const p=mk('div','paper');p.append(stars(n),mk('h2','',r.time?`You lasted ${Math.floor(r.time/60)} min ${Math.floor(r.time%60)} s`:di===9&&n?'The procession stopped at your door':n===3?'Adipoli! What a day':n?'A good day\'s work':'A slow day'),mk('p','',`${di===9&&n?'Grandmother is crying happy tears. Ten days ago nobody came here. ':''}You took ₹${r.earn} from ${r.served} order${r.served===1?'':'s'}${r.time?`. Your best is ₹${best}`:r.lost?`, and ${r.lost} got away`:', and nobody left hungry'}. ${n<3?`₹${T[n]} earns ${n?'the next':'your first'} star.`:''}`));
  const w=mk('div','wg');G.L.words.forEach(i=>w.append(wcard(i,36,true)));p.append(w);const row=mk('div','row'),a=mk('button','pill','Play again'),b=mk('button','go',di<9?'Spend your money':di===9?'Celebrate':'Spend your money');a.onclick=()=>openLevel(G.gi,di);b.id='bNext';b.onclick=()=>di===9?location.hash='kada':di>9?upgrades(()=>openLevel(3,10),'Open again',11):upgrades(()=>location.hash='kada-'+(di+2),'Open day '+(di+2),di+2);row.append(a,b);p.append(row);sheet(p);b.focus({preventScroll:true})}
function upgrades(next,label,day){
  const p=mk('div','paper'),k=K(),draw_=()=>{p.textContent='';p.append(mk('h2','',`You have ₹${k.money}`),mk('p','','Spend it on the shop, or save up for something bigger.'));const l=mk('div','ups');for(const u of UPS){const n=lvl(u.id),max=n>=u.cost.length,lock=(u.day||0)>day,b=mk('button','up'+(max?' max':''));b.append(pic(u.pic,48));const x=mk('span','x');x.append(mk('b','',u.name),mk('span','',max?u.d[n-1]:lock?`Useful from day ${u.day}`:u.d[n]));b.append(x,mk('span','pr',max?'Got it':'₹'+u.cost[n]));b.disabled=max||lock||k.money<u.cost[n];b.onclick=()=>{k.money-=u.cost[n];k.up[u.id]=n+1;save();S.start();S.good();const y=$('sheet').scrollTop;draw_();$('sheet').scrollTop=y};l.append(b)}p.append(l,mk('h2','ph','Make it yours'),mk('p','',`Everything here shows up in the shop, and each one earns 6% more in tips.`));const e=mk('div','ups');for(const u of DECOR){const got=lvl(u.id),b=mk('button','up'+(got?' max':''));b.append(pic(u.pic,48));const x=mk('span','x');x.append(mk('b','',u.name),mk('span','',u.d));b.append(x,mk('span','pr',got?'Got it':'₹'+u.cost));b.disabled=!!got||k.money<u.cost;b.onclick=()=>{k.money-=u.cost;k.up[u.id]=1;save();S.start();S.good();const y=$('sheet').scrollTop;draw_();$('sheet').scrollTop=y};e.append(b)}p.append(e);const r=mk('div','row'),g_=mk('button','go',label);g_.id='bGo';g_.onclick=next;r.append(g_);p.append(r)};draw_();sheet(p)}

GAMES.push({id:'kada',name:'Ammu\'s Chaayakkada',tag:'Run Grandmother\'s tea shop. Brew, cook, fetch, deliver and race the train, for customers who only speak Malayalam.',root:294,list:'Day',
  levels:DAYS_.map((d,i)=>({...d,make:G=>makeDay(G,i),intro(p,go){const T=GOALS[i],h=mk('div','who');h.append(pic('p:'+d.who,92));const x=mk('div');x.append(mk('h2','',`Day ${i+1}: ${d.name}`),mk('p','',d.story));h.append(x);p.append(h);const w=mk('div','wg');d.words.forEach(k=>w.append(wcard(k,40)));p.append(w,mk('p','goal',`Stars at ₹${T[0]}, ₹${T[1]} and ₹${T[2]}`));const r=mk('div','row');if(K().money>=60&&i){const u=mk('button','pill','Upgrades');u.onclick=()=>upgrades(()=>openLevel(3,i),'Back to day '+(i+1),i+1);r.append(u)}r.append(go);p.append(r)}})),
  scene(){E.fit([0,0,8,8],2.8);E.begin('#79c267');meadow([-1,-1,9,9]);E.flush();now(roomArt(),0,0);wallDecor(0,0);if(lvl('cat'))E.bill(()=>draw('cat'),7.3,7.4,0,46,{fix:1});if(lvl('pots'))prop('w_d_pot',8.5,7.6);if(lvl('parrot'))prop('w_d_parrot',7.4,1.2);const T=(n,x,y,s=1)=>prop(n,x,y,{s});T('w_k_tea',2.4,.8);T('w_k_coffee',4.2,.8);T('w_stove',.9,3,.62);E.add(9.2,()=>now('w_k_island',5,3.7));for(let i=0;i<3;i++){E.bill(()=>draw('banana'),4.3+i*.2,3.8-i*.2,.8,38,{shadow:0,b:2});E.bill(()=>draw('vada'),5.4+i*.2,3.8-i*.2,.8,38,{shadow:0,b:2})}
    for(const[x,y]of[[2.6,6.3],[6.2,6.1]]){T('w_k_cafe',x,y);T('w_k_seat',x-1,y);T('w_k_seat',x,y-1)}E.bill(()=>person(PEOPLE.appooppan,{sit:1}),1.6,6.3,.16,74,{shadow:0});E.bill(()=>person(PEOPLE.chechi,{sit:1}),6.2,5.1,.16,74,{shadow:0});thing('tea',2.4,6.2,.58,34,{b:.6});thing('dosa',6.1,6.0,.58,40,{b:.6});
    E.bill(()=>{person(PEOPLE.ammu,{hold:1});c.save();c.translate(5,-25);c.scale(.27,.27);draw('tea');c.translate(48,8);draw('coffee');c.restore()},4.1,5.4,0,88);drawE(9.6,4.2,{flip:true,trunk:.5+Math.sin(E.t)*.4},110);palm(9.8,1.4,1.05)}});
