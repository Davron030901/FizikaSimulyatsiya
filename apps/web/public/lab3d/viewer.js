/* WebGL ko'rgazma: yorug'lik, soya, kamera boshqaruvi. Sahna mazmunini scenes-*.js beradi. */
(function(){'use strict';
const T=globalThis.THREE;
globalThis.PhysicsViewer=class{
 constructor(canvas){
  this.canvas=canvas;
  this.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  this.renderer.setClearColor(0x0d1a16,1);this.renderer.toneMapping=T.NeutralToneMapping;this.renderer.toneMappingExposure=1;this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=T.PCFSoftShadowMap;
  const s=this.scene=new T.Scene();this.fog=new T.Fog(0x0d1a16,17,34);
  const pm=new T.PMREMGenerator(this.renderer);s.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;s.environmentIntensity=.45;pm.dispose();
  s.add(new T.HemisphereLight(0xdff2ff,0x1b2f27,.75));const d=this.sun=new T.DirectionalLight(0xfff4e0,2.1);d.position.set(5,10,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:26});d.shadow.bias=-.0006;d.shadow.normalBias=.03;s.add(d);
  this.camera=new T.PerspectiveCamera(42,2,.1,120);
  const c=this.controls=new T.OrbitControls(this.camera,canvas);c.enableDamping=true;c.dampingFactor=.09;c.minDistance=3;c.maxDistance=26;c.enablePan=false;c.enableZoom=false;c.addEventListener('change',()=>{this.dirty=true;});
  // Sahifani aylantirishga xalaqit bermaslik uchun g'ildirak faqat sahna bosilgandan keyin yaqinlashtiradi.
  canvas.style.touchAction='pan-y';canvas.addEventListener('pointerdown',()=>{c.enableZoom=true;});canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!document.fullscreenElement)c.enableZoom=false;});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;});canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.dirty=true;});
  this.labels=true;this.gridOn=true;this.dirty=true;this.resize();
  if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>this.resize()).observe(canvas.parentElement);}
 }
 resize(){
  const r=this.canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
  if(w===this.w&&h===this.h)return;this.w=w;this.h=h;
  this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));this.renderer.setSize(w,h,false);
  this.camera.aspect=w/h;this.fit();this.dirty=true;
 }
 /** Tor ekranda gorizontal ko'rish maydoni saqlanadi. */
 fit(){const a=this.camera.aspect,base=42*Math.PI/180,ref=1.5;this.camera.fov=a>=ref?42:Math.min(78,2*Math.atan(Math.tan(base/2)*ref/a)*180/Math.PI);this.camera.updateProjectionMatrix();}
 load(model,accent){
  if(this.current){this.scene.remove(this.current.root);this.current.dispose();}
  if(this.grid){this.scene.remove(this.grid);this.grid.geometry.dispose();this.grid.material.dispose();this.grid=null;}
  const c=this.current=PhysicsScenes.create(model,accent);this.scene.add(c.root);
  const v=c.view,bg=v.space?0x070b16:0x0d1a16;this.renderer.setClearColor(bg,1);this.scene.fog=v.space?null:this.fog;
  if(v.floor!==null){this.grid=new T.GridHelper(28,28,0x5f8a74,0x35524a);this.grid.position.y=v.floor+.004;this.grid.material.transparent=true;this.grid.material.opacity=.45;this.grid.visible=this.gridOn;this.scene.add(this.grid);}
  this.resetView();
 }
 resetView(){const v=this.current.view;const z=v.zoom??.84;this.controls.target.set(...v.target);this.camera.position.set(...v.pos.map((p,i)=>v.target[i]+(p-v.target[i])*z));this.controls.update();this.dirty=true;}
 zoom(k){const o=this.camera.position.clone().sub(this.controls.target);o.setLength(Math.min(26,Math.max(3,o.length()*k)));this.camera.position.copy(this.controls.target).add(o);this.controls.update();this.dirty=true;}
 rotate(dx,dy){const t=this.controls.target,o=this.camera.position.clone().sub(t),r=o.length(),a=Math.atan2(o.x,o.z)+dx,p=Math.min(3.05,Math.max(.09,Math.acos(o.y/r)+dy));this.camera.position.set(t.x+r*Math.sin(p)*Math.sin(a),t.y+r*Math.cos(p),t.z+r*Math.sin(p)*Math.cos(a));this.controls.update();this.dirty=true;}
 set autoRotate(v){this.controls.autoRotate=v;this.controls.autoRotateSpeed=1.4;this.dirty=true;}
 showGrid(v){this.gridOn=v;if(this.grid)this.grid.visible=v;this.dirty=true;}
 showLabels(v){this.labels=v;this.dirty=true;}
 update(p,result,t,vt){this.current.update(p,result,t,vt);this.dirty=true;}
 render(){
  this.controls.update();if(!this.dirty||this.lost)return;this.dirty=false;
  if(this.labels)this.renderer.render(this.scene,this.camera);
  else{const h=[];this.current.root.traverse(o=>{if(o.userData.label&&o.visible){o.visible=false;h.push(o);}});this.renderer.render(this.scene,this.camera);h.forEach(o=>o.visible=true);}
 }
};
})();
