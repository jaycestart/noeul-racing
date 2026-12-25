// 온라인 두 사람: 방 만들기 → 번호로 들어가기 → 완주 → 대기실 → 다시 출발 → 한 명 나가기
export default async({p,run,wait})=>{const[a,b]=p,key=async(q,code)=>{await q.cmd('Input.dispatchKeyEvent',{type:'keyDown',code,key:code});await q.cmd('Input.dispatchKeyEvent',{type:'keyUp',code,key:code});await wait(30)};
 const until=async(q,x,s=30)=>{for(let i=0;i<s*5;i++){if(await q.ev(x))return true;await wait(200)}console.log('시간 초과:',x);return false};
 for(const q of p){for(let i=0;i<4;i++)await key(q,'ArrowDown');await key(q,'Enter')}
 await key(a,'ArrowDown');await key(a,'Enter');await until(a,'NR.NET&&NR.NET.code');const code=await a.ev('NR.NET.code');console.log('방 번호',code);
 await key(b,'ArrowDown');await key(b,'ArrowDown');await key(b,'Enter');await b.cmd('Input.insertText',{text:code});await wait(100);await b.shot('n_join');await key(b,'Enter');await until(b,'NR.NET&&NR.NET.set&&NR.NET.mem.length>1');await until(a,'NR.NET.mem.length>1');await wait(500);
 for(const c of ['ArrowDown','ArrowRight'])await key(a,c);await wait(400);console.log('손님이 본 트랙',await b.ev('NR.NET.set.track'));await a.shot('n_lobbyA');await b.shot('n_lobbyB');await key(a,'ArrowUp');await key(a,'Enter');
 await until(a,'NR.R&&!NR.R.wait');await until(b,'NR.R&&!NR.R.wait');
 const st=`JSON.stringify(NR.R.cars.map(c=>[c.name,c.net?'원격':c.human?'나':'AI',+(c.lap*NR.R.T.N+c.s).toFixed(0),c.pos]))`;
 await run(14);console.log('A',await a.ev(st));console.log('B',await b.ev(st));await a.shot('n_raceA');await b.shot('n_raceB');
 await a.ev('NR.R.laps=1');await b.ev('NR.R.laps=1');await run(60,async()=>await a.ev('NR.mode==="result"')&&await b.ev('NR.mode==="result"'));await run(1.5);
 for(const q of p)console.log(await q.ev(`NR.mode+' '+[...document.querySelectorAll('.rs tr')].map(r=>r.innerText.replace(/\\s+/g,' ')).join(' / ')`));await b.shot('n_res');
 for(const q of p)await key(q,'Enter');await wait(300);console.log('대기실',await a.ev('!!NR.MN.lobby'),await b.ev('!!NR.MN.lobby'));await key(a,'Enter');await until(b,'NR.R&&!NR.R.wait');await until(a,'!NR.R.wait');await run(6);
 await b.ev('NR.NET.link.close()');await wait(1200);await run(3);console.log('친구가 나간 뒤',await a.ev(st),await a.ev('document.querySelector("#msg").innerText'))}
