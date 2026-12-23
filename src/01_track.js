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
 p:[[0,0,5],[0,170,5],[0,310,5],[70,390,5],[200,395,6],[310,410,9],[365,500,13],[400,610,14],[510,650,14],[640,650,14],[740,590,12],[755,460,8],[690,370,5],[570,340,5],[510,250,5],[540,140,5],[660,100,7],[755,20,10],[760,-120,11],[680,-210,9],[520,-215,6],[390,-190,5],[300,-100,5],[190,-90,5],[140,-190,5],[90,-280,5],[20,-240,5],[0,-120,5]]},
{id:'wind',name:'바람개비 언덕',sub:'풍차가 도는 완만한 초원',diff:1,lv:2,hw:10,grip:1.05,laps:3,theme:'meadow',
 p:[[0,0,12],[0,220,12],[60,420,18],[230,500,26],[400,430,30],[560,500,26],[730,440,20],[780,260,16],[680,110,20],[700,-70,24],[620,-250,20],[420,-270,16],[280,-160,18],[160,-260,14],[30,-230,12]]},
{id:'lake',name:'벚꽃 호수',sub:'꽃잎이 날리는 호숫가 길',diff:2,lv:3,hw:9,grip:1.02,laps:3,theme:'cherry',
 p:[[0,0,6],[0,200,6],[-70,370,8],[10,540,10],[190,590,12],[330,500,14],[470,560,12],[640,520,10],[700,350,8],[610,220,8],[660,60,10],[600,-120,12],[430,-170,10],[300,-60,8],[170,-130,7],[140,-290,6],[20,-260,6]]},
{id:'canyon',name:'붉은 협곡',sub:'바위 기둥 사이의 긴 질주',diff:3,lv:4,hw:9,grip:1,laps:3,theme:'desert',
 p:[[0,0,10],[0,260,10],[90,430,16],[280,440,24],[380,580,30],[560,640,34],[740,560,30],[760,380,24],[620,270,18],[660,110,14],[850,60,18],[920,-110,24],[820,-270,28],[620,-250,22],[500,-120,16],[340,-150,12],[290,-310,12],[130,-360,10],[10,-230,10]]},
{id:'skyway',name:'네온 고가도로',sub:'빌딩 숲을 오르내리는 밤길',diff:4,lv:5,hw:8.5,grip:1,laps:3,theme:'city',
 p:[[0,0,6],[0,210,6],[80,330,8],[230,330,14],[320,420,20],[310,580,24],[430,680,24],[600,660,20],[660,520,14],[560,410,10],[600,270,8],[770,240,8],[830,80,10],[720,-30,14],[560,20,18],[440,-60,20],[470,-210,18],[380,-320,14],[210,-300,9],[90,-330,6],[10,-210,6]]},
{id:'glacier',name:'빙하 계곡',sub:'얼어붙은 길, 조금만 늦어도 벽',diff:4,lv:6,hw:8.5,grip:.88,laps:3,theme:'snow',
 p:[[0,0,30],[0,190,30],[70,340,36],[50,500,44],[170,620,52],[340,580,58],[370,420,62],[500,330,68],[660,400,74],[800,330,68],[790,170,60],[660,90,52],[700,-80,44],[600,-210,38],[440,-170,34],[390,-20,32],[250,20,32],[180,-110,30],[200,-270,30],[90,-350,30],[0,-220,30]]},
{id:'crater',name:'용암 분화구',sub:'끓는 분화구를 도는 마지막 도전',diff:5,lv:7,hw:8.5,grip:1,laps:3,theme:'volcano',
 p:[[0,0,14],[0,200,14],[90,330,20],[60,490,28],[190,600,36],[360,540,42],[420,390,46],[570,340,50],[690,450,54],[850,400,48],[870,230,40],[740,150,34],[780,0,28],[900,-120,22],[820,-280,18],[640,-290,16],[560,-160,18],[410,-130,20],[330,-270,18],[170,-310,16],[20,-210,14]]}
];
const CUPS=[{name:'노을컵',t:[0,1,2,3],lv:1,k:1},{name:'바람컵',t:[4,5,6,0],lv:3,k:1.4},{name:'왕중왕컵',t:[7,8,3,9],lv:6,k:2}];
// ---- 연습장: 앞으로 가는 길을 거북이처럼 그리고, 멀리 돌아오는 길로 고리를 닫는다. 기록은 결승문(fin)까지만 잰다
// q: 숫자는 직선 길이, [반지름, 각도] 는 커브(+ 는 오른쪽). hy(t) 는 높이
function course(q,hy,gap=170){const D=14,P=[];let x=0,z=0,a=0,mx=0;const add=()=>{P.push([x,z]);mx=Math.max(mx,x)};add();
  for(const s of q)if(Array.isArray(s)){const[R0,g,R1=R0]=s,A=Math.abs(g)*Math.PI/180,sg=Math.sign(g);const n=Math.max(2,Math.round((R0+R1)/2*A/D));for(let i=0;i<n;i++){const d=A/n;a-=sg*d/2;const R=lerp(R0,R1,(i+.5)/n);x+=Math.sin(a)*R*d;z+=Math.cos(a)*R*d;a-=sg*d/2;add()}}
    else{const n=Math.max(1,Math.round(s/D));for(let i=0;i<n;i++){x+=Math.sin(a)*s/n;z+=Math.cos(a)*s/n;add()}}
  const m=P.length-1,B=mx+gap,o=P.map(([x,z],i)=>[x,z,hy(i/m)]),y1=hy(1),y0=hy(0),W=[];
  const go=(x0,z0,x1,z1)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0)/D));for(let i=1;i<=n;i++)W.push([lerp(x0,x1,i/n),lerp(z0,z1,i/n)])},arc=(cx,cz,R,a0,a1)=>{const n=Math.round(R*Math.abs(a1-a0)/D);for(let i=1;i<=n;i++){const t=lerp(a0,a1,i/n);W.push([cx+Math.cos(t)*R,cz+Math.sin(t)*R])}};
  let zt=z+90,zb=-110;for(const p of P){zt=Math.max(zt,p[1]+60);zb=Math.min(zb,p[1]-60)}go(x,z,x,zt);const r1=(B-x)/2;arc(x+r1,zt,r1,Math.PI,0);go(B,zt,B,zb);arc(B/2,zb,B/2,0,-Math.PI);go(0,zb,0,-D);
  const w=W.length;W.forEach(([x,z],i)=>{const t=(i+1)/(w+1);o.push([x,z,lerp(y1,y0,sm(.12,.88,t))])});
  let f=0;for(let i=1;i<=m;i++)f+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return{p:o,fin:f}}
