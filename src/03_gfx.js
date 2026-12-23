// 화면 그리기 바탕: 렌더러, 후처리, 하늘, 도형 도구
const cv=document.getElementById('gl');
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false});
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.NoToneMapping;ren.info.autoReset=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.3,3200);scene.add(cam);
const C3=h=>new THREE.Color(h);
const THEMES={
 isle:{sky:['#1e3a78','#e07a5a','#ffc27a'],sun:[-.55,.13,-.82],sc:'#ffb070',si:3.4,hemi:['#b4bdf0','#a07c68',2.1],fog:'#eda274',fd:.00085,grass:['#6f8f3e','#8ca548'],dirt:'#d9b98a',rock:'#8d6f60',cloud:.55,night:0},
 maple:{sky:['#2f74c8','#8fc4ea','#e6f0ee'],sun:[.5,.55,.35],sc:'#fff0d0',si:3.3,hemi:['#bcd8f4','#7d6a44',1.25],fog:'#c3dbe6',fd:.0010,grass:['#8a9440','#b08a3a'],dirt:'#9a7a4c',rock:'#857a70',cloud:.6,night:0},
 snow:{sky:['#4c8ad0','#a9cfee','#f4f8ff'],sun:[-.6,.42,.3],sc:'#fff4e0',si:3.0,hemi:['#c8dcff','#a8b6cc',1.35],fog:'#d4e4f4',fd:.0013,grass:['#eef4fc','#dfeaf8'],dirt:'#d8e2f0',rock:'#6f7c92',cloud:.5,night:0},
 city:{sky:['#070a22','#241a4c','#5c2c6c'],sun:[.4,.6,-.5],sc:'#8fa4ff',si:1.5,hemi:['#8a90e8','#54407a',2.6],fog:'#2a1c4a',fd:.0013,grass:['#23263a','#2b2e46'],dirt:'#2a2c40',rock:'#33364e',cloud:.25,night:1},
 meadow:{sky:['#2a78d0','#86c4f0','#eef6ea'],sun:[-.45,.62,.4],sc:'#fff4d8',si:3.4,hemi:['#bfdcff','#7f9a50',1.3],fog:'#cfe4ea',fd:.0009,grass:['#6fae3c','#93c650'],dirt:'#a88a58',rock:'#8a8a80',cloud:.62,night:0},
 cherry:{sky:['#5a8fd8','#bcd4f4','#ffe6ee'],sun:[.6,.40,.45],sc:'#fff0e4',si:3.1,hemi:['#d8e0ff','#a08a80',1.45],fog:'#ecdde8',fd:.0010,grass:['#86ac54','#a4be68'],dirt:'#c0a888',rock:'#8c8488',cloud:.55,night:0},
 desert:{sky:['#2a6ab8','#8cc0e4','#ffe2bc'],sun:[.55,.45,-.5],sc:'#ffe6b8',si:3.7,hemi:['#c8d8f0','#c08858',1.35],fog:'#ecc8a4',fd:.0008,grass:['#cf9a5e','#dcae72'],dirt:'#c88850',rock:'#b0583a',cloud:.28,night:0},
 volcano:{sky:['#3a2a48','#a0505a','#ffa060'],sun:[-.5,.22,.6],sc:'#ffb080',si:3.4,hemi:['#e0c0d0','#c86a48',3.0],fog:'#b06a5c',fd:.0010,grass:['#5c5052','#6c5e60'],dirt:'#5a3a34',rock:'#2c282c',cloud:.72,night:0}};
