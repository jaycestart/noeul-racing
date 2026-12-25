// 자동차 모형: 단면을 이어 매끈한 몸체를 만든다
const PAINT=['#ff4a2e','#1f8bff','#ffc21a','#17b978','#8a4dff','#f4f6fa','#20242e','#ff5fa8','#c8ff2e','#8fdcff','#7a1030','#d8a848'];
const SHAPES=[// L 반길이, w 반폭, h 몸 높이, roof 지붕, cab [뒤,앞] 유리 덮개 자리, wing 날개, li 등 모양
 {L:2.12,w:.95,h:1.02,roof:1.22,cab:[-.74,.40],wing:0,li:0,stripe:1},
 {L:2.16,w:.965,h:.98,roof:1.17,cab:[-.72,.42],wing:1,li:1},
 {L:2.32,w:.985,h:.97,roof:1.16,cab:[-.86,.22],wing:0,li:2,gt:1},
 {L:2.28,w:1.0,h:.93,roof:1.10,cab:[-.66,.50],wing:2,li:3},
 {L:2.38,w:1.02,h:.91,roof:1.06,cab:[-.70,.54],wing:3,li:4,fin:1},
 {L:2.20,w:1.0,h:.96,roof:1.13,cab:[-.70,.44],wing:2,li:5,scoop:1,can:1,fr:1.04,rr:1.05},
 {L:2.56,w:1.04,h:.88,roof:1.05,cab:[-.52,.46],wing:3,li:6,fin:1,fr:1.10,rr:1.02,can:1},
 {L:2.34,w:1.03,h:.86,roof:1.00,cab:[-.66,.62],wing:1,li:7,tw:1,fr:.97,rr:1.10},
 {L:2.30,w:1.01,h:.92,roof:1.08,cab:[-.82,.60],wing:0,li:8,ev:1,bar:1,fr:1.02},
 {L:2.48,w:1.06,h:.87,roof:1.01,cab:[-.62,.56],wing:3,li:9,tw:1,scoop:1,can:1,bar:1,fr:1.06,rr:1.08,gold:1}];
function loft(st,seg=28,e=.55,taper=.16){const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),R=[];for(let i=0;i<st.length-1;i++)for(let k=0;k<6;k++){const g=j=>st[clamp(j,0,st.length-1)],t=k/6;R.push([0,1,2,3].map(q=>q?cr(g(i-1)[q],g(i)[q],g(i+1)[q],g(i+2)[q],t):lerp(g(i)[0],g(i+1)[0],t)))}R.push(st[st.length-1]);
  const P=[],I=[],U=[];R.forEach(([z,w,a,b],i)=>{const m=(a+b)/2,h=(b-a)/2;for(let k=0;k<=seg;k++){const t=k/seg*TAU,c=Math.cos(t),s=Math.sin(t),y=Math.sign(s)*Math.abs(s)**e;P.push(Math.sign(c)*Math.abs(c)**e*w*(1-taper*Math.max(0,y)-.06*Math.max(0,-y)),m+h*y,z);U.push(k/seg,i/R.length);if(i<R.length-1&&k<seg){const q=i*(seg+1)+k;I.push(q,q+1,q+seg+1,q+1,q+seg+2,q+seg+1)}}});
  for(const[i,f]of[[0,1],[R.length-1,0]]){const o=P.length/3,b=i*(seg+1);P.push(0,(R[i][2]+R[i][3])/2,R[i][0]);U.push(0,0);for(let k=0;k<seg;k++)f?I.push(o,b+k+1,b+k):I.push(o,b+k,b+k+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));g.setIndex(I);g.computeVertexNormals();
  const n=g.attributes.normal;for(let i=0;i<R.length;i++){const a=i*(seg+1),b=a+seg,v=[n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)],l=Math.hypot(...v)||1;n.setXYZ(a,v[0]/l,v[1]/l,v[2]/l);n.setXYZ(b,v[0]/l,v[1]/l,v[2]/l)}return g}
