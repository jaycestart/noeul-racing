// 친구와 달리기: 한 화면 2인, 온라인 방(여덟 명까지)
//  방장(role 0)이 가운데서 전달한다. 저마다 자기 차를 몰아 위치를 보내고, AI 차는 방장 화면이 몬다
let NET=null,joinCode='';const FAIR=statOf(CARS[2],{eng:0,tur:0,tir:0,nit:0});// 친구 대결은 어떤 차를 골라도 성능이 같다
const sw=i=>`<i class="sw" style="background:${PAINT[i]}"></i>`,cycTrack=(o)=>d=>{let i=o.track;do i=(i+d+TRACKS.length)%TRACKS.length;while(locked(i));o.track=i};
const M_help2=(back,t='돌아가기')=>({title:'2인 조작법',items:()=>[{t,go:back}],back,head:()=>HELP2+'<ul><li>게임패드를 꽂으면 2P가 패드로 달릴 수 있습니다.</li><li>키보드에 따라 여러 키를 한꺼번에 누르면 일부가 안 먹을 수 있습니다. 설정의 자동 가속을 켜면 누를 키가 줄어듭니다.</li></ul>'});
const M_friend=()=>({title:'친구와 달리기',back:()=>open(M_title(),4),items:()=>[{t:'한 화면에서 둘이',dim:!!SV.touch,go:()=>SV.touch?sfx('no'):open(M_duo(),5)},{t:'온라인 방 만들기',go:netHost},{t:'온라인 방 들어가기',go:()=>open(M_join(),1)},{t:'내 이름',inp:SV.name,ph:'이름 입력',set:v=>{SV.name=v;save()}}],foot:()=>[SV.touch?'키보드가 있어야 할 수 있습니다. 모바일에서는 온라인 방을 쓰세요.':'키보드 하나로 화면을 위아래로 나눠 달립니다.','방 번호 네 자리가 나옵니다. 친구에게 알려 주세요.','친구가 알려 준 번호로 들어갑니다.','온라인에서 친구에게 보일 이름입니다.'][sel]});
const M_duo=()=>({title:'한 화면에서 둘이',back:()=>{save();open(M_friend())},items:()=>[{t:'트랙',v:TRACKS[SV.track].name,lr:cycTrack(SV)},{t:'다른 차',v:SV.bots?'AI 6대와 함께':'둘이서만',lr:()=>{SV.bots=SV.bots?0:1}},{t:'난이도',v:DN[SV.diff],lr:cyc(SV,'diff',3)},{t:'2P 자동차',v:CARS[SV.p2car].name,lr:d=>{cyc(SV,'p2car',CARS.length)(d);setShow(SV.p2car,SV.p2col)}},{t:'2P 색상',v:sw(SV.p2col),lr:d=>{cyc(SV,'p2col',PAINT.length)(d);setShow(SV.p2car,SV.p2col)}},{t:'출발',go:()=>{if(locked(SV.track))SV.track=0;save();startRace({mode:'duo',track:SV.track})}}],foot:()=>'공평하게 두 차의 성능은 같습니다. 1P는 차고에서 고른 차로 달립니다.',keys:'<b>↑↓</b> 항목 <b>←→</b> 바꾸기 <b>Enter</b> 출발 <b>Esc</b> 뒤로'});
const M_join=()=>({title:'방 들어가기',back:()=>open(M_friend(),2),items:()=>[{t:'내 이름',inp:SV.name,ph:'이름 입력',set:v=>{SV.name=v;save()}},{t:'방 번호',inp:joinCode,num:1,max:4,ph:'0000',set:v=>{joinCode=v},go:netJoin},{t:'들어가기',go:netJoin}],foot:()=>'방 번호를 입력하고 Enter 를 누르세요.'});
const myName=()=>LINK.cleanName(SV.name||'레이서');
const M_wait=t=>({title:t,noBar:1,back:()=>{netLeave();open(M_friend())},items:()=>[{t:'취소',go:()=>{netLeave();open(M_friend())}}],foot:()=>'몇 초 걸릴 수 있습니다.'});
const M_msg=t=>({title:'알림',back:()=>open(M_friend()),items:()=>[{t:'확인',go:()=>open(M_friend())}],head:()=>`<p class="ntx">${esc(t)}</p>`});
const chip=(m,me)=>`<div${m.lost?' class="lost"':''}>${sw(m.col)}${esc(m.name)} <small>${[me?'나':'',m.id?'':'방장',m.lost?'다시 잇는 중':m.run?'달리는 중':me?'':CARS[m.car].name].filter(Boolean).join(' · ')}</small></div>`;
const botT=(b,n)=>b?`AI 로 채워 ${LINK.MAX}대`:'친구끼리만';
const M_lobby=()=>({title:'대기실',lobby:1,back:()=>{netLeave();open(M_friend())},items:()=>{const h=NET.role===0,own=SV.own,k=NET.mem.filter(m=>!m.lost).length,c=(k,n)=>d=>{cyc(NET.set,k,n)(d);netSet()},mine=[{t:'내 자동차',v:CARS[SV.car].name,lr:d=>{SV.car=own[(own.indexOf(SV.car)+d+own.length)%own.length];setShow(SV.car);netMe()}},{t:'내 색상',v:sw(colOf(SV.car)),lr:d=>{SV.col[SV.car]=(colOf(SV.car)+d+PAINT.length)%PAINT.length;setShow(SV.car);netMe()}}];
  return h?[{t:k>1?`${k}명이 출발`:'친구를 기다리는 중',dim:k<2,go:netGo},{t:'트랙',v:TRACKS[NET.set.track].name,lr:d=>{cycTrack(NET.set)(d);netSet()}},{t:'다른 차',v:botT(NET.set.bots),lr:c('bots',2)},{t:'난이도',v:DN[NET.set.diff],lr:c('diff',3)},...mine]:mine},
  head:()=>`<div class="code"><span>방 번호<br><small>${NET.mem.length}/${LINK.MAX}명</small></span><b>${esc(NET.code)}</b></div><div class="mem">${NET.mem.map(m=>chip(m,m.id===NET.id)).join('')}${NET.mem.length<LINK.MAX?'<div class="no">빈자리</div>':''}</div>${NET.role?`<p class="ntx">${NET.set?`${TRACKS[NET.set.track].name} · ${botT(NET.set.bots)}${NET.set.bots?' · '+DN[NET.set.diff]:''}<br>`:''}방장이 출발을 누르면 시작합니다.</p>`:NET.ask?'<p class="ntx">아직 달리는 친구가 있습니다. 한 번 더 누르면 바로 새로 출발합니다.</p>':''}`,foot:()=>'방 번호를 알려 주면 여덟 명까지 들어옵니다. 어떤 차를 골라도 성능이 같고, 특수 부품은 쓰지 않습니다.',keys:'<b>↑↓</b> 항목 <b>←→</b> 바꾸기 <b>Enter</b> 결정 <b>Esc</b> 방 나가기'});
