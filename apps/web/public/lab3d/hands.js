/* Qo'l bilan tajriba: sahnadagi jismni ushlash, tortish, burash, bosish.
   Jismni surganda parametr qiymati teskari topiladi: sahna shu parametrning har xil qiymatlarida ko'rib chiqiladi va ushlangan nuqta barmoq (sichqoncha) ostiga
   eng yaqin tushadigan qiymat olinadi. Shuning uchun jism qo'l ortidan aynan modeldagi yo'li bo'ylab yuradi. */
(function(){'use strict';
const T=globalThis.THREE,{PI,sin,cos,min,max,abs,hypot,sqrt}=Math,clamp=(x,a,b)=>min(b,max(a,x)),SWEEP=4.7;
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true;};

/** Oq laboratoriya qo'lqopi. pose(curl, point) barmoqlarni bukadi. Barmoqlar +y ga, kaft −z ga qaraydi. */
function makeGlove(){
 const g=new T.Group(),m=new T.MeshStandardMaterial({color:0xf3f6f4,roughness:.62,transparent:true}),dk=new T.MeshStandardMaterial({color:0x2b3b43,roughness:.8,transparent:true}),lm=new T.MeshStandardMaterial({color:0xa9e85c,roughness:.5,transparent:true}),put=(geo,mt,p,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,mt);q.position.set(x,y,z);p.add(q);return q;};
 const palm=put(new T.SphereGeometry(.5,28,20),m,g,0,.02,0);palm.scale.set(.98,1.08,.42);const heel=put(new T.SphereGeometry(.36,22,16),m,g,.02,-.3,.01);heel.scale.set(1.05,1,.55);
 for(const x of [-.2,.02,.24])put(new T.CapsuleGeometry(.014,.26,4,8),dk,g,x,.08,.205).rotation.x=-.06;
 put(new T.CylinderGeometry(.3,.34,.2,24),lm,g,.03,-.62,0).scale.z=.78;put(new T.CylinderGeometry(.33,.4,.72,24),dk,g,.04,-1.05,0).scale.z=.82;
 const F=[[-.33,.36,.92,.115],[-.11,.44,1.02,.12],[.12,.42,.95,.115],[.33,.31,.76,.1]].map(([x,y,s,r],i)=>{const J=[],root=new T.Group();root.position.set(x,y,0);root.rotation.z=(i-1.4)*-.07;g.add(root);let p=root;for(const l of [.36,.27,.2]){put(new T.CapsuleGeometry(r,l*s,6,14),m,p,0,l*s/2,0);const j=new T.Group();j.position.y=l*s;J.push(p);p.add(j);p=j;}return J;});
 const th=new T.Group();th.position.set(-.38,-.12,-.04);th.rotation.set(-.25,.5,.85);g.add(th);put(new T.CapsuleGeometry(.135,.3,6,14),m,th,0,.18,0);const t2=new T.Group();t2.position.y=.38;th.add(t2);put(new T.CapsuleGeometry(.115,.24,6,14),m,t2,0,.13,0);
 return {group:g,mats:[m,dk,lm],pose(c,point=0){F.forEach((J,i)=>{const k=i===0?c*(1-point):Math.max(c,point*.95);J[0].rotation.x=-.12-1.05*k;J[1].rotation.x=-.12-1.45*k;J[2].rotation.x=-.08-1.0*k;});th.rotation.z=.85-.35*c;th.rotation.x=-.25-.75*c;t2.rotation.x=-.75*c;},fade(o){for(const q of [m,dk,lm])q.opacity=o;g.visible=o>.02;}};
}
/** Belgilar: ikki tomonlama strelka, to'rt tomonlama strelka, burash, bosish. */
const icons={};function icon(kind){
 if(icons[kind])return icons[kind];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=10;x.fillStyle='rgba(250,253,250,.95)';x.beginPath();x.arc(0,0,42,0,7);x.fill();x.shadowBlur=0;x.lineWidth=6;x.strokeStyle='#8fd13f';x.stroke();x.strokeStyle=x.fillStyle='#163026';x.lineWidth=8;x.lineCap='round';x.lineJoin='round';
 const tip=(a,r)=>{x.save();x.rotate(a);x.beginPath();x.moveTo(r,0);x.lineTo(r-13,-11);x.lineTo(r-13,11);x.closePath();x.fill();x.restore();};
 if(kind==='line'){x.beginPath();x.moveTo(-15,0);x.lineTo(15,0);x.stroke();tip(0,31);tip(PI,31);}
 else if(kind==='both'){x.beginPath();x.moveTo(-15,0);x.lineTo(15,0);x.moveTo(0,-15);x.lineTo(0,15);x.stroke();for(let i=0;i<4;i++)tip(i*PI/2,31);}
 else if(kind==='turn'){x.beginPath();x.arc(0,0,19,-2.5,1.2);x.stroke();x.save();x.rotate(1.2);x.translate(19,0);x.beginPath();x.moveTo(-12,-2);x.lineTo(12,-2);x.lineTo(0,15);x.closePath();x.fill();x.restore();}
 else{x.beginPath();x.arc(0,0,9,0,7);x.fill();x.lineWidth=5;x.beginPath();x.arc(0,0,21,0,7);x.stroke();}
 return icons[kind]=new T.CanvasTexture(c);
}
globalThis.PhysicsHands=class{
 /** host: params, values(), time(), pose(p|null), begin(g), change({key:value}), end(g), tap(act), say(text|null, x, y), running(), once, calm */
 constructor(viewer,host){
  this.v=viewer;this.host=host;this.items=[];this.used=false;this.ray=new T.Raycaster();this.ray.params.Line={threshold:.05};this.p=new T.Vector2();viewer.hands=this;
  this.layer=new T.Group();viewer.over.add(this.layer);this.glove=makeGlove();this.glove.fade(0);this.layer.add(this.glove.group);this.curl=0;this.alpha=0;this.pos=new T.Vector3();
  const rail=new T.BufferGeometry();rail.setAttribute('position',new T.BufferAttribute(new Float32Array(60*3),3));this.rail=new T.Points(rail,new T.PointsMaterial({color:0xffffff,size:7,sizeAttenuation:false,transparent:true,opacity:.7,map:globalThis.PhysicsWorlds.dot(T),depthWrite:false}));this.rail.visible=false;this.rail.frustumCulled=false;this.layer.add(this.rail);
  const c=viewer.canvas,box=c.parentElement;box.addEventListener('pointerdown',e=>{if(e.target===c)this.down(e);},true);addEventListener('pointermove',e=>this.move(e),{passive:false});for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>this.up(e,n==='pointercancel'),true);
  c.addEventListener('pointerleave',()=>{if(!this.drag)this.enter(null);});c.addEventListener('dblclick',e=>this.double(e));viewer.onmoved=()=>{this.stale=true;viewer.dirty=true;};
 }
 /** Yangi sahna yuklangach chaqiriladi. */
 setup(){
  for(const q of this.items)this.layer.remove(q.mark);const kit=this.v.current.kit;this.kit=kit;
  const mark=(kind,o)=>{const s=new T.Sprite(new T.SpriteMaterial({map:icon(kind),transparent:true,depthTest:false,depthWrite:false,toneMapped:false,opacity:.9}));s.renderOrder=5;this.layer.add(s);return s;};
  this.items=[...kit.grabs.map(g=>({g,mark:mark(g.turn||g.whirl?'turn':g.keys.length>1&&!g.pick?'both':'line'),w:new T.Vector3()})),...kit.taps.map(g=>({g,tap:true,mark:mark('tap'),w:new T.Vector3()}))];
  this.stale=true;this.demoAt=this.host.calm?Infinity:1.1;this.demoN=0;this.time=0;
 }
 /** Hozir ushlasa bo'ladimi: shart bajarilgan va jism ko'rinib turibdi. */
 live(g){return !(g.when&&!g.when(this.host.values()))&&(g.arrow?true:typeof g.at==='function'?g.objs.some(shown):shown(g.obj||g.objs[0]));}
 /** '@t' — vaqt: jismni harakat yo'li bo'ylab surish tajriba vaqtini o'zgartiradi. */
 param(k){return k==='@t'?{key:k,min:0,max:this.host.time().T,step:1e-6}:this.host.params.find(p=>p.key===k);}
 anchor(g,out){
  if(typeof g.at==='function'){const p=g.at();out.set(p[0],p[1],p[2]);return this.v.current.root.localToWorld(out);}
  if(g.arrow){out.copy(g.arrow.tip);return g.arrow.in.localToWorld(out);}
  if(g.at){out.set(...g.at);g.obj.updateWorldMatrix(true,false);return g.obj.localToWorld(out);}
  g.obj.updateWorldMatrix(true,false);if(!g.mid){const b=new T.Box3(),M=new T.Matrix4().copy(g.obj.matrixWorld).invert(),q=new T.Box3();g.obj.updateMatrixWorld(true);g.obj.traverse(o=>{if(o.geometry&&!o.isInstancedMesh&&!o.isLine&&!o.isPoints&&!o.isLineSegments){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(q.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(M));}});g.mid=b.isEmpty()?new T.Vector3():b.getCenter(new T.Vector3());}
  return g.obj.localToWorld(out.copy(g.mid));
 }
 screen(w){const q=w.clone().project(this.v.camera);return {x:(q.x+1)/2*this.v.w,y:(1-q.y)/2*this.v.h,z:q.z};}
 place(e){const r=this.v.canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 /** Belgigacha masofa. Jism harakatda bo'lsa, uning so'nggi 0,3 soniyadagi izi ham hisobga olinadi: odam jismni ko'rgan joyidan ushlaydi. */
 gap(it,q){let m=hypot(it.sx-q.x,it.sy-q.y);const h=it.trace;for(let i=0;h&&i+5<h.length;i+=3){const ax=h[i+1],ay=h[i+2],dx=h[i+4]-ax,dy=h[i+5]-ay,l=dx*dx+dy*dy;if(l>9000)continue;const u=l?clamp(((q.x-ax)*dx+(q.y-ay)*dy)/l,0,1):0;m=min(m,hypot(ax+dx*u-q.x,ay+dy*u-q.y));}return m;}
 /** Ekran nuqtasidagi ushlanadigan jism. */
 pick(q,touch){
  // Kursor ostidagi jismning belgisi o'rniga qo'lqop chiqadi: belgi ko'rinmasa ham jism shu joydan ushlanadi.
  const seen=it=>it.on&&(it.mark.visible||it===this.hover&&!this.idle);
  let best=null,far=Infinity,m0=touch?24:15;for(const it of this.items){if(!seen(it))continue;const d=this.gap(it,q);if(d<m0){m0=d;best={it,hit:null};}}if(best)return best;
  this.p.set(q.x/this.v.w*2-1,1-q.y/this.v.h*2);this.ray.setFromCamera(this.p,this.v.camera);
  for(const it of this.items){if(!it.on)continue;for(const o of it.g.objs){for(const h of this.ray.intersectObject(o,true)){if(!shown(h.object)||h.object.userData.label)continue;if(h.distance<far){far=h.distance;best={it,hit:h};}break;}}}
  if(best)return best;let d0=touch?34:20;for(const it of this.items){if(!seen(it))continue;const d=this.gap(it,q);if(d<d0){d0=d;best={it,hit:null};}}
  return best;
 }
 enter(it){
  if(this.hover===it)return;if(this.hover)this.shine(this.hover,false);this.hover=it;if(it)this.shine(it,true);this.v.canvas.style.cursor=it?(it.tap?'pointer':'grab'):'';this.v.dirty=true;
  if(!it)this.host.say(null);
 }
 shine(it,on){const L=it.lit||(it.lit=[]);if(on){for(const o of it.g.objs)o.traverse(m=>{const q=m.material;if(q&&q.emissive&&!m.isInstancedMesh){L.push([q,q.emissive.getHex(),q.emissiveIntensity]);if(!q.emissiveIntensity){q.emissive.setHex(0xb7f76b);q.emissiveIntensity=.22;}else q.emissiveIntensity*=1.6;}});}else{for(const [q,c,i] of L){q.emissive.setHex(c);q.emissiveIntensity=i;}L.length=0;}}
 /** Sahnani shu jism qo'lda surilayotgan holatda ko'rib chiqadi: masshtab muzlatilgan bo'ladi. */
 as(g,fn){const k=this.kit,was=k.held,m=g.moved;k.held=g;g.moved=true;fn();k.held=was;g.moved=m;}
 /** Parametr qiymatlari bo'ylab ushlangan nuqtaning ekrandagi yo'li. */
 path(g,key,at){
  if(key==='@t')return this.track(g,at);
  const p=this.param(key),vals=this.host.values(),logs=g.log||p.min>0&&p.max/p.min>=60,whole=this.host.whole(key),n=whole?min(40,round(p.max-p.min)):40,out=[],w=new T.Vector3();
  this.as(g,()=>{for(let i=0;i<=n;i++){const u=i/n;let v=logs?p.min*Math.pow(p.max/p.min,u):p.min+(p.max-p.min)*u;if(whole)v=Math.round(v);this.host.pose({...vals,[key]:v});at(w);const s=this.screen(w);if(s.z<1&&Number.isFinite(s.x+s.y))out.push({v,u,x:s.x,y:s.y,w:w.clone()});}});
  this.host.pose(null);return out;
 }
 /** Vaqt bo'yicha yo'l: hozirgi paytning ikki tomonidan, davriy hodisada aylanib o'tadi. */
 track(g,at){
  const {t,T:D,loop}=this.host.time(),vals=this.host.values(),W=min(D,(typeof g.span==='function'?g.span(vals):g.span)||D),n=64,out=[],w=new T.Vector3();let a=loop?t-W/2:max(0,t-W),b=loop?t+W/2:min(D,t+W);
  // Davr oxiri boshiga ulanmasa (masalan, jism yana chapdan chiqib kelsa), yo'l faqat shu davr ichida olinadi.
  if(loop){const o=[D*1e-5,D*(1-1e-5)].map(v=>{this.host.pose(vals,v);at(w);return this.screen(w);});if(hypot(o[0].x-o[1].x,o[0].y-o[1].y)>40){a=max(0,t-W);b=min(D*(1-1e-6),t+W);}}
  for(let i=0;i<=n;i++){const v=a+(b-a)*i/n;this.host.pose(vals,loop?((v%D)+D)%D:v);at(w);const s=this.screen(w);if(s.z<1&&Number.isFinite(s.x+s.y))out.push({v,u:i/n,x:s.x,y:s.y,w:w.clone()});}
  this.host.pose(null);return out;
 }
 down(e){
  if(e.button||this.drag||e.shiftKey||e.ctrlKey||e.metaKey)return;const q=this.place(e),touch=e.pointerType!=='mouse',f=this.pick(q,touch);this.press={x:q.x,y:q.y,t:performance.now()};this.halt();if(!f)return;
  e.stopImmediatePropagation();e.preventDefault();this.v.canvas.focus({preventScroll:true});try{this.v.canvas.setPointerCapture(e.pointerId);}catch{}
  this.used=true;const {it,hit}=f,g=it.g;this.enter(it);if(navigator.vibrate)try{navigator.vibrate(9);}catch{}
  if(it.tap){this.drag={it,id:e.pointerId,tap:true,touch,q0:q};globalThis.PhysicsSound&&PhysicsSound.play('click');return;}
  this.v.canvas.style.cursor='grabbing';g.moved=false;this.host.begin(g);let at;const tmp=new T.Vector3();
  if(!hit||g.arrow||typeof g.at==='function'||hit.object.isInstancedMesh)at=o=>this.anchor(g,o);else{const o=hit.object,l=o.worldToLocal(hit.point.clone());at=w=>{o.updateWorldMatrix(true,false);return o.localToWorld(w.copy(l));};}
  const s0=this.screen(at(tmp)),d=this.drag={it,g,id:e.pointerId,touch,at,q0:q,off:{x:s0.x-q.x,y:s0.y-q.y},from:{...this.host.values()},old:{...this.host.values()},cur:{...this.host.values()}};
  if(g.whirl){const o=g.whirl.on||g.obj,c=o.getWorldPosition(new T.Vector3()),ax=new T.Vector3(...(g.whirl.axis||[0,1,0])).transformDirection(o.parent.matrixWorld),u=Math.abs(ax.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0),b=u.clone().cross(ax).normalize();d.spin={c,ax,u:ax.clone().cross(b).normalize(),v:b,plane:new T.Plane().setFromNormalAndCoplanarPoint(ax,c),s:this.screen(c),rate:0,at:performance.now(),n:0};d.spin.a=this.around(d.spin,q);this.kit.twist={id:g.whirl.id||'a',v:0};}
  else if(g.turn){const c=g.obj.getWorldPosition(new T.Vector3());d.c=this.screen(c);d.a=null;d.u=this.unit(g.keys[0],this.host.values()[g.keys[0]],g.log);}
  else if(g.keys.length===1||g.pick){d.paths=g.keys.map(k=>this.long({key:k,pts:this.path(g,k,at)}));d.line=d.paths[0];if(g.keys.length===1){if(g.gain||d.line.len<34)d.gain=true;this.showRail(d);}}
  globalThis.PhysicsSound&&PhysicsSound.play('grab');this.tell(q);this.v.dirty=true;
 }
 long(a){a.len=0;a.pts.forEach((p,i)=>{if(i)a.len+=hypot(p.x-a.pts[i-1].x,p.y-a.pts[i-1].y);p.l=a.len;});return a;}
 unit(key,v,log){const p=this.param(key);return log||p.min>0&&p.max/p.min>=60?Math.log(v/p.min)/Math.log(p.max/p.min):(v-p.min)/((p.max-p.min)||1);}
 back(key,u,log){const p=this.param(key);u=clamp(u,0,1);return log||p.min>0&&p.max/p.min>=60?p.min*Math.pow(p.max/p.min,u):p.min+(p.max-p.min)*u;}
 showRail(d){const a=this.rail.geometry.attributes.position,P=d.line.pts;if(d.gain||P.length<2){this.rail.visible=false;return;}const n=min(60,P.length);for(let i=0;i<n;i++){const w=P[Math.round(i*(P.length-1)/max(1,n-1))].w;a.setXYZ(i,w.x,w.y,w.z);}this.rail.geometry.setDrawRange(0,n);a.needsUpdate=true;this.rail.visible=true;}
 move(e){
  const d=this.drag;
  if(!d){if(e.pointerType!=='mouse'||e.buttons||e.target!==this.v.canvas||!this.v.current)return;const q=this.place(e);this.mouse=q;const f=this.pick(q,false);this.enter(f&&f.it);if(f){this.point=f.hit?f.hit.point.clone():f.it.w.clone();const g=f.it.g;this.host.say(g.say||'',q.x,q.y,true);this.halt();}return;}
  if(e.pointerId!==d.id)return;if(e.cancelable)e.preventDefault();const q=this.place(e);d.q=q;if(d.tap)return;
  const g=d.g,put={};g.moved=true;
  if(d.spin){const w=d.spin,a=this.around(w,q),now=performance.now(),dt=Math.max(.004,(now-w.at)/1000);let r=a-w.a;r-=2*PI*Math.round(r/2/PI);w.a=a;w.at=now;w.n++;w.rate+=(r/dt-w.rate)*(1-Math.exp(-dt*14));this.kit.twist.v+=r;put[g.keys[0]]=this.spun(g,w.rate);}
  else if(g.turn){const dx=q.x-d.c.x,dy=q.y-d.c.y;if(hypot(dx,dy)>7){const a=Math.atan2(dx,-dy);if(d.a!==null){let r=a-d.a;r-=2*PI*Math.round(r/2/PI);d.u=clamp(d.u+r*(g.sign||1)/SWEEP,-.12,1.12);}d.a=a;}put[g.keys[0]]=this.back(g.keys[0],d.u,g.log);}
  else if(d.paths){
   if(g.pick&&!d.line.fixed){const mx=q.x-d.q0.x,my=q.y-d.q0.y;if(hypot(mx,my)<6)return;let best=-1;for(const a of d.paths){const i=this.near(a,{x:d.q0.x+d.off.x,y:d.q0.y+d.off.y}),P=a.pts,A=P[max(0,i-1)],B=P[min(P.length-1,i+1)];if(!A||!B)continue;const l=hypot(B.x-A.x,B.y-A.y);if(l<1)continue;const c=abs((B.x-A.x)*mx+(B.y-A.y)*my)/l;if(c>best){best=c;d.line=a;}}d.line.fixed=true;if(d.line.len<34)d.gain=true;this.showRail(d);}
   const key=d.line.key;if(d.gain){let [ax,ay]=d.dir||(d.dir=this.slope(d));if(g.dir){const a=this.screen(d.at(new T.Vector3())),b=this.screen(d.at(new T.Vector3()).add(new T.Vector3(...g.dir))),l=hypot(b.x-a.x,b.y-a.y)||1;ax=(b.x-a.x)/l;ay=(b.y-a.y)/l;}const L=(g.gain>0&&g.gain!==true?g.gain:1)*(min(this.v.w,this.v.h)*.45+60),u=this.unit(key,d.from[key],g.log)+((q.x-d.q0.x)*ax+(q.y-d.q0.y)*ay)/L;put[key]=this.back(key,u,g.log);}
   else put[key]=this.nearest(d.line,{x:q.x+d.off.x,y:q.y+d.off.y},d);
   if(key==='@t'&&d.line.pts.length>1){const P=d.line.pts,v=put[key],a=P[0].v,b=P[P.length-1].v,u=(v-a)/(b-a);if(u<.22||u>.78){this.host.change(put);const t=this.host.time().t;this.long(Object.assign(d.line,{pts:this.track(g,d.at)}));d.from={...d.from,'@t':t};d.i=undefined;this.showRail(d);d.cur={...this.host.values()};this.tell(q);this.v.dirty=true;return;}}
  }else Object.assign(put,this.solve(d,{x:q.x+d.off.x,y:q.y+d.off.y}));
  const before=JSON.stringify(g.keys.map(k=>this.host.values()[k]));this.host.change(put);d.cur={...this.host.values()};if(JSON.stringify(g.keys.map(k=>d.cur[k]))!==before&&globalThis.PhysicsSound)PhysicsSound.play('tick',{u:clamp(this.unit(g.keys[0],d.cur[g.keys[0]],g.log),0,1),gap:.03});
  this.tell(q);this.v.dirty=true;
 }
 /** Barmoqning aylanish o'qi atrofidagi burchagi. Tekislik qirrasidan ko'rinsa, ekrandagi siljish olinadi. */
 around(w,q){this.p.set(q.x/this.v.w*2-1,1-q.y/this.v.h*2);this.ray.setFromCamera(this.p,this.v.camera);const r=this.ray.ray;if(abs(r.direction.dot(w.ax))>.16){const h=r.intersectPlane(w.plane,new T.Vector3());if(h){h.sub(w.c);if(h.lengthSq()>1e-4)return Math.atan2(h.dot(w.v),h.dot(w.u));}}return (q.x-w.s.x)/90;}
 spun(g,rate){const p=this.param(g.keys[0]),x=g.whirl.map?g.whirl.map(rate):rate*(g.whirl.k||1);return clamp(p.min<0?x:abs(x),p.min,p.max);}
 /** Yo'l juda qisqa bo'lsa, qiymat barmoqning shu yo'l (belgidagi strelka) bo'ylab siljishiga qarab o'zgaradi; yo'l nuqta bo'lib ko'rinsa — o'ngga va tepaga. */
 slope(d){const P=d.line.pts,i=this.near(d.line,{x:d.q0.x+d.off.x,y:d.q0.y+d.off.y});for(const n of [2,6,40]){const A=P[max(0,i-n)],B=P[min(P.length-1,i+n)];if(!A||!B)break;const l=hypot(B.x-A.x,B.y-A.y);if(l>2)return [(B.x-A.x)/l*1.3,(B.y-A.y)/l*1.3];}return [1,-1];}
 near(a,q){let b=0,m=Infinity;a.pts.forEach((p,i)=>{const d=hypot(p.x-q.x,p.y-q.y);if(d<m){m=d;b=i;}});return b;}
 /** Yo'l bo'lagiga eng yaqin nuqta. Yo'l o'zini kesib o'tsa ham qiymat sakramasligi uchun hozirgi joyga yaqinlik hisobga olinadi. */
 nearest(a,q,d){const P=a.pts;if(P.length<2)return this.host.values()[a.key];let best=Infinity,v=P[0].v,at=0;if(d.i===undefined){const c=d.from[a.key];for(let i=1;i<P.length;i++)if((P[i-1].v-c)*(P[i].v-c)<=0){d.i=P[i-1].l+(P[i].l-P[i-1].l)*((c-P[i-1].v)/((P[i].v-P[i-1].v)||1));break;}}for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],dx=B.x-A.x,dy=B.y-A.y,l=dx*dx+dy*dy,t=l>1e-9?clamp(((q.x-A.x)*dx+(q.y-A.y)*dy)/l,0,1):0,s=hypot(A.x+dx*t-q.x,A.y+dy*t-q.y)+(d.i===undefined?0:abs(A.l+(B.l-A.l)*t-d.i)*.25);if(s<best){best=s;v=A.v+(B.v-A.v)*t;at=A.l+(B.l-A.l)*t;}}d.i=at;return v;}
 /** Ikki parametrli jism: ekrandagi nuqtaga Gauss–Nyuton usulida yaqinlashadi. Har qadam xatoni kamaytirishi shart: sirt bukilgan joyda jism boshqa tomonga sakrab ketmaydi. */
 solve(d,q){
  const K=d.g.keys,w=new T.Vector3(),P=K.map(k=>this.param(k)),H=K.map((k,i)=>this.host.whole(k)?1/max(1,P[i].max-P[i].min):.012),at=u=>{const p={...this.host.values()};K.forEach((k,i)=>{p[k]=this.back(k,u[i],false);});this.host.pose(p);return this.screen(d.at(w));};
  let u=K.map(k=>this.unit(k,d.cur[k],false)),s=at(u);const far=r=>hypot(q.x-r.x,q.y-r.y);
  for(let n=0;n<6;n++){const e=far(s);if(e<.6)break;const J=u.map((x,i)=>{const h=x>.5?-H[i]:H[i],v=u.slice();v[i]+=h;const r=at(v);return [(r.x-s.x)/h,(r.y-s.y)/h];}),ex=q.x-s.x,ey=q.y-s.y,j=J[0],l=J[1]||[0,0];
   let a=j[0]*j[0]+j[1]*j[1],c=l[0]*l[0]+l[1]*l[1];const b=j[0]*l[0]+j[1]*l[1],g1=j[0]*ex+j[1]*ey,g2=l[0]*ex+l[1]*ey,m=40+.002*(a+c);a+=m;c+=m;const D=a*c-b*b;if(abs(D)<1e-9)break;const s1=clamp((g1*c-g2*b)/D,-.25,.25),s2=clamp((g2*a-g1*b)/D,-.25,.25);
   let ok=false;for(let f=1;f>.1&&!ok;f/=2){const v=[clamp(u[0]+s1*f,0,1),clamp((u[1]??0)+s2*f,0,1)].slice(0,K.length),r=at(v);if(far(r)<e-.05){u=v;s=r;ok=true;}}if(!ok)break;}
  this.host.pose(null);return Object.fromEntries(K.map((k,i)=>[k,this.back(k,u[i],false)]));
 }
 tell(q){const d=this.drag;if(!d||!d.g)return;this.host.say((d.g.pick&&d.line?d.line.fixed?[d.line.key]:[]:d.g.keys).map(k=>this.host.text(k)).join('   ')||null,q.x,q.y,false,d.touch);}
 up(e,cancel){
  this.press&&(this.press.moved=this.press&&d2(this.press,this.place(e))>8);const d=this.drag;if(!d||e.pointerId!==d.id)return;this.drag=null;e.stopImmediatePropagation();this.rail.visible=false;this.v.canvas.style.cursor='';
  if(d.tap){const q=this.place(e);this.enter(null);if(!cancel&&d2(q,d.q0)<18)this.host.tap(d.it.g.act);return;}
  if(d.spin){const w=d.spin,still=performance.now()-w.at>110;this.kit.twist=null;if(!cancel&&w.n)this.host.change({[d.g.keys[0]]:this.spun(d.g,still?0:w.rate)});}
  if(d.g.tap&&!cancel&&d2(this.place(e),d.q0)<7){this.host.end(d.g,null);this.host.say(null);this.enter(null);globalThis.PhysicsSound&&PhysicsSound.play('click');this.host.tap(d.g.tap);this.stale=true;this.v.dirty=true;return;}
  globalThis.PhysicsSound&&PhysicsSound.play('drop');this.host.end(d.g,cancel?d.old:null);this.host.say(null);if(d.touch)this.enter(null);else this.v.canvas.style.cursor='grab';this.stale=true;this.v.dirty=true;
 }
 /** Ikki marta bosish: kamera shu jismga yaqinlashadi. */
 double(e){const q=this.place(e);this.p.set(q.x/this.v.w*2-1,1-q.y/this.v.h*2);this.ray.setFromCamera(this.p,this.v.camera);for(const h of this.ray.intersectObject(this.v.current.root,true)){const o=h.object;if(!shown(o)||o.userData.label||o.isLine||o.isPoints||o.isLineSegments||o.material&&o.material.side===T.BackSide)continue;let r=.6;if(o.isInstancedMesh)r=.5;else{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();r=o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis();}this.v.focus(o.isInstancedMesh?this.v.current.root:o,h.point,min(r,2.4));globalThis.PhysicsSound&&PhysicsSound.play('whoosh',{g:.35});return;}}
 halt(){this.demoT=undefined;this.demoAt=Infinity;}
 /** Belgilar yo'nalishi: parametr ozgina o'zgarganda ushlash nuqtasi ekranda qayoqqa siljiydi. */
 aim(list=this.items){
  this.stale=false;const vals=this.host.values(),w=new T.Vector3();
  for(const it of list){const g=it.g,k=g.keys&&g.keys[0];if(it.tap||g.turn||g.whirl||g.keys.length>1&&!g.pick||!this.param(k))continue;let dx=0,dy=0;
   this.as(g,()=>{const {t,T:D,loop}=this.host.time(),time=k==='@t',start=g.zero??(!loop&&!g.keys.includes('@t'))?0:undefined,W=min(D,(typeof g.span==='function'?g.span(vals):g.span)||D),u=time?0:this.unit(k,vals[k],g.log),see=h=>{if(time)this.host.pose(vals,t+h*W);else this.host.pose({...vals,[k]:h?this.back(k,u+h,g.log):vals[k]},start);return this.screen(this.anchor(g,w));},a=see(0);
    for(const e of time?[.02,.08,.25]:[.05,.18,.4]){const h=(time?t+W*e>D:u>.5)?-e:e,b=see(h);dx=(b.x-a.x)*Math.sign(h);dy=(b.y-a.y)*Math.sign(h);if(hypot(dx,dy)>=1.2)break;}
    if(g.dir&&!time){see(0);const c=this.screen(this.anchor(g,w).add(new T.Vector3(...g.dir).multiplyScalar(.2)));dx=c.x-a.x;dy=c.y-a.y;}else if(!time&&hypot(dx,dy)<1.2){dx=1;dy=0;}});
   it.turn=-Math.atan2(dy,dx);if(!it.vec)it.mark.material.rotation=it.turn;it.vec=[dx,dy];}
  this.host.pose(null);
 }
 /** Har kadrda: belgilar, qo'lqop va namoyish. true — yana chizish kerak. Belgilar faqat bir martalik tajriba ketayotganda yashirinadi. */
 tick(dt){
  const v=this.v;if(!v.current||!this.items.length&&this.alpha<=0)return false;this.time+=dt;let busy=false;if(!this.drag&&!v.goal){if(this.stale)this.aim();
   // Jism harakatda: yo'nalishi o'zgarib turgan belgilar navbat bilan yangilanadi.
   else if(this.kit.model.dynamic&&!this.idle&&this.host.running()&&!(this.time<this.next)){this.next=this.time+.2;const L=this.items.filter(i=>i.vec);if(L.length)this.aim([L[this.turn=((this.turn||0)+1)%L.length]]);}}
  const pu=v.h/(2*Math.tan(v.camera.fov*PI/360)),quiet=this.idle=this.host.once&&this.host.running(),F=new T.Vector3();v.camera.getWorldDirection(F);const right=new T.Vector3().crossVectors(F,v.camera.up).normalize();
  for(const it of this.items){const g=it.g;it.on=this.live(g);if(it.tap){const b=new T.Box3().setFromObject(g.objs[0]);b.getCenter(it.w);}else this.anchor(g,it.w);const z=it.w.clone().sub(v.camera.position).dot(F),s=this.screen(it.w);it.sx=s.x;it.sy=s.y;const h=it.trace||(it.trace=[]);h.push(this.time,s.x,s.y);while(h[0]<this.time-.3)h.splice(0,3);const want=!it.on||z<.2||this.drag||g.quiet?0:this.hover===it?0:quiet?.0:.92,o=it.mark.material;const old=o.opacity;o.opacity+=(want-o.opacity)*min(1,dt*9);if(abs(old-o.opacity)>.004)busy=true;it.mark.visible=o.opacity>.02;if(it.vec&&it.turn!==o.rotation){let a=it.turn-o.rotation;a-=PI*Math.round(a/PI);if(abs(a)<.01)o.rotation=it.turn;else{o.rotation+=a*min(1,dt*8);busy=true;}}const px=(it.tap?20:v.w<620?27:25)*(1+(this.used?0:.09*sin(this.time*4)));it.mark.position.copy(it.w);it.mark.scale.setScalar(px*1.5*z/pu);if(!this.used&&it.mark.visible)busy=true;}
  // Harakatdagi jism kursor ostidan ketib qolsa, qo'lqop ham uni qo'yib yuboradi.
  if(this.hover&&!this.drag&&this.mouse&&this.host.running()&&!(this.time<this.look)){this.look=this.time+.15;if(this.gap(this.hover,this.mouse)>24&&(this.pick(this.mouse,false)||{}).it!==this.hover)this.enter(null);}
  // Namoyish: qo'lqop birinchi jismni ushlab, yo'li bo'ylab tortib ko'rsatadi; jism o'zi harakatda bo'lsa, u bilan birga yuradi.
  if(!this.used&&!this.drag&&!this.hover&&this.time>this.demoAt&&this.items.length){this.demoT=0;this.demoAt=Infinity;const L=this.items.filter(i=>i.on&&!i.g.quiet),rest=i=>hypot(i.trace[1]-i.sx,i.trace[2]-i.sy)<4,it=L.find(i=>!i.tap&&rest(i))||L.find(i=>i.vec)||L.find(rest);if(it)this.demo=it.vec&&!rest(it)?{it,from:it.w,...this.along(it)}:{it,from:it.w.clone(),...this.plan(it)};else this.demoT=undefined;}
  let show=0,curl=0,pt=0,aim=null;
  if(this.demoT!==undefined&&this.demo){busy=true;const t=this.demoT+=dt,D=this.demo,s=x=>{x=clamp(x,0,1);return x*x*(3-2*x);},m=s((t-.75)/1.15);show=s(t/.4)*(1-s((t-2.25)/.4));curl=s((t-.4)/.25)*(1-s((t-1.95)/.25));aim=D.at(m).add(D.it.w).sub(D.from);aim.addScaledVector(right,(1-s(t/.55))*.6*D.unit).addScaledVector(v.camera.up,-(1-s(t/.55))*.5*D.unit);if(D.tap){pt=1;curl=0;}show*=.88;if(t>2.7){this.demoT=undefined;if(++this.demoN<3)this.demoAt=this.time+2.4;}}
  else if(this.drag&&!this.drag.touch){show=1;curl=this.drag.tap?0:1;pt=this.drag.tap?1:0;aim=this.drag.at?this.drag.at(new T.Vector3()):this.point||this.drag.it.w.clone();}
  else if(this.hover&&this.point){show=.95;curl=this.hover.tap?0:.18;pt=this.hover.tap?1:0;aim=this.point.clone();}
  const k=1-Math.exp(-dt*16);if(aim){if(this.alpha<.05)this.pos.copy(aim);else this.pos.lerp(aim,this.drag||this.demoT!==undefined?1:k);}
  const a0=this.alpha,c0=this.curl;this.alpha+=(show-this.alpha)*k;this.curl+=(curl-this.curl)*k;this.pt=(this.pt||0)+(pt-(this.pt||0))*k;if(abs(this.alpha-a0)>.003||abs(this.curl-c0)>.003||aim)busy=true;
  const G=this.glove;G.fade(this.alpha<.02?0:this.alpha);if(G.group.visible){G.pose(this.curl,this.pt);const z=max(.3,this.pos.clone().sub(v.camera.position).dot(F)),sc=(v.w<620?50:58)*z/pu,q=v.camera.quaternion.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(-.62,.18,.5)));G.group.quaternion.copy(q);G.group.scale.setScalar(sc);const grip=new T.Vector3(-.12,.42+.42*this.pt+.12*(1-this.curl),-.34).applyQuaternion(q).multiplyScalar(sc);G.group.position.copy(this.pos).sub(grip);}
  return busy;
 }
 /** Belgidagi strelka bo'ylab qisqa siljish: yo'li ko'rinmaydigan yoki o'zi harakatdagi jism uchun. */
 along(it){const w=this.v.camera,unit=it.w.distanceTo(w.position)*.12,R=new T.Vector3(1,0,0).applyQuaternion(w.quaternion),U=new T.Vector3(0,1,0).applyQuaternion(w.quaternion);return {unit,at:m=>{const [dx,dy]=it.vec||[1,0],l=hypot(dx,dy)||1;return it.w.clone().addScaledVector(R,dx/l*m*unit).addScaledVector(U,-dy/l*m*unit);}};}
 /** Namoyish yo'li: at(0…1) — qo'lqop turadigan nuqta. */
 plan(it){
  const w=this.v.camera,z=it.w.clone().sub(w.position).length(),unit=z*.12,base=it.w.clone();if(it.tap)return {tap:true,unit,at:()=>base.clone()};const g=it.g;
  if(g.whirl){const o=g.whirl.on||g.obj,c=o.getWorldPosition(new T.Vector3()),n=new T.Vector3(...(g.whirl.axis||[0,1,0])).transformDirection(o.parent.matrixWorld),r=base.clone().sub(c);return {unit,at:m=>c.clone().add(r.clone().applyAxisAngle(n,1.5*m*m))};}
  if(g.turn){const c=g.obj.getWorldPosition(new T.Vector3()),r=base.clone().sub(c),n=new T.Vector3(0,0,1).applyQuaternion(g.obj.getWorldQuaternion(new T.Quaternion()));return {unit,at:m=>c.clone().add(r.clone().applyAxisAngle(n,-1.3*m))};}
  if(g.keys.length>1&&!g.pick){const R=new T.Vector3(1,0,0).applyQuaternion(w.quaternion),U=new T.Vector3(0,1,0).applyQuaternion(w.quaternion);return {unit,at:m=>base.clone().addScaledVector(R,m*unit*.9).addScaledVector(U,sin(m*PI)*unit*.5)};}
  const P=this.path(g,g.keys[0],o=>this.anchor(g,o)),s=this.screen(base);let i0=0,m0=Infinity;P.forEach((p,i)=>{const d=hypot(p.x-s.x,p.y-s.y);if(d<m0){m0=d;i0=i;}});const go=(dir)=>{const L=[base.clone()];let l=0;for(let i=i0+dir;i>=0&&i<P.length;i+=dir){l+=hypot(P[i].x-P[i-dir].x,P[i].y-P[i-dir].y);L.push(P[i].w);if(l>110)break;}return {L,l};},a=go(1),b=go(-1),best=a.l>=min(70,b.l)?a:b;
  if(best.l<24)return {...this.along(it),from:it.w};
  return {unit,at:m=>{const x=m*(best.L.length-1),i=min(best.L.length-2,Math.floor(x));return best.L[i].clone().lerp(best.L[i+1],x-i);}};
 }
};
const d2=(a,b)=>hypot(a.x-b.x,a.y-b.y),round=Math.round;
globalThis.PhysicsHands.makeGlove=makeGlove;
})();