const GEO={};
const glassM=std({color:'#0b0f18',roughness:.06,metalness:.6,envMapIntensity:1.5}),darkM=std({vertexColors:true,roughness:.42,metalness:.35,side:THREE.DoubleSide}),headM=new THREE.MeshBasicMaterial({color:C3('#fff4dc').multiplyScalar(1.7)});
const flameM=new THREE.MeshBasicMaterial({color:C3('#58c8ff').multiplyScalar(3),transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
// 매끈한 곡선: [[위치,값],...]
function curve(K){return x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const g=j=>K[clamp(j,0,K.length-1)],[x0,a]=g(i-1),[x1,b]=g(i),[x2,c]=g(i+1),[x3,d]=g(i+2),t=clamp((x-x1)/(x2-x1),0,1),h=x2-x1;let m1=x2>x0?(c-a)/(x2-x0)*h:0,m2=x3>x1?(d-b)/(x3-x1)*h:0;const D=c-b;if(D===0)m1=m2=0;else{if((c-b)*(b-a)<=0&&i>0)m1=0;if((d-c)*(c-b)<=0&&i<K.length-2)m2=0;m1=clamp(m1/D,0,3)*D;m2=clamp(m2/D,0,3)*D}const t2=t*t,t3=t2*t;return b*(2*t3-3*t2+1)+m1*(t3-2*t2+t)+c*(3*t2-2*t3)+m2*(t3-t2)}}
// 단면 곡선: u 는 0(왼쪽 아래)~8(오른쪽 아래), 4가 가운데
function section(P){const Q=[...P,...P.slice(0,-1).reverse().map(([x,y])=>[-x,y])];return u=>{const i=clamp(Math.floor(u),0,Q.length-2),t=u-i,g=j=>Q[clamp(j,0,Q.length-1)],r=[0,1].map(k=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)});return r}}
function carGeo(k){if(GEO[k])return GEO[k];if(BIKES[k])return bikeGeo(k);const S=SHAPES[k],L=S.L,w=S.w,H=S.h,bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),zf=L*.63,zr=-L*.60,WR=.36,AR=.402;
  const cu=(o,m=1)=>curve(o.map(([a,b])=>[a,b*m])),low=S.gt?.03:0;
  const B={rx:cu([[-1,.80],[-.85,.92],[-.6,.94],[-.25,.87],[.2,.87],[.63,.93],[.86,.92],[.96,.78],[1,.55]],w),ry:cu([[-1,.30],[-.86,.21],[-.6,.18],[.6,.17],[1,.17]]),
   mx:cu([[-1,.90],[-.85,.975],[-.6,1],[-.22,.90],[.15,.90],[.63,.985],[.86,.95],[.96,.82],[1,.58]],w),my:cu([[-1,.56],[-.6,.52],[0,.47],[.63,.45],[.9,.36],[1,.29]]),
   sx:cu([[-1,.80],[-.6,.87],[-.22,.80],[.15,.79],[.63,.80],[.86,.76],[.96,.64],[1,.46]],w),sy:cu([[-1,.83],[-.8,.885*(S.rr||1)],[-.58,.905*(S.rr||1)],[-.22,.80],[.15,.755],[.60,.90*(S.fr||1)],[.80,.745],[.94,.49],[1,.36]],H),
   hx:cu([[-1,.46],[-.6,.50],[0,.48],[.63,.50],[.86,.46],[1,.26]],w),hy:cu([[-1,.83],[-.6,.85+low],[-.2,.80+low],[.2,.75+low],[.6,.675+low],[.85,.55],[.95,.45],[1,.365]],H),cy:cu([[-1,.835],[-.6,.86+low],[-.2,.82+low],[.2,.78+low],[.6,.70+low],[.85,.57],[.95,.46],[1,.37]],H)};
  const BS=(z,u)=>{const n=z/L,f=B._k===n?B._s:(B._k=n,B._s=section([[B.rx(n),B.ry(n)],[B.mx(n),B.my(n)],[B.sx(n),B.sy(n)],[B.hx(n),B.hy(n)],[0,B.cy(n)]])),p=f(u);return[p[0],p[1],z]};
  const [ca,cb]=S.cab,za=ca*L,zb=cb*L,R=S.roof,yA=B.cy(ca)-.03,yB=B.cy(cb)-.035,G={cy:curve([[0,yA],[.12,lerp(yA,R,.22)],[.34,lerp(yA,R,.74)],[.55,R],[.68,R-.005],[.85,lerp(yB,R,.58)],[1,yB]]),ex:cu([[0,.34],[.3,.50],[.55,.555],[.70,.565],[1,.60]],w),bx:cu([[0,.44],[.3,.70],[.6,.77],[.85,.75],[1,.66]],w)};
  const CS=(z,u)=>{const m=clamp((z-za)/(zb-za),0,1),f=G._k===m?G._s:(G._k=m,G._s=(()=>{const c=G.cy(m),e=lerp(c-.055,c-.02,Math.abs(m-.55)*2*.5),by=Math.min(e-.01,lerp(yA,yB,m)-.10);return section([[G.bx(m),by],[lerp(G.bx(m),G.ex(m),.52),lerp(by,e,.55)],[G.ex(m),e],[G.ex(m)*.55,c-.008],[0,c]])})()),p=f(u);return[p[0],p[1],z]};
  // 격자 껍질. cut 이면 바퀴집을 둥글게 뚫는다
  const shell=(F,z0,z1,nz2,nu,cut,cap)=>{const P=[],I=[],U=[],hole=new Uint8Array((nz2+1)*(nu+1));for(let i=0;i<=nz2;i++){const t=i/nz2,z=lerp(z0,z1,cut?.5-.5*Math.cos(Math.PI*lerp(.08,.92,t))/Math.cos(Math.PI*.08):t);for(let j=0;j<=nu;j++){const p=F(z,j/nu*8);P.push(...p);U.push(j/nu,t);if(cut&&(j/nu<.245||j/nu>.755))for(const c of[zf,zr])if(Math.hypot(p[2]-c,p[1]-WR)<AR&&p[1]<WR+AR-.005)hole[i*(nu+1)+j]=c===zf?1:2}}
    const snap={};for(let i=0;i<nz2;i++)for(let j=0;j<nu;j++){const a=i*(nu+1)+j,q=[a,a+1,a+nu+1,a+nu+2],h=q.filter(v=>hole[v]).length;if(h===4)continue;if(h)for(const v of q)if(hole[v]&&!snap[v])snap[v]=hole[v]===1?zf:zr;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}
    for(const v in snap){const c=snap[v],y=P[v*3+1]-WR,z=P[v*3+2]-c,l=Math.hypot(y,z)||1;let Y=WR+y/l*AR,Zz=c+z/l*AR;const lo=B.ry(P[v*3+2]/L);if(Y<lo){Y=lo;Zz=c+Math.sign(z)*Math.sqrt(AR*AR-(WR-lo)**2)}P[v*3+1]=Y;P[v*3+2]=Zz}
    if(cap)for(const[i,f]of[[0,1],[nz2,0]]){const o=P.length/3,b=i*(nu+1);let y=0;for(let j=0;j<=nu;j++)y+=P[(b+j)*3+1]/(nu+1);P.push(0,y,P[b*3+2]);U.push(0,0);const n0=P.length/3;for(let j=0;j<=nu;j++){P.push(P[(b+j)*3],P[(b+j)*3+1],P[(b+j)*3+2]);U.push(0,0)}for(let j=0;j<=nu;j++){const x=n0+j,y2=n0+(j+1)%(nu+1);f?I.push(o,y2,x):I.push(o,x,y2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));g.setIndex(I);g.computeVertexNormals();return g};
  // 몸 겉면에 딱 붙는 조각(유리·등·흡기구·줄무늬)
  const patch=(F,f,off=.006,nx=10,ny=6)=>{const P=[],N=[],U=[],I=[];for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const[z,u]=f(i/nx,j/ny),p=F(z,u),q=F(z+.012,u),r=F(z,u+.02);let a=q.map((v,k)=>v-p[k]),b=r.map((v,k)=>v-p[k]),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...n)||1;if(n[0]*p[0]+n[1]*(p[1]-.4)<0)l=-l;n=n.map(v=>v/l);P.push(p[0]+n[0]*off,p[1]+n[1]*off,p[2]+n[2]*off);N.push(...n);U.push(0,0)}
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=i*(ny+1)+j,t=[a,a+1,a+ny+1,a+1,a+ny+2,a+ny+1];const v=x=>[P[x*3],P[x*3+1],P[x*3+2]],A=v(t[0]),Bb=v(t[1]),C=v(t[2]),e=Bb.map((q,k)=>q-A[k]),g=C.map((q,k)=>q-A[k]),n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]];if(n[0]*N[a*3]+n[1]*N[a*3+1]+n[2]*N[a*3+2]<0)I.push(t[0],t[2],t[1],t[3],t[5],t[4]);else I.push(...t)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(U),2));g.setIndex(I);return g};
  const both=f=>[f,(a,b)=>{const[z,u]=f(a,b);return[z,8-u]}],Z=n=>n*L,cz=m=>lerp(za,zb,m);
  const paint=[[shell(BS,-L,L,90,48,true,true)],[shell(CS,za,zb,40,32,false,false)]],dk=[],hl=[],tl=[],gl=[],D='#0d0e13',D2='#17191f';
  // 유리: 앞, 옆, 뒤
  gl.push([patch(CS,(a,b)=>[cz(lerp(.70,.985,a)),lerp(2.12,5.88,b)],.006,12,10)]);
  gl.push([patch(CS,(a,b)=>[cz(lerp(S.gt?.06:.10,.50,a)),lerp(lerp(2.75,2.2,a),lerp(5.25,5.8,a),b)],.006,10,8)]);
  for(const f of both((a,b)=>{const m=lerp(.24,.93,a),t=Math.min(1,a*3.2),q=Math.min(1,(1-a)*2.4);return[cz(m),lerp(.62,lerp(.75,1.86,Math.min(sm(0,1,t),sm(-.1,1,q)+.05)),b)]}))gl.push([patch(CS,f,.006,14,4)]);
  if(!S.gt)for(let i=0;i<4;i++)dk.push([patch(CS,(a,b)=>[cz(.14+i*.075+a*.03),lerp(2.8,5.2,b)],.018,2,10),D]);
  // 앞: 커다란 흡기구와 날
  const nose=B.ry(1);for(const s of[1,-1]){dk.push([bx(.02,.10,.30),D2,M4(s*w*.86,.20,L*.86,0,s*.5,0)])}
  for(const f of both((a,b)=>[Z(lerp(.885,.988,a)),lerp(.38,1.42-.25*(1-a),b)]))dk.push([patch(BS,f,.006,8,6),D]);for(const f of both((a,b)=>[Z(lerp(.895,.985,a)),lerp(.84,.90,b)]))dk.push([patch(BS,f,.012,8,1),'#3a3e48']);
  dk.push([loft([[L*.9,w*.34,.19,.30],[L*.985,w*.34,.19,.30],[L+.012,w*.30,.20,.285]],20,.4,0),D],[loft([[L*.74,w*.95,.115,.155],[L*.9,w*.96,.115,.15],[L+.05,w*.62,.12,.145],[L+.09,w*.3,.125,.14]],24,.35,0),D2]);
  // 앞등: 날카로운 눈매
  const li=[[.74,.90,2.05,2.62,.05],[.70,.90,1.98,2.55,.10],[.72,.91,2.0,2.7,.12],[.66,.92,1.95,2.5,.16],[.64,.93,1.9,2.45,.2],[.73,.91,1.9,2.4,.14],[.68,.90,2.1,2.75,.06],[.62,.92,2.0,2.35,.22],[.78,.90,1.9,2.6,0],[.66,.93,1.85,2.5,.18]][S.li];
  for(const f of both((a,b)=>[Z(lerp(li[0]+li[4]*b*.4,li[1],a)),lerp(li[2],lerp(li[2]+.18,li[3],a),b)]))dk.push([patch(BS,f,.006,10,4),'#0a0b10']);
  for(const f of both((a,b)=>[Z(lerp(li[0]+.03,li[1]-.012,a)),lerp(li[2]+.05,lerp(li[2]+.10,li[2]+.24,a),b)]))hl.push([patch(BS,f,.014,8,2)]);
  // 보닛 배출구, 옆구리 흡기구, 문 선
  for(const f of both((a,b)=>[Z(lerp(.40,.54,a)),lerp(2.62,3.35-.25*a,b)]))dk.push([patch(BS,f,.005,6,4),D]);
  if(!S.gt)for(const f of both((a,b)=>[Z(lerp(-.33,-.13,a)),lerp(.95+.35*a,1.75-.25*a,b)]))dk.push([patch(BS,f,.007,8,5),D]);else for(const f of both((a,b)=>[Z(lerp(.30,.36,a)+.03*b),lerp(.8,1.6,b)]))dk.push([patch(BS,f,.007,3,5),D]);
  for(const n of[-.12,.27])for(const f of both((a,b)=>[Z(n+(a-.5)*.006-(b-.5)*.05),lerp(.25,1.95,b)]))dk.push([patch(BS,f,.003,1,12),'#05060a']);
  if(S.stripe||S.li===2){for(const s of[-1,1]){dk.push([patch(BS,(a,b)=>[Z(lerp(cb-.02,.965,a)),4+s*lerp(.12,.42,b)],.004,22,2),'#f4f4f0'],[patch(CS,(a,b)=>[cz(lerp(.50,.70,a)),4+s*lerp(.16,.55,b)],.004,6,2),'#f4f4f0'],[patch(BS,(a,b)=>[Z(lerp(-.995,ca+.02,a)),4+s*lerp(.12,.42,b)],.004,8,2),'#f4f4f0'])}}
  // 바퀴집 안쪽, 옆 치마, 바닥
  for(const s of[1,-1]){for(const z of[zf,zr]){dk.push([new THREE.CylinderGeometry(s>0?.33:AR-.004,s>0?AR-.004:.33,.25,26,1,true,-.4,Math.PI+.8).rotateZ(Math.PI/2),'#050608',M4(s*(w-.165),WR,z)],[new THREE.CircleGeometry(.33,26,-.4,Math.PI+.8).rotateY(s*Math.PI/2),'#050608',M4(s*(w-.285),WR,z)])}
    dk.push([loft([[zr+AR+.02,.05,.10,.20],[0,.06,.10,.19],[zf-AR-.02,.05,.10,.20]],14,.4,0),D2,M4(s*w*.905,0,0)]);
    // 거울
    paint.push([new THREE.SphereGeometry(.1,14,10),0,M4(s*(w*.90+.06),B.sy(cb-.13)+.115,Z(cb-.15),0,s*.15,0,1.15,.6,.75)]);dk.push([bx(.17,.022,.06),D,M4(s*w*.86,B.sy(cb-.13)+.07,Z(cb-.14),0,0,s*.4)])}
  dk.push([bx(w*1.5,.08,zf-zr-.8),D,M4(0,.16,(zf+zr)/2)],[bx(w*1.1,.06,L*2-.5),D,M4(0,.2,0)]);
  // 뒤: 검은 판, 한 줄 등, 디퓨저, 배기구
  const by=B.cy(-1);dk.push([loft([[-L-.014,w*.74,.50,by-.075],[-L+.08,w*.76,.49,by-.07]],28,.3,0),D],[loft([[-L-.05,w*.70,.19,.42],[-L+.15,w*.76,.14,.44],[-L+.45,w*.72,.12,.3]],24,.35,0),D2]);
  for(let i=-3;i<=3;i++)dk.push([bx(.018,.10,.30),'#23262e',M4(i*w*.17,.235,-L+.05,.2)]);
  const ty=by-.135;tl.push([bx(w*1.36,.022,.03),0,M4(0,ty,-L-.02)]);if(!S.ev)for(const s of[1,-1]){if(S.li%2)for(const q of[0,1])tl.push([bx(w*.34,.02,.03),0,M4(s*w*.52,ty-.05-q*.045,-L-.018,0,0,s*.0)]);else tl.push([new THREE.TorusGeometry(.055,.013,8,24),0,M4(s*w*.58,ty-.085,-L-.02)],[new THREE.TorusGeometry(.055,.013,8,24),0,M4(s*w*.40,ty-.085,-L-.02)])}
  const ex=S.li>=3?[.07,.2]:[.42,.56];if(!S.ev)for(const s of[1,-1])for(const q of ex)dk.push([new THREE.CylinderGeometry(.052,.058,.16,18,1,true).rotateX(Math.PI/2),'#c2c8d2',M4(s*w*q,S.li>=3?.46:.35,-L-.05)],[new THREE.CircleGeometry(.052,18).rotateY(Math.PI),'#020203',M4(s*w*q,S.li>=3?.46:.35,-L-.06)]);
  // 상위 차만 다는 것: 지붕 흡기구, 앞 날개, 앞 등줄, 뒤 세로 날개 한 쌍
  const AC=S.gold?'#d8a848':D2;
  if(S.scoop){const c0=cz(.42),c1=cz(.70),t0=G.cy(.42),t1=G.cy(.70);paint.push([loft([[c0,.10,t0-.05,t0+.03],[lerp(c0,c1,.6),.15,t0-.05,t1+.09],[c1,.15,t1-.03,t1+.09]],16,.5,.1)]);dk.push([bx(.24,.07,.02),D,M4(0,t1+.035,c1+.004)])}
  if(S.can)for(const s of[1,-1])for(const q of[0,1])dk.push([bx(.17,.014,.20),AC,M4(s*(w*.93-q*.03),.30+q*.115,L*(.865-q*.015),-.22,s*.3,s*.12)]);
  if(S.bar)hl.push([patch(BS,(a,b)=>[Z(lerp(.946,.956,a)),lerp(2.15,5.85,b)],.010,2,24)]);
  if(S.tw)for(const s of[1,-1]){const x=s*w*.80,yy=B.sy(-.8);paint.push([loft([[-L-.06,.014,yy-.05,yy+.24],[-L*.80,.016,yy-.05,yy+.17],[-L*.52,.012,yy-.06,yy+.01]],10,.7,0),0,M4(x,0,0)])}
  if(S.gold)for(const s of[1,-1])dk.push([bx(.016,.03,zf-zr-.9),AC,M4(s*(w*.965),.215,0)]);
  // 뒷날개
  if(S.wing<=1)paint.push([loft([[-L-.07,w*.62,by+.02+S.wing*.035,by+.045+S.wing*.035],[-L+.05,w*.74,by-.02,by+.035+S.wing*.02],[-L+.26,w*.76,by-.03,by+.012]],24,.4,0)]);
  if(S.wing>1){const wy=by+(S.wing>2?.27:.23),W2=w*(S.wing>2?.98:.90);dk.push([loft([[-L-.13,W2,wy+.055,wy+.072],[-L+.0,W2,wy+.01,wy+.045],[-L+.17,W2,wy-.005,wy+.016]],20,.4,0),D2]);for(const s of[1,-1]){paint.push([bx(.022,.15,.36),0,M4(s*W2,wy+.0,-L+.02)]);dk.push([bx(.025,wy-by+.09,.13),D2,M4(s*w*.42,(wy+by)/2-.03,-L+.10,.3)])}}
  if(S.fin)paint.push([loft([[-L+.18,.014,by-.02,by+.13],[cz(.12),.016,G.cy(.12)-.06,G.cy(.12)+.10],[cz(.36),.014,G.cy(.36)-.04,G.cy(.36)+.015]],10,.7,0)]);
  // 바퀴: 얇은 타이어, 두 갈래 살, 디스크와 캘리퍼
  const T='#121317',rim=S.gold?'#d8a848':S.li%2?'#2a2d35':'#c9ced8',wh=[[new THREE.LatheGeometry([[.27,-.125],[.335,-.13],[.355,-.105],[.36,-.05],[.36,.05],[.355,.105],[.335,.13],[.27,.125]].map(([x,y])=>new THREE.Vector2(x,y)),24).rotateZ(-Math.PI/2),T],[new THREE.LatheGeometry([[.272,.122],[.258,.128],[.25,.11],[.245,.02]].map(([x,y])=>new THREE.Vector2(x,y)),24).rotateZ(-Math.PI/2),rim],[new THREE.CylinderGeometry(.19,.19,.02,28).rotateZ(Math.PI/2),'#80858f',M4(.03,0,0)],[new THREE.CylinderGeometry(.247,.247,.01,28).rotateZ(Math.PI/2),'#08090c',M4(.005,0,0)],[new THREE.CylinderGeometry(.045,.05,.05,16).rotateZ(Math.PI/2),rim,M4(.095,0,0)]];
  for(let i=0;i<5;i++)for(const q of[-.16,.16])wh.push([bx(.03,.215,.026),rim,M4(0,0,0,i/5*TAU+q*.8).multiply(M4(.092,.145,0,q*.9,0,.10))]);
  for(const s of[1,-1])for(const z of[zf,zr])dk.push([bx(.05,.16,.09),['#ffb400','#ff3a2e','#ff3a2e','#ffe100','#ff3a2e','#c8ff2e','#3a8aff','#ff3a2e','#30e0ff','#ff3a2e'][k],M4(s*(w-.115),WR+.02,z-.14)]);
  return GEO[k]={S:{w,cab:R},L,zf,zr,x:w-.135,body:merge(paint),glass:merge(gl),dark:merge(dk),head:merge(hl),tail:merge(tl),wheel:merge(wh),ex:[ex,S.li>=3?.46:.35]}}
