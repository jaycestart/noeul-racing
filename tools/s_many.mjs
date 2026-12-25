// 온라인 여러 사람: 모두 들어오기 → 출발 → 서로 같은 자리인지 → 한 명 나가기 → 방장 먼저 대기실 → 다시 출발
export default async({p,run,wait})=>{const until=async(q,x,s=30)=>{for(let i=0;i<s*5;i++){if(await q.ev(x))return true;await wait(200)}console.log('시간 초과:',x);return false},all=f=>Promise.all(p.map(f));
 const pick=(q,t)=>q.ev(`(()=>{const i=NR.MN.items().findIndex(x=>x.t.includes('${t}'));if(i<0)return'없음:${t}';NR.MN.items()[i].go()})()`);
 await all((q,i)=>q.ev(`NR.SV.own=[0,1,10,11,12,13];NR.SV.car=${[0,12,11,13,10,1,12,11][0]};0`));
 for(let i=0;i<p.length;i++)await p[i].ev(`NR.SV.car=${[0,12,11,13,10,1,12,11][i]};NR.SV.col={${[0,12,11,13,10,1,12,11][i]}:${i}};0`);
 const[a]=p;await pick(a,'친구와');await pick(a,'방 만들기');await until(a,'NR.NET&&NR.NET.code');const code=await a.ev('NR.NET.code');
 await all(async(q,i)=>{if(!i)return;await pick(q,'친구와');await pick(q,'들어가기');await q.ev(`(()=>{const it=NR.MN.items();it[1].set('${code}');it[2].go()})()`)});
 const N=p.length;await all(q=>until(q,`NR.NET&&NR.NET.mem.length===${N}&&NR.NET.mem.every(m=>m.name.startsWith('선수'))`));await wait(500);
 for(const q of p)console.log('대기실',await q.ev(`NR.NET.id+': '+NR.NET.mem.map(m=>m.id+m.name+'/'+NR.CARS[m.car].name).join(', ')`));await a.shot('y_lobA');await p[1].shot('y_lobB');
 if(process.env.NOBOT)await a.ev('NR.NET.set.bots=0;0');await pick(a,'출발');await all(q=>until(q,'NR.R&&!NR.R.wait'));
 const pos=`NR.R.cars.map(c=>c.lap*NR.R.T.N+c.s)`,cmp=async(t,qs)=>{const P=[];for(const q of qs)P.push(await q.ev(pos));console.log(t,'차',P[0].length,'화면끼리 가장 큰 차이(m)',Math.max(...P[0].map((_,i)=>Math.max(...P.map(v=>v[i]))-Math.min(...P.map(v=>v[i]))))*2|0,'내 차',(await Promise.all(qs.map(q=>q.ev('NR.R.me.id+(NR.R.cars.filter(c=>!c.net).length>1?"+AI":"")')))).join(' '))};
 await run(9);await cmp('달리는 중',p);await a.shot('y_raceA');await p[1].shot('y_raceB');
 // SHORT=1 이면 여기서 바로 끝까지 달리고 마친다
 if(process.env.SHORT){await all((q,i)=>q.ev(`NR.R.laps=1;NR.R.me.lap=0;NR.R.me.s=NR.R.T.N-${60+i*20};0`));await run(25,async()=>(await all(q=>q.ev('NR.mode==="result"'))).every(Boolean));await run(1);for(const q of[p[0],p[N-1]])console.log(await q.ev(`NR.mode+' '+[...document.querySelectorAll('.rs tr')].map(r=>r.innerText.replace(/\\s+/g,' ')).join(' / ')`));return}
 if(N>2){const z=p[N-1];await z.ev('NR.NET.link.close()');await wait(900);await run(3);console.log('한 명 나감:',await a.ev('NR.NET.mem.length+"명, 남은 원격 "+NR.R.cars.filter(c=>c.net).length'));await cmp('나간 뒤',p.slice(0,N-1))}
 const L=N>2?p.slice(0,N-1):p;
 // 방장만 먼저 끝내고 대기실로
 await a.ev('NR.R.laps=1;NR.R.me.lap=0;NR.R.me.s=NR.R.T.N-20;0');await run(20,()=>a.ev('NR.mode==="result"'));const near=await L[1].ev('NR.mode');await pick(a,'대기실');await wait(500);await run(4);
 console.log('방장 대기실:',await a.ev('!!NR.MN.lobby+" "+NR.NET.mem.map(m=>m.name+(m.run?" 달리는 중":"")).join(", ")'),'/ 손님',near,await L[1].ev('"원격 "+NR.R.cars.filter(c=>c.net).length+", AI 가 멈췄나 "+NR.R.cars.some(c=>!c.net&&c.v<8)'));await a.shot('y_lob2');
 if(L[2])await cmp('방장 없이',L.slice(1));
 await pick(a,'출발');console.log('첫 번째 누름',await a.ev('!!NR.R+" "+NR.NET.ask'));await pick(a,'출발');await Promise.all(L.map(q=>until(q,`NR.R&&!NR.R.wait&&NR.R.t<9&&NR.NET.g===${'NR.NET.g'}`)));await run(8);await cmp('두 번째 경주',L);
 for(const[i,q]of L.entries())await q.ev(`NR.R.laps=1;NR.R.me.lap=0;NR.R.me.s=NR.R.T.N-${60+i*50};0`);await run(30,async()=>(await Promise.all(L.map(q=>q.ev('NR.mode==="result"')))).every(Boolean));await run(1.5);for(const q of L)console.log(await q.ev(`NR.mode+' '+[...document.querySelectorAll('.rs tr')].map(r=>r.innerText.replace(/\\s+/g,' ')).join(' / ')`));await L[1].shot('y_res');
 // 방장이 나가면
 await a.ev('NR.NET.link.close()');await wait(1200);console.log('방장이 나간 뒤',await L[1].ev('!!NR.NET+" 원격 "+NR.R.cars.filter(c=>c.net).length'))}
