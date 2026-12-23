// 저장과 설정
const DEF={gold:0,xp:0,car:0,own:[0],ups:{},col:{},best:{},ghost:{},gq:1,mus:6,sfx:8,auto:0,diff:0,track:0,cam:0,touch:null,as:null,seen:0,name:'',p2car:1,p2col:1,bots:1,parts:{},eq:{},cup:0,prac:0,dv:{b:0,t:1},km:0,kmBest:0,line:1};
let SV;try{SV=Object.assign({},DEF,JSON.parse(localStorage.getItem('noeul-racing')||'{}'))}catch(e){SV={...DEF}}
SV=JSON.parse(JSON.stringify(SV));const save=()=>{try{localStorage.setItem('noeul-racing',JSON.stringify(SV))}catch(e){}acct?.touch()};let acct=null;
const upsOf=c=>SV.ups[c]??={eng:0,tur:0,tir:0,nit:0},colOf=c=>SV.col[c]??(CARS[c].col??c%5);
// 차에 단 부품 {이름:단계}
const eqOf=c=>SV.eq[c]??=[],ptOf=c=>Object.fromEntries(eqOf(c).filter(k=>SV.parts[k]).map(k=>[k,SV.parts[k]])),glowOf=c=>{const k=eqOf(c).find(k=>SV.parts[k]);return k&&PARTS.find(p=>p.id===k).col};
const lvOf=()=>{let l=1,x=SV.xp;while(x>=100+l*60){x-=100+l*60;l++}return{l,x,n:100+l*60}};