const relobby=()=>{if(MN&&MN.lobby)show()};
const int=(v,n,d=0)=>Number.isInteger(v)&&v>=0&&v<n?v:d;
// ---- 방 안 사람들
function netMe(){save();if(!NET)return;const m=NET.mem.find(m=>m.id===NET.id);if(m){m.car=SV.car;m.col=colOf(SV.car)}if(NET.role)NET.link.send({t:'me',car:SV.car,col:colOf(SV.car)});else netMem()}
function netMem(){const n=NET;for(const m of n.mem)if(m.id)n.link.to(m.id,{t:'mem',you:m.id,m:n.mem.map(({id,name,car,col,lost,run})=>({id,name,car,col,lost:lost?1:0,run:run?1:0}))});relobby()}
function netSet(){NET.link.send({t:'set',...NET.set})}
// g 경주 번호, live 손님이 모는 차{자리:차}, need 준비를 기다리는 손님, rd 준비된 손님, ai 방장이 떠나 각자 화면의 AI 에게 넘긴 차
function netMake(role){return NET={role,link:null,code:'',id:role?-1:0,mem:role?[]:[{id:0,name:myName(),car:SV.car,col:colOf(SV.car)}],lost:0,set:{track:locked(SV.track)?0:SV.track,bots:SV.bots,diff:SV.diff},tx:0,rx:0,g:0,going:0,up:0,live:new Map(),need:new Set(),rd:new Set(),ai:new Set(),box:new Map()}}
const who=(n,id)=>n.mem.find(m=>m.id===id);
function netHost(){const n=netMake(0),my=f=>(...a)=>{if(NET===n)f(...a)};open(M_wait('방을 만드는 중…'));n.link=LINK.host(myName(),{
  code:my(c=>{n.code=c;open(M_lobby())}),
  join:my((id,name)=>{n.mem.push({id,name:LINK.cleanName(name),car:0,col:0});n.mem.sort((a,b)=>a.id-b.id);sfx('ok');netMem();netSet();if(R)say(`${esc(LINK.cleanName(name))} 님이 대기실에 들어왔습니다`,'',2500)}),
  msg:my((id,o)=>hostMsg(n,id,o)),
  drop:my(id=>{const m=who(n,id);if(m)m.lost=1;n.need.delete(id);netMem();if(R&&n.live.has(id))say(`${esc(m.name)} 님과 다시 잇는 중`,'',2500);netRun()}),
  back:my(id=>{const m=who(n,id);if(m)m.lost=0;netMem();netSet();if(!n.live.has(id))return;if(!n.rd.has(id))n.link.to(id,goFor(n,id));else if(n.going)n.link.to(id,{t:'run',g:n.g});if(n.ai.size)n.link.to(id,{t:'ai',g:n.g,c:[...n.ai]})}),
  gone:my(id=>{const m=who(n,id);n.mem=n.mem.filter(q=>q!==m);n.need.delete(id);if(n.live.has(id)){netAI(n,id);if(R&&m)say(`${esc(m.name)} 님이 나가 AI 가 이어 달립니다`,'',3000)}netMem();netRun()}),
  fail:my(why=>netFail(why))})}
