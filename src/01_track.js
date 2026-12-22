// 트랙 정의와 계산. 화면 없이도 돈다.
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const wrapA=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
function rng(s){return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TRACKS=[
{id:'isle',name:'노을 섬 일주',sub:'넓고 시원한 해안 도로',diff:1,lv:1,hw:9.5,grip:1.05,laps:3,theme:'isle',
 p:[[0,0,6],[0,250,6],[50,470,9],[210,580,14],[390,540,20],[450,400,24],[400,250,22],[480,100,18],[660,60,14],[770,-90,10],[720,-290,8],[540,-390,7],[350,-330,9],[210,-430,10],[50,-390,8],[0,-220,6]]},
{id:'maple',name:'단풍 고개',sub:'오르내림이 있는 산길',diff:2,lv:1,hw:8.5,grip:1,laps:3,theme:'maple',
 p:[[0,0,10],[0,180,10],[60,340,14],[210,390,22],[310,290,30],[300,140,36],[390,20,42],[550,40,50],[620,190,56],[590,350,60],[700,480,54],[870,420,44],[900,240,34],[810,80,28],[820,-100,22],[680,-220,16],[490,-180,14],[330,-260,12],[150,-320,10],[20,-210,10]]},
{id:'snow',name:'눈꽃 능선',sub:'미끄러운 급커브의 연속',diff:3,lv:2,hw:8.5,grip:.92,laps:3,theme:'snow',
 p:[[0,0,20],[0,200,20],[-50,370,28],[40,510,38],[200,480,48],[250,330,56],[360,230,64],[490,290,72],[510,440,80],[620,550,82],[770,480,72],[760,320,60],[680,200,50],[740,60,40],[870,-50,32],[820,-210,26],[650,-220,24],[520,-110,30],[370,-60,34],[270,-170,28],[140,-280,22],[20,-190,20]]},
{id:'city',name:'네온 시티',sub:'밤거리의 직각 코너',diff:4,lv:3,hw:9,grip:1,laps:3,theme:'city',
 p:[[0,0,5],[0,170,5],[0,310,5],[70,390,5],[200,395,6],[310,410,9],[365,500,13],[400,610,14],[510,650,14],[640,650,14],[740,590,12],[755,460,8],[690,370,5],[570,340,5],[510,250,5],[540,140,5],[660,100,7],[755,20,10],[760,-120,11],[680,-210,9],[520,-215,6],[390,-190,5],[300,-100,5],[190,-90,5],[140,-190,5],[90,-280,5],[20,-240,5],[0,-120,5]]}
];
const STEP=4;
function buildTrack(def){
  const P=def.p,n=P.length,raw=[];
  for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];
    for(let k=0;k<40;k++){const t=k/40,t2=t*t,t3=t2*t;raw.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}
  let L=0;const acc=[0];for(let i=0;i<raw.length;i++){const a=raw[i],b=raw[(i+1)%raw.length];L+=Math.hypot(b[0]-a[0],b[1]-a[1]);acc.push(L)}
  const N=Math.round(L/STEP),X=new Float64Array(N),Z=new Float64Array(N),Y=new Float64Array(N);let j=0;
  for(let i=0;i<N;i++){const s=i*L/N;while(acc[j+1]<s)j++;const t=(s-acc[j])/(acc[j+1]-acc[j]),a=raw[j],b=raw[(j+1)%raw.length];X[i]=lerp(a[0],b[0],t);Z[i]=lerp(a[1],b[1],t);Y[i]=lerp(a[2],b[2],t)}
  const smooth=(A,it)=>{for(let q=0;q<it;q++){const B=A.slice();for(let i=0;i<N;i++)A[i]=(B[(i+N-1)%N]+2*B[i]+B[(i+1)%N])/4}};
  smooth(X,30);smooth(Z,30);smooth(Y,60);
  const th=new Float64Array(N),K=new Float64Array(N),bank=new Float64Array(N);
  for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N;th[i]=Math.atan2(X[b]-X[a],Z[b]-Z[a])}
  for(let i=0;i<N;i++)K[i]=-wrapA(th[(i+1)%N]-th[(i+N-1)%N])/(2*STEP); // + 는 오른쪽 커브
  smooth(K,6);for(let i=0;i<N;i++)bank[i]=clamp(-K[i]*7,-.11,.11);smooth(bank,20);
  const T={def,N,X,Y,Z,th,K,bank,hw:def.hw,wall:def.hw+2.6,len:N*STEP};
  // 달리는 길: 도로 안에서 가장 완만한 선
  const o=new Float64Array(N),lim=def.hw-2.4;
  for(const g of[16,8,4,2])for(let q=0;q<160;q++)for(let i=0;i<N;i++){const a=(i+N-g)%N,b=(i+g)%N,rx=-Math.cos(th[i]),rz=Math.sin(th[i]);
    const pa=[X[a]-Math.cos(th[a])*o[a],Z[a]+Math.sin(th[a])*o[a]],pb=[X[b]-Math.cos(th[b])*o[b],Z[b]+Math.sin(th[b])*o[b]];
    o[i]=clamp(lerp(o[i],((pa[0]+pb[0])/2-X[i])*rx+((pa[1]+pb[1])/2-Z[i])*rz,.5),-lim,lim)}
  smooth(o,10);T.line=o;
  const lk=new Float64Array(N),q=i=>{i=(i+N)%N;return[X[i]-Math.cos(th[i])*o[i],Z[i]+Math.sin(th[i])*o[i]]};
  for(let i=0;i<N;i++){const a=q(i-3),b=q(i),c=q(i+3),A=Math.atan2(b[0]-a[0],b[1]-a[1]),B=Math.atan2(c[0]-b[0],c[1]-b[1]);lk[i]=-wrapA(B-A)/(.5*Math.hypot(c[0]-a[0],c[1]-a[1]))}
  smooth(lk,4);T.lk=lk;
  // 가속 발판과 동전
  T.pads=[];T.coins=[];const r=rng(def.id.length*77+def.p.length);let last=-99;
  for(let i=30;i<N-20;i++){let mx=0;for(let k=0;k<26;k++)mx=Math.max(mx,Math.abs(K[(i+k)%N]));if(mx<.0045&&i-last>75){T.pads.push({s:i,lat:(r()-.5)*def.hw*1.1});last=i}}
  for(let i=22;i<N-14;i+=48){const l=(r()-.5)*def.hw*1.2,w=(r()-.5)*6;for(let k=0;k<6;k++)T.coins.push({s:i+k*2,lat:clamp(l+Math.sin(k/5*Math.PI)*w,-def.hw+1.5,def.hw-1.5),cd:0})}
  return T}
