/* 3D sahnalar uchun umumiy qurilish bloklari. THREE faqat sahna yaratilganda kerak bo'ladi. */
(function(){'use strict';
const COL={force:0xff6b5e,velocity:0x7ef29a,accel:0xffc94d,weight:0x6cb6ff,normal:0xc79bff,friction:0xff9d4d,momentum:0xff8ad8,field:0x62d6ff,lime:0xb7f76b,steel:0xaebdc6,dark:0x2b3a42,wood:0xb98552,red:0xf0524f,blue:0x4d8dff,gold:0xf2c14e,water:0x2f9fe8,white:0xf4f7f5,glass:0xbfe6ff};
const css=c=>'#'+(c>>>0).toString(16).padStart(6,'0');
// Harfli indekslar ko'p telefon shriftlarida yo'q: label() ularni oddiy harfdan kichik qilib chizadi.
const LOW={'ᵢ':'i','ₑ':'e','ₓ':'x','ₖ':'k','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t'};
const sup=n=>String(n).replace(/[-0-9]/g,ch=>({'-':'⁻',0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'}[ch]));
function fmt(x){if(x===null||x===undefined||!Number.isFinite(x))return '—';const a=Math.abs(x);if(a!==0&&(a>=1e5||a<1e-2)){const e=Math.floor(Math.log10(a));return (x/10**e).toFixed(2)+'·10'+sup(e);}return String(+x.toFixed(a>=100?0:a>=10?1:2));}
/** To'lqin uzunligi (nm) → taxminiy rang; ko'rinmas sohada shartli rang. */
function spectrum(l){let r=0,g=0,b=0;if(l<380)return 0x9a6bff;if(l>780)return 0xa03030;if(l<440){r=(440-l)/60;b=1;}else if(l<490){g=(l-440)/50;b=1;}else if(l<510){g=1;b=(510-l)/20;}else if(l<580){r=(l-510)/70;g=1;}else if(l<645){r=1;g=(645-l)/65;}else r=1;const f=l<420?.55+.45*(l-380)/40:l>700?.55+.45*(780-l)/80:1,q=x=>Math.round(255*Math.pow(x*f,.8));return q(r)<<16|q(g)<<8|q(b);}
/** Temperatura → rang (ko'k → oq → qizil). */
function heat(u){u=Math.min(1,Math.max(0,u));const m=(a,b,k)=>a.map((x,i)=>Math.round(x+(b[i]-x)*k)),c=u<.5?m([70,140,255],[255,214,120],u*2):m([255,214,120],[255,70,50],u*2-1);return c[0]<<16|c[1]<<8|c[2];}
const frac=x=>x-Math.floor(x),rnd=i=>frac(Math.sin(i*127.1+11.7)*43758.5453),lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/** Bitta sahnadagi strelkalar o'zaro proporsional; kattalik ortsa to'yinib o'sadi. */
const scale=(len,ref,...v)=>{const m=Math.max(...v.map(Math.abs));return m>0?len/(m+ref):0;};
/** a..b oralig'ida qaytib yuruvchi (devordan qaytuvchi) koordinata. */
const fold=(x,a,b)=>{const w=b-a;if(!(w>0))return a;const m=((x%(2*w))+2*w)%(2*w);return a+(m<w?m:2*w-m);};

function createKit(accent){
 const T=globalThis.THREE,root=new T.Group(),view={pos:[7,5,10],target:[0,1,0],floor:0},hasDom=typeof document!=='undefined'&&!!document.createElement&&!!globalThis.PhysicsViewer;
 const V=(a)=>a.isVector3?a:new T.Vector3(a[0],a[1],a[2]);const Y=new T.Vector3(0,1,0),t1=new T.Vector3(),t2=new T.Vector3();
 const add=(o,parent)=>{(parent||root).add(o);return o;};
 function mat(color,o={}){if(o.basic)return new T.MeshBasicMaterial({color,transparent:!!o.opacity,opacity:o.opacity||1,side:o.double?T.DoubleSide:T.FrontSide,depthWrite:!o.opacity,toneMapped:false});
  return new T.MeshStandardMaterial({color,roughness:o.rough??.42,metalness:o.metal??.1,transparent:o.opacity!==undefined,opacity:o.opacity??1,side:o.double?T.DoubleSide:T.FrontSide,depthWrite:o.opacity===undefined,emissive:o.glow?color:0,emissiveIntensity:o.glow||0});}
 function mesh(geo,color,o={}){const m=new T.Mesh(geo,mat(color,o));if(o.opacity===undefined&&!o.basic&&!o.noShadow){m.castShadow=true;m.receiveShadow=true;}if(o.at)m.position.set(...o.at);if(o.rot)m.rotation.set(...o.rot);if(o.order)m.renderOrder=o.order;if(o.bg)m.userData.bg=true;return add(m,o.in);}
 const k={T,root,view,COL,accent,fmt,spectrum,heat,rnd,frac,lerp,clamp,scale,fold,V,mat,mesh,css,
  group:(parent,at)=>{const g=new T.Group();if(at)g.position.set(...at);return add(g,parent);},
  box:(w,h,d,c,o)=>mesh(new T.BoxGeometry(w,h,d),c,o),
  sphere:(r,c,o={})=>mesh(new T.SphereGeometry(r,o.seg||36,(o.seg||36)*.7|0),c,o),
  cyl:(r1,r2,h,c,o={})=>mesh(new T.CylinderGeometry(r1,r2,h,o.seg||40,1,!!o.open),c,o),
  cone:(r,h,c,o={})=>mesh(new T.ConeGeometry(r,h,o.seg||28),c,o),
  torus:(R,r,c,o={})=>mesh(new T.TorusGeometry(R,r,14,o.seg||72,o.arc||Math.PI*2),c,o),
  disc:(r,c,o={})=>mesh(new T.CircleGeometry(r,56),c,{double:true,...o}),
  plane:(w,h,c,o={})=>mesh(new T.PlaneGeometry(w,h),c,{double:true,...o}),
  tube:(pts,r,c,o={})=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V),!!o.closed,'catmullrom',o.tension??.5),o.seg||pts.length*8,r,o.radial||10,!!o.closed),c,o),
  lathe:(pts,c,o={})=>mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),o.seg||56),c,{double:true,...o}),
  extrude:(pts,depth,c,o={})=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false});g.translate(0,0,-depth/2);return mesh(g,c,o);},
  color:(m,c)=>{m.material.color.setHex(c);if(m.material.emissiveIntensity)m.material.emissive.setHex(c);},
  cam:(pos,target)=>{view.pos=pos;if(target)view.target=target;},
  /** Ikki nuqtani tutashtiruvchi silindr. */
  rod(r,c,o={}){const m=mesh(new T.CylinderGeometry(r,r,1,o.seg||14),c,o);return {mesh:m,set(a,b){t1.copy(V(b)).sub(V(a));const L=t1.length();m.visible=L>1e-6;if(!m.visible)return;m.position.copy(V(a)).addScaledVector(t1,.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(Y,t1.divideScalar(L));}};},
  /** Strelka: set(boshlanish, vektor, yorliq). */
  arrow(c,o={}){const g=k.group(o.in),w=o.w||.055;g.visible=false;const sh=mesh(new T.CylinderGeometry(w,w,1,16),c,{in:g,glow:.35,noShadow:true}),hd=mesh(new T.ConeGeometry(w*2.7,1,20),c,{in:g,glow:.35,noShadow:true}),lb=o.label===false?null:k.label('',c,o.size||.34,{in:o.in});if(lb)lb.sprite.visible=false;if(o.top)for(const m of [sh,hd]){m.material.depthTest=false;m.renderOrder=12;}
   return {group:g,set(at,vec,text){t1.copy(V(vec));const L=t1.length();g.visible=L>.03;if(lb)lb.sprite.visible=g.visible&&!!text;if(!g.visible)return;const h=Math.min(w*7,L*.5);sh.scale.set(1,L-h,1);sh.position.y=(L-h)/2;hd.scale.set(1,h,1);hd.position.y=L-h/2;g.position.copy(V(at));t1.divideScalar(L);g.quaternion.setFromUnitVectors(Y,t1);if(lb&&text){lb.text(text);lb.at(t2.copy(g.position).addScaledVector(t1,L).toArray());lb.sprite.userData.dir=[t1.x,t1.y,t1.z];}},hide(){g.visible=false;if(lb)lb.sprite.visible=false;}};},
  /** Har doim kameraga qaragan matn. */
  label(text,c=COL.white,size=.36,o={}){
   let canvas=null,tex=null,last=null;const sm=new T.SpriteMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}),s=new T.Sprite(sm);s.renderOrder=20;s.userData.label=true;s.userData.size=size;add(s,o.in);
   const api={sprite:s,at(p){s.position.set(p[0],p[1],p[2]);return api;},text(str){str=String(str);if(str===last)return api;if(!str||last==='')s.visible=!!str;last=str;s.userData.txt=str;if(!str||!hasDom)return api;
     if(!canvas){canvas=document.createElement('canvas');}const x=canvas.getContext('2d'),font=q=>'600 '+(q?31:44)+'px "Segoe UI",system-ui,Arial,sans-serif';
     // "v_y" ko'rinishidagi yozuvda pastki chiziqdan keyingi qism indeks bo'lib, kichikroq va pastroqda chiziladi.
     const part=str.replace(/[ᵢₑₓₖₙₚₛₜ]/g,q=>'_'+LOW[q]).split(/_([A-Za-z0-9]+)/).map((t,i)=>{x.font=font(i%2);return {t,q:i%2,w:x.measureText(t).width};}),sum=part.reduce((n,q)=>n+q.w,0),W=Math.max(64,Math.ceil(sum)+36);
     if(!tex||canvas.width<W||canvas.width>W*1.6){canvas.width=W;canvas.height=68;if(tex)tex.dispose();tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;sm.map=tex;sm.needsUpdate=true;}
     x.clearRect(0,0,canvas.width,68);x.textBaseline='middle';x.fillStyle='rgba(9,20,16,.72)';const l=(canvas.width-W)/2;x.beginPath();if(x.roundRect)x.roundRect(l,4,W,60,16);else x.rect(l,4,W,60);x.fill();x.fillStyle=css(c);let at=(canvas.width-sum)/2;for(const q of part){x.font=font(q.q);x.fillText(q.t,at,q.q?45:35);at+=q.w;}tex.needsUpdate=true;s.scale.set(size*canvas.width/68,size,1);s.userData.fill=W/canvas.width;return api;}};
   if(o.at)api.at(o.at);api.text(text);return api;},
  /** Gorizontal aylana: radius o'zgarganda ham chiziq qalinligi saqlanadi. */
  circle(c,w=.014,o={}){const p=k.path(120,w,c,o);let R=-1,Y0=0;return {set(r,y=0){if(r===R&&y===Y0)return;R=r;Y0=y;p.fn(u=>[r*Math.cos(u*2*Math.PI),y,r*Math.sin(u*2*Math.PI)]);}};},
  spring(c=COL.steel,o={}){const n=o.coils||11,r=o.r||.28,pts=[];for(let i=0;i<=n*14;i++){const u=i/(n*14),a=u*n*2*Math.PI,q=Math.min(1,u*12,(1-u)*12);pts.push(new T.Vector3(Math.cos(a)*r*q,u,Math.sin(a)*r*q));}
   const base=pts.map(p=>p.clone());const g=new T.TubeGeometry(new T.CatmullRomCurve3(base),n*18,o.w||.045,7),m=mesh(g,c,{metal:.7,rough:.3,in:o.in,bg:true});const P=g.attributes.position,org=P.array.slice(),cy=new Float32Array(P.count);
   // Uzunlik o'zgarganda sim yo'g'onligi cho'zilmasligi uchun o'ram markazi alohida ko'chiriladi.
   const rs=8,seg=n*18;for(let i=0;i<=seg;i++){let s=0;for(let j=0;j<7;j++)s+=org[(i*rs+j)*3+1];for(let j=0;j<rs;j++)cy[i*rs+j]=s/7;}
   let lastL=0;return {mesh:m,set(a,b){t1.copy(V(b)).sub(V(a));const L=Math.max(t1.length(),.05);m.position.copy(V(a));m.quaternion.setFromUnitVectors(Y,t1.normalize());if(Math.abs(L-lastL)>1e-5){lastL=L;for(let i=0;i<P.count;i++)P.array[i*3+1]=cy[i]*L+(org[i*3+1]-cy[i]);P.needsUpdate=true;g.computeBoundingSphere();}}};},
  /** Dinamik chiziq (n nuqtagacha). */
  line(n,c,o={}){const g=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(n*3),3);a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',a);const l=new T.Line(g,new T.LineBasicMaterial({color:c,transparent:true,opacity:o.opacity||1,toneMapped:false}));l.frustumCulled=false;add(l,o.in);
   return {line:l,set(pts){const m=Math.min(n,pts.length);for(let i=0;i<m;i++){const p=pts[i];a.array[i*3]=p[0];a.array[i*3+1]=p[1];a.array[i*3+2]=p[2];}g.setDrawRange(0,m);a.needsUpdate=true;},fn(f){for(let i=0;i<n;i++){const p=f(i/(n-1),i);a.array[i*3]=p[0];a.array[i*3+1]=p[1];a.array[i*3+2]=p[2];}g.setDrawRange(0,n);a.needsUpdate=true;}};},
  /** Qalin dinamik chiziq: bo'g'inlari instanslangan silindr. */
  path(n,r,c,o={}){const im=new T.InstancedMesh(new T.CylinderGeometry(r,r,1,o.radial||8),mat(c,{glow:.4,...o}),n);im.frustumCulled=false;im.userData.bg=!!o.bg;add(im,o.in);const M=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3();
   return {mesh:im,set(pts){const m=Math.min(n,pts.length-1);im.count=Math.max(0,m);for(let i=0;i<m;i++){A.set(...pts[i]);B.set(...pts[i+1]).sub(A);const L=B.length();if(L<1e-6){M.makeScale(0,0,0);}else{A.addScaledVector(B,.5);Q.setFromUnitVectors(Y,B.divideScalar(L));S.set(1,L*1.02,1);M.compose(A,Q,S);}im.setMatrixAt(i,M);}im.instanceMatrix.needsUpdate=true;},fn(f){k_path_tmp.length=0;for(let i=0;i<=n;i++)k_path_tmp.push(f(i/n,i));this.set(k_path_tmp);}};},
  /** Instanslangan sharlar to'plami. */
  dots(n,r,c,o={}){const im=new T.InstancedMesh(new T.SphereGeometry(r,o.seg||14,o.seg?o.seg*.7|0:10),mat(0xffffff,{rough:.35,...o,glow:0}),n);if(o.glow)im.material=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:o.opacity!==undefined,opacity:o.opacity??1});im.frustumCulled=false;im.castShadow=!o.glow&&o.opacity===undefined;im.userData.bg=!!o.bg;add(im,o.in);const M=new T.Matrix4(),C=new T.Color();for(let i=0;i<n;i++)im.setColorAt(i,C.setHex(c));
   return {mesh:im,n,at(i,x,y,z,s=1){M.makeScale(s,s,s);M.setPosition(x,y,z);im.setMatrixAt(i,M);im.instanceMatrix.needsUpdate=true;},hide(i){M.makeScale(0,0,0);im.setMatrixAt(i,M);im.instanceMatrix.needsUpdate=true;},color(i,c2){im.setColorAt(i,C.setHex(c2));im.instanceColor.needsUpdate=true;},count(m){im.count=m;}};},
  /** Balandligi f(x,z) bilan berilgan sirt. */
  surface(w,d,nx,nz,c,o={}){const g=new T.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);const P=g.attributes.position;P.setUsage(T.DynamicDrawUsage);const colors=o.colors?new T.BufferAttribute(new Float32Array(P.count*3),3):null,C=new T.Color();if(colors)g.setAttribute('color',colors);const m=mesh(g,colors?0xffffff:c,{double:true,rough:.3,...o});if(colors)m.material.vertexColors=true;m.frustumCulled=false;
   return {mesh:m,fn(f,cf){for(let i=0;i<P.count;i++){const x=P.array[i*3],z=P.array[i*3+2],y=f(x,z);P.array[i*3+1]=y;if(colors&&cf){C.setHex(cf(y,x,z));colors.array[i*3]=C.r;colors.array[i*3+1]=C.g;colors.array[i*3+2]=C.b;}}P.needsUpdate=true;if(colors)colors.needsUpdate=true;g.computeVertexNormals();}};},
  /** Ikki nuqtaviy manbadan tarqaluvchi to'lqin sirti. Balandlik, rang va normal videokartada har bir piksel uchun hisoblanadi,
      shuning uchun to'lqin uzunligi to'r katagidan kichik bo'lsa ham halqalar silliq chiqadi. */
  waves(w,d,nx,nz,colors,o={}){
   const g=new T.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);
   const U={uA:{value:new T.Vector2()},uB:{value:new T.Vector2()},uK:{value:1},uT:{value:0},uPhi:{value:0},uH:{value:.2},uFall:{value:0},uLow:{value:new T.Color()},uMid:{value:new T.Color()},uTop:{value:new T.Color()}},m=mesh(g,0xffffff,{double:true,rough:.3,...o});m.frustumCulled=false;
   const head=`uniform vec2 uA,uB;uniform float uK,uT,uPhi,uH,uFall;varying vec2 vPlane;
vec3 ripple(vec2 p,vec2 c,float phi){vec2 d=p-c;float r=max(length(d),1e-3),q=uK*r-uT-phi,a=.5/sqrt(1.+uFall*r);return vec3(a*sin(q),a*uK*cos(q)*d/r);}
vec3 wave(vec2 p){return ripple(p,uA,0.)+ripple(p,uB,uPhi);}
`;
   m.material.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=head+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPlane=position.xz;transformed.y+=2.*uH*wave(vPlane).x;');
    s.fragmentShader='uniform vec3 uLow,uMid,uTop;\n'+head+s.fragmentShader
     .replace('#include <color_fragment>',`#include <color_fragment>
vec3 wv=wave(vPlane)*(1.-smoothstep(1.6,3.1,uK*length(fwidth(vPlane))));
diffuseColor.rgb=wv.x<0.?mix(uMid,uLow,min(-wv.x,1.)):mix(uMid,uTop,min(wv.x,1.));`)
     .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
