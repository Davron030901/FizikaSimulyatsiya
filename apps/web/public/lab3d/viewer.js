/* WebGL ko'rgazma: yorug'lik, soya, kamera boshqaruvi. Sahna mazmunini scenes-*.js beradi. */
(function(){'use strict';
const T=globalThis.THREE,FOV=42,WIDE=9.6,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/** Yozuv markazi strelka uchidan yozuv chetigacha bo'lgan masofaga suriladi. */
const beside=(dx,dy,w,h,gap)=>{const n=Math.hypot(dx,dy);if(n<1e-3)return [0,h/2+gap];const x=dx/n,y=dy/n,d=Math.min(w/2/Math.max(Math.abs(x),1e-6),h/2/Math.max(Math.abs(y),1e-6))+gap;return [x*d,y*d];};
/** Pol to'ri qisqa bo'laklardan: kamera orqasiga o'tib ketgan uzun chiziqni ba'zi qurilmalar katta dog' qilib chizadi. */
const floorGrid=(size,axis,line)=>{const g=new T.GridHelper(size,size,axis,line),A=g.geometry.attributes,P=A.position.array,C=A.color.array,p=[],c=[];
 for(let i=0;i<P.length;i+=6)for(let j=0;j<size;j++)for(const u of [j/size,(j+1)/size])for(let k=i;k<i+3;k++){p.push(P[k]+(P[k+3]-P[k])*u);c.push(C[k]);}
 g.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(c),3));
 g.material.transparent=true;g.material.opacity=.45;return g;};
