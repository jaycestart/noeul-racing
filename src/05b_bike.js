// 오토바이 모형: 탄 사람까지 한 덩어리. 길이는 실제 치수로 적고 끝에서 BKK 배 키운다
const BKK=1.14,BIKES={
 10:{up:1,suit:'#2b3648',boot:'#14161c',rim:'#c9ced8',vis:'#1a2436'},
 11:{suit:'#1b1d25',boot:'#0d0e13',rim:'#e8ecf2',vis:'#10182a',wind:1},
 12:{suit:'#15161c',boot:'#0b0c10',rim:'#d8a848',vis:'#d8902a',wind:1,can:1,tw:1},
 13:{suit:'#e8ecf4',boot:'#22252e',rim:'#20242e',vis:'#0c2a3a',wind:1,ev:1,can:1}};
function bikeGeo(k){const S=BIKES[k],up=S.up,paint=[],dk=[],gl=[],hl=[],tl=[],D='#0d0e13',D2='#1c1f27',ME='#8d939e',zr=-.72,zf=.74,wr=.31;
  const bx=(a,b,c)=>new THREE.BoxGeometry(a,b,c),ball=r=>new THREE.SphereGeometry(r,14,10),Y=new THREE.Vector3(0,1,0);
  // 두 점을 잇는 둥근 막대
  const rod=(L,a,b,r0,r1=r0,col=0,sx=1)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),l=d.length(),q=new THREE.Quaternion().setFromUnitVectors(Y,d.normalize());L.push([new THREE.CylinderGeometry(r1,r0,l,14).scale(sx,1,1),col,new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),q,new THREE.Vector3(1,1,1))])};
  const limb=(L,a,b,r0,r1,col)=>{rod(L,a,b,r0,r1,col);L.push([ball(r0),col,M4(...a)],[ball(r1),col,M4(...b)])};
  // 몸체: 연료통, 앉는 자리, 꼬리
  paint.push([loft([[-.16,.10,.70,.80],[-.02,.145,.68,.90],[.18,.165,.70,.965],[.36,.12,.72,.94],[.44,.05,.76,.88]],22,.7,.25)]);
  dk.push([loft([[-.62,.09,.83,.885],[-.42,.125,.78,.835],[-.10,.12,.74,.80]],18,.5,0),D]);
  if(S.tw)for(const s of[1,-1])paint.push([loft([[-1.0,.022,.95,.985],[-.75,.05,.86,.96],[-.40,.05,.74,.86]],14,.6,.1),0,M4(s*.075,0,0)]);else paint.push([loft([[-.98,.03,.93,.97],[-.78,.075,.85,.955],[-.38,.12,.70,.82]],18,.6,.15)]);
  dk.push([bx(.13,.012,.26),D2,M4(0,.77,-.93,-.75)]);
  // 엔진과 뼈대, 뒤팔
  if(S.ev)dk.push([loft([[-.26,.12,.26,.62],[0,.16,.20,.70],[.32,.13,.26,.66]],20,.35,0),D2]);else{dk.push([loft([[-.24,.13,.24,.46],[0,.17,.18,.50],[.24,.13,.24,.46]],18,.4,0),'#3a3e48'],[loft([[.0,.14,.40,.72],[.24,.14,.36,.70]],16,.3,0),'#4a4f5a']);for(let i=0;i<4;i++)dk.push([bx(.31,.012,.27),D2,M4(0,.48+i*.05,.13,-.15)]);for(const s of[1,-1])dk.push([new THREE.CylinderGeometry(.095,.095,.03,20).rotateZ(Math.PI/2),ME,M4(s*.175,.34,-.06)]);for(const x of[-.08,0,.08])rod(dk,[x,.52,.26],[x,.24,.34],.02,.02,'#9a8a78')}
  for(const s of[1,-1]){rod(dk,[s*.12,.86,.42],[s*.14,.42,-.24],.032,.036,D2);rod(dk,[s*.12,.40,-.22],[s*.105,wr,zr],.04,.03,k===12?'#d8a848':ME);rod(dk,[s*.09,.78,-.42],[s*.13,.46,-.2],.018,.018,D2);
    // 앞 갈래와 손잡이
    rod(dk,[s*.105,wr,zf],[s*.105,.62,lerp(zf,.46,.45)],.032,.032,D2);rod(dk,[s*.105,.60,lerp(zf,.46,.42)],[s*.105,.95,.46],.026,.026,k===12?'#d8a848':'#b9bec8');const hy=up?1.06:.95,hz=up?.36:.44;rod(dk,[s*.08,hy-.02,.44],[s*.24,hy,hz],.014,.014,D2);rod(dk,[s*.24,hy,hz],[s*.36,hy-.01,hz-.03],.02,.02,D);
    dk.push([new THREE.CylinderGeometry(.13,.13,.008,22).rotateZ(Math.PI/2),ME,M4(s*.082,wr,zf)]);
    if(!S.wind||up){rod(dk,[s*.28,hy,hz],[s*.34,hy+.17,hz+.02],.008,.008,D);dk.push([bx(.12,.07,.02),D,M4(s*.37,hy+.19,hz+.02)])}else dk.push([bx(.11,.055,.05),D,M4(s*.26,1.06,.60,0,s*.3,0)])}
  dk.push([bx(.24,.04,.09),D2,M4(0,.93,.45)],[new THREE.CylinderGeometry(.10,.10,.008,20).rotateZ(Math.PI/2),ME,M4(-.075,wr,zr)]);
  // 흙받이
  paint.push([new THREE.CylinderGeometry(.335,.335,.13,18,1,true,-.35,1.75).rotateZ(Math.PI/2),0,M4(0,wr,zf,-1.05)]);dk.push([new THREE.CylinderGeometry(.333,.333,.13,18,1,true,-.35,1.75).rotateZ(Math.PI/2),D,M4(0,wr,zf,-1.05)]);
  if(!S.ev){rod(dk,[.12,.24,.2],[.15,.26,-.3],.03,.03,ME);rod(dk,[.15,.28,-.26],[.20,up?.42:.55,-.70],.045,.06,k===12?'#b06a3a':'#2a2d35');rod(dk,[.20,up?.42:.55,-.70],[.203,up?.424:.556,-.72],.05,.05,'#020203')}
  if(up){hl.push([new THREE.SphereGeometry(.085,18,12).scale(1,1,.45),0,M4(0,.90,.63)]);paint.push([new THREE.CylinderGeometry(.10,.075,.12,20).rotateX(Math.PI/2),0,M4(0,.90,.56)]);dk.push([bx(.15,.09,.03),D,M4(0,1.05,.50,-.5)])}
  else{// 앞가리개와 배가리개
    paint.push([loft([[.20,.215,.62,.86],[.42,.215,.60,1.0],[.62,.175,.66,1.0],[.80,.10,.72,.92],[.90,.03,.77,.83]],26,.7,.3)],[loft([[-.30,.12,.17,.30],[-.05,.185,.14,.46],[.18,.20,.17,.72],[.36,.19,.40,.76]],24,.5,.05)]);
    gl.push([loft([[.30,.11,1.0,1.17],[.48,.13,.96,1.13],[.66,.10,.93,1.03],[.76,.03,.92,.95]],18,.8,.3)]);
    for(const s of[1,-1]){hl.push([bx(.085,.018,.09),0,M4(s*.085,.85,.795,.2,s*.75,s*-.25)]);dk.push([bx(.10,.05,.08),D,M4(s*.082,.825,.785,.2,s*.75,s*-.25)]);for(let i=0;i<3;i++)dk.push([bx(.012,.022,.13),D,M4(s*.207,.36+i*.06,.10-i*.02,.35)]);dk.push([bx(.006,.05,.30),k===13?'#30e0ff':'#f4f4f0',M4(s*.213,.60,.22,.35)]);
      if(S.can)for(const q of[0,1])dk.push([bx(.11,.01,.10),k===12?'#d8a848':D2,M4(s*(.23-q*.01),.72+q*.09,.58-q*.02,-.2,0,s*-.2)])}
    if(S.ev)hl.push([bx(.20,.012,.02),0,M4(0,.945,.785,.6)])}
  tl.push([bx(S.tw?.20:.11,.022,.03),0,M4(0,.95,-.985)]);
  // 탄 사람
  const hip=[0,.93,-.30],che=up?[0,1.33,-.10]:[0,1.17,.10],hd=up?[0,1.58,.0]:[0,1.37,.27],U=S.suit,hy=up?1.07:.96,hz=up?.35:.43;
  dk.push([ball(.155).scale(1.05,.85,1),U,M4(...hip)]);rod(dk,hip,che,.135,.16,U,1.22);dk.push([ball(.17).scale(1.22,1,1),U,M4(...che)]);
  paint.push([ball(.135).scale(1.1,1,.62),0,M4(che[0],che[1]+(up?.0:.075),che[2]-(up?.10:.075),up?0:-.9)]);rod(dk,che,hd,.07,.06,D);
  for(const s of[1,-1]){const sh=[s*.205,che[1]+.045,che[2]+.03],el=[s*.33,up?1.14:1.0,up?.08:.20],kn=[s*.215,.77,.10],an=[s*.18,.42,-.24];
    limb(paint,sh,el,.068,.054);limb(dk,el,[s*.30,hy,hz-.02],.054,.04,U);dk.push([ball(.05),S.boot,M4(s*.30,hy,hz)]);
    limb(dk,[s*.10,.90,-.26],kn,.10,.072,U);limb(dk,kn,an,.070,.048,U);dk.push([ball(.066),k===13?'#30e0ff':ME,M4(kn[0]+s*.012,kn[1]+.012,kn[2]+.014)]);limb(dk,[s*.18,.52,-.215],[s*.18,.38,-.26],.056,.05,S.boot);rod(dk,[s*.18,.355,-.27],[s*.18,.35,-.10],.042,.036,S.boot);dk.push([bx(.10,.02,.03),ME,M4(s*.17,.325,-.16)])}
  const tp=up?0:.18;paint.push([ball(.142).scale(.92,1,1.10),0,M4(hd[0],hd[1],hd[2],tp)],[ball(.10).scale(.95,.62,1),0,M4(hd[0],hd[1]-.075,hd[2]+.075,tp)]);
  gl.push([new THREE.SphereGeometry(.146,18,10,Math.PI*1.5-1.05+Math.PI,2.1,1.18,.62).scale(.94,1,1.10),0,M4(hd[0],hd[1],hd[2],tp)]);
  // 바퀴
  const wh=[[new THREE.TorusGeometry(.245,.066,12,34).rotateY(Math.PI/2).scale(1.05,1,1),'#121317'],[new THREE.TorusGeometry(.205,.022,8,32).rotateY(Math.PI/2).scale(2,1,1),S.rim],[new THREE.CylinderGeometry(.035,.035,.15,14).rotateZ(Math.PI/2),ME]];for(let i=0;i<5;i++)wh.push([bx(.03,.19,.03),S.rim,M4(0,0,0,i/5*TAU).multiply(M4(0,.105,0))]);
  if(S.ev)for(const z of[zf,zr])for(const s of[1,-1])hl.push([new THREE.TorusGeometry(.185,.006,6,36).rotateY(Math.PI/2),0,M4(s*.055,wr,z)]);
  const fin=L=>merge(L).scale(BKK,BKK,BKK);
  return GEO[k]={bike:1,S:{w:.36},L:.98*BKK,zf:zf*BKK,zr:zr*BKK,x:0,wr:wr*BKK,body:fin(paint),glass:fin(gl),dark:fin(dk),head:fin(hl),tail:fin(tl),wheel:fin(wh),ex:S.ev?[0,.5]:[.20*BKK,(up?.42:.55)*BKK]}}
