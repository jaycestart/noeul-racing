// 모바일 모드: 화면 단추. 켜고 끄는 것은 고르는 사람 마음이고, 기기마다 따로 기억한다
const TI={s:0,d:0,n:0,b:0},NOTI={s:0,d:0,n:0,b:0};let askT=0;
function setTouch(on){SV.touch=on?1:0;if(on&&!SV.tq){SV.tq=1;SV.gq=0;qs=1}save();document.body.classList.toggle('touch',!!on);setSize();if(on)goFull()}
// 전체 화면과 가로 고정은 되는 기기에서만
function goFull(){try{const p=document.fullscreenElement?null:document.documentElement.requestFullscreen?.({navigationUI:'hide'});Promise.resolve(p).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}catch(e){}}
const M_mode=()=>({title:'어떻게 달릴까요?',noBar:1,free:1,items:()=>[{t:'화면 버튼으로 (모바일 모드)',go:()=>{setTouch(1);open(M_title())}},{t:'키보드로',go:()=>{setTouch(0);open(M_title())}}],foot:()=>'설정에서 언제든 바꿀 수 있습니다.'});
{const z=$('#ts'),kn=z.querySelector('i');let id=null;const mv=e=>{const q=z.getBoundingClientRect(),w=q.width*.34,x=clamp((e.clientX-q.left-q.width/2)/w,-1,1);TI.s=Math.abs(x)<.12?0:Math.sign(x)*Math.min(1,(Math.abs(x)-.12)/.6);kn.style.transform=`translateX(${x*w}px)`},up=e=>{if(e.pointerId!==id)return;id=null;TI.s=0;kn.style.transform=''};
 z.addEventListener('pointerdown',e=>{e.preventDefault();auInit();id=e.pointerId;try{z.setPointerCapture(id)}catch(_){}mv(e)});z.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});for(const k of['pointerup','pointercancel','lostpointercapture'])z.addEventListener(k,up);
 for(const[q,k]of[['#td','d'],['#tn','n'],['#tb','b']]){const b=$(q),off=()=>{TI[k]=0;b.classList.remove('dn')};b.addEventListener('pointerdown',e=>{e.preventDefault();auInit();TI[k]=1;b.classList.add('dn');try{b.setPointerCapture(e.pointerId)}catch(_){}});for(const v of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(v,off)}
 $('#tt').querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();auInit();const k=b.dataset.k;if(!R)return;if(k==='Escape')pause();if(k==='KeyC'){SV.cam=(SV.cam+1)%3;save()}if(k==='KeyR')back2(R.me);if(k==='KeyT')autoDrive()}));
 addEventListener('contextmenu',e=>{if(SV.touch)e.preventDefault()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&R&&R.mode!=='net')pause()})}
