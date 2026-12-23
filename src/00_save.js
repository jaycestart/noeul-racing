// 저장과 설정
const DEF={gold:0,xp:0,car:0,own:[0],ups:{},col:{},best:{},ghost:{},gq:1,mus:6,sfx:8,auto:0,diff:0,track:0,cam:0,seen:0,name:'',p2car:1,p2col:1,bots:1};
let SV;try{SV=Object.assign({},DEF,JSON.parse(localStorage.getItem('noeul-racing')||'{}'))}catch(e){SV={...DEF}}
SV=JSON.parse(JSON.stringify(SV));const save=()=>{try{localStorage.setItem('noeul-racing',JSON.stringify(SV))}catch(e){}acct?.touch()};let acct=null;
const upsOf=c=>SV.ups[c]??={eng:0,tur:0,tir:0,nit:0},colOf=c=>SV.col[c]??c%5;
const lvOf=()=>{let l=1,x=SV.xp;while(x>=100+l*60){x-=100+l*60;l++}return{l,x,n:100+l*60}};