function netJoin(){if(!/^\d{4}$/.test(joinCode)){sfx('no');return}const n=netMake(1),my=f=>(...a)=>{if(NET===n)f(...a)};n.set=null;n.code=joinCode;open(M_wait('방을 찾는 중…'));n.link=LINK.guest(joinCode,myName(),{
  ready:my(()=>{sfx('ok');netMe();open(M_lobby())}),msg:my(o=>guestMsg(n,o)),
  drop:my(()=>{n.lost=1;if(R)say('연결이 끊겨 다시 잇는 중','',2500)}),
  back:my(()=>{n.lost=0;netMe();if(n.g){if(!R||R.mode!=='net')n.link.send({t:'lob',g:n.g});else if(R.me.fin)n.link.send({t:'fin',g:n.g})}}),
  fail:my(why=>netFail(why))})}
function netFail(why){NET=null;const t=LINK.WHY[why]||why||'연결하지 못했습니다.';if(!R)return open(M_msg(t));if(R.mode!=='net')return;R.cars.forEach((c,i)=>toAI(i));R.wait=0;say(t+' 남은 차는 AI 가 달립니다.','',4000);if(mode==='result')show()}
function netLeave(){const n=NET;NET=null;n&&n.link&&n.link.close()}
// ---- 출발
const goFor=(n,id)=>({t:'go',...n.last,i:n.last.h.findIndex(q=>q.id===id)});
function netGo(){const n=NET,on=n.mem.filter(m=>!m.lost);if(on.length<2){sfx('no');return}
  if(n.mem.some(m=>m.id&&m.run&&!m.lost)&&!n.ask){n.ask=1;sfx('no');show();setTimeout(()=>{n.ask=0;if(NET===n)relobby()},5000);return}
  const h=on.map(({id,name,car,col})=>({id,name,car,col})),g=1+(Math.random()*1e6|0),s0=slotOf(h.length,n.set.bots);Object.assign(n,{ask:0,g,going:0,up:0,last:{...n.set,g,h},live:new Map(h.map((q,i)=>[q.id,s0+i]).slice(1)),need:new Set(h.slice(1).map(q=>q.id)),rd:new Set(),ai:new Set(),N:n.set.bots?LINK.MAX:h.length});n.box.clear();
  for(const m of n.mem)m.run=h.some(q=>q.id===m.id)?1:0;for(const q of h)if(q.id)n.link.to(q.id,goFor(n,q.id));netMem();netStart({...n.last,i:0});
  // 한 사람이 늦어도 25초 뒤에는 출발한다
  setTimeout(()=>{if(NET===n&&n.g===g&&!n.going){n.need.clear();netRun()}},25000)}
