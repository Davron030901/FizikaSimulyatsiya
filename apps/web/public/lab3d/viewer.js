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
  this.renderer.setClearColor(0x0d1a16,1);this.renderer.toneMapping=T.NeutralToneMapping;this.renderer.toneMappingExposure=1;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
  const s=this.scene=new T.Scene();this.fog=new T.Fog(0x0d1a16,17,34);
  s.environmentIntensity=.45;this.surround();
  s.add(new T.HemisphereLight(0xdff2ff,0x1b2f27,.75));const d=this.sun=new T.DirectionalLight(0xfff4e0,2.1);d.position.set(5,10,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:26});d.shadow.bias=-.0006;d.shadow.normalBias=.03;s.add(d);
  this.camera=new T.PerspectiveCamera(FOV,2,.1,160);
  const c=this.controls=new T.OrbitControls(this.camera,canvas);c.enableDamping=true;c.dampingFactor=.09;c.enablePan=false;c.enableZoom=false;c.addEventListener('change',()=>{this.dirty=true;});c.addEventListener('start',()=>{this.goal=null;this.moved=true;});canvas.addEventListener('wheel',()=>{if(c.enableZoom)this.zoomed=true;},{passive:true});
  // Sahifani aylantirishga xalaqit bermaslik uchun g'ildirak faqat sahna bosilgandan keyin yaqinlashtiradi.
  canvas.style.touchAction='pan-y';canvas.addEventListener('pointerdown',()=>{c.enableZoom=true;});canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!this.whole)c.enableZoom=false;});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;if(this.onlost)this.onlost(true);});canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.renderer.setClearColor(this.bg,1);this.surround();this.dirty=true;if(this.onlost)this.onlost(false);});
  this.labels=true;this.gridOn=true;this.dirty=true;this.level=0;this.frames=0;this.mean=0;this.resize();
  if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>this.resize()).observe(canvas.parentElement);}
 }
 /** Atrof-muhit yorug'ligi. Brauzer WebGL'ni o'chirib yoqsa, u qayta hisoblanishi kerak. */
 surround(){const pm=new T.PMREMGenerator(this.renderer),room=new T.RoomEnvironment(),old=this.scene.environment;this.scene.environment=pm.fromScene(room,.04).texture;if(old)old.dispose();room.dispose();pm.dispose();}
 /** To'liq ekranda sahifa surilmaydi: barmoqning har qanday harakati modelga tegishli. */
 immersive(on){this.whole=on;this.canvas.style.touchAction=on?'none':'pan-y';this.controls.enableZoom=on;}
 resize(){
  const r=this.canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
  if(w===this.w&&h===this.h)return;this.w=w;this.h=h;
  const box=q=>{const e=this.canvas.parentElement.querySelector(q),b=e&&e.style.opacity!=='0'&&e.getBoundingClientRect();return b&&b.width?b:null;},k=box('.view-tools'),q=box('.hint');
  // Yozuvlar o'ng pastdagi tugmalar va chap tepadagi maslahat ustiga chiqmasin.
  this.reserved=k?[r.right-k.left+6,r.bottom-k.top+4]:[0,0];this.corner=q?[q.right-r.left+4,q.bottom-r.top+4]:[0,0];
  this.sharpness();
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix();if(this.current&&!this.zoomed)this.reframe(true);this.dirty=true;
 }
 sharpness(){this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,[2,1,1,.7][this.level],Math.sqrt(8.3e6/(this.w*this.h))));this.renderer.setSize(this.w,this.h,false);this.dirty=true;}
 /** Kadrlar orasidagi vaqt, ms. Sekin qurilmada harakat silliq qolishi uchun sifat bosqichma-bosqich pasayadi: aniqlik, soya, yana aniqlik. */
 pace(ms){this.mean+=(Math.min(ms,500)-this.mean)/Math.min(++this.frames,20);if(this.frames<45||this.mean<40||this.level>2)return;this.frames=0;this.level+=this.level===0&&(globalThis.devicePixelRatio||1)<=1?2:1;if(this.level>=2)this.sun.castShadow=false;this.sharpness();}
 /** probe(cb) sahnani vaqtning bir necha nuqtasida yangilaydi va har safar cb() ni chaqiradi: kamera butun harakatni sig'diradi. */
 load(model,accent,probe){
  if(this.current){this.scene.remove(this.current.root);this.current.dispose();}
  if(this.grid){this.scene.remove(this.grid);this.grid.geometry.dispose();this.grid.material.dispose();this.grid=null;}
  const c=this.current=PhysicsScenes.create(model,accent);this.probe=probe||(cb=>cb());this.scene.add(c.root);
  const v=c.view;this.bg=v.space?0x070b16:0x0d1a16;this.renderer.setClearColor(this.bg,1);this.scene.fog=v.space?null:this.fog;
  if(v.floor!==null){this.grid=floorGrid(28,0x5f8a74,0x35524a);this.grid.position.y=v.floor+.004;this.grid.visible=this.gridOn;this.scene.add(this.grid);}
  this.resetView();
 }
 resetView(){this.moved=this.zoomed=false;this.goal=null;this.reframe(true);}
 /** Yo'nalishni saqlab kamerani mazmunga moslaydi. force=false: faqat sahna kadrga sig'may qolganda, silliq uzoqlashadi. */
 reframe(force){
  if(!this.current||this.zoomed&&!force)return;const v=this.current.view,cam=this.camera,tg=new T.Vector3(...v.target),pos=new T.Vector3(...v.pos);if(this.moved){tg.copy(this.controls.target);pos.copy(cam.position);}
  const f=tg.clone().sub(pos),base=f.length();f.divideScalar(base);const r=f.clone().cross(new T.Vector3(0,1,0)).normalize(),u=r.clone().cross(f),tv=Math.tan(FOV*Math.PI/360),th=tv*cam.aspect,mv=tv*.9,mh=th*.93,pts=[];
  this.probe(()=>this.content(r,u,f,pts));if(!pts.length)return;
  const span=z=>{let A=-1e9,B=-1e9,E=-1e9,F=-1e9;const lo=this.minLabel();for(const p of pts){let ex=p[3],ey=p[4],X=p[0],Y=p[1];if(p[5]){const k=Math.max(1,lo*p[5]*2*tv*Math.max(p[2]+z,1)/this.h/(2*ey));ex*=k;ey*=k;if(p[6]){const o=beside(p[6][0],p[6][1],2*ex,2*ey,.12*k);X+=o[0]*.3;Y+=o[1];ex*=.3;}}
   A=Math.max(A,X+ex-p[2]*mh);B=Math.max(B,ex-X-p[2]*mh);E=Math.max(E,Y+ey-p[2]*mv);F=Math.max(F,ey-Y-p[2]*mv);}return [Math.max((A+B)/2/mh,(E+F)/2/mv),(A-B)/2,(E-F)/2];};
  let z=base-tg.dot(f),q;for(let i=0;i<4;i++){q=span(z);z=q[0];}const depth=tg.dot(f),d=Math.max(z+depth,base*(v.near||.45),3.4),at=(x,y,w)=>r.clone().multiplyScalar(x).addScaledVector(u,y).addScaledVector(f,w),goal={target:at(q[1],q[2],depth),pos:at(q[1],q[2],depth-d)};
  this.home=d;this.controls.minDistance=Math.min(2.5,d*.3);this.controls.maxDistance=Math.max(24,d*2.4);
  if(force){this.goal=null;this.controls.target.copy(goal.target);cam.position.copy(goal.pos);this.controls.update();}
  else{const c=cam.position,cx=c.dot(r),cy=c.dot(u),cz=c.dot(f);if(pts.some(p=>{const w=p[2]-cz;return Math.abs(p[0]-cx)+p[3]*.6>w*th||Math.abs(p[1]-cy)+p[4]*.6>w*tv;}))this.goal=goal;}
  this.dirty=true;
 }
 /** Kadrga sig'ishi shart bo'lgan nuqtalar: jismlar, yozuvlar va sahna o'zi ko'rsatgan view.fit nuqtalari. Yer, yo'l kabi keng fon hisobga olinmaydi. */
 content(r,u,f,out){
  const P=new T.Vector3(),Q=new T.Vector3(),M=new T.Matrix4(),box=new T.Box3(),S=new T.Vector3(),put=(p,ex,ey,label,dir)=>out.push([p.dot(r),p.dot(u),p.dot(f),ex,ey,label,dir]),root=this.current.root;root.updateMatrixWorld(true);for(const p of this.current.view.fit||[])put(P.set(...p),0,0);
  root.traverseVisible(o=>{const d=o.userData;if(d.bg||o.isLine)return;
   if(d.label){if(!o.material.map&&!d.size)return;const w=d.dir;put(P.setFromMatrixPosition(o.matrixWorld),o.scale.x*(d.fill||1)/2,o.scale.y/2,Math.max(d.size/.34,.9),w&&[Q.set(...w).dot(r),Q.dot(u)]);return;}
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
   const e=o.matrixWorld.elements,h0=Math.hypot(e[4],e[5],e[6])*pu/z,w0=Math.hypot(e[0],e[1],e[2])*pu/z,m=lo*clamp((d.size||.34)/.34,.9,1.25),h=clamp(h0,m,m*1.3),k=h/h0,w=w0*k*(d.fill||1),ax=W/2+V.x/z*pu,ay=H/2-V.y/z*pu;let x=ax,y=ay;
   if(d.dir){const b=beside((D.x/-D.z-V.x/z)*pu,-(D.y/-D.z-V.y/z)*pu,w,h,6);x+=b[0];y+=b[1];if(Math.abs(b[0])<1e-9&&b[1]>0)y=ay-b[1];}
   const out=ax<-w/2||ax>W+w/2||ay<-h||ay>H+h;R.push({o,k,dir:!!d.dir,W:w0*k,w,h,ax,ay,x,y,out});});
  const keep=a=>{if(a.out)return;if(a.dir&&!a.up&&(a.x-a.w/2<4||a.x+a.w/2>W-4)&&Math.abs(a.y-a.ay)<a.h){a.up=true;a.y=a.ay-a.h/2-9;}a.x=clamp(a.x,a.w/2+4,Math.max(a.w/2+4,W-a.w/2-4));a.y=clamp(a.y,a.h/2+3,Math.max(a.h/2+3,H-a.h/2-3));if(a.y+a.h/2>H-key[1]&&a.x+a.w/2>W-key[0])a.y=H-key[1]-a.h/2;if(a.x-a.w/2<top[0]&&a.y-a.h/2<top[1])a.y=top[1]+a.h/2;};
  R.forEach(keep);for(let n=0;n<24;n++){let hit=false;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];if(a.out||b.out)continue;const ox=(a.w+b.w)/2+3-Math.abs(a.x-b.x),oy=(a.h+b.h)/2+1-Math.abs(a.y-b.y);if(ox<=.5||oy<=.5)continue;hit=true;if(oy<=ox){const s=a.y<=b.y?oy/2:-oy/2;a.y-=s;b.y+=s;}else{const s=a.x<=b.x?ox/2:-ox/2;a.x-=s;b.x+=s;}}if(!hit)break;R.forEach(keep);}
  let busy=false;for(const a of R){const d=a.o.userData,tx=a.x-a.ax,ty=a.y-a.ay;if(!d.shift||this.frameNo-d.seen>1)d.shift=[tx,ty];else{const q=d.shift;q[0]+=(tx-q[0])*.3;q[1]+=(ty-q[1])*.3;if(Math.abs(tx-q[0])+Math.abs(ty-q[1])>.6)busy=true;}d.seen=this.frameNo;a.sx=a.o.scale.x;a.sy=a.o.scale.y;a.o.scale.x*=a.k;a.o.scale.y*=a.k;a.o.center.set(.5-d.shift[0]/a.W,.5+d.shift[1]/a.h);}
  this.placed=R;return {busy,undo(){for(const a of R)a.o.scale.set(a.sx,a.sy,1);}};
 }
 zoom(k){const o=this.camera.position.clone().sub(this.controls.target);this.goal=null;this.zoomed=this.moved=true;o.setLength(clamp(o.length()*k,this.controls.minDistance,this.controls.maxDistance));this.camera.position.copy(this.controls.target).add(o);this.controls.update();this.dirty=true;}
 rotate(dx,dy){const t=this.controls.target,o=this.camera.position.clone().sub(t),r=o.length(),a=Math.atan2(o.x,o.z)+dx,p=clamp(Math.acos(o.y/r)+dy,.09,3.05);this.goal=null;this.moved=true;this.camera.position.set(t.x+r*Math.sin(p)*Math.sin(a),t.y+r*Math.cos(p),t.z+r*Math.sin(p)*Math.cos(a));this.controls.update();this.dirty=true;}
 set autoRotate(v){this.controls.autoRotate=v;this.controls.autoRotateSpeed=1.4;this.dirty=true;}
 showGrid(v){this.gridOn=v;if(this.grid)this.grid.visible=v;this.dirty=true;}
 showLabels(v){this.labels=v;this.dirty=true;}
 update(p,result,t,vt){this.current.update(p,result,t,vt);this.dirty=true;}
 render(){
  if(this.goal){const g=this.goal,p=this.camera.position,t=this.controls.target;p.lerp(g.pos,.12);t.lerp(g.target,.12);if(p.distanceTo(g.pos)<.01){this.goal=null;}this.dirty=true;}
  this.controls.update();if(!this.dirty||this.lost)return;this.dirty=false;this.frameNo=(this.frameNo||0)+1;
  const d=this.camera.position.distanceTo(this.controls.target);this.fog.near=d+7;this.fog.far=d+25;
  if(this.labels){const l=this.layoutLabels();this.renderer.render(this.scene,this.camera);l.undo();if(l.busy)this.dirty=true;}
  else{const h=[];this.current.root.traverse(o=>{if(o.userData.label&&o.visible){o.visible=false;h.push(o);}});this.renderer.render(this.scene,this.camera);h.forEach(o=>o.visible=true);}
 }
};
})();
