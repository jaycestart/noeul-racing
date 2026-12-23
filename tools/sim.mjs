// 화면 없이 경주를 돌려 본다. node tools/sim.mjs
import fs from 'fs';const src=fs.readFileSync('src/01_track.js','utf8')+fs.readFileSync('src/02_sim.js','utf8');
const M=new Function(src+';return{TRACKS,buildTrack,newRace,stepRace,CARS,statOf,think,STEP,prog,AIP}')();
let svg='';
M.TRACKS.forEach((d,q)=>{if(process.env.T&&!process.env.T.split(",").includes(""+q))return;const T=M.buildTrack(d);let sep=1e9,mr=1e9,sl=0;for(let i=0;i<T.N;i++){mr=Math.min(mr,1/Math.abs(T.K[i]));sl=Math.max(sl,Math.abs(T.Y[(i+1)%T.N]-T.Y[i])/4);for(let j=i+30;j<T.N&&j<T.N-30+i;j++)sep=Math.min(sep,Math.hypot(T.X[i]-T.X[j],T.Z[i]-T.Z[j]))}
 console.log(d.name,'len',T.len,'최소간격',sep|0,'최소반경',mr|0,'경사',sl.toFixed(2),'발판',T.pads.length,'동전',T.coins.length);
 svg+=`<g transform="translate(${(q%2)*1100+120},${(q>>1)*1200+500})"><path fill="none" stroke="#444" stroke-width="18" d="M${[...T.X].map((x,i)=>x.toFixed(0)+','+T.Z[i].toFixed(0)).join('L')}Z"/></g>`;
 for(const diff of[0,1,2])for(const[ci,u]of[[0,0],[Math.min(4,diff+1),2]]){const st=M.statOf(M.CARS[ci],{eng:u,tur:u,tir:u,nit:u});const R=M.newRace(T,{mode:'race',diff,pstat:st,pcar:ci,seed:5});const ev={};let t=0;
  while(t<400&&!R.me.fin){M.stepRace(R,1/60,true);t+=1/60;for(const c of R.cars){for(const e of c.ev)if(c.me)ev[e]=(ev[e]||0)+1;c.ev.length=0}}
  console.log('  난이도',diff,'차',ci,'강화',u,'순위',R.me.pos,'시간',R.me.fin.toFixed(1),'랩',R.me.laps.map(x=>x.toFixed(1)).join(' '),'간격',((M.prog(T,R.order[0])-M.prog(T,R.order[7]))*4|0)+'m',JSON.stringify(ev))}});
fs.mkdirSync('shots',{recursive:true});fs.writeFileSync('shots/map.html',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2200 2400" width="900">${svg}</svg>`);