function netStart(o){const n=NET;startRace({mode:'net',track:o.track,net:{...o,role:n.role}},()=>{if(NET!==n)return;n.up=1;if(n.role)n.link.send({t:'rdy',g:n.g});else netRun()})}
function netRun(){const n=NET;if(!n||n.role||!n.g||!n.up||n.going||n.need.size)return;n.going=1;n.link.send({t:'run',g:n.g});if(R)R.wait=0}
// ---- 차 넘기기
function toAI(i){const c=R&&R.mode==='net'&&R.cars[i];if(!c||!c.net)return;c.net=null;c.human=false;c.gy=undefined}
// 손님이 빠진 차: 방장이 달리는 중이면 방장의 AI 가, 아니면 각자 화면의 AI 가 이어 달린다
function netAI(n,id){const i=n.live.get(id);if(i==null)return;n.live.delete(id);n.box.clear();if(R&&R.mode==='net')toAI(i);else{n.ai.add(i);n.link.send({t:'ai',g:n.g,c:[i]})}}
function netDone(){const n=NET;if(!n)return;if(n.role)n.link.send({t:'fin',g:n.g});else{n.mem[0].run=0;netMem()}}
function netBack(){const n=NET;toTitle();if(!n)return;if(n.role)n.link.send({t:'lob',g:n.g});else{const L=[...n.live.values()];for(let i=0;i<n.N;i++)if(!L.includes(i))n.ai.add(i);n.link.send({t:'ai',g:n.g,c:[...n.ai]})}open(M_lobby())}
// ---- 받은 글
const okCar=a=>Array.isArray(a)&&a.length===13&&a.every(Number.isFinite);
function hostMsg(n,id,o){const m=who(n,id);if(!m)return;
  if(o.t==='me'){m.car=int(o.car,CARS.length);m.col=int(o.col,PAINT.length);netMem();return}
  if(o.g!==n.g||!n.g)return;
  if(o.t==='s'){const a=Array.isArray(o.c)&&o.c[0],i=n.live.get(id);if(!okCar(a)||a[0]!==i)return;const c=R&&R.mode==='net'&&R.cars[i];if(c&&c.net)unpackCar(R.T,c,a);
    for(const q of n.live.keys())if(q!==id){if(n.link.relay(q)){let b=n.box.get(q);if(!b)n.box.set(q,b={});b[i]=a}else n.link.to(q,{t:'s',g:n.g,c:[a]})}}
  else if(o.t==='rdy'){n.rd.add(id);n.need.delete(id);if(n.going)n.link.to(id,{t:'run',g:n.g});else netRun()}
  else if(o.t==='fin'){m.run=0;netMem()}else if(o.t==='lob'){m.run=0;netAI(n,id);netMem()}}
function guestMsg(n,o){
  if(o.t==='mem'&&Array.isArray(o.m)&&o.m.length<=LINK.MAX){n.id=int(o.you,LINK.MAX,-1);n.mem=o.m.map(q=>({id:int(q&&q.id,LINK.MAX),name:LINK.cleanName(q&&q.name),car:int(q&&q.car,CARS.length),col:int(q&&q.col,PAINT.length),lost:q&&q.lost?1:0,run:q&&q.run?1:0}));relobby()}
  else if(o.t==='set'){n.set={track:int(o.track,TRACKS.length),bots:int(o.bots,2),diff:int(o.diff,3)};relobby()}
  else if(o.t==='go'&&Array.isArray(o.h)&&o.h.length>1&&o.h.length<=LINK.MAX){const g=int(o.g,1e7);if(!g)return;if(g===n.g){if(n.up)n.link.send({t:'rdy',g});return}n.g=g;n.up=0;netStart({track:int(o.track,TRACKS.length),bots:int(o.bots,2),diff:int(o.diff,3),g,i:int(o.i,o.h.length),h:o.h.map(q=>({name:LINK.cleanName(q&&q.name),car:int(q&&q.car,CARS.length),col:int(q&&q.col,PAINT.length)}))})}
  else if(o.g!==n.g||!R||R.mode!=='net')return;
  else if(o.t==='run')R.wait=0;
  else if(o.t==='ai'&&Array.isArray(o.c))for(const i of o.c)toAI(int(i,LINK.MAX,-1));
  else if(o.t==='s'&&Array.isArray(o.c))for(const a of o.c)if(okCar(a)){const c=R.cars[a[0]];if(c&&c.net)unpackCar(R.T,c,a)}}
// 내 차(방장은 AI 차까지)의 위치를 보낸다. 쪽지함을 거치는 사람에게는 드물게 모아 보낸다
function netTick(dt){const n=NET;if(!n||!R||R.mode!=='net'||n.lost)return;n.tx+=dt;n.rx+=dt;const f=n.tx>=.066,s=n.rx>=.25;if(!f)return;n.tx=0;if(s)n.rx=0;const c=R.cars.filter(c=>!c.net).map(packCar),o={t:'s',g:n.g,c};
  if(n.role){if(!n.link.relay||s)n.link.send(o);return}
  for(const id of n.live.keys()){if(!n.link.relay(id))n.link.to(id,o);else if(s){const b=n.box.get(id);n.link.to(id,{...o,c:[...c,...Object.values(b||{})]});n.box.delete(id)}}}