const shT=cvTex(64,128,(x,w,h)=>{x.filter='blur(9px)';x.fillStyle='rgba(0,0,0,.9)';x.fillRect(13,16,w-26,h-32)}),shM2=new THREE.MeshBasicMaterial({map:shT,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),shG=new THREE.PlaneGeometry(2.9,6).rotateX(-Math.PI/2);
// 부품을 달면 바닥이 은은하게 빛난다
const ugT=cvTex(64,128,(x,w,h)=>{x.filter='blur(10px)';x.fillStyle='#fff';x.fillRect(15,18,w-30,h-36)}),ugG=new THREE.PlaneGeometry(4.2,7.4).rotateX(-Math.PI/2);
function carMesh(k,col,ghost,glow){const G=carGeo(k),g=new THREE.Group(),b=new THREE.Group();g.add(b);
  const pm2=ghost?new THREE.MeshBasicMaterial({color:'#8fe8ff',transparent:true,opacity:.26,depthWrite:false}):new THREE.MeshPhysicalMaterial({color:col,roughness:.36,metalness:.18,clearcoat:1,clearcoatRoughness:.03,shadowSide:THREE.DoubleSide,envMapIntensity:.8});
  const tm=ghost?pm2:new THREE.MeshBasicMaterial({color:C3('#ff2418')}),add=(q,m,p=b)=>{const x=new THREE.Mesh(q,ghost?pm2:m);x.castShadow=!ghost;p.add(x);return x};add(G.body,pm2);add(G.glass,glassM).castShadow=false;add(G.dark,darkM).castShadow=!!G.bike&&!ghost;add(G.head,headM).castShadow=false;add(G.tail,tm).castShadow=false;
  const wh=[];for(const[z,f]of[[G.zf,1],[G.zr,0]])for(const s of G.bike?[1]:[1,-1]){const p=new THREE.Group();p.position.set(s*G.x,G.wr||.36,z);const q=add(G.wheel,darkM,p);q.rotation.y=0;if(s<0)p.scale.x=-1;(G.bike?b:g).add(p);wh.push({p,q,f,s})}
  const fl=[];if(!ghost){for(const s of G.bike?[1]:[1,-1]){const f=new THREE.Mesh(new THREE.ConeGeometry(.13,1.5,12,1,true).rotateX(-Math.PI/2).translate(0,0,-.75),flameM);G.bike?f.position.set(G.ex[0],G.ex[1],G.zr-.02):f.position.set(s*G.S.w*(G.ex[0][0]+G.ex[0][1])/2,G.ex[1],-G.L-.1);f.visible=false;b.add(f);fl.push(f)}const s=new THREE.Mesh(shG,shM2);s.position.y=.045;if(G.bike)s.scale.set(.42,1,.58);g.add(s);if(glow){const u=new THREE.Mesh(ugG,new THREE.MeshBasicMaterial({map:ugT,color:C3(glow).multiplyScalar(1.1),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));u.position.y=.055;if(G.bike)u.scale.set(.5,1,.6);g.add(u)}}
  return{g,b,wh,fl,tm,paint:pm2,k,bike:G.bike,G,roll:0,pit:0,spin:0}}
function poseCar(m,c,dt,t){m.g.position.set(c.x,c.y,c.z);m.g.rotation.set(0,c.h,0,'YXZ');const cs=Math.cos(c.rel||0),sn=Math.sin(c.rel||0),bk=Math.atan(c.bank||0);// 길 기울기에 맞춘다
  const sl=Math.atan(c.slope||0);m.ps=lerp(m.ps??sl,c.air>.05?clamp(-c.vy*.02,-.1,.25)*-1:sl,Math.min(1,dt*10));m.g.rotation.x=-m.ps;m.g.rotation.z=-bk*cs;
  const dv=(c.v-(m.pv??c.v))/Math.max(dt,.001);m.pv=c.v;m.pit=lerp(m.pit,clamp(-dv*.0016,-.035,.05),Math.min(1,dt*6));m.roll=lerp(m.roll,clamp((c.drift?c.drift*.06:0)+c.st*Math.min(1,c.v/40)*.045,-.1,.1),Math.min(1,dt*7));m.b.rotation.set(m.pit,0,m.roll);m.b.position.y=Math.abs(m.roll)*.35+Math.sin(t*43+c.x)*.004*Math.min(1,c.v/30);
  if(m.bike){// 오토바이는 도는 쪽으로 눕고, 부스트를 쓰면 앞바퀴가 들린다
    const k=Math.min(1,Math.abs(c.v)/26),on=(c.nitro||c.boost>0)&&c.v>8&&!c.in?.brk;m.roll=lerp(m.lean??0,clamp((c.st*.62+c.drift*.24)*k,-.86,.86),Math.min(1,dt*7));m.lean=m.roll;m.pit=lerp(m.bp??0,clamp(-dv*.0022,-.05,.06)-(on?.17*(1-Math.abs(m.roll)):0),Math.min(1,dt*5));m.bp=m.pit;m.b.rotation.set(m.pit,0,m.roll);m.b.position.y=(m.pit<0?m.G.zr:m.G.zf)*Math.sin(m.pit)}
  m.spin+=c.v*dt/(m.G.wr||.36);for(const w of m.wh){w.q.rotation.x=m.spin;if(w.f)w.p.rotation.y=m.bike?-c.st*.07:(-c.st*.38+(c.drift?c.drift*.5:0))}
  m.tm.color.setRGB(c.in&&c.in.brk?5:1.1,c.in&&c.in.brk?.5:.09,.06);const on=c.nitro||c.boost>0;for(const f of m.fl){f.visible=on;if(on)f.scale.set(1,1,.7+Math.random()*.7)}}
