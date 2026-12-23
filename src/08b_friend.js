// 친구와 달리기: 한 화면 2인, 온라인 방
let NET=null,joinCode='';const FAIR=statOf(CARS[2],{eng:0,tur:0,tir:0,nit:0});// 친구 대결은 어떤 차를 골라도 성능이 같다
const sw=i=>`<i class="sw" style="background:${PAINT[i]}"></i>`,cycTrack=(o)=>d=>{let i=o.track;do i=(i+d+TRACKS.length)%TRACKS.length;while(locked(i));o.track=i};
const M_help2=(back,t='돌아가기')=>({title:'2인 조작법',items:()=>[{t,go:back}],back,head:()=>HELP2+'<ul><li>게임패드를 꽂으면 2P가 패드로 달릴 수 있습니다.</li><li>키보드에 따라 여러 키를 한꺼번에 누르면 일부가 안 먹을 수 있습니다. 설정의 자동 가속을 켜면 누를 키가 줄어듭니다.</li></ul>'});
const M_friend=()=>({title:'친구와 달리기',back:()=>open(M_title(),4),items:()=>[{t:'한 화면에서 둘이',dim:!!SV.touch,go:()=>SV.touch?sfx('no'):open(M_duo(),5)},{t:'온라인 방 만들기',go:netHost},{t:'온라인 방 들어가기',go:()=>open(M_join(),1)},{t:'내 이름',inp:SV.name,ph:'이름 입력',set:v=>{SV.name=v;save()}}],foot:()=>[SV.touch?'키보드가 있어야 할 수 있습니다. 모바일에서는 온라인 방을 쓰세요.':'키보드 하나로 화면을 위아래로 나눠 달립니다.','방 번호 네 자리가 나옵니다. 친구에게 알려 주세요.','친구가 알려 준 번호로 들어갑니다.','온라인에서 친구에게 보일 이름입니다.'][sel]});
const M_duo=()=>({title:'한 화면에서 둘이',back:()=>{save();open(M_friend())},items:()=>[{t:'트랙',v:TRACKS[SV.track].name,lr:cycTrack(SV)},{t:'다른 차',v:SV.bots?'AI 6대와 함께':'둘이서만',lr:()=>{SV.bots=SV.bots?0:1}},{t:'난이도',v:DN[SV.diff],lr:cyc(SV,'diff',3)},{t:'2P 자동차',v:CARS[SV.p2car].name,lr:d=>{cyc(SV,'p2car',CARS.length)(d);setShow(SV.p2car,SV.p2col)}},{t:'2P 색상',v:sw(SV.p2col),lr:d=>{cyc(SV,'p2col',PAINT.length)(d);setShow(SV.p2car,SV.p2col)}},{t:'출발',go:()=>{if(locked(SV.track))SV.track=0;save();startRace({mode:'duo',track:SV.track})}}],foot:()=>'공평하게 두 차의 성능은 같습니다. 1P는 차고에서 고른 차로 달립니다.',keys:'<b>↑↓</b> 항목 <b>←→</b> 바꾸기 <b>Enter</b> 출발 <b>Esc</b> 뒤로'});
const M_join=()=>({title:'방 들어가기',back:()=>open(M_friend(),2),items:()=>[{t:'내 이름',inp:SV.name,ph:'이름 입력',set:v=>{SV.name=v;save()}},{t:'방 번호',inp:joinCode,num:1,max:4,ph:'0000',set:v=>{joinCode=v},go:netJoin},{t:'들어가기',go:netJoin}],foot:()=>'방 번호를 입력하고 Enter 를 누르세요.'});
const myName=()=>LINK.cleanName(SV.name||'레이서');
const M_wait=t=>({title:t,noBar:1,back:()=>{netLeave();open(M_friend())},items:()=>[{t:'취소',go:()=>{netLeave();open(M_friend())}}],foot:()=>'몇 초 걸릴 수 있습니다.'});
const M_msg=t=>({title:'알림',back:()=>open(M_friend()),items:()=>[{t:'확인',go:()=>open(M_friend())}],head:()=>`<p class="ntx">${esc(t)}</p>`});
const M_lobby=()=>({title:'대기실',lobby:1,back:()=>{netLeave();open(M_friend())},items:()=>{const h=NET.role===0,own=SV.own,c=(k,n)=>d=>{cyc(NET.set,k,n)(d);netSet()},mine=[{t:'내 자동차',v:CARS[SV.car].name,lr:d=>{SV.car=own[(own.indexOf(SV.car)+d+own.length)%own.length];setShow(SV.car);netMe()}},{t:'내 색상',v:sw(colOf(SV.car)),lr:d=>{SV.col[SV.car]=(colOf(SV.car)+d+PAINT.length)%PAINT.length;setShow(SV.car);netMe()}}];
  return h?[{t:NET.friend?'출발':'친구를 기다리는 중',dim:!NET.friend,go:netGo},{t:'트랙',v:TRACKS[NET.set.track].name,lr:d=>{cycTrack(NET.set)(d);netSet()}},{t:'다른 차',v:NET.set.bots?'AI 6대와 함께':'둘이서만',lr:c('bots',2)},{t:'난이도',v:DN[NET.set.diff],lr:c('diff',3)},...mine]:mine},
  head:()=>`<div class="code"><span>방 번호</span><b>${esc(NET.code)}</b></div><div class="mem"><div>${sw(colOf(SV.car))}${esc(myName())} <small>나</small></div><div>${NET.friend?sw(NET.friend.col)+esc(NET.friend.name)+` <small>${CARS[NET.friend.car].name}${NET.lost?' · 연결이 끊겨 기다리는 중':''}</small>`:'빈자리'}</div></div>${NET.role?`<p class="ntx">${NET.set?`${TRACKS[NET.set.track].name} · ${NET.set.bots?'AI 6대, '+DN[NET.set.diff]:'둘이서만'}<br>`:''}방장이 출발을 누르면 시작합니다.</p>`:''}`,foot:()=>'친구 대결은 어떤 차를 골라도 성능이 같고, 특수 부품은 쓰지 않습니다.',keys:'<b>↑↓</b> 항목 <b>←→</b> 바꾸기 <b>Enter</b> 결정 <b>Esc</b> 방 나가기'});
