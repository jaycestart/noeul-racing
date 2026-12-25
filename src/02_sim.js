// 자동차 물리와 상대 AI. 사람과 AI 가 똑같은 stepCar 를 쓴다.
const CARS=[
 {id:'breeze',name:'산들바람 S',price:0,desc:'다루기 쉬운 첫 차',top:60,acc:17,grip:1.06,nit:1,shape:0,col:0},
 {id:'shower',name:'소나기 R',price:3000,desc:'가볍고 빠른 가속',top:63,acc:20,grip:1.09,nit:1,shape:1,col:1},
 {id:'whirl',name:'회오리 GT',price:7000,desc:'코너에 강한 그란투리스모',top:66,acc:20,grip:1.17,nit:1.05,shape:2,col:2},
 {id:'bolt',name:'번개 X',price:14000,desc:'직선에서 폭발하는 니트로',top:70,acc:22,grip:1.14,nit:1.25,shape:3,col:3},
 {id:'meteor',name:'유성 Ω',price:24000,desc:'어디서나 빠른 슈퍼카',top:74,acc:25,grip:1.21,nit:1.25,shape:4,col:4},
 {id:'gust',name:'돌풍 RS',price:36000,desc:'서킷에서 다듬은 경량 레이서',top:75,acc:27,grip:1.27,nit:1.2,shape:5,col:8},
 {id:'galaxy',name:'은하 LM',price:50000,desc:'내구 레이스를 달리던 긴 꼬리',top:78,acc:26,grip:1.27,nit:1.35,shape:6,col:5},
 {id:'dusk',name:'황혼 V',price:70000,desc:'칼날처럼 납작한 쐐기',top:80,acc:28,grip:1.26,nit:1.4,shape:7,col:10},
 {id:'polar',name:'백야 E',price:95000,desc:'소리 없이 튀어 나가는 전기차',top:79,acc:33,grip:1.31,nit:1.3,shape:8,col:9},
 {id:'zero',name:'천둥 제로',price:130000,desc:'네 바퀴 가운데 가장 빠른 꿈의 차',top:84,acc:32,grip:1.34,nit:1.5,shape:9,col:6},
 // 오토바이: 가속이 빠르고 폭이 좁아 틈으로 빠져나가지만, 코너는 같은 값의 차보다 약하다
 {id:'swallow',name:'제비 125',price:5000,desc:'오토바이 · 가볍게 튀어 나가는 첫 오토바이',top:62,acc:23,grip:1.05,nit:1,bike:1,col:3},
 {id:'falcon',name:'송골매 600',price:30000,desc:'오토바이 · 바람을 가르는 스포츠 바이크',top:73,acc:30,grip:1.16,nit:1.2,bike:1,col:1},
 {id:'panther',name:'흑표 1000',price:85000,desc:'오토바이 · 앞바퀴가 들리는 슈퍼바이크',top:81,acc:34,grip:1.22,nit:1.35,bike:1,col:6},
 {id:'ghost',name:'유령 제로',price:150000,desc:'오토바이 · 소리 없이 사라지는 전기 바이크',top:85,acc:37,grip:1.27,nit:1.5,bike:1,col:9}];
