/* Parametrlar paneli: joyida turadi (dock), sahna ustida erkin suriladi (float) yoki chetga yashiriladi (hide).
   Oddiy holatda ham, to'liq ekranda ham bir xil ishlaydi; tanlov va joy brauzerda eslab qolinadi.
   Panel modelning ostida turadigan ekranda (tik telefon) u chetga emas, pastga yig'iladi: faqat sarlavhasi qoladi. */
(function(){'use strict';
const KEY='physicslab-panel',clamp=(x,a,b)=>Math.min(Math.max(a,b),Math.max(a,x)),GAP=8;
function load(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY));}catch{}s=s&&typeof s==='object'?s:{};const part=x=>Number.isFinite(x)?clamp(x,0,1):null;
 return {mode:['dock','float','hide'].includes(s.mode)?s.mode:'dock',back:s.back==='float'?'float':'dock',side:s.side==='left'?'left':'right',u:part(s.u),v:part(s.v),sheet:part(s.sheet)};}
/** lab — model va panel turgan quti. */
globalThis.PhysicsPanel=function(lab,tr){
 const $=id=>document.getElementById(id),panel=$('side-panel'),bar=$('panel-bar'),tab=$('panel-tab'),hideB=$('panel-hide'),floatB=$('panel-float'),view=lab.querySelector('.viewport'),st=load();
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch{}},is=q=>matchMedia(q).matches,full=()=>lab.classList.contains('full');
 // Shartlar lab.css dagi bilan bir xil bo'lishi kerak.
 const stacked=()=>full()?is('(orientation:portrait)'):is('(max-width:860px)')&&!is('(min-width:560px) and (max-height:520px)'),roomy=()=>lab.clientWidth>=560;
 const icon=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"></use></svg>`,name=(b,sign,text)=>{b.innerHTML=icon(sign);b.title=tr(text);b.setAttribute('aria-label',tr(text));};
 const mode=()=>st.mode==='float'&&!roomy()?'dock':st.mode;
 /** Panel yura oladigan joy: sahna ko'rinadigan qism (lab ga nisbatan). */
 function area(){const a=lab.getBoundingClientRect(),b=view.getBoundingClientRect();return {x:b.left-a.left+GAP,y:b.top-a.top+GAP,w:Math.max(0,b.width-2*GAP-panel.offsetWidth),h:Math.max(0,b.height-2*GAP-panel.offsetHeight),right:b.right,left:b.left};}
 function place(){if(!lab.classList.contains('float'))return;panel.style.maxHeight=Math.round(view.clientHeight*(view.clientHeight<420?1:.76)-2*GAP)+'px';const a=area();
  // Birinchi marta o'ng tepada, lekin kamera tugmalarini to'smasdan ochiladi.
  if(st.u===null){const k=lab.querySelector('.view-tools');st.u=a.w?clamp(1-(k?k.offsetWidth+GAP:0)/a.w,0,1):0;st.v=0;}
  panel.style.left=Math.round(a.x+st.u*a.w)+'px';panel.style.top=Math.round(a.y+(st.v||0)*a.h)+'px';}
 function layout(){
  const m=mode(),s=stacked(),off=m==='hide';lab.classList.toggle('stack',s);lab.classList.toggle('float',m==='float');lab.classList.toggle('solo',off);lab.classList.toggle('movable',roomy()||s&&full());
  if(m!=='float')panel.style.left=panel.style.top=panel.style.maxHeight='';
  panel.style.height=s&&full()&&m==='dock'&&st.sheet?Math.round(st.sheet*lab.clientHeight)+'px':'';
  tab.hidden=!off||s;tab.className=st.side;
  floatB.hidden=!roomy()||off;name(floatB,m==='float'?'dock':'float',m==='float'?'Panelni joyiga qaytarish':'Panelni sahna ustiga chiqarish');
  name(hideB,s&&m!=='float'?(off?'fold':'unfold'):st.side==='left'&&m==='float'?'left':'right',off?'Parametrlarni ko‘rsatish':'Parametrlarni yashirish');hideB.title+=' (P)';hideB.setAttribute('aria-expanded',String(!off));
  tab.title=tr('Parametrlarni ko‘rsatish')+' (P)';$('panel-toggle').setAttribute('aria-expanded',String(!off));place();
 }
 function set(m,side){const inside=panel.contains(document.activeElement)||document.activeElement===tab;if(m==='hide'&&st.mode!=='hide'){st.back=mode();st.side=side||(st.back==='float'&&st.u!==null&&st.u<.5?'left':'right');}st.mode=m;save();layout();if(m==='hide'&&stacked()&&!full()&&lab.scrollIntoView)lab.scrollIntoView({block:'start'});if(inside)(tab.hidden?hideB:tab).focus({preventScroll:true});}
 const toggle=()=>set(st.mode==='hide'?st.back:'hide');
 hideB.onclick=tab.onclick=$('panel-toggle').onclick=toggle;floatB.onclick=()=>set(mode()==='float'?'dock':'float');
 document.addEventListener('keydown',e=>{const q=e.target;if(e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(q&&/^(INPUT|SELECT|TEXTAREA)$/.test(q.tagName)&&q.type!=='range'))toggle();});
 // Klaviatura: sarlavhadagi tugmada turib, strelkalar bilan surish.
 bar.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||mode()!=='float')return;e.preventDefault();const a=area();if(a.w)st.u=clamp(st.u+d[0]*24/a.w,0,1);if(a.h)st.v=clamp(st.v+d[1]*24/a.h,0,1);save();place();});

 /* Sarlavhadan ushlab surish. Panel chetga itarilsa — yashirinadi; tik telefonning to'liq ekranida balandligi o'zgaradi. */
 let g=null;
 bar.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;if(st.mode==='hide'){if(stacked())g={open:true,x:e.clientX,y:e.clientY};return;}
  const r=panel.getBoundingClientRect(),sheet=!roomy();if(sheet&&!(stacked()&&full()))return;g={sheet,x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,h:r.height,on:false,old:{...st}};bar.setPointerCapture(e.pointerId);});
 bar.addEventListener('pointermove',e=>{if(!g||g.open)return;if(!g.on){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;g.on=true;lab.classList.add('moving');if(!g.sheet&&mode()!=='float'){st.mode='float';st.u=st.u===null?1:st.u;layout();if(g.dx>panel.offsetWidth-24)g.dx=panel.offsetWidth/2;}}
  if(g.sheet){const H=lab.clientHeight,h=g.h+g.y-e.clientY;g.away=h<Math.min(g.h*.55,H*.16);st.sheet=clamp(h/H,.12,.75);layout();}
  else{const a=area(),o=lab.getBoundingClientRect(),x=e.clientX-g.dx-o.left-a.x,y=e.clientY-g.dy-o.top-a.y,w=panel.offsetWidth*.35;st.u=a.w?clamp(x/a.w,0,1):0;st.v=a.h?clamp(y/a.h,0,1):0;g.away=x<-w||e.clientX<=a.left+4?'left':x>a.w+w||e.clientX>=a.right-4?'right':'';place();}
  panel.classList.toggle('away',!!g.away);});
 const drop=e=>{const q=g;g=null;if(!q)return;lab.classList.remove('moving');panel.classList.remove('away');if(q.open){if(e.type==='pointerup'&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<10)toggle();return;}if(!q.on)return;
  // Chetga itarilgan panel qaytarilganda surishdan oldingi joyida ochiladi.
  if(e.type!=='pointerup'||q.away)Object.assign(st,q.old);if(e.type==='pointerup'&&q.away)set('hide',q.sheet?'right':q.away);else{save();layout();}};
 for(const n of ['pointerup','pointercancel'])bar.addEventListener(n,drop);
 addEventListener('resize',layout);if(typeof ResizeObserver!=='undefined'){const o=new ResizeObserver(place);o.observe(panel);o.observe(view);}
 layout();return {layout,toggle};
};
})();
