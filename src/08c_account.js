// PLAYVERSE 통합 계정: 골드, 차, 기록을 계정에 저장한다. 창과 로그인 상태는 포털의 account.js 가 맡는다
const PV_SRC=(/^(jaycestart\.github\.io|localhost|127\.0\.0\.1)$/.test(location.hostname)?'':'https://jaycestart.github.io')+'/playverse/account.js?v=1';
const reTitle=()=>{if(mode==='menu'&&MN?.logo)show()};let pvP=null;
const pvLoad=()=>pvP||(pvP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=PV_SRC;s.onload=ok;s.onerror=()=>{pvP=null;s.remove();no()};document.head.append(s)}).then(()=>{
  const put=d=>{const q=Object.assign(JSON.parse(JSON.stringify(DEF)),d);for(const k in SV)delete SV[k];Object.assign(SV,q);save();if(mode==='menu'){setShow(SV.car);reTitle()}};
  // 연습장 유령차 기록은 크기만 크니 이 기기에만 둔다
  const gh=(g,p)=>Object.fromEntries(Object.entries(g||{}).filter(([k])=>k.startsWith('p_')===!!p));
  // 화질과 소리는 기기마다 다르니 계정에 올리지 않고 그대로 둔다
  const own=()=>({gq:SV.gq,mus:SV.mus,sfx:SV.sfx,touch:SV.touch,as:SV.as});
  const S=PV.sync('noeul',{name:'노을 질주',get:()=>{const{gq,mus,sfx,touch,as,...o}=SV;return{...o,ghost:gh(SV.ghost,0)}},set:d=>quiet(()=>put({...d,...own(),ghost:{...gh(SV.ghost,1),...d.ghost}})),played:d=>d.xp>0||d.gold>0||(d.own||[]).length>1,sum:d=>`골드 ${(d.gold||0).toLocaleString()}, 차 ${(d.own||[]).length}대, 경험치 ${d.xp||0}`,reset:()=>quiet(()=>put({...own(),seen:SV.seen}))});
  const quiet=f=>{acct=null;try{f()}finally{acct=S}};acct=S;PV.on(()=>{if(PV.user&&!SV.name){SV.name=PV.user.id.slice(0,8);save()}reTitle();const G=PV.user&&GIFTS[idHash(PV.user.id)];if(G)gifts(PV.user.uid,G)})}));
// 계정 선물 목록. 공개 저장소라 아이디 대신 해시로 적는다. k 는 받았다는 표시라 선물마다 달라야 한다
const idHash=s=>{let h=0;for(const c of s)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return h};
const G_GOLD={k:'g1',give:()=>{SV.gold+=200000},msg:'골드 200,000을 받았습니다'},
  G_BIKE={k:'g2',give:()=>{const c=CARS.findIndex(q=>q.id==='ghost');if(!SV.own.includes(c))SV.own.push(c)},msg:'오토바이 "유령 제로"를 선물로 받았습니다. 차고에서 고르세요'};
const GIFTS={108826:[G_GOLD,G_BIKE],3304110508:[G_BIKE]};
// 딱 한 번만 준다. 계정 기록과 이 기기 기록이 같아진 것을 확인한 뒤에 넣어야 덮어써지거나 충돌하지 않는다
// 서버가 늦거나 저장이 안 되면 20초쯤 뒤에 이 기기에 먼저 넣는다(기록을 고르는 창이 떠 있으면 기다린다)
async function gifts(uid,L){for(const G of L)await gift(uid,G)}
let gifting=0;async function gift(uid,G){if(gifting)return;gifting=1;const me=()=>PV.user?.uid===uid&&!SV[G.k];
  for(let i=0;me();i++){let ok=i>=8&&!document.querySelector('.pv-two');
    if(!ok)try{const q=(await PV.db()).ref('users/'+uid+'/noeul/ts').once('value'),ts=(await Promise.race([q,new Promise((_,no)=>setTimeout(no,4000))])).val(),m=JSON.parse(localStorage.getItem('pv-sync:noeul')||'{}');ok=m.uid===uid&&ts&&ts===m.syn}catch(e){}
    if(ok&&mode==='menu'&&me()){G.give();SV[G.k]=1;save();show();sfx('buy');say(G.msg,'',6000);break}
    await new Promise(r=>setTimeout(r,i<4?1200:2500))}gifting=0}
function openAcct(){pvLoad().then(()=>PV.open()).then(reTitle).catch(()=>say('인터넷을 확인하고 다시 눌러 주세요','',2500))}
pvLoad().catch(()=>{});