const HL=c=>CARS[c.car]?.bike?1.25:2.15,HW=c=>CARS[c.car]?.bike?.48:.99;
// 특수 부품: 차마다 세 개까지 단다. 단계(1~3)는 모든 차가 함께 쓴다
const PLV=['','Ⅰ','Ⅱ','Ⅲ'],PSLOT=3,PARTS=[
 {id:'mag',name:'동전 자석',col:'#ffd040',cost:2000,ef:l=>`동전을 ${(1.9+1.3*l).toFixed(1)}m 옆에서도 끌어온다`},
 {id:'luck',name:'행운의 배지',col:'#7dff8a',cost:3000,ef:l=>`레이스에서 받는 골드 +${8*l}%`},
 {id:'start',name:'로켓 출발',col:'#ff8a3c',cost:2500,ef:l=>`출발할 때 언제나 가속하고, 완벽한 출발은 ${35*l}% 더 길다`},
 {id:'turbo',name:'터보 연장',col:'#c070ff',cost:3500,ef:l=>`드리프트 뒤 가속 시간 +${20*l}%`},
 {id:'drift',name:'드리프트 충전기',col:'#ff5fb0',cost:3500,ef:l=>`드리프트로 모으는 니트로 +${25*l}%`},
 {id:'regen',name:'자동 충전기',col:'#50e0ff',cost:4000,ef:l=>`니트로가 1초에 ${(1.2*l).toFixed(1)}씩 저절로 찬다`},
 {id:'over',name:'과급 니트로',col:'#5088ff',cost:4500,ef:l=>`니트로를 쓸 때 최고 속도 +${(1.6*l).toFixed(1)}%`},
 {id:'draft',name:'바람 가르개',col:'#a8f0ff',cost:3000,ef:l=>`앞차 뒤에서 받는 가속 +${40*l}%`},
 {id:'pad',name:'발판 증폭기',col:'#40ffd0',cost:2500,ef:l=>`가속 발판 효과 시간 +${30*l}%`},
 {id:'armor',name:'충격 흡수기',col:'#d0d8e8',cost:2500,ef:l=>`벽에 부딪힐 때 잃는 속도 -${25*l}%`},
 {id:'offr',name:'험지 타이어',col:'#c89050',cost:2500,ef:l=>`길 밖에서 느려지는 정도 -${22*l}%`},
 {id:'ice',name:'눈길 스파이크',col:'#e8f8ff',cost:3000,ef:l=>`미끄러운 길에서 잃는 접지력 -${30*l}%`}];
