// PLAYVERSE 통합 계정: 골드, 차, 기록을 계정에 저장한다. 창과 로그인 상태는 포털의 account.js 가 맡는다
const PV_SRC=(/^(jaycestart\.github\.io|localhost|127\.0\.0\.1)$/.test(location.hostname)?'':'https://jaycestart.github.io')+'/playverse/account.js?v=1';
const reTitle=()=>{if(mode==='menu'&&MN?.logo)show()};let pvP=null;
const pvLoad=()=>pvP||(pvP=new Promise((ok,no)=>{const s=document.createElement('script');s.src=PV_SRC;s.onload=ok;s.onerror=()=>{pvP=null;s.remove();no()};document.head.append(s)}).then(()=>{
  const put=d=>{const q=Object.assign(JSON.parse(JSON.stringify(DEF)),d);for(const k in SV)delete SV[k];Object.assign(SV,q);save();if(mode==='menu'){setShow(SV.car);reTitle()}};
  // 연습장 유령차 기록은 크기만 크니 이 기기에만 둔다
  const gh=(g,p)=>Object.fromEntries(Object.entries(g||{}).filter(([k])=>k.startsWith('p_')===!!p));
  // 화질과 소리는 기기마다 다르니 계정에 올리지 않고 그대로 둔다
  const own=()=>({gq:SV.gq,mus:SV.mus,sfx:SV.sfx,touch:SV.touch});
  const S=PV.sync('noeul',{name:'노을 질주',get:()=>{const{gq,mus,sfx,touch,...o}=SV;return{...o,ghost:gh(SV.ghost,0)}},set:d=>quiet(()=>put({...d,...own(),ghost:{...gh(SV.ghost,1),...d.ghost}})),played:d=>d.xp>0||d.gold>0||(d.own||[]).length>1,sum:d=>`골드 ${(d.gold||0).toLocaleString()}, 차 ${(d.own||[]).length}대, 경험치 ${d.xp||0}`,reset:()=>quiet(()=>put({...own(),seen:SV.seen}))});
  const quiet=f=>{acct=null;try{f()}finally{acct=S}};acct=S;PV.on(()=>{if(PV.user&&!SV.name){SV.name=PV.user.id.slice(0,8);save()}reTitle();if(PV.user?.id==='nam')gift(PV.user.uid)})}));
// 주인 계정 선물: 딱 한 번만 준다(g1). 계정 기록과 이 기기 기록이 같아진 것을 확인한 뒤에 넣어야 덮어써지거나 충돌하지 않는다
async function gift(uid){for(let i=0;i<200&&PV.user?.uid===uid&&!SV.g1;i++){
  try{const ts=(await(await PV.db()).ref('users/'+uid+'/noeul/ts').once('value')).val(),m=JSON.parse(localStorage.getItem('pv-sync:noeul')||'{}');
    if(mode==='menu'&&PV.user?.uid===uid&&!SV.g1&&m.uid===uid&&ts&&ts===m.syn){SV.gold+=200000;SV.g1=1;save();show();return}}catch(e){}
  await new Promise(r=>setTimeout(r,2500))}}
function openAcct(){pvLoad().then(()=>PV.open()).then(reTitle).catch(()=>{})}
pvLoad().catch(()=>{});