const relobby=()=>{if(MN&&MN.lobby)show()};
const int=(v,n,d=0)=>Number.isInteger(v)&&v>=0&&v<n?v:d;
function netMe(){save();NET&&NET.link.send({t:'me',car:SV.car,col:colOf(SV.car)})}
function netSet(){NET.link.send({t:'set',...NET.set})}
function netMake(role){return NET={role,link:null,code:'',friend:null,lost:0,set:{track:locked(SV.track)?0:SV.track,bots:SV.bots,diff:SV.diff},tx:0}}
function netHost(){const n=netMake(0);open(M_wait('방을 만드는 중…'));n.link=LINK.host(myName(),{code(c){if(NET!==n)return;n.code=c;open(M_lobby())},join(name){if(NET!==n)return;n.friend={name:LINK.cleanName(name),car:0,col:0};sfx('ok');netMe();netSet();relobby()},...netOn(n)})}
function netJoin(){if(!/^\d{4}$/.test(joinCode)){sfx('no');return}const n=netMake(1);n.set=null;n.code=joinCode;open(M_wait('방을 찾는 중…'));n.link=LINK.guest(joinCode,myName(),{ready(name){if(NET!==n)return;n.friend={name:LINK.cleanName(name),car:0,col:0};sfx('ok');netMe();open(M_lobby())},...netOn(n)})}
const netOn=n=>({msg(o){if(NET===n)netMsg(o)},drop(){n.lost=1;if(NET===n){relobby();if(R)say('친구 연결이 끊겨 다시 잇는 중','',2500)}},back(){n.lost=0;if(NET===n){netMe();if(!n.role)netSet();relobby()}},
  gone(why){if(NET!==n)return;n.friend=null;n.lost=0;netOrphan('친구가 나갔습니다. 남은 자리는 AI 가 달립니다.');relobby()},
  fail(why){if(NET!==n)return;NET=null;const t=LINK.WHY[why]||why||'연결하지 못했습니다.';if(R)netOrphan(t);else open(M_msg(t))}});
// 친구가 사라지면 남은 차를 이 화면의 AI 가 이어 달린다
function netOrphan(t){if(!R||R.mode!=='net')return;for(const c of R.cars)if(c.net){c.net=null;if(c!==R.me)c.human=false;c.gy=undefined}R.wait=0;say(t,'',3500);if(mode==='result')show()}
function netLeave(){const n=NET;NET=null;n&&n.link&&n.link.close()}
function netGo(){if(!NET.friend||NET.lost){sfx('no');return}const seed=Math.random()*1e6|0,h=[{name:myName(),car:SV.car,col:colOf(SV.car)},{...NET.friend}],o={...NET.set,seed,h};NET.rdy=0;NET.up=0;NET.link.send({t:'go',...o});netStart(o)}
function netStart(o){NET.last=o;startRace({mode:'net',track:o.track,net:o},()=>{NET&&(NET.up=1);if(NET)if(NET.role)NET.link.send({t:'rdy'});else netRun()})}
function netRun(){if(NET.up&&NET.rdy){NET.link.send({t:'run'});R.wait=0}}
function netMsg(o){const n=NET;
  if(o.t==='me'&&n.friend){n.friend.car=int(o.car,CARS.length);n.friend.col=int(o.col,PAINT.length);relobby()}
  else if(o.t==='set'&&n.role){n.set={track:int(o.track,TRACKS.length),bots:int(o.bots,2),diff:int(o.diff,3)};relobby()}
  else if(o.t==='go'&&n.role&&Array.isArray(o.h)&&o.h.length===2){n.up=0;netStart({track:int(o.track,TRACKS.length),bots:int(o.bots,2),diff:int(o.diff,3),seed:int(o.seed,1e7,1),h:o.h.map(q=>({name:LINK.cleanName(q&&q.name),car:int(q&&q.car,CARS.length),col:int(q&&q.col,PAINT.length)}))})}
  else if(o.t==='rdy'&&!n.role){n.rdy=1;netRun()}else if(o.t==='run'&&n.role&&R)R.wait=0;
  else if(o.t==='s'&&R&&R.mode==='net'&&Array.isArray(o.c))for(const a of o.c)if(Array.isArray(a)){const c=R.cars[a[0]];if(c&&c.net)unpackCar(R.T,c,a)}}
function netTick(dt){if(!NET||!R||R.mode!=='net'||NET.lost)return;NET.tx+=dt;if(NET.tx<(NET.link.relay?.25:.066))return;NET.tx=0;NET.link.send({t:'s',c:R.cars.filter(c=>!c.net).map(packCar)})}