const PCOST=(q,l)=>q.cost*[1,2.5,5][l],pt=(c,k)=>c.pt&&c.pt[k]||0,gripOf=(T,c)=>{const g=T.def.grip;return g<1?lerp(g,1,.3*pt(c,'ice')):g};
const UPS=[['eng','엔진','최고 속도'],['tur','터보','가속'],['tir','타이어','코너링'],['nit','니트로','부스터 지속']];
const UPCOST=[200,400,700,1100,1600];
const statOf=(c,u)=>({top:c.top*(1+.018*u.eng),acc:c.acc*(1+.045*u.tur),grip:c.grip*(1+.018*u.tir),nit:c.nit*(1+.08*u.nit)});
const rateOf=(v,g)=>1.35*g*Math.min(1,v/9)/(1+v/40);
const cornerV=(k,g)=>20*(-1+Math.sqrt(1+.135*g/Math.max(1e-5,Math.abs(k))));
function newCar(T,s,lat,st,extra){const p=at(T,s,lat);return Object.assign({x:p.x,y:p.y,z:p.z,vy:0,h:p.th,d:p.th,v:0,st:0,s:((s%T.N)+T.N)%T.N,lap:s<0?-1:0,lat,stat:st,drift:0,dt:0,slip:0,gauge:30,boost:0,nitro:false,air:0,coins:0,off:false,mul:1,draft:0,fin:0,stuck:0,laps:[],lapT:0,in:{thr:0,brk:0,steer:0,drift:0,nitro:0},ev:[]},extra)}
function stepCar(T,c,dt){
  const I=c.in,S=c.stat,g=S.grip*gripOf(T,c),ground=c.air<=.02;
  c.st+=clamp(I.steer-c.st,-dt*(I.steer*c.st<0||!I.steer?9:5),dt*(I.steer*c.st<0||!I.steer?9:5));
  // 드리프트
  if(!c.drift&&I.drift&&Math.abs(c.st)>.25&&c.v>20&&ground){c.drift=Math.sign(c.st);c.dt=0;c.ev.push('drift')}
  if(c.drift&&(!I.drift||c.v<14)){if(c.dt>.7){const l=c.dt>2?3:c.dt>1.3?2:1;c.boost=Math.max(c.boost,(.35+.3*l)*(1+.2*pt(c,'turbo')));c.ev.push('turbo'+l)}c.drift=0;c.dt=0}
  const r=rateOf(Math.abs(c.v),g)*(ground?1:.25);let w;
  // 드리프트는 옆으로 밀리지 않고 더 급하게 도는 것이다. 차 앞머리는 안쪽으로 살짝만 돌아간다
  if(c.drift){c.dt+=dt;w=r*(.95*c.drift+.6*c.st);c.gauge=Math.min(100,c.gauge+dt*15*(1+.25*pt(c,'drift')))}else w=r*c.st*(c.v<0?-1:1);
  c.d-=w*dt;const sl=c.drift?c.drift*(.12+.07*c.st*c.drift):c.st*.05*Math.min(1,c.v/30);c.slip+=(sl-c.slip)*Math.min(1,dt*7);c.h=c.d-c.slip;
  // 엔진
  if(c.pt?.regen&&!c.nitro)c.gauge=Math.min(100,c.gauge+dt*1.2*c.pt.regen);
  c.nitro=!!I.nitro&&c.gauge>0&&c.v>5;if(c.nitro){c.gauge=Math.max(0,c.gauge-dt*30/S.nit);if(!c.nOn){c.nOn=1;c.ev.push('nitro')}}else c.nOn=0;
  c.boost=Math.max(0,c.boost-dt);const bo=c.nitro||c.boost>0;
  let top=S.top*c.mul*(bo?1.24+(c.nitro?.016*1.24*pt(c,'over'):0):1)*(1+.05*c.draft*(1+.4*pt(c,'draft'))),acc=S.acc*c.mul*(bo?1.75:1);
  if(c.off&&!c.boost){const k=.22*pt(c,'offr');top*=lerp(.55,1,k);acc*=lerp(.8,1,k)}
  let a=0;
  if(I.thr&&c.v<top)a=(acc*(1-(c.v/top)**2)+1.5)*I.thr;if(I.brk&&c.v>.5)a=-34;else if(I.brk&&!I.thr)a=c.v>-11?-12:0;else if(!I.thr)a=-Math.sign(c.v)*Math.min(6,Math.abs(c.v)/dt);
  if(c.v>top)a-=c.off?26:9;if(c.drift)a-=2.6;else a-=Math.abs(c.st)*c.v*.03;
  if(ground)a-=clamp(c.slope||0,-.2,.2)*8;else a*=.3;
  c.v+=a*dt;
  c.x+=Math.sin(c.d)*c.v*dt;c.z+=Math.cos(c.d)*c.v*dt;
  // 길 위 위치
  const o=locate(T,c.x,c.z,c.s),N=T.N;let ds=o.s-c.s;if(ds<-N/2)c.lap++,ds+=N;else if(ds>N/2)c.lap--,ds-=N;c.s=o.s;c.lat=o.lat;c.slope=o.slope*Math.cos(c.d-o.th);c.bank=o.bank;c.rel=wrapA(c.d-o.th);
  c.off=Math.abs(c.lat)>T.hw+.4;
  const W=T.wall-1;
  if(Math.abs(c.lat)>W){const sg=Math.sign(c.lat),p=at(T,c.s,sg*W);c.x=p.x;c.z=p.z;c.lat=sg*W;
    const rx=-Math.cos(o.th),rz=Math.sin(o.th),fx=Math.sin(o.th),fz=Math.cos(o.th);let vx=Math.sin(c.d)*c.v,vz=Math.cos(c.d)*c.v,vl=vx*rx+vz*rz,vf=vx*fx+vz*fz;
    if(vl*sg>0){const hit=Math.abs(vl);vf*=1-Math.min(.5,hit*.014)*(1-.25*pt(c,'armor'));vl=-vl*.3;vx=rx*vl+fx*vf;vz=rz*vl+fz*vf;const nv=Math.hypot(vx,vz);
      if(c.v>=0&&nv>.3){c.d=Math.atan2(vx,vz);c.v=nv}else c.v*=.5;if(hit>5){c.drift=0;c.ev.push(hit>14?'crash':'scrape')}else c.ev.push('rub')}}
  // 높이
  const gy=o.y0+o.bank*c.lat;c.vy-=26*dt;c.y+=c.vy*dt;if(c.y<=gy+.02){if(c.air>.25)c.ev.push('land');c.vy=Math.max(-30,(gy-(c.gy??gy))/dt);if(Math.abs(c.vy)>25)c.vy=0;c.y=gy;c.air=0}else c.air+=dt;c.gy=gy;
  // 발판·동전
  if(c.air<.1){for(const q of T.pads){const e=Math.abs(q.s-c.s);if(e<1.3&&Math.abs(q.lat-c.lat)<2.6&&!(c.padT>0)){c.boost=Math.max(c.boost,1.1*(1+.3*pt(c,'pad')));c.padT=.6;c.ev.push('pad')}}
    for(const q of T.coins)if(q.cd<=0&&Math.abs(q.s-c.s)<.7+.35*pt(c,'mag')&&Math.abs(q.lat-c.lat)<1.9+1.3*pt(c,'mag')){q.cd=9;c.coins++;c.gauge=Math.min(100,c.gauge+4);c.ev.push('coin')}}
  c.padT=Math.max(0,(c.padT||0)-dt)}