// 표본 번호 s(실수)에서의 위치
function at(T,s,lat=0,out={}){const N=T.N;s=((s%N)+N)%N;const i=s|0,f=s-i,j=(i+1)%N;const a=T.th[i]+wrapA(T.th[j]-T.th[i])*f;
  out.th=a;out.x=lerp(T.X[i],T.X[j],f)-Math.cos(a)*lat;out.z=lerp(T.Z[i],T.Z[j],f)+Math.sin(a)*lat;out.bank=lerp(T.bank[i],T.bank[j],f);out.y=lerp(T.Y[i],T.Y[j],f)+out.bank*lat;out.slope=(T.Y[j]-T.Y[i])/STEP;return out}
function locate(T,x,z,s0,span=8){const N=T.N;let b=0,bd=1e18;const c=Math.round(s0);for(let k=-span;k<=span;k++){const i=(((c+k)%N)+N)%N,d=(T.X[i]-x)**2+(T.Z[i]-z)**2;if(d<bd){bd=d;b=i}}
  const f=((x-T.X[b])*Math.sin(T.th[b])+(z-T.Z[b])*Math.cos(T.th[b]))/STEP;const s=((b+clamp(f,-1,1))%N+N)%N,p=at(T,s);return{s,lat:-(x-p.x)*Math.cos(p.th)+(z-p.z)*Math.sin(p.th),th:p.th,bank:p.bank,y0:p.y,slope:p.slope}}