globalThis.PhysicsViewer=class{
 constructor(canvas){
  this.canvas=canvas;
  this.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  this.renderer.toneMapping=T.NeutralToneMapping;this.renderer.toneMappingExposure=1.06;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;this.renderer.autoClear=false;
  const s=this.scene=new T.Scene();this.hemi=new T.HemisphereLight(0xffffff,0x444444,.6);const d=this.sun=new T.DirectionalLight(0xffffff,2);d.castShadow=true;Object.assign(d.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:44});d.shadow.bias=-.0004;d.shadow.normalBias=.03;s.add(this.hemi,d,d.target);
  this.camera=new T.PerspectiveCamera(FOV,2,.1,700);
  // Ustki qatlam: qo'lqop va ushlash belgilari sahnadagi jismlar ortida qolib ketmaydi.
  this.over=new T.Scene();this.over.add(new T.HemisphereLight(0xffffff,0x8a94a0,1.5));const od=new T.DirectionalLight(0xffffff,2);od.position.set(-3,6,5);this.over.add(od);
  const c=this.controls=new T.OrbitControls(this.camera,canvas);Object.assign(c,{enableDamping:true,dampingFactor:.1,enablePan:true,screenSpacePanning:true,enableZoom:true,zoomToCursor:true,zoomSpeed:1.1,rotateSpeed:.85,maxPolarAngle:Math.PI});
  c.addEventListener('change',()=>{this.dirty=true;});c.addEventListener('start',()=>{this.goal=null;this.moved=true;});c.addEventListener('end',()=>{if(this.onmoved)this.onmoved();});
  // Bir barmoq — aylantirish, ikki barmoq — yaqinlashtirish va surish. Sahifa esa sahnadan tashqarida suriladi.
  canvas.style.touchAction='none';
  // Sahifa g'ildirak bilan surilib turgan paytda sahna ustiga kelib qolsa, surish to'xtamaydi; aks holda g'ildirak yaqinlashtiradi.
  let scrolled=-1e4;addEventListener('scroll',()=>{scrolled=performance.now();},{passive:true});canvas.parentElement.addEventListener('wheel',e=>{if(!this.whole&&performance.now()-scrolled<260){e.stopPropagation();return;}this.zoomed=this.moved=true;this.goal=null;clearTimeout(this.rest);this.rest=setTimeout(()=>this.onmoved&&this.onmoved(),220);},{capture:true,passive:true});
  canvas.addEventListener('pointerdown',e=>{(this.fingers=this.fingers||new Set()).add(e.pointerId);if(this.fingers.size>1||e.button===2||e.shiftKey||e.ctrlKey||e.metaKey)this.zoomed=true;if(e.button===2||this.fingers.size>1)this.unfollow();});for(const n of ['pointerup','pointercancel'])canvas.addEventListener(n,e=>this.fingers&&this.fingers.delete(e.pointerId));
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;if(this.onlost)this.onlost(true);});canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.surround();this.dirty=true;if(this.onlost)this.onlost(false);});
  this.labels=true;this.gridOn=false;this.dirty=true;this.level=0;this.frames=0;this.mean=0;this.clock=0;this.resize();
  if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>this.resize()).observe(canvas.parentElement);}
 }
 /** Atrof manzarasi metall va shishada aks etadi. Brauzer WebGL'ni o'chirib yoqsa, u qayta hisoblanishi kerak. */
 surround(){const w=this.world,pm=new T.PMREMGenerator(this.renderer),tmp=new T.Scene(),old=this.scene.environment,v=this.current&&this.current.view,y=v&&v.target?v.target[1]:1;tmp.add(w.group);const hold=w.hideBelow.map(m=>m.visible);this.renderer.autoClear=true;const l=[this.hemi.clone(),this.sun.clone()];l[1].castShadow=false;tmp.add(...l);const rt=pm.fromScene(tmp,.015,.1,w.far,{position:new T.Vector3(0,Math.max(y,w.floor+2),0)});this.renderer.autoClear=false;w.hideBelow.forEach((m,i)=>{m.visible=hold[i];});this.scene.add(w.group);this.scene.environment=rt.texture;this.scene.environmentIntensity=w.env;this.over.environment=rt.texture;this.over.environmentIntensity=.35;if(old)old.dispose();pm.dispose();}
 immersive(on){this.whole=on;}
 resize(){
  const r=this.canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
  if(w===this.w&&h===this.h)return;this.w=w;this.h=h;this.ox=this.oy=0;this.to=[0,0];this.camera.clearViewOffset();this.margins();this.sharpness();
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix();if(this.current&&!this.zoomed)this.reframe(true);this.dirty=true;if(this.onmoved)this.onmoved();
 }
 /** Yozuvlar o'ng pastdagi tugmalar va chap tepadagi topshiriq kartasi ustiga chiqmasin. */
 margins(){const r=this.canvas.getBoundingClientRect(),box=q=>{const e=this.canvas.parentElement.querySelector(q),b=e&&!e.hidden&&e.getBoundingClientRect();return b&&b.width?b:null;},k=box('.view-tools'),q=box('.mission');this.reserved=k?[r.right-k.left+6,r.bottom-k.top+4]:[0,0];this.row=!!k&&k.width>k.height*2;this.corner=q?[q.right-r.left+4,q.bottom-r.top+4]:[0,0];this.dirty=true;}
 /** Topshiriq kartasi o'zgardi: kadr yangi bo'sh joyga silliq ko'chadi. */
 card(){const h=this.corner&&this.corner[1];this.margins();if(this.current&&!this.zoomed&&this.hands&&!this.hands.drag&&Math.abs(this.corner[1]-h)>5)this.reframe('soft');}
 /** Sahnaning bo'sh qismi: kadr markazi tugmalar va kartadan xoli joyning o'rtasiga suriladi. */
 offset(x,y){if(this.ox===x&&this.oy===y)return;this.ox=x;this.oy=y;const c=this.camera;if(x||y)c.setViewOffset(this.w,this.h,-x,-y,this.w,this.h);else c.clearViewOffset();c.updateProjectionMatrix();this.dirty=true;}
 sharpness(){this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,[2,1,1,.7][this.level],Math.sqrt(8.3e6/(this.w*this.h))));this.renderer.setSize(this.w,this.h,false);this.dirty=true;}
 /** Kadrlar orasidagi vaqt, ms. Sekin qurilmada harakat silliq qolishi uchun sifat bosqichma-bosqich pasayadi: aniqlik, soya, yana aniqlik. */
 pace(ms){this.mean+=(Math.min(ms,500)-this.mean)/Math.min(++this.frames,20);if(this.frames<45||this.mean<40||this.level>2)return;this.frames=0;this.level+=this.level===0&&(globalThis.devicePixelRatio||1)<=1?2:1;if(this.level>=2)this.sun.castShadow=false;this.sharpness();}
 /** probe(cb) sahnani vaqtning bir necha nuqtasida yangilaydi va har safar cb() ni chaqiradi: kamera butun harakatni sig'diradi. */
 load(model,accent,probe,params,title){
  if(this.current){this.scene.remove(this.current.root);this.current.dispose();}
  if(this.grid){this.scene.remove(this.grid);this.grid.geometry.dispose();this.grid.material.dispose();this.grid=null;}
  const c=this.current=PhysicsScenes.create(model,accent,params);this.probe=probe||(cb=>cb());this.scene.add(c.root);this.follow=null;
  const v=c.view,wd=v.world||(v.space?['space',{}]:v.floor===null?['micro',{}]:['lab',{}]);
  if(this.world){this.scene.remove(this.world.group);this.world.dispose();}
  const w=this.world=globalThis.PhysicsWorlds.build(wd[0],{floor:v.floor,title:title||'',formula:model.formula,accent,...wd[1]});c.kit.place=w;
  this.scene.fog=w.fog?new T.Fog(...w.fog):null;this.renderer.setClearColor(w.bg,1);this.camera.far=w.far+300;this.camera.updateProjectionMatrix();
  Object.assign(this.hemi,{intensity:w.hemi.power});this.hemi.color.setHex(w.hemi.sky);this.hemi.groundColor.setHex(w.hemi.ground);const sp=new T.Vector3(...w.sun.pos).setLength(20),tg=v.light||[0,Math.max(0,v.floor||0),0];this.sun.color.setHex(w.sun.color);this.sun.intensity=w.sun.power;this.sun.target.position.set(...tg);this.sun.position.copy(sp).add(this.sun.target.position);const q=v.shadow||9;Object.assign(this.sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q});this.sun.shadow.camera.updateProjectionMatrix();const big=(this.w*(globalThis.devicePixelRatio||1)>900)?2048:1024;this.sun.shadow.mapSize.set(big,big);
  this.surround();
  if(v.floor!==null){this.grid=floorGrid(28,0xe8f2ea,0x9fb8ac);this.grid.position.y=v.floor+.03;this.grid.visible=this.gridOn;this.scene.add(this.grid);}
  this.resetView();
 }
 resetView(){this.moved=this.zoomed=false;this.goal=null;this.follow=null;this.reframe(true);if(this.onmoved)this.onmoved();}
 unfollow(){if(this.follow){this.follow=null;if(this.onfollow)this.onfollow(false);}}
 /** Tayyor rakurslar: yo'nalish o'zgaradi, masofa va nishon saqlanadi. */
 look(name){const D={front:[0,.12,1],side:[1,.12,.001],left:[-1,.12,.001],top:[0,1,.012],back:[0,.2,-1],below:[0,-1,.02],corner:[.62,.5,.8]}[name];if(!D)return;const was=[this.camera.position.clone(),this.controls.target.clone()],o=[this.ox,this.oy];this.unfollow();this.moved=true;this.zoomed=false;this.camera.position.copy(this.controls.target).addScaledVector(new T.Vector3(...D).normalize(),was[0].distanceTo(was[1]));this.reframe(true);const g={pos:this.camera.position.clone(),target:this.controls.target.clone(),arc:true};this.camera.position.copy(was[0]);this.controls.target.copy(was[1]);this.controls.update();this.offset(...o);this.goal=g;this.dirty=true;}
 /** Bosilgan jismga yaqinlashadi va u qimirlasa, ortidan boradi. */
 focus(obj,point,size){const c=this.controls.target,d=this.camera.position.clone().sub(c),r=Math.max(size||.6,.12),dist=clamp(r*4.6,.7,Math.max(3,d.length()*.8));this.goal={pos:point.clone().addScaledVector(d.normalize(),dist),target:point.clone()};this.moved=this.zoomed=true;this.follow={obj,at:obj.worldToLocal(point.clone()),last:null};this.controls.minDistance=Math.min(this.controls.minDistance,dist*.25);if(this.onfollow)this.onfollow(true);this.dirty=true;}
 /** Yo'nalishni saqlab kamerani mazmunga moslaydi. true — darrov, 'soft' — silliq, false — faqat sahna kadrga sig'may qolganda, silliq. */
 reframe(force){
  if(!this.current||this.zoomed&&!force)return;const v=this.current.view,cam=this.camera,tg=new T.Vector3(...v.target),pos=new T.Vector3(...v.pos);if(this.moved){tg.copy(this.controls.target);pos.copy(cam.position);}
  const f=tg.clone().sub(pos),base=f.length();f.divideScalar(base);const r=f.clone().cross(new T.Vector3(0,1,0)).normalize(),u=r.clone().cross(f),tv=Math.tan(FOV*Math.PI/360),th=tv*cam.aspect,pts=[],hold=[],roam=[];
  const once=this.current.kit.model.once;let first=true;this.probe(()=>{this.content(r,u,f,pts);if(first||!once)this.handles(r,u,f,hold,first?roam:[]);first=false;});for(const h of hold)pts.push(h);if(!pts.length)return;let mv,mh;
  const span=z=>{let A=-1e9,B=-1e9,E=-1e9,F=-1e9;const lo=this.minLabel();for(const p of pts){let ex=p[3],ey=p[4],X=p[0],Y=p[1];if(p[5]){const k=Math.max(1,lo*p[5]*2*tv*Math.max(p[2]+z,1)/this.h/(2*ey));ex*=k;ey*=k;if(p[6]){const o=beside(p[6][0],p[6][1],2*ex,2*ey,.12*k);X+=o[0]*.3;Y+=o[1];ex*=.3;}}
   A=Math.max(A,X+ex-p[2]*mh);B=Math.max(B,ex-X-p[2]*mh);E=Math.max(E,Y+ey-p[2]*mv);F=Math.max(F,ey-Y-p[2]*mv);}return [Math.max((A+B)/2/mh,(E+F)/2/mv),(A-B)/2,(E-F)/2];};
  // Topshiriq kartasi biror ushlagichni yoki sahnaning sezilarli qismini to'sib qolsa, kadr kartadan o'ngga yoki pastga suriladi — qaysi biri jismni kattaroq qoldirsa.
  const depth=tg.dot(f),W=this.w,H=this.h,[kw,kh]=this.reserved||[0,0],R0=this.row?0:Math.min(kw,W*.2),B0=this.row?Math.min(kh,H*.2):0,[cw,ch]=this.corner||[0,0],fit=(L,Tp)=>{mh=th*.95*(1-(L+R0)/W);mv=tv*.94*(1-(Tp+B0)/H);let z=base-depth,q;for(let i=0;i<4;i++){q=span(z);z=q[0];}const d=Math.max(z+depth,base*(v.near||.45),3.4),ox=(L-R0)/2,oy=(Tp-B0)/2,pu=H/2/tv,under=(p,gap)=>{const w=p[2]-(depth-d);return W/2+ox+(p[0]-q[1])/w*pu<cw+gap&&H/2+oy-(p[1]-q[2])/w*pu<ch+gap;};return {q,d,ox,oy,bad:cw>0&&(hold.some(p=>under(p,14))||roam.filter(p=>under(p,8)).length>1||pts.reduce((n,p)=>n+under(p,0),0)>pts.length*.14)};};
  const below=ch<H*.72;let F=cw>W*.8&&below?fit(0,ch):fit(0,0);if(F.bad){const down=below&&fit(0,ch),side=W-cw-R0>W*.4&&fit(cw,0),o=[down,side].filter(o=>o&&!o.bad).sort((a,b)=>a.d-b.d)[0]||down||side;if(o)F=o;}const q=F.q,d=F.d,at=(x,y,w)=>r.clone().multiplyScalar(x).addScaledVector(u,y).addScaledVector(f,w),goal={target:at(q[1],q[2],depth),pos:at(q[1],q[2],depth-d)};
  this.home=d;this.controls.minDistance=Math.min(.6,d*.05);this.controls.maxDistance=Math.max(46,d*4);
  if(force===true){this.to=[F.ox,F.oy];this.offset(F.ox,F.oy);this.goal=null;this.controls.target.copy(goal.target);cam.position.copy(goal.pos);this.controls.update();}
  else if(force){this.to=[F.ox,F.oy];this.goal=goal;}
  else{const c=cam.position,cx=c.dot(r),cy=c.dot(u),cz=c.dot(f);if(pts.some(p=>{const w=p[2]-cz;return p[7]?false:Math.abs(p[0]-cx)+p[3]*.6>w*th||Math.abs(p[1]-cy)+p[4]*.6>w*tv;})){this.to=[F.ox,F.oy];this.goal=goal;}}
  this.dirty=true;
 }
 /** Qo'l bilan ushlanadigan joylar kadrdan chiqib yoki tugmalar ostida qolib ketmasin. */
 handles(r,u,f,out,roam){const H=this.hands,K=this.current.kit;if(!H||!K)return;const P=new T.Vector3(),b=new T.Box3();for(const g of K.grabs){if(!H.live(g))continue;H.anchor(g,P);if(Number.isFinite(P.x+P.y+P.z))(g.free?roam:out).push([P.dot(r),P.dot(u),P.dot(f),.16,.16,1.9,null,1]);}for(const g of K.taps){if(g.free||!H.live(g))continue;b.setFromObject(g.objs[0]).getCenter(P);if(Number.isFinite(P.x+P.y+P.z))out.push([P.dot(r),P.dot(u),P.dot(f),.1,.1,1.5,null,1]);}}
 /** Kadrga sig'ishi shart bo'lgan nuqtalar: jismlar, yozuvlar va sahna o'zi ko'rsatgan view.fit nuqtalari. Yer, yo'l kabi keng fon hisobga olinmaydi. */
 content(r,u,f,out){
  const P=new T.Vector3(),Q=new T.Vector3(),M=new T.Matrix4(),box=new T.Box3(),S=new T.Vector3(),put=(p,ex,ey,label,dir)=>out.push([p.dot(r),p.dot(u),p.dot(f),ex,ey,label,dir]),root=this.current.root;root.updateMatrixWorld(true);for(const p of this.current.view.fit||[])put(P.set(...p),0,0);
  const walk=fn=>{const go=o=>{if(!o.visible||o.userData.bg)return;fn(o);o.children.forEach(go);};go(root);};
  walk(o=>{const d=o.userData;if(o.isLine)return;
   if(d.label){if(!this.labels||!o.material.map&&!d.size)return;const w=d.dir;put(P.setFromMatrixPosition(o.matrixWorld),o.scale.x*(d.fill||1)/2,o.scale.y/2,Math.max(d.size/.34,.9),w&&[Q.set(...w).dot(r),Q.dot(u)]);return;}
   if(!o.geometry)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
   if(o.isInstancedMesh){const n=o.count,st=Math.max(1,Math.floor(n/60)),e=[];box.makeEmpty();g.boundingBox.getSize(S);const rad=S.x/2;for(let i=0;i<n;i+=st){o.getMatrixAt(i,M);const s=M.elements,k=Math.hypot(s[0],s[1],s[2]);if(k<1e-6)continue;P.setFromMatrixPosition(M).applyMatrix4(o.matrixWorld);box.expandByPoint(P);e.push([P.clone(),rad*k]);}if(e.length&&box.getSize(S)&&Math.max(S.x,S.y,S.z)<=WIDE+.6)for(const [p,k] of e)put(p,k,k);return;}
   const b=g.boundingBox;box.copy(b).applyMatrix4(o.matrixWorld).getSize(S);if(Math.max(S.x,S.y,S.z)>WIDE)return;
   if(g.type==='SphereGeometry'){const k=o.matrixWorld.getMaxScaleOnAxis()*(b.max.x-b.min.x)/2;put(P.setFromMatrixPosition(o.matrixWorld),k,k);return;}
   const round=/Cylinder|Cone|Lathe|Torus/.test(g.type)?.8:1;for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])put(P.set(x*(g.type==='TorusGeometry'?round:round),y*(g.type==='TorusGeometry'?round:1),z*(g.type==='TorusGeometry'?1:round)).applyMatrix4(o.matrixWorld),0,0);
  });
 }
 /** Yozuv balandligi, px: telefonda o'qiladigan, katta ekran va proyektorda uzoqdan ko'rinadigan. */
 minLabel(){const s=Math.min(this.w,this.h*1.85);return s<620?clamp(s*.05,18,19):Math.max(22,s*.0205);}
 /** Yozuvlar ekranda: o'qiladigan o'lcham, strelka uchi yonida, kadr ichida va bir-birini to'smaydi. */
 layoutLabels(){
  const cam=this.camera,W=this.w,H=this.h,pu=H/(2*Math.tan(FOV*Math.PI/360)),V=new T.Vector3(),D=new T.Vector3(),R=[],lo=this.minLabel(),key=this.reserved||[0,0],top=this.corner||[0,0];
  cam.updateMatrixWorld();this.current.root.updateMatrixWorld(true);const vm=cam.matrixWorldInverse;
  this.current.root.traverseVisible(o=>{const d=o.userData;if(!d.label||!o.material.map)return;V.setFromMatrixPosition(o.matrixWorld);if(d.dir)D.set(...d.dir).multiplyScalar(.05).add(V).applyMatrix4(vm);V.applyMatrix4(vm);const z=-V.z;if(z<.3)return;
   const e=o.matrixWorld.elements,h0=Math.hypot(e[4],e[5],e[6])*pu/z,w0=Math.hypot(e[0],e[1],e[2])*pu/z,m=lo*clamp((d.size||.34)/.34,.9,1.25),h=clamp(h0,m,m*1.3),k=h/h0,w=w0*k*(d.fill||1),ax=W/2+(this.ox||0)+V.x/z*pu,ay=H/2+(this.oy||0)-V.y/z*pu;let x=ax,y=ay;
   if(d.dir){const b=beside((D.x/-D.z-V.x/z)*pu,-(D.y/-D.z-V.y/z)*pu,w,h,d.gap||6);x+=b[0];y+=b[1];if(Math.abs(b[0])<1e-9&&b[1]>0)y=ay-b[1];}
   // Oldingi kadrdagi siljish asta so'nadi: jism qimirlaganda yozuv u yoqdan-bu yoqqa sakramaydi.
   const out=ax<-w/2||ax>W+w/2||ay<-h||ay>H+h,nx=x,ny=y,q=d.slip;if(q&&this.frameNo-d.seen<2){x+=q[0]*.9;y+=q[1]*.9;}R.push({o,k,dir:!!d.dir,W:w0*k,w,h,ax,ay,nx,ny,x,y,out});});
  const keep=a=>{if(a.out||a.fixed)return;if(a.dir&&!a.up&&(a.x-a.w/2<4||a.x+a.w/2>W-4)&&Math.abs(a.y-a.ay)<a.h){a.up=true;a.y=a.ay-a.h/2-9;}a.x=clamp(a.x,a.w/2+4,Math.max(a.w/2+4,W-a.w/2-4));a.y=clamp(a.y,a.h/2+3,Math.max(a.h/2+3,H-a.h/2-3));if(a.y+a.h/2>H-key[1]&&a.x+a.w/2>W-key[0])a.y=H-key[1]-a.h/2;if(a.x-a.w/2<top[0]&&a.y-a.h/2<top[1])a.y=top[1]+a.h/2;};
  for(const it of this.hands&&!this.hands.idle?this.hands.items:[])if(it.on&&!it.g.quiet&&it.sx>0&&it.sx<W&&it.sy>0&&it.sy<H){const s=it.tap?21:27;R.push({fixed:true,x:it.sx,y:it.sy,w:s,h:s});}
  R.forEach(keep);for(let n=0;n<24;n++){let hit=false;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];if(a.out||b.out||a.fixed&&b.fixed)continue;const k=a.fixed?0:b.fixed?1:.5;const ox=(a.w+b.w)/2+3-Math.abs(a.x-b.x),oy=(a.h+b.h)/2+1-Math.abs(a.y-b.y);if(ox<=.5||oy<=.5)continue;hit=true;if(oy<=ox){const s=a.y<=b.y?oy:-oy;a.y-=s*k;b.y+=s*(1-k);}else{const s=a.x<=b.x?ox:-ox;a.x-=s*k;b.x+=s*(1-k);}}if(!hit)break;R.forEach(keep);}
  // Surish yetmagan (atrofi band) yozuv eng yaqin bo'sh joyga ko'chadi.
  const over=(a,x,y,m)=>{let s=0;for(const b of R){if(b===a||b.out)continue;const ox=(a.w+b.w)/2+m-Math.abs(b.x-x),oy=(a.h+b.h)/2+m-Math.abs(b.y-y);if(ox>0&&oy>0)s+=ox*oy;}return s;},inside=(a,x,y)=>x-a.w/2>=3&&x+a.w/2<=W-3&&y-a.h/2>=2&&y+a.h/2<=H-2&&!(y+a.h/2>H-key[1]&&x+a.w/2>W-key[0])&&!(x-a.w/2<top[0]&&y-a.h/2<top[1]);
  for(const a of R.filter(a=>!a.out&&!a.fixed).sort((a,b)=>a.w*a.h-b.w*b.h)){const now=over(a,a.x,a.y,0);if(now<a.w*a.h*.12)continue;let best=now*.5,to=null,far=1e9;const old=a.o.userData.spot;if(old&&inside(a,a.ax+old[0],a.ay+old[1])&&!over(a,a.ax+old[0],a.ay+old[1],0)){to=[a.ax+old[0],a.ay+old[1]];}else for(let i=1;i<7;i++)for(const v of [-i,i])for(const u of [0,-.3,.3,-.6,.6,-.95,.95]){const x=a.x+u*a.w,y=a.y+v*a.h*.62;if(!inside(a,x,y))continue;const c=over(a,x,y,1),q=Math.hypot(x-a.ax,y-a.ay);if(c<best-1||c<=best+1&&q<far){best=c;far=q;to=[x,y];}}
   if(to){a.x=to[0];a.y=to[1];a.o.userData.spot=[a.x-a.ax,a.y-a.ay];}}
  let busy=false;for(const a of R){if(a.fixed)continue;const d=a.o.userData,tx=a.x-a.ax,ty=a.y-a.ay;d.slip=a.out||Math.abs(a.x-a.nx)+Math.abs(a.y-a.ny)<.6?null:[a.x-a.nx,a.y-a.ny];if(!d.shift||this.frameNo-d.seen>1)d.shift=[tx,ty];else{const q=d.shift;q[0]+=(tx-q[0])*.3;q[1]+=(ty-q[1])*.3;if(Math.abs(tx-q[0])+Math.abs(ty-q[1])>.6)busy=true;}d.seen=this.frameNo;a.sx=a.o.scale.x;a.sy=a.o.scale.y;a.o.scale.x*=a.k;a.o.scale.y*=a.k;a.o.center.set(.5-d.shift[0]/a.W,.5+d.shift[1]/a.h);}
  this.placed=R;return {busy,undo(){for(const a of R)if(!a.fixed)a.o.scale.set(a.sx,a.sy,1);}};
 }
 zoom(k){const o=this.camera.position.clone().sub(this.controls.target);this.zoomed=this.moved=true;o.setLength(clamp((this.goal&&this.goal.zoom||o.length())*k,this.controls.minDistance,this.controls.maxDistance));this.goal={pos:this.controls.target.clone().add(o),target:this.controls.target.clone(),zoom:o.length()};this.dirty=true;}
 rotate(dx,dy){const t=this.controls.target,o=this.camera.position.clone().sub(t),r=o.length(),a=Math.atan2(o.x,o.z)+dx,p=clamp(Math.acos(clamp(o.y/r,-1,1))+dy,.03,3.11);this.goal=null;this.moved=true;this.camera.position.set(t.x+r*Math.sin(p)*Math.sin(a),t.y+r*Math.cos(p),t.z+r*Math.sin(p)*Math.cos(a));this.controls.update();this.dirty=true;}
 /** Kamerani yon tomonga, tepaga yoki oldinga suradi (klaviatura). */
 shift(x,y,z){const c=this.camera,t=this.controls.target,d=c.position.distanceTo(t)*.06,f=t.clone().sub(c.position).setY(0).normalize(),r=f.clone().cross(new T.Vector3(0,1,0)),m=r.multiplyScalar(x*d).addScaledVector(f,z*d);m.y+=y*d;this.goal=null;this.unfollow();this.moved=this.zoomed=true;c.position.add(m);t.add(m);this.controls.update();this.dirty=true;}
 set autoRotate(v){this.controls.autoRotate=v;this.controls.autoRotateSpeed=1.4;this.dirty=true;}
 showGrid(v){this.gridOn=v;if(this.grid)this.grid.visible=v;this.dirty=true;}
 showLabels(v){this.labels=v;this.dirty=true;}
 update(p,result,t,vt,live){if(this.current.update(p,result,t,vt,live))this.restless=true;this.clock=vt;this.dirty=true;}
 render(dt=.016){
  this.amb=(this.amb||0)+dt;
  if(this.to&&(this.ox!==this.to[0]||this.oy!==this.to[1])){const k=1-Math.exp(-dt*6.5),x=this.to[0]-this.ox,y=this.to[1]-this.oy;if(Math.abs(x)+Math.abs(y)<.6)this.offset(...this.to);else this.offset(this.ox+x*k,this.oy+y*k);}
  if(this.goal){const g=this.goal,p=this.camera.position,t=this.controls.target,k=1-Math.exp(-dt*(g.zoom?11:6.5));if(g.arc){const a=p.clone().sub(t),b=g.pos.clone().sub(g.target),l=a.length()+(b.length()-a.length())*k,q=new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize()),e=new T.Quaternion().slerp(q,k);t.lerp(g.target,k);p.copy(t).add(a.normalize().applyQuaternion(e).multiplyScalar(l));}else{p.lerp(g.pos,k);t.lerp(g.target,k);}if(p.distanceTo(g.pos)<.01){this.goal=null;if(this.onmoved)this.onmoved();}this.dirty=true;}
  if(this.follow&&this.current){const f=this.follow,p=f.obj.localToWorld(f.at.clone());if(f.last){const d=p.clone().sub(f.last);if(d.lengthSq()>1e-12){if(this.goal){this.goal.pos.add(d);this.goal.target.add(d);}this.camera.position.add(d);this.controls.target.add(d);this.dirty=true;}}f.last=p;}
  this.controls.update();if(this.current&&this.current.kit.tick(dt))this.dirty=true;if(this.hands&&this.hands.tick(dt))this.dirty=true;
  if(!this.dirty||this.lost)return;this.dirty=!!this.restless;this.restless=false;this.frameNo=(this.frameNo||0)+1;
  const c=this.camera,d=c.position.distanceTo(this.controls.target),near=clamp(d*.02,.02,.12);if(Math.abs(near-c.near)>.005){c.near=near;c.updateProjectionMatrix();}if(this.world)this.world.update(this.amb||0,c.position);
  const R=this.renderer,go=()=>{R.clear();R.render(this.scene,c);if(this.over.children.length>2){R.clearDepth();R.render(this.over,c);}};
  if(this.labels){const l=this.layoutLabels();go();l.undo();if(l.busy)this.dirty=true;}
  else{const h=[];this.current.root.traverse(o=>{if(o.userData.label&&o.visible){o.visible=false;h.push(o);}});go();h.forEach(o=>o.visible=true);}
 }
};
})();