const prog=(T,c)=>c.lap*T.N+c.s;
const AIP=[{corner:.84,pow:.9,nit:.15,rub:.05},{corner:.94,pow:.965,nit:.5,rub:.05},{corner:1.02,pow:1.01,nit:1,rub:.035}];
function think(T,c,cars,P,dt){
  const N=T.N,I=c.in,g=c.stat.grip*gripOf(T,c);
  // 앞차 피하기
  let av=0;for(const o of cars)if(o!==c){let ds=(o.lap*N+o.s-c.lap*N-c.s)*STEP;if(ds>1&&ds<14+Math.max(0,c.v-o.v)*1.6&&Math.abs(o.lat-c.lat)<3.2){av=o.lat>0?-3.6:3.6;if(Math.abs(o.lat-c.lat)>.8)av=c.lat<o.lat?-3.4:3.4;av+=o.lat;break}}
  const bias=c.bias||0,L=12+c.v*.5,ts=c.s+L/STEP,ti=(ts|0)%N;const want=clamp(av?av:T.line[ti]+bias,-T.hw+1.8,T.hw-1.8);c.tl=(c.tl??c.lat)+clamp(want-(c.tl??c.lat),-dt*9,dt*9);
  const p=at(T,ts,c.tl),dx=p.x-c.x,dz=p.z-c.z,e=wrapA(c.d-Math.atan2(dx,dz)),need=2*Math.max(6,c.v)*Math.sin(clamp(e,-1.4,1.4))/Math.max(6,Math.hypot(dx,dz)),r=rateOf(Math.max(4,c.v),g);
  let lim=1e9,mk=0;for(let k=0;k<44;k++){const i=((c.s|0)+k)%N,kk=Math.abs(T.lk[i]);if(k<14)mk=Math.max(mk,kk);const vc=cornerV(kk,g*P.corner*1.12);lim=Math.min(lim,Math.sqrt(vc*vc+2*24*Math.max(0,k*STEP-4)))}
  const rq=need/r;
  if(!c.drift)I.drift=Math.abs(rq)>.92&&c.v>26&&mk>.009&&P.corner>.86?1:0;else if(Math.abs(rq)<.5||rq*c.drift<0)I.drift=0;
  I.steer=clamp(c.drift?(rq-.95*c.drift)/.6:rq*1.15,-1,1);
  I.brk=c.v>lim+1.5?1:0;I.thr=I.brk?0:1;I.nitro=!I.brk&&mk<.006&&(c.nitro?c.gauge>2:c.gauge>55&&c.rnd()<P.nit*dt*1.5)?1:0;
  if(c.v<3)c.stuck+=dt;else c.stuck=0;if(c.stuck>2.5)respawn(T,c)}
