// Shift 부스트: 혼자는 양쪽 다, 2인은 왼쪽=1P 오른쪽=2P
export default async({ev,shot,cmd})=>{const K=(t,c)=>cmd('Input.dispatchKeyEvent',{type:t,code:c,key:'Shift',modifiers:t==='keyDown'?8:0});
 await ev('NR.SV.seen=NR.SV.seen2=1;NR.hold=true');
 for(const m of['race','duo']){await ev(`NR.startRace({mode:'${m}',track:0})`);await ev('NR.step(9)');
  for(const c of['ShiftLeft','ShiftRight']){await K('keyDown',c);await ev('NR.tick(1/60)');const r=await ev('JSON.stringify([NR.R.me.in,NR.R.p2&&NR.R.p2.in].map(x=>x&&[x.nitro,x.drift]))');await K('keyUp',c);await ev('NR.tick(1/60)');console.log(m,c,'[니트로,드리프트] 1P/2P',r,'뗀 뒤',await ev('NR.R.me.in.nitro'))}
  await ev('NR.draw()');await shot('sh_'+m)}}
