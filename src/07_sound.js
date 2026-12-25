// 소리: 전부 즉석에서 합성한다
const AU={};
function auInit(){if(AU.c){if(AU.c.state==='suspended')AU.c.resume();return}const C=window.AudioContext;if(!C)return;const c=AU.c=new C();const G=(v,d)=>{const g=c.createGain();g.gain.value=v;g.connect(d);return g};AU.out=c.createDynamicsCompressor();AU.out.connect(c.destination);AU.s=G(SV.sfx/10,AU.out);AU.m=G(SV.mus/10*.5,AU.out);
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=nb;
  // 엔진: 톱니파 셋을 겹치고 살짝 찌그러뜨린다
  AU.eg=G(0,AU.s);const lp=AU.lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;lp.Q.value=1.5;const ws=c.createWaveShaper(),cu=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cu[i]=Math.tanh(x*2.4)}ws.curve=cu;lp.connect(ws);ws.connect(AU.eg);AU.o=[[1,'sawtooth',.34],[.5,'square',.22],[2.01,'sawtooth',.12]].map(([k,t,v])=>{const o=c.createOscillator();o.type=t;o.connect(G(v,lp));o.start();return[o,k]});
  const loop=(f,q,type='bandpass')=>{const n=c.createBufferSource();n.buffer=nb;n.loop=true;const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=G(0,AU.s);n.connect(b);b.connect(g);n.start();return{g,b}};AU.wind=loop(700,.5);AU.skid=loop(1500,3.5);AU.nit=loop(420,.7);AU.dirt=loop(260,.8);
  AU.nt=c.currentTime+.1;AU.st=0;setInterval(music,60)}
const tone=(f,t,d,v=.2,type='sine',f2,dst)=>{const c=AU.c;if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst||AU.s);o.start(t);o.stop(t+d+.02)};
const nz=(t,d,v,f,q=.8,type='bandpass',dst)=>{const c=AU.c;if(!c)return;const n=c.createBufferSource();n.buffer=AU.nb;const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(b);b.connect(g);g.connect(dst||AU.s);n.start(t,Math.random());n.stop(t+d+.02)};
function sfx(k){const c=AU.c;if(!c||c.state!=='running')return;const t=c.currentTime;
  ({coin(){tone(1180,t,.09,.14,'square');tone(1760,t+.06,.2,.13,'square')},move(){tone(620,t,.05,.09,'triangle')},ok(){tone(660,t,.08,.13,'triangle');tone(990,t+.06,.14,.13,'triangle')},no(){tone(200,t,.16,.16,'square',140)},buy(){[660,880,1100,1320].forEach((f,i)=>tone(f,t+i*.07,.2,.13,'triangle'))},beep(){tone(520,t,.28,.26,'square')},go(){tone(1040,t,.7,.28,'square')},
   nitro(){nz(t,.7,.5,900,.6);tone(120,t,.5,.3,'sawtooth',420)},pad(){tone(300,t,.35,.22,'sawtooth',1300);nz(t,.3,.25,2200)},turbo(){tone(420,t,.25,.2,'sawtooth',1000);nz(t,.35,.3,1300)},crash(){nz(t,.45,.8,300,.6);tone(90,t,.3,.5,'sine',40)},scrape(){nz(t,.18,.3,2400,1.5)},bump(){nz(t,.14,.4,420);tone(120,t,.12,.3,'sine',60)},land(){tone(80,t,.2,.4,'sine',40);nz(t,.12,.25,300)},lap(){[784,988,1175].forEach((f,i)=>tone(f,t+i*.09,.25,.15,'triangle'))},finish(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.13,.4,.18,'triangle'))}})[k]?.()}
function gearOf(c){const v=Math.abs(c.v),gs=[0,13,24,36,48,60,200];let g=c.gear||1;if(v>gs[g]+.8&&g<6)g++;else if(g>1&&v<gs[g-1]-2)g--;const lo=gs[g-1],hi=g===6?84:gs[g],q=clamp((v-lo)/(hi-lo),0,1);c.gear=g;c.rpm=c.idle?(c.in.thr?.75:.12):g===1?.15+q*.85:.42+q*.55}
function engine(c,on){if(c&&on)gearOf(c);if(!AU.c)return;const t=AU.c.currentTime,S=(n,v,k=.05)=>n.setTargetAtTime(v,t,k);if(!on||!c){S(AU.eg.gain,0,.1);for(const k of['wind','skid','nit','dirt'])S(AU[k].g.gain,0,.08);return}
  const v=Math.abs(c.v),rpm=c.rpm,f=(42+rpm*118)*(CARS[c.car]?.bike?1.6:1);for(const[o,k]of AU.o)S(o.frequency,f*k,.035);S(AU.lp.frequency,300+rpm*1700+(c.in.thr?900:0),.05);S(AU.eg.gain,c.in.thr?.21:.11);
  S(AU.wind.g.gain,(v/75)**2*.16);S(AU.skid.g.gain,c.air<.05&&(c.drift||(c.in.brk&&v>20))&&!c.off?.13:0,.04);S(AU.skid.b.frequency,1250+v*6);S(AU.nit.g.gain,c.nitro||c.boost>0?.32:0,.08);S(AU.dirt.g.gain,c.off&&v>5?.35:0)}
const SONG={isle:[0,1],maple:[2,1],snow:[-2,1],city:[-4,1.06],meadow:[5,1],cherry:[3,.96],desert:[-3,1.02],volcano:[-5,1.06],drive:[0,.74]};
function music(){const c=AU.c;if(!c||c.state!=='running')return;if(SV.mus===0||document.hidden){AU.nt=c.currentTime+.1;return}
  const[key,sp]=SONG[W?W.T.def.theme:'isle'],race=AU.race,s16=60/(126*sp)/4,N=n=>440*2**((n+key-69)/12),ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]],D=AU.m;
  if(AU.nt<c.currentTime-.3)AU.nt=c.currentTime+.05;
  while(AU.nt<c.currentTime+.2){const i=AU.st++,b=i%16,bar=(i/16|0),h=ch[(bar>>1)%4],t=AU.nt,big=bar%16;
    if(race||big>3){if(b%4===0){tone(140,t,.2,.75,'sine',42,D)}if(b%8===4){nz(t,.18,.42,1800,.6,'bandpass',D);tone(190,t,.1,.2,'triangle',120,D)}if(b%2===0)nz(t,b%4===2?.09:.035,b%4===2?.2:.1,8500,.7,'highpass',D)}
    if(b%2===0)tone(N(h[0]-(b%8===6?12:24)),t,s16*1.8,.34,'sawtooth',0,D);
    const a=[0,2,1,3,2,1,3,2][i%8];tone(N(h[a]+12+(b>7&&bar%2?12:0)),t,s16*2.2,race?.09:.07,'square',0,D);
    if(b===0&&bar%2===0)for(const n of h)tone(N(n+0),t,s16*30,.06,'sawtooth',0,D);
    if(big>7){const ml=[76,0,0,74,0,72,0,74,76,0,79,0,76,0,74,0,72,0,0,71,0,72,0,67,69,0,0,0,71,0,72,0],n=ml[i%32];if(n)tone(N(n),t,s16*3,.13,'triangle',0,D)}
    AU.nt+=s16}}