// 운전 도우미(모바일 기본): u(-1~1) 는 '길을 기준으로' 옆으로 가라는 뜻이다. 가만히 두면 길을 따라가고, 급한 코너 앞에서는 저절로 줄인다
function assist(T,c,I,u){
  if(c.v<7||Math.cos(wrapA(c.d-T.th[(c.s|0)%T.N]))<.35){I.steer=u;return}
  const N=T.N,g=c.stat.grip*gripOf(T,c),L=9+c.v*.42,m=T.hw-2,p=at(T,c.s+L/STEP,clamp(u?c.lat+u*(5+c.v*.06):c.lat*.9,-m,m)),dx=p.x-c.x,dz=p.z-c.z,e=wrapA(c.d-Math.atan2(dx,dz)),rq=2*c.v*Math.sin(clamp(e,-1.4,1.4))/Math.max(6,Math.hypot(dx,dz))/rateOf(c.v,g);
  let lim=1e9,k0=0;for(let k=0;k<40;k++){const kk=T.K[((c.s|0)+k)%N];if(k<9&&Math.abs(kk)>Math.abs(k0))k0=kk;const vc=cornerV(kk,g*(I.drift?1.25:1.06));lim=Math.min(lim,Math.sqrt(vc*vc+2*24*Math.max(0,k*STEP-6)))}
  // 드리프트는 방향을 안 눌러도 코너 쪽으로 걸린다
  if(I.drift&&!c.drift){const q=Math.abs(k0)>.005?Math.sign(k0):u;if(q&&rq*q>.6){I.steer=q;return}I.drift=0}
  if(c.drift&&c.dt>.3&&rq*c.drift<.25)I.drift=0;
  I.steer=clamp(c.drift&&I.drift?(rq-.95*c.drift)/.6:rq*1.15,-1,1);
  if(c.v>lim+3&&!I.brk){I.brk=1;I.thr=0;I.nitro=0}}
function respawn(T,c){const p=at(T,c.s,0);c.x=p.x;c.z=p.z;c.y=p.y;c.d=c.h=p.th;c.v=12;c.vy=0;c.drift=0;c.slip=0;c.stuck=0;c.lat=0;c.gy=p.y}
function collide(cars){for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j],dx=b.x-a.x,dz=b.z-a.z;if(dx*dx+dz*dz>25||Math.abs(a.y-b.y)>1.6)continue;
  const h=a.d,fx=Math.sin(h),fz=Math.cos(h),f=dx*fx+dz*fz,l=-dx*fz+dz*fx,pf=HL(a)+HL(b)-Math.abs(f),pl=HW(a)+HW(b)-Math.abs(l);if(pf<=0||pl<=0)continue;
  let nx,nz,p;if(pl<pf*.6){const s=l<0?-1:1;nx=-fz*s;nz=fx*s;p=pl}else{const s=f<0?-1:1;nx=fx*s;nz=fz*s;p=pf}
  if(a.net&&b.net)continue;const wa=a.net?0:b.net?1:.5,wb=1-wa;a.x-=nx*p*wa;a.z-=nz*p*wa;b.x+=nx*p*wb;b.z+=nz*p*wb;
  let ax=Math.sin(a.d)*a.v,az=Math.cos(a.d)*a.v,bx=Math.sin(b.d)*b.v,bz=Math.cos(b.d)*b.v;const rv=(ax-bx)*nx+(az-bz)*nz;if(rv<=0)continue;const J=rv*.62;ax-=nx*J;az-=nz*J;bx+=nx*J;bz+=nz*J;
  for(const[c,x,z]of[[a,ax,az],[b,bx,bz]]){if(c.net)continue;const v=Math.hypot(x,z);if(c.v>2&&v>2){let nd=wrapA(Math.atan2(x,z)-c.d);c.d+=clamp(nd,-.12,.12);c.v=v}else if(c.v>=0)c.v=v*Math.sign(x*Math.sin(c.d)+z*Math.cos(c.d)||1)}
  if(rv>2.5){a.ev.push('bump');b.ev.push('bump')}}}