normal=faceDirection*normalize((viewMatrix*vec4(-2.*uH*wv.y,1.,-2.*uH*wv.z,0.)).xyz);`);};
   m.material.customProgramCacheKey=()=>'waves';
   const api={mesh:m,colors(c){[U.uLow,U.uMid,U.uTop].forEach((u,i)=>u.value.setHex(c[i]));},set(v){U.uA.value.set(v.from[0],v.from[1]);U.uB.value.set(v.from[2],v.from[3]);U.uK.value=v.K;U.uT.value=v.phase%(2*Math.PI);U.uPhi.value=v.phi;U.uH.value=v.height;U.uFall.value=v.fall||0;}};api.colors(colors);return api;},
  /** Vertikal ustun-indikator (energiya va h.k.). */
  bar(name,c,at,H=3){const g=k.group(null,at),f=mesh(new T.CylinderGeometry(.2,.2,1,28),c,{in:g,glow:.25});mesh(new T.CylinderGeometry(.27,.27,H,28,1,true),COL.glass,{in:g,opacity:.16,double:true,at:[0,H/2,0]});mesh(new T.CylinderGeometry(.34,.34,.08,28),COL.dark,{in:g,at:[0,-.04,0]});const l=k.label(name,c,.36,{in:g,at:[0,H+.35,0]});return {group:g,label:l,set(u){u=clamp(u,0,1);f.visible=u>.002;f.scale.y=Math.max(u,.002)*H;f.position.y=u*H/2;}};},
  ground(o={}){const m=mesh(new T.CircleGeometry(o.r||14,72),o.c??0x20372f,{rough:.95,metal:0,rot:[-Math.PI/2,0,0],at:[0,o.y??-.01,0],bg:true});m.castShadow=false;view.floor=o.y??0;return m;},
  glassBox(w,h,d,at,parent){const g=k.group(parent,at);mesh(new T.BoxGeometry(w,h,d),COL.glass,{in:g,opacity:.1,rough:.05,order:5});const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:COL.glass,transparent:true,opacity:.55}));g.add(e);return g;},
  liquid(w,h,d,c,o={}){return mesh(new T.BoxGeometry(w,h,d),c,{opacity:.42,rough:.08,order:3,...o});},
  /** Avtomobil; oldi +x tomonda. */
  car(c,s=1,parent){const g=k.group(parent),w=[];const b=k.extrude([[-1,.25],[1,.25],[1.02,.52],[.62,.6],[.32,.95],[-.5,.95],[-.8,.6],[-1.02,.56]],.86,c,{in:g,metal:.35,rough:.25});b.castShadow=true;k.extrude([[-.7,.62],[.53,.62],[.28,.89],[-.46,.89]],.88,0x16252c,{in:g,metal:.5,rough:.1});for(const x of [-.62,.62])for(const z of [-.42,.42]){const q=k.group(g,[x,.24,z]);k.cyl(.24,.24,.16,0x11181b,{in:q,rot:[Math.PI/2,0,0]});k.box(.3,.06,.18,COL.steel,{in:q});k.box(.06,.3,.18,COL.steel,{in:q});w.push(q);}for(const z of [-.28,.28])k.sphere(.07,0xfff2b0,{in:g,at:[1.01,.45,z],glow:.8});g.scale.setScalar(s);return {group:g,roll:a=>w.forEach(q=>q.rotation.z=-a)};},
  /** Oddiy odam figurasi. */
  person(c,parent){const g=k.group(parent);k.sphere(.17,0xf0c39c,{in:g,at:[0,1.55,0]});const cap=(r,h,col,at,rot)=>mesh(new T.CapsuleGeometry(r,h,8,16),col,{in:g,at,rot});cap(.2,.42,c,[0,1.06,0]);cap(.085,.6,0x28404c,[0,.4,.11]);cap(.085,.6,0x28404c,[0,.4,-.11]);const arms=[-1,1].map(s=>{const a=k.group(g,[0,1.3,s*.2]);mesh(new T.CapsuleGeometry(.06,.5,6,12),c,{in:a,at:[0,-.28,0]});return a;});return {group:g,arms};},
  gridPlane:null,
  dispose(){root.traverse(o=>{if(o.geometry)o.geometry.dispose();for(const m of o.material?[].concat(o.material):[]){if(m.map)m.map.dispose();m.dispose();}if(o.isInstancedMesh)o.dispose();});}
 };
 const k_path_tmp=[];
 return k;
}
const builders={};
globalThis.PhysicsScenes={
 kinds:new Set(),builders,createKit,fmt,
 /** Bir nechta sahna faylida ishlatiladigan tayyor qismlar (batareya, sayyora, linza va h.k.). */
 parts:{},
 add(kind,build){if(builders[kind])throw Error('Takroriy sahna: '+kind);builders[kind]=build;this.kinds.add(kind);},
 /** Sahna yaratadi: {root, view, update(frame), dispose()}. frame = {p,s,t,T,vt,ev(t)} */
 create(model,accent=0xb7f76b){const build=builders[model.kind];if(!build)throw Error('Sahna topilmadi: '+model.kind);const k=createKit(accent),update=build(k,model);return {root:k.root,view:k.view,dispose:k.dispose,
  update(p,result,t,vt=t){update({p,s:result.scene,t,T:model.duration(p),vt,ev:u=>model.evaluate(p,u).scene});}};}
};
})();