// 풍경마다 다른 것: 갓길, 도로, 난간 줄, 풀, 꽃, 나무 수, 풀 수
const BIO={isle:{sh:'#b99a68',rl:'#ff8a3c',bl:['#7fa344','#94b552','#6c8f3a'],fl:4,tn:800,gn:7000},maple:{sh:'#8f8a48',rl:'#f0f0e8',bl:['#a8a046','#c0a040','#8c9640'],fl:4,tn:1700,gn:7000},snow:{sh:'#e9f1fb',rl:'#e0483c',rd:'#5c6470',bl:['#dfe9f4','#c4d2e2','#a9b8a8'],fl:0,tn:1700,gn:7000},city:{sh:'#3a3d52',rd:'#4a4d62',tn:0,gn:0},
 meadow:{sh:'#86a84c',rl:'#ffffff',bl:['#6fb040','#8cc850','#5c9a38'],fl:4,tn:900,gn:9000},cherry:{sh:'#a0a868',rl:'#ff8fb8',bl:['#86b050','#a0c264','#74a044'],fl:4,tn:1500,gn:7000},desert:{sh:'#c89458',rl:'#ffd070',rd:'#5a504c',bl:['#b89850','#a88844','#c8a860'],fl:0,tn:520,gn:1800},volcano:{sh:'#5a4a46',rl:'#ff6a2c',rd:'#4a4548',bl:['#5a4a40','#4a3c38','#6a5444'],fl:0,tn:420,gn:900}};