// 경주 한 판. 사람들은 출발선 뒤쪽 자리에 나란히 선다
const slotOf=(k,bots)=>bots?Math.min(4,8-k):0;
function newRace(T,o){// o: mode, diff, pstat, pcar, laps, seed
  const r=rng(o.seed||1),hu=o.humans,n=o.mode==='time'?1:hu&&!o.bots?hu.length:8,cars=[],slot0=hu?slotOf(hu.length,o.bots):0,slot=hu?slot0+(o.local||0):o.mode==='time'?0:o.slot??5;
  const R={T,mode:o.mode,np:o.pt?Object.keys(o.pt).length:0,diff:o.diff,laps:o.laps||T.def.laps,cars,t:0,cd:3.6,phase:'grid',P:AIP[o.diff]};
  const names=['한별','도윤','서리','마루','가온','누리','하람','보라'];
  const base=statOf(CARS[Math.min(4,o.diff+1)],{eng:0,tur:0,tir:0,nit:0});
  for(let i=0;i<n;i++){const hm=hu&&hu[i-slot0],me=i===slot,s=-3-i*2.2,lat=i%2?3.2:-3.2;let st=o.pstat;
    if(!me&&!hm){const q=.965+.05*(n-i)/n+r()*.012,m=k=>lerp(base[k],o.pstat[k],.72)*(k==='grip'?1:R.P.pow*q);st={top:m('top'),acc:m('acc'),grip:m('grip'),nit:1}}
    cars.push(newCar(T,s,lat,st,{id:i,me,human:me||!!hm,name:hm?hm.name:me?'나':names[i],rnd:rng(i*991+(o.seed||1)),bias:me||hm?0:(r()-.5)*3,pt:me&&!hu?o.pt:null,car:hm?hm.car:me?o.pcar:(i*2+o.diff+(o.seed||0))%CARS.length,col:hm?hm.col:me?-1:i}))}
  // 내가 부품을 달면 상대도 같은 수만큼 단다
  if(R.np&&!hu)for(const c of cars)if(!c.me){c.pt={};for(let k=0;k<R.np;k++)c.pt[PARTS[r()*PARTS.length|0].id]=o.diff+1}
  T.coins.forEach(c=>c.cd=0);R.me=cars[slot];if(o.split)R.p2=cars[slot0+1];return R}
function stepRace(R,dt,auto){const T=R.T;
  if(R.phase==='grid'){R.cd-=dt;const m=R.me;if(m.in.thr){m.rev=(m.rev||0)+dt}else m.rev=0;if(R.cd<=0){R.phase='race';if(m.rev>.05&&m.rev<1.05){m.boost=1.3*(1+.35*pt(m,'start'));m.ev.push('perfect')}else for(const c of R.cars)if(pt(c,'start'))c.boost=.45*pt(c,'start')}return}
  R.t+=dt;for(const c of T.coins)c.cd-=dt;
  const mp=Math.max(...R.cars.filter(c=>c.human).map(c=>prog(T,c)));
  for(const c of R.cars){
    if(c.net){netMove(T,c,dt);continue}
    if(!c.human||c.fin||auto||R.ap){think(T,c,R.cars,c.fin||R.ap?AIP[0]:R.P,dt);if(R.ap){c.in.nitro=0;if(c.v>R.ap)c.in.thr=0}}if(R.drive)c.gauge=100;
    if(!c.human)c.mul=1+clamp((mp-prog(T,c))*STEP/260,-1,1)*R.P.rub;
    c.draft=0;for(const o of R.cars)if(o!==c){const f=(o.x-c.x)*Math.sin(c.d)+(o.z-c.z)*Math.cos(c.d),l=Math.abs(-(o.x-c.x)*Math.cos(c.d)+(o.z-c.z)*Math.sin(c.d));if(f>4&&f<24&&l<2.2&&c.v>30)c.draft=1}
    if(c.draft)c.gauge=Math.min(100,c.gauge+dt*6);
    const l0=c.lap;stepCar(T,c,dt);if(!c.fin)c.lapT+=dt;
    if(R.free){if(c.lap>l0&&c.lap>(c.best??0)){c.best=c.lap;c.lapT=0}if(c.lap>(c.done??-1)&&c.s>=T.fin&&c.s<T.fin+30){c.done=c.lap;c.laps.push(c.lapT);c.ev.push('sec')}}else if(T.fin){if(!c.fin&&prog(T,c)>=T.fin){c.laps.push(c.lapT);c.fin=R.t;c.ev.push('finish')}}else if(R.drive);else if(c.lap>l0&&c.lap>(c.best??0)){c.best=c.lap;c.laps.push(c.lapT);c.lapT=0;c.ev.push('lap');if(c.lap>=R.laps&&!c.fin){c.fin=R.t;c.ev.push('finish')}}}
  collide(R.cars);
  R.order=[...R.cars].sort((a,b)=>a.fin&&b.fin?a.fin-b.fin:a.fin?-1:b.fin?1:prog(T,b)-prog(T,a));R.order.forEach((c,i)=>{if(!c.fin||!c.pos)c.pos=i+1;if(c.fin)c.pos=i+1})}