const flat=h=>()=>h,PR=(g,id,name,sub,theme,hw,grip,c)=>({g,id:'p_'+id,name,sub,theme,hw,grip,laps:1,lv:1,diff:1,guide:g==='cor',...c});
const PRAC=[
 PR('str','400','첫 400m','짧은 드래그. 출발 가속을 익히기 좋다','meadow',10,1.05,course([400],flat(12))),
 PR('str','1k','해안 1km','바다를 보며 곧게 1km','isle',9.5,1.05,course([1000],flat(8))),
 PR('str','2k','단풍 2km','니트로를 나눠 쓰는 법','maple',9,1,course([2000],flat(14))),
 PR('str','4k','사막 4km','내 차의 최고 속도는 얼마일까','desert',10,1,course([4000],flat(12))),
 PR('str','up','눈길 오르막','미끄럽고 가파른 1.2km','snow',9,.95,course([1200],t=>20+95*sm(.05,.95,t))),
 PR('str','down','용암 내리막','멈추기 힘든 1.5km','volcano',9,1,course([1500],t=>125-105*sm(.05,.95,t))),
 PR('str','wave','파도 언덕','들썩이는 언덕을 넘는 1.4km','meadow',9.5,1.02,course([1400],t=>20+6.5*(1-Math.cos(t*TAU*8)))),
 PR('str','thin','벚꽃 외길','폭이 절반뿐인 좁은 1.2km','cherry',5.6,1.02,course([1200],flat(9))),
 PR('cor','s','완만한 S자','브레이크 없이 부드럽게','meadow',10,1.05,course([120,[170,40],[170,-80],[170,80],[170,-80],[170,80],[170,-40],80],flat(14))),
 PR('cor','slalom','슬라롬','좌우로 리듬을 타는 연속 커브','isle',9,1.05,course([100,[62,38],[62,-76],[62,76],[62,-76],[62,76],[62,-76],[62,76],[62,-38],70],flat(8))),
 PR('cor','hair','헤어핀 계단','속도를 줄이고 크게 돌아 나가기','maple',8.5,1,course([110,[34,90],110,[27,-180],150,[27,180],150,[27,-180],150,[27,180],90,[34,-90],90],t=>12+34*t,190)),
 PR('cor','right','직각 골목','도시의 90도 코너 여덟 개','city',8.5,1,course([110,[24,90],80,[24,-90],90,[24,90],80,[24,-90],90,[24,-90],70,[24,90],90,[24,90],80,[24,-90],70],flat(6),190)),
 PR('cor','chic','시케인','짧게 꺾고 바로 되돌리기','volcano',8.5,1,course([170,[36,42],[36,-84],[36,42],170,[34,-46],[34,92],[34,-46],170,[32,50],[32,-100],[32,50],130],flat(16))),
 PR('cor','tight','조여드는 코너','돌수록 좁아진다. 안쪽을 서두르지 말 것','desert',9,1,course([120,[150,110,34],90,[150,-110,34],110,[140,-105,30],80,[140,105,30],90],flat(12),210)),
 PR('cor','big','대회전','크고 긴 반원에서 속도 지키기','cherry',9,1.02,course([110,[105,180],60,[105,-180],60,[90,180],60,[90,-180],90],flat(9),230)),
 PR('cor','ice','눈길 드리프트','미끄러운 길에서 드리프트 이어 가기','snow',9.5,.82,course([110,[58,70],[58,-130],40,[52,120],[60,-60],50,[50,-90],[50,90],60],t=>22+14*t)),
 PR('cor','touge','산길 와인딩','크기가 다른 커브가 섞인 고갯길','cherry',8,1,course([90,[70,55],40,[38,-100],[60,45],60,[90,-60],[32,110],50,[45,-85],[80,35],70,[28,120],40,[40,-120],80],t=>10+40*t,200)),
 PR('cor','hell','지옥의 급커브','가장 좁은 코너만 모았다','volcano',8,1,course([80,[24,80],30,[22,-160],40,[22,160],30,[24,-80],50,[26,-90],20,[21,180],30,[23,-180],20,[26,90],60],t=>14+26*t,190))];
const ALL=[...TRACKS,...PRAC],THE_DRIVE=-1;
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
  const T={def,fin:def.fin?Math.round(def.fin/STEP):0,N,X,Y,Z,th,K,bank,hw:def.hw,wall:def.hw+2.6,len:N*STEP};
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