// ---- 후처리: 빛 번짐 + 색 보정 + 가속 흐림
const HF=THREE.HalfFloatType,rt=(w,h,o)=>new THREE.WebGLRenderTarget(w,h,Object.assign({type:HF,depthBuffer:false},o));
const RT={m:rt(4,4,{samples:4,depthBuffer:true}),a:rt(2,2),b:rt(2,2),c:rt(2,2),d:rt(2,2)};
const fsC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fsG=new THREE.BufferGeometry();fsG.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
const fsM=new THREE.Mesh(fsG);fsM.frustumCulled=false;const fsS=new THREE.Scene();fsS.add(fsM);
const VS='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const mk=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false,toneMapped:false});
const mB=mk({t:{value:null},p:{value:new THREE.Vector2()},th:{value:1}},'uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=min(texture2D(t,v+p*vec2(-.5,-.5)).rgb,8.)+min(texture2D(t,v+p*vec2(.5,-.5)).rgb,8.)+min(texture2D(t,v+p*vec2(-.5,.5)).rgb,8.)+min(texture2D(t,v+p*vec2(.5,.5)).rgb,8.);c*.25;c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.8,l),1.);}');
const mG=mk({t:{value:null},p:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+p*1.385).rgb+texture2D(t,v-p*1.385).rgb)*.316;c+=(texture2D(t,v+p*3.231).rgb+texture2D(t,v-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
const mF=mk({t:{value:null},a:{value:null},b:{value:null},sp:{value:0},bl:{value:.6},ti:{value:0},fade:{value:0},asp:{value:1.5},sun:{value:new THREE.Vector3(0,0,0)},sc:{value:C3('#fff')}},`uniform sampler2D t,a,b;uniform float sp,bl,ti,fade,asp;uniform vec3 sun,sc;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 float h(float n){return fract(sin(n)*43758.5);}
 void main(){vec2 d=v-vec2(.5,.46);float r=length(d*vec2(asp,1.));vec3 c=texture2D(t,v).rgb;
 if(sp>.01){float k=sp*.05*smoothstep(.18,.75,r);for(int i=1;i<6;i++)c+=texture2D(t,v-d*k*float(i)).rgb;c/=6.;
  float an=atan(d.y,d.x*asp)*28.;float s=h(floor(an)+floor(ti*22.)*7.)*step(.86,h(floor(an)*1.7+floor(ti*22.)));c+=s*sp*.32*smoothstep(.42,.95,r)*(1.-abs(fract(an)-.5)*2.);}
 c+=(texture2D(a,v).rgb*.6+texture2D(b,v).rgb*.8)*bl;if(sun.z>.01){vec2 q=(sun.xy-v)*.075;vec2 p=v+q*h(v.x*91.7+v.y*317.3);vec3 g=vec3(0.);float w=1.;for(int i=0;i<12;i++){g+=texture2D(a,p).rgb*w;w*=.9;p+=q;}c+=g*sc*sun.z*.055;}
 c=aces(c*.86);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12);c*=1.-.3*smoothstep(.45,1.15,r);c*=1.-fade;
 gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`);
let VW=0,VH=0,qs=1,views=null;// views: 두 사람이 한 화면을 나눌 때 [카메라 놓는 함수, ...]
function setSize(){const w=innerWidth,h=innerHeight,dpr=devicePixelRatio||1;const maxH=[620,900,1240][SV.gq??1]*(views?.85:1);const s=Math.min(dpr,maxH/h)*qs;ren.setPixelRatio(Math.min(dpr,maxH/h));ren.setSize(w,h,false);
  VW=Math.max(64,w*s|0);VH=Math.max(64,h*s|0);{const n=[0,2,4][SV.gq??1];if(RT.m.samples!==n){RT.m.samples=n;RT.m.dispose()}}RT.m.setSize(VW,VH);const q=(r,k)=>r.setSize(Math.max(2,VW/k|0),Math.max(2,VH/k|0));q(RT.a,4);q(RT.b,4);q(RT.c,10);q(RT.d,10);cam.aspect=w/h;cam.updateProjectionMatrix();mF.uniforms.asp.value=w/h}
function pass(m,o){fsM.material=m;ren.setRenderTarget(o);ren.render(fsS,fsC)}
const sv3=new THREE.Vector3();
function draw(){ren.info.reset();const m=RT.m;ren.setRenderTarget(m);
  if(views){const h=VH>>1;views.forEach((f,i)=>{m.viewport.set(0,i?0:h,VW,h);m.scissor.set(0,i?0:h,VW,h);m.scissorTest=true;f(VW/h);for(const q of W.view)q();ren.setRenderTarget(m);ren.render(scene,cam)});m.scissorTest=false;m.viewport.set(0,0,VW,VH);m.scissor.set(0,0,VW,VH)}else{for(const q of W.view)q();ren.render(scene,cam)}
  {const u=mF.uniforms.sun.value;u.z=0;if(!views){sv3.copy(skyM.uniforms.s.value).multiplyScalar(1000).add(cam.position).project(cam);if(sv3.z<1&&Math.abs(sv3.x)<1.7&&Math.abs(sv3.y)<1.9)u.set(sv3.x*.5+.5,sv3.y*.5+.5,(1-sm(.8,1.7,Math.abs(sv3.x)))*(1-sm(.9,1.9,Math.abs(sv3.y)))*(skyM.uniforms.n.value?.25:1))}}
  mB.uniforms.t.value=RT.m.texture;mB.uniforms.p.value.set(2/VW,2/VH);pass(mB,RT.a);
  const bl=(A,B,n)=>{for(let i=0;i<n;i++){mG.uniforms.t.value=A.texture;mG.uniforms.p.value.set(1/A.width,0);pass(mG,B);mG.uniforms.t.value=B.texture;mG.uniforms.p.value.set(0,1/A.height);pass(mG,A)}};
  bl(RT.a,RT.b,1);mG.uniforms.t.value=RT.a.texture;mG.uniforms.p.value.set(1/RT.a.width,0);pass(mG,RT.c);bl(RT.c,RT.d,2);
  mF.uniforms.t.value=RT.m.texture;mF.uniforms.a.value=RT.a.texture;mF.uniforms.b.value=RT.c.texture;pass(mF,null)}
// ---- 하늘: 한 번 구워서 배경과 반사에 쓴다
const cube=new THREE.WebGLCubeRenderTarget(1024,{type:HF,generateMipmaps:false}),cubeCam=new THREE.CubeCamera(1,4000,cube),pm=new THREE.PMREMGenerator(ren);
const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{a:{value:C3(0)},b:{value:C3(0)},c:{value:C3(0)},f:{value:C3(0)},s:{value:new THREE.Vector3()},sc:{value:C3(0)},cl:{value:.5},n:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 a,b,c,f,s,sc;uniform float cl,n;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float N(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
 float F(vec2 p){float r=0.,w=.5;for(int i=0;i<6;i++){r+=w*N(p);p=p*2.03+7.;w*=.5;}return r;}
 void main(){vec3 e=normalize(d);float y=e.y;vec3 k=mix(c,b,smoothstep(0.,.2,y));k=mix(k,a,smoothstep(.12,.7,y));float g=max(dot(e,s),0.);
 if(n<.5){k+=sc*(pow(g,6.)*.28+pow(g,60.)*.5)+sc*smoothstep(.9988,.9994,g)*9.;}else{k+=sc*(pow(g,40.)*.25)+vec3(1.,.97,.9)*smoothstep(.9991,.9994,g)*2.2;vec2 p=e.xz/(abs(y)+.25)*90.;float q=h(floor(p));k+=step(.991,q)*smoothstep(.02,.3,y)*smoothstep(.5,.1,length(fract(p)-.5))*vec3(1.1,1.2,1.5)*(.4+q*.6);}
 if(y>.0){vec2 p=e.xz/(y+.12)*1.1;float q=F(p+F(p*1.7)*.5),m=smoothstep(1.-cl,1.-cl+.32,q)*smoothstep(0.02,.16,y);float l=F(p+s.xz*.18);vec3 w=mix(mix(b,c,.6)*1.05,mix(vec3(.8),sc,.5)*1.15,clamp((q-l)*2.6+.55,0.,1.));if(n>.5)w=k*1.5+vec3(.03,.02,.06);k=mix(k,w,m*.85);}
 k=mix(k,f,smoothstep(.07,-.01,y));gl_FragColor=vec4(k,1.);}`});
const skyScene=new THREE.Scene();skyScene.add(new THREE.Mesh(new THREE.SphereGeometry(1000,48,24),skyM));let envRT=null;
const sun=new THREE.DirectionalLight('#fff',3),hemi=new THREE.HemisphereLight('#fff','#888',1);sun.castShadow=true;scene.add(sun,sun.target,hemi);
{const s=sun.shadow;s.mapSize.set(1536,1536);const c=s.camera;c.left=c.bottom=-58;c.right=c.top=58;c.near=10;c.far=420;s.bias=-.0006;s.normalBias=.06}
const sunDir=new THREE.Vector3();
function setSky(t){const u=skyM.uniforms;u.a.value.set(t.sky[0]);u.b.value.set(t.sky[1]);u.c.value.set(t.sky[2]);u.f.value.set(t.fog);u.s.value.set(...t.sun).normalize();u.sc.value.set(t.sc);u.cl.value=t.cloud;u.n.value=t.night;
  cubeCam.update(ren,skyScene);if(envRT)envRT.dispose();envRT=pm.fromCubemap(cube.texture);scene.background=cube.texture;scene.environment=envRT.texture;
  scene.fog=new THREE.FogExp2(t.fog,t.fd);sunDir.copy(u.s.value);if(sunDir.y<.3){sunDir.y=.3;sunDir.normalize()}sun.color.set(t.sc);mF.uniforms.sc.value.set(t.sc);sun.intensity=t.si;hemi.color.set(t.hemi[0]);hemi.groundColor.set(t.hemi[1]);hemi.intensity=t.hemi[2]*.7;mB.uniforms.th.value=t.night?.75:1.15;mF.uniforms.bl.value=t.night?.75:.45}
// ---- 도형 합치기: [도형, 색, 변환]
const M4=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));
function merge(parts){const P=[],NN=[],C=[],U=[],IX=[],seen=new Map();for(let[g,col,m]of parts){g=g.index?g.toNonIndexed():g.clone();if(m)g.applyMatrix4(m);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,cc=g.attributes.color,c=C3(col??'#fff');for(let i=0;i<p.count;i++){const key=[p.getX(i)*500|0,p.getY(i)*500|0,p.getZ(i)*500|0,n.getX(i)*60|0,n.getY(i)*60|0,n.getZ(i)*60|0,cc?(cc.getX(i)*99|0)+','+(cc.getZ(i)*99|0):col].join();const old=seen.get(key);if(old!==undefined){IX.push(old);continue}seen.set(key,P.length/3);IX.push(P.length/3);P.push(p.getX(i),p.getY(i),p.getZ(i));NN.push(n.getX(i),n.getY(i),n.getZ(i));if(cc)C.push(cc.getX(i),cc.getY(i),cc.getZ(i));else C.push(c.r,c.g,c.b);U.push(u?u.getX(i):0,u?u.getY(i):0)}}
  const o=new THREE.BufferGeometry(),f=(k,a,s)=>o.setAttribute(k,new THREE.BufferAttribute(new Float32Array(a),s));f('position',P,3);f('normal',NN,3);f('color',C,3);f('uv',U,2);o.setIndex(IX);return o}
const cvTex=(w,h,fn,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(!o.lin)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=16;return t};