// 친구 화면에서 움직이는 차: 받은 위치를 이어 달리게 하고 부드럽게 맞춘다
function netMove(T,c,dt){const q=c.net;q.age+=dt;if(q.age>1.2)q.v*=1-Math.min(1,dt*1.5);q.x+=Math.sin(q.d)*q.v*dt;q.z+=Math.cos(q.d)*q.v*dt;c.v=q.v;c.x+=Math.sin(q.d)*q.v*dt;c.z+=Math.cos(q.d)*q.v*dt;const f=Math.hypot(q.x-c.x,q.z-c.z)>25?1:1-Math.exp(-dt*9);c.x+=(q.x-c.x)*f;c.z+=(q.z-c.z)*f;c.d+=wrapA(q.d-c.d)*f;c.h+=wrapA(q.h-c.h)*f;c.st+=(q.st-c.st)*f;
  const o=locate(T,c.x,c.z,c.s,q.jump?T.N>>1:8),N=T.N;q.jump=0;let ds=o.s-c.s;if(ds<-N/2)c.lap++;else if(ds>N/2)c.lap--;c.s=o.s;c.lat=o.lat;c.slope=o.slope*Math.cos(c.d-o.th);c.bank=o.bank;c.rel=wrapA(c.d-o.th);c.off=Math.abs(c.lat)>T.hw+.4;const gy=o.y0+o.bank*c.lat;c.y=q.air?Math.max(gy,c.y+(q.y-c.y)*f):gy;c.air=q.air?.2:0;c.draft=0}
const packCar=c=>[c.id,+c.x.toFixed(2),+c.y.toFixed(2),+c.z.toFixed(2),+c.h.toFixed(3),+c.d.toFixed(3),+c.v.toFixed(2),+c.st.toFixed(2),+c.s.toFixed(1),c.lap,(c.nitro?1:0)|(c.boost>0?2:0)|(c.in.brk?4:0)|(c.air>.05?8:0)|(c.drift>0?16:c.drift<0?32:0),+(c.fin||0).toFixed(2),c.coins];
function unpackCar(T,c,a){if(a.length!==13||a.some(v=>!Number.isFinite(v)))return;const q=c.net,s=((a[8]%T.N)+T.N)%T.N;Object.assign(q,{x:a[1],y:a[2],z:a[3],h:a[4],d:a[5],v:clamp(a[6],-20,130),st:clamp(a[7],-1,1),air:a[10]&8,age:0});if(Math.abs(s-c.s)>30&&Math.abs(s-c.s)<T.N-30)q.jump=1;c.lap=a[9]+(s-c.s>T.N/2?1:c.s-s>T.N/2?-1:0);if(Math.abs(c.lap-a[9])>1)c.lap=a[9];c.nitro=!!(a[10]&1);c.boost=a[10]&2?.2:0;c.in.brk=a[10]&4?1:0;const dr=a[10]&16?1:a[10]&32?-1:0;if(dr&&!c.drift)c.dt=0;c.dt+=.07;c.drift=dr;if(a[11]&&!c.fin)c.fin=a[11];c.coins=a[12]}
function finalTimes(R){return R.order.map(c=>({c,t:c.fin||R.t+Math.max(1,(R.laps*R.T.N-prog(R.T,c))*STEP/52)})).sort((a,b)=>a.t-b.t)}
