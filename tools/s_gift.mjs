// AUTH=0 으로 돌린다. C=0~4
import {fake as F} from './fakefb.mjs';const fake=(i,c)=>F(i,c,process.env.C==='4');
export default async({ev,wait,cmd,shot})=>{const st=()=>ev(`JSON.stringify({기기:NR.SV.gold,받음:NR.SV.g1||0,차:NR.SV.own,계정:(()=>{const v=JSON.parse(localStorage.getItem('fk')||'{}').noeul;return v&&JSON.parse(v.s).gold})(),창:!!document.querySelector('.pv-two')})`);
 const go=async(nm,id,cloud,local)=>{await ev(`localStorage.clear();${local?`localStorage.setItem('noeul-racing',${JSON.stringify(JSON.stringify(local))})`:''}`);const{identifier:k}=(await cmd('Page.addScriptToEvaluateOnNewDocument',{source:fake(id,cloud)}))||{};
  for(let n=1;n<3;n++){await cmd('Page.reload');await wait(1000);for(let i=0;i<60&&!(await ev(`!!document.querySelector('#load.gone')`));i++)await wait(300);await wait(process.env.C==='4'?21000:7000);if(process.env.C==='3'&&n===2){await ev(`document.querySelector('.pv-two [data-r=c]').click()`);await wait(2600);await shot('gift');await wait(8000)}console.log(nm,n+'번째 접속',await st())}
  if(k)await cmd('Page.removeScriptToEvaluateOnNewDocument',{identifier:k})};
 const C=process.env.C;if(C==='0')await go('nam, 계정 기록 있음','nam',{s:JSON.stringify({gold:1500,xp:50,own:[0,2]}),ts:5});if(C==='1')await go('nam, 기록 없음','nam',null);if(C==='2')await go('다른 사람','kim',{s:JSON.stringify({gold:1500,xp:50,own:[0]}),ts:5});
 if(C==='4')await go('nam, 서버 실패','nam',null);if(C==='3')await go('nam, 양쪽 다 기록','nam',{s:JSON.stringify({gold:1500,xp:50,own:[0]}),ts:5},{gold:70,xp:9})}
