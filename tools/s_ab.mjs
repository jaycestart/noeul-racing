// 무엇이 느린지 하나씩 꺼 본다 (HEAD=1)
export default async({ev,wait})=>{await ev(`NR.SV.seen=1;NR.lock=1;NR.startRace({mode:'race',track:${process.env.T||1}});NR.setQ(1);NR.hold=true;NR.step(9)`);
 const m=async n=>console.log(n.padEnd(8),await ev(`(()=>{const g=NR.ren.getContext(),px=new Uint8Array(4),f=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);const R=[];for(let k=0;k<3;k++){for(let i=0;i<3;i++)NR.draw();f();const a=performance.now();for(let i=0;i<12;i++)NR.draw();f();R.push((performance.now()-a)/12)}return Math.min(...R).toFixed(1)+'ms '+NR.size()+' '+NR.ren.info.render.triangles+' '+NR.ren.info.render.calls})()`));
 const t=async(n,a,b)=>{await ev(a);await m(n);await ev(b)};await m('기본');
 await t('그림자끔','NR.sun.castShadow=false','NR.sun.castShadow=true');await t('자동차끔','NR.meshes.forEach(m=>m.g.visible=false)','NR.meshes.forEach(m=>m.g.visible=true)');
 await t('심은것끔','NR.W().g.children.forEach(o=>{if(o.isInstancedMesh){o._y=o.position.y;o.layers.set(5)}})','NR.W().g.children.forEach(o=>o.layers.set(0))');
 await t('전부끔','NR.W().g.visible=false','NR.W().g.visible=true');await t('절반해상도','NR.setQ(.5)','NR.setQ(1)');await t('MSAA끔','NR.RT.m.samples=0;NR.RT.m.dispose()','NR.RT.m.samples=4;NR.RT.m.dispose()');await m('기본')}
