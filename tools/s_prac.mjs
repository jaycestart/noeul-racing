// 연습 맵 화면 훑기. A=시작 B=끝
export default async({ev,shot})=>{await ev('NR.hold=true;NR.SV.seen=1;NR.SV.gq=1');for(let i=+process.env.A;i<+process.env.B;i++){await ev(`NR.startRace({mode:'prac',track:${i}});(()=>{for(let k=0;k<60*11;k++)NR.tick(1/60,true)})();NR.draw()`);await shot('pr_'+i)}}
