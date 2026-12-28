/* 3D sahnalar uchun umumiy qurilish bloklari: jismlar, materiallar, strelkalar, asboblar, zarrachalar va qo'l bilan ushlanadigan joylar.
   THREE faqat sahna yaratilganda kerak bo'ladi. */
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
const X=globalThis.PhysicsTextures,PI2=2*Math.PI;

/* ---------- Shakllar: qirralari yumaloqlangan, shuning uchun yorug'lik ularda haqiqiy jismdagidek yaltiraydi ---------- */
/** Aylanma jism: prof = [[r, y, nr, ny], …] — nuqtalar normallari bilan. */
function turn(T,prof,seg=40){
 const n=prof.length,P=[],N=[],U=[],I=[];let len=0;const R=Math.max(...prof.map(p=>p[0]),.01),ru=Math.max(1,Math.round(2*Math.PI*R/1.6));
 prof.forEach((p,j)=>{if(j)len+=Math.hypot(p[0]-prof[j-1][0],p[1]-prof[j-1][1]);const l=Math.hypot(p[2],p[3])||1;for(let i=0;i<=seg;i++){const a=i/seg*2*Math.PI,c=Math.cos(a),s=Math.sin(a);P.push(p[0]*s,p[1],p[0]*c);N.push(p[2]/l*s,p[3]/l,p[2]/l*c);U.push(i/seg*ru,len/1.6);}});
 for(let j=0;j<n-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,b,a+1,b,b+1,a+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(U),2));g.setIndex(I);g.type='LatheGeometry';return g;
}
function cylGeo(T,r1,r2,h,seg){const b=Math.min(.05,h*.16,Math.min(r1,r2)*.22),q=(r1-r2)/h*-1;return turn(T,[[0,h/2,0,1],[r1-b,h/2,0,1],[r1,h/2-b,1,-q*.6],[r1,h/2-b,1,-q],[r2,-h/2+b,1,-q],[r2-b,-h/2,0,-1],[0,-h/2,0,-1]].map(p=>p[2]===1?[p[0],p[1],1,(r2-r1)/h]:p),seg);}
/** Qirralari yumaloq quti; naqsh tolasi eng uzun qirra bo'ylab ketadi. */
function boxGeo(T,w,h,d,r,tile=2.4){
 const s=r>.03?2:1,g=new T.BoxGeometry(1,1,1,s*2+1,s*2+1,s*2+1),P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,H=.5/(s*2+1),B=[w/2-r,h/2-r,d/2-r],L=[w,h,d],long=L.indexOf(Math.max(...L));
 for(let i=0;i<P.count;i++){const p=[P.getX(i),P.getY(i),P.getZ(i)],f=[N.getX(i),N.getY(i),N.getZ(i)].findIndex(x=>Math.abs(x)>.5),n=p.map(x=>x-Math.sign(x)*H),l=Math.hypot(...n)||1,q=p.map((x,j)=>B[j]*Math.sign(x)+n[j]/l*r);P.setXYZ(i,...q);N.setXYZ(i,n[0]/l,n[1]/l,n[2]/l);
  const ax=[0,1,2].filter(j=>j!==f),u=ax.includes(long)?long:ax[0],v=ax.find(j=>j!==u);U.setXY(i,(q[u]+f*.37)/tile,(q[v]+f*.61)/tile*(tile>2?2:1));}
 return g;
}

function createKit(accent,model,params){
 const T=globalThis.THREE,root=new T.Group(),view={pos:[7,5,10],target:[0,1,0],floor:0,world:null},hasDom=typeof document!=='undefined'&&!!document.createElement&&!!globalThis.PhysicsViewer;
 const V=(a)=>a.isVector3?a:new T.Vector3(a[0],a[1],a[2]);const Y=new T.Vector3(0,1,0),t1=new T.Vector3(),t2=new T.Vector3();
 const add=(o,parent)=>{(parent||root).add(o);return o;},autos=[],grabs=[],taps=[],puffs=[],P=Object.fromEntries((params||[]).map(p=>[p.key,p]));
 /** Shisha va suyuqlik: chetlari yorishadi, yaltirog'i to'liq ko'rinadi. */
 const glassy=(m,rim)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float rimv=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.4);float lumv=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);diffuseColor.a=clamp(diffuseColor.a+rimv*${rim.toFixed(2)}+smoothstep(.75,1.9,lumv)*.55,0.,.96);
#include <opaque_fragment>`);};m.customProgramCacheKey=()=>'glassy'+rim;return m;};
 const surface=(color,o)=>o.tex!==undefined?o.tex:o.glow||o.opacity!==undefined?null:color===COL.wood||color===0x8a5f38?'wood':(o.metal>=.5||color===COL.steel)&&o.metal!==0?'steel':null;
 function mat(color,o={}){if(o.basic)return new T.MeshBasicMaterial({color,transparent:!!o.opacity,opacity:o.opacity||1,side:o.double?T.DoubleSide:T.FrontSide,depthWrite:!o.opacity,toneMapped:false,blending:o.add?T.AdditiveBlending:T.NormalBlending});
  const name=surface(color,o),t=name&&X?X.get(name):null,metal=name==='steel'||o.metal>=.5,glass=color===COL.glass&&o.opacity!==undefined&&!o.plain;
  const p={color,roughness:o.rough??(metal?.36:name==='wood'?.9:.42),metalness:metal?Math.max(o.metal??0,.86):o.metal??.05,transparent:o.opacity!==undefined,opacity:o.opacity??1,side:o.double?T.DoubleSide:T.FrontSide,depthWrite:o.opacity===undefined,emissive:o.glow?color:0,emissiveIntensity:o.glow||0};
  if(t){p.map=t.map;if(t.normalMap){p.normalMap=t.normalMap;p.normalScale=new T.Vector2(o.bump??(metal?.25:.6),o.bump??(metal?.25:.6));}if(t.roughnessMap&&metal){p.roughnessMap=t.roughnessMap;p.roughness=o.rough??.6;}}
  if(o.paint){return new T.MeshPhysicalMaterial({...p,roughness:.45,metalness:.25,clearcoat:1,clearcoatRoughness:.06});}
  if(glass){p.roughness=.06;p.metalness=0;p.envMapIntensity=1.4;return glassy(new T.MeshStandardMaterial(p),.42);}
  return new T.MeshStandardMaterial(p);}
 function mesh(geo,color,o={}){const m=new T.Mesh(geo,mat(color,o));if(o.opacity===undefined&&!o.basic&&!o.noShadow){m.castShadow=true;m.receiveShadow=true;}if(o.at)m.position.set(...o.at);if(o.rot)m.rotation.set(...o.rot);if(o.order)m.renderOrder=o.order;if(o.bg)m.userData.bg=true;return add(m,o.in);}
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 const picture=(w,h,draw)=>{if(!hasDom)return null;const c=canvas(w,h);draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
 const FONT='"Segoe UI",system-ui,Arial,sans-serif';
 const k={T,root,view,COL,accent,fmt,spectrum,heat,rnd,frac,lerp,clamp,scale,fold,V,mat,mesh,css,params:P,model,autos,grabs,taps,live:null,held:null,twist:null,aim:null,picture,hasDom,
  /** Tajriba joyi: lab, field, sky, space, micro, sea. */
  world(name,o={}){view.world=[name,o];},
  group:(parent,at)=>{const g=new T.Group();if(at)g.position.set(...at);return add(g,parent);},
  box:(w,h,d,c,o={})=>{const s=Math.min(w,h,d),r=o.r??(s<.05||o.opacity!==undefined?0:Math.min(.045,s*.12));return mesh(r>0?boxGeo(T,w,h,d,r,o.tile||(surface(c,o)==='steel'?1.6:2.4)):new T.BoxGeometry(w,h,d),c,o);},
  sphere:(r,c,o={})=>mesh(new T.SphereGeometry(r,o.seg||40,(o.seg||40)*.7|0),c,o),
  cyl:(r1,r2,h,c,o={})=>mesh(o.open||Math.min(r1,r2)<.03||h<.03||o.opacity!==undefined?new T.CylinderGeometry(r1,r2,h,o.seg||40,1,!!o.open):cylGeo(T,r1,r2,h,o.seg||40),c,o),
  cone:(r,h,c,o={})=>mesh(new T.ConeGeometry(r,h,o.seg||32),c,o),
  torus:(R,r,c,o={})=>mesh(new T.TorusGeometry(R,r,16,o.seg||72,o.arc||Math.PI*2),c,o),
  disc:(r,c,o={})=>mesh(new T.CircleGeometry(r,56),c,{double:true,...o}),
  plane:(w,h,c,o={})=>mesh(new T.PlaneGeometry(w,h),c,{double:true,...o}),
  /** Tokarlik jismi: prof = [[r, y], …]; normallar bo'g'inlardan hisoblanadi. */
  turned(prof,c,o={}){const q=[];for(let i=0;i<prof.length;i++){const a=prof[i],n=(p,r)=>{const dx=r[0]-p[0],dy=r[1]-p[1];return [-dy,dx];};if(i>0){const m=n(prof[i-1],a);q.push([a[0],a[1],...m]);}if(i<prof.length-1){const m=n(a,prof[i+1]);q.push([a[0],a[1],...m]);}}return mesh(turn(T,q,o.seg||44),c,o);},
  tube:(pts,r,c,o={})=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V),!!o.closed,'catmullrom',o.tension??.5),o.seg||pts.length*8,r,o.radial||10,!!o.closed),c,o),
  lathe:(pts,c,o={})=>mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),o.seg||56),c,{double:true,...o}),
  extrude:(pts,depth,c,o={})=>{const s=pts instanceof T.Shape?pts:new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),b=o.bevel||0,g=new T.ExtrudeGeometry(s,{depth:depth-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:o.curve||14});g.translate(0,0,-depth/2+b);return mesh(g,c,o);},
  color:(m,c)=>{m.material.color.setHex(c);if(m.material.emissiveIntensity)m.material.emissive.setHex(c);},
  cam:(pos,target)=>{view.pos=pos;if(target)view.target=target;},
  /** Yorug' jism atrofidagi shu'la: set(kuch 0–1, rang). */
  halo(r,c,o={}){const m=new T.SpriteMaterial({map:hasDom&&globalThis.PhysicsWorlds?globalThis.PhysicsWorlds.dot(T):null,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:o.opacity??.8,toneMapped:false,fog:false}),s=new T.Sprite(m);s.scale.setScalar(r*2);s.renderOrder=6;s.userData.bg=true;if(o.at)s.position.set(...o.at);add(s,o.in);const base=o.opacity??.8;return {sprite:s,set(u,col,size){s.visible=u>.004;m.opacity=base*clamp(u,0,1);if(col!==undefined)m.color.setHex(col);if(size)s.scale.setScalar(size*2);return this;},at(p){s.position.set(p[0],p[1],p[2]);return this;}};},
  /** Rasm yoki matnli yuza: draw(x, w, h). */
  decal(w,h,px,draw,o={}){const m=mesh(new T.PlaneGeometry(w,h),0xffffff,{noShadow:true,rough:.7,...o});const t=picture(Math.round(w*px),Math.round(h*px),draw);if(t){m.material.map=t;m.material.transparent=!!o.clear;m.material.needsUpdate=true;}return m;},
  /** Raqamli ko'rsatkich. */
  screen(w,h,o={}){const c=o.color??COL.lime,m=mesh(new T.PlaneGeometry(w,h),0xffffff,{basic:true,at:o.at,rot:o.rot,in:o.in});let last=null,cv=null,tx=null;if(!hasDom)m.material.color.setHex(0x0d1613);return {mesh:m,text(s,col=c){s=String(s);if(!hasDom||s+col===last)return;last=s+col;if(!cv){cv=canvas(Math.round(w*(o.px||150)),Math.round(h*(o.px||150)));tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;m.material.map=tx;m.material.needsUpdate=true;}const x=cv.getContext('2d'),W=cv.width,H=cv.height;x.fillStyle='#0b1411';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=2;x.strokeRect(1,1,W-2,H-2);let z=H*.68;do{x.font=`700 ${z}px ui-monospace,Consolas,Menlo,monospace`;z*=.92;}while(x.measureText(s).width>W*.92&&z>8);x.fillStyle=css(col);x.textAlign='center';x.textBaseline='middle';x.shadowColor=css(col);x.shadowBlur=H*.14;x.fillText(s,W/2,H*.54);x.shadowBlur=0;tx.needsUpdate=true;}};},
  /** Ikki nuqtani tutashtiruvchi silindr. */
  rod(r,c,o={}){const m=mesh(new T.CylinderGeometry(r,r,1,o.seg||14),c,o);return {mesh:m,set(a,b){t1.copy(V(b)).sub(V(a));const L=t1.length();m.visible=L>1e-6;if(!m.visible)return;m.position.copy(V(a)).addScaledVector(t1,.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(Y,t1.divideScalar(L));}};},
  /** Strelka: set(boshlanish, vektor, yorliq). To'q hoshiyasi uni yorug' osmon oldida ham, qorong'i xonada ham aniq ko'rsatadi. */
  arrow(c,o={}){const g=k.group(o.in),w=o.w||.055;g.visible=false;if(o.bg)g.userData.bg=true;const sh=mesh(new T.CylinderGeometry(w,w,1,16),c,{in:g,glow:.42,noShadow:true,rough:.3}),hd=mesh(new T.ConeGeometry(w*2.7,1,24),c,{in:g,glow:.42,noShadow:true,rough:.3}),lb=o.label===false?null:k.label('',c,o.size||.34,{in:o.in,bg:o.bg});if(lb)lb.sprite.visible=false;
   if(o.line!==false&&w>=.03){const dark={basic:true,noShadow:true},a=mesh(new T.CylinderGeometry(w*1.42,w*1.42,1,14),0x08110e,{...dark,in:sh}),b=mesh(new T.ConeGeometry(w*2.7*1.24,1.16,20),0x08110e,{...dark,in:hd});for(const q of [a,b]){q.material.side=T.BackSide;q.userData.bg=true;q.raycast=()=>{};}}
   if(o.top)g.traverse(m=>{if(m.material){m.material.depthTest=false;m.renderOrder=m.material.side===T.BackSide?11:12;}});
   const api={group:g,head:hd,label:lb,tip:new T.Vector3(),base:new T.Vector3(),in:o.in||root,set(at,vec,text){t1.copy(V(vec));const L=t1.length();api.base.copy(V(at));api.tip.copy(api.base).add(t1);g.visible=L>.03;if(lb)lb.sprite.visible=g.visible&&!!text;if(!g.visible)return;const h=Math.min(w*7,L*.5);sh.scale.set(1,L-h,1);sh.position.y=(L-h)/2;hd.scale.set(1,h,1);hd.position.y=L-h/2;g.position.copy(V(at));t1.divideScalar(L);g.quaternion.setFromUnitVectors(Y,t1);if(lb&&text){lb.text(text);lb.at(t2.copy(g.position).addScaledVector(t1,L).toArray());lb.sprite.userData.dir=[t1.x,t1.y,t1.z];}},hide(){g.visible=false;if(lb)lb.sprite.visible=false;}};return api;},
  /** Har doim kameraga qaragan matn. */
  label(text,c=COL.white,size=.36,o={}){
   let cv=null,tex=null,last=null;const sm=new T.SpriteMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}),s=new T.Sprite(sm);s.renderOrder=20;s.userData.label=true;s.userData.size=size;if(o.bg)s.userData.bg=true;s.raycast=()=>{};add(s,o.in);
   const api={sprite:s,at(p){s.position.set(p[0],p[1],p[2]);return api;},text(str){str=String(str);if(str===last)return api;if(!str||last==='')s.visible=!!str;last=str;s.userData.txt=str;if(!str||!hasDom)return api;
     if(!cv)cv=document.createElement('canvas');const x=cv.getContext('2d'),font=q=>'600 '+(q?31:44)+'px '+FONT;
     // "v_y" ko'rinishidagi yozuvda pastki chiziqdan keyingi qism indeks bo'lib, kichikroq va pastroqda chiziladi.
     const part=str.replace(/[ᵢₑₓₖₙₚₛₜ]/g,q=>'_'+LOW[q]).split(/_([A-Za-z0-9]+)/).map((t,i)=>{x.font=font(i%2);return {t,q:i%2,w:x.measureText(t).width};}),sum=part.reduce((n,q)=>n+q.w,0),W=Math.max(64,Math.ceil(sum)+36);
     if(!tex||cv.width<W||cv.width>W*1.6){cv.width=W;cv.height=68;if(tex)tex.dispose();tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;sm.map=tex;sm.needsUpdate=true;}
     x.clearRect(0,0,cv.width,68);x.textBaseline='middle';x.fillStyle='rgba(8,18,15,.8)';const l=(cv.width-W)/2;x.beginPath();if(x.roundRect)x.roundRect(l+1,4,W-2,60,18);else x.rect(l+1,4,W-2,60);x.fill();x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=2;x.stroke();x.fillStyle=css(c);let at=(cv.width-sum)/2;for(const q of part){x.font=font(q.q);x.fillText(q.t,at,q.q?45:35);at+=q.w;}tex.needsUpdate=true;s.scale.set(size*cv.width/68,size,1);s.userData.fill=W/cv.width;return api;}};
   if(o.at)api.at(o.at);api.text(text);return api;},
  /** Gorizontal aylana: radius o'zgarganda ham chiziq qalinligi saqlanadi. */
  circle(c,w=.014,o={}){const p=k.path(120,w,c,o);let R=-1,Y0=0;return {set(r,y=0){if(r===R&&y===Y0)return;R=r;Y0=y;p.fn(u=>[r*Math.cos(u*2*Math.PI),y,r*Math.sin(u*2*Math.PI)]);}};},
  spring(c=COL.steel,o={}){const n=o.coils||11,r=o.r||.28,pts=[];for(let i=0;i<=n*14;i++){const u=i/(n*14),a=u*n*2*Math.PI,q=Math.min(1,u*12,(1-u)*12);pts.push(new T.Vector3(Math.cos(a)*r*q,u,Math.sin(a)*r*q));}
   const base=pts.map(p=>p.clone());const g=new T.TubeGeometry(new T.CatmullRomCurve3(base),n*18,o.w||.045,7),m=mesh(g,c,{metal:.9,rough:.32,tex:null,in:o.in,bg:true});const Q=g.attributes.position,org=Q.array.slice(),cy=new Float32Array(Q.count);
   // Uzunlik o'zgarganda sim yo'g'onligi cho'zilmasligi uchun o'ram markazi alohida ko'chiriladi.
   const rs=8,seg=n*18;for(let i=0;i<=seg;i++){let s=0;for(let j=0;j<7;j++)s+=org[(i*rs+j)*3+1];for(let j=0;j<rs;j++)cy[i*rs+j]=s/7;}
   let lastL=0;return {mesh:m,set(a,b){t1.copy(V(b)).sub(V(a));const L=Math.max(t1.length(),.05);m.position.copy(V(a));m.quaternion.setFromUnitVectors(Y,t1.normalize());if(Math.abs(L-lastL)>1e-5){lastL=L;for(let i=0;i<Q.count;i++)Q.array[i*3+1]=cy[i]*L+(org[i*3+1]-cy[i]);Q.needsUpdate=true;g.computeBoundingSphere();}}};},
  /** Dinamik chiziq (n nuqtagacha). */
  line(n,c,o={}){const g=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(n*3),3);a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',a);const l=new T.Line(g,new T.LineBasicMaterial({color:c,transparent:true,opacity:o.opacity||1,toneMapped:false}));l.frustumCulled=false;l.raycast=()=>{};add(l,o.in);
   return {line:l,set(pts){const m=Math.min(n,pts.length);for(let i=0;i<m;i++){const p=pts[i];a.array[i*3]=p[0];a.array[i*3+1]=p[1];a.array[i*3+2]=p[2];}g.setDrawRange(0,m);a.needsUpdate=true;},fn(f){for(let i=0;i<n;i++){const p=f(i/(n-1),i);a.array[i*3]=p[0];a.array[i*3+1]=p[1];a.array[i*3+2]=p[2];}g.setDrawRange(0,n);a.needsUpdate=true;}};},
  /** Qalin dinamik chiziq: bo'g'inlari instanslangan silindr. */
  path(n,r,c,o={}){const im=new T.InstancedMesh(new T.CylinderGeometry(r,r,1,o.radial||8),mat(c,{glow:.5,...o}),n);im.frustumCulled=false;im.userData.bg=!!o.bg;add(im,o.in);const M=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3();
   return {mesh:im,set(pts){const m=Math.min(n,pts.length-1);im.count=Math.max(0,m);for(let i=0;i<m;i++){A.set(...pts[i]);B.set(...pts[i+1]).sub(A);const L=B.length();if(L<1e-6){M.makeScale(0,0,0);}else{A.addScaledVector(B,.5);Q.setFromUnitVectors(Y,B.divideScalar(L));S.set(1,L*1.02,1);M.compose(A,Q,S);}im.setMatrixAt(i,M);}im.instanceMatrix.needsUpdate=true;},fn(f){k_path_tmp.length=0;for(let i=0;i<=n;i++)k_path_tmp.push(f(i/n,i));this.set(k_path_tmp);}};},
  /** Instanslangan sharlar to'plami. */
  dots(n,r,c,o={}){const im=new T.InstancedMesh(o.geo||new T.SphereGeometry(r,o.seg||16,o.seg?o.seg*.7|0:11),mat(0xffffff,{rough:.35,...o,glow:0}),n);if(o.glow)im.material=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:o.opacity!==undefined,opacity:o.opacity??1});im.frustumCulled=false;im.castShadow=!o.glow&&o.opacity===undefined;im.userData.bg=!!o.bg;add(im,o.in);const M=new T.Matrix4(),C=new T.Color();for(let i=0;i<n;i++)im.setColorAt(i,C.setHex(c));
   return {mesh:im,n,at(i,x,y,z,s=1){M.makeScale(s,s,s);M.setPosition(x,y,z);im.setMatrixAt(i,M);im.instanceMatrix.needsUpdate=true;},hide(i){M.makeScale(0,0,0);im.setMatrixAt(i,M);im.instanceMatrix.needsUpdate=true;},color(i,c2){im.setColorAt(i,C.setHex(c2));im.instanceColor.needsUpdate=true;},count(m){im.count=m;}};},
  /** Balandligi f(x,z) bilan berilgan sirt. */
  surface(w,d,nx,nz,c,o={}){const g=new T.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);const Q=g.attributes.position;Q.setUsage(T.DynamicDrawUsage);const colors=o.colors?new T.BufferAttribute(new Float32Array(Q.count*3),3):null,C=new T.Color();if(colors)g.setAttribute('color',colors);const m=mesh(g,colors?0xffffff:c,{double:true,rough:.3,...o});if(colors)m.material.vertexColors=true;m.frustumCulled=false;
   return {mesh:m,fn(f,cf){for(let i=0;i<Q.count;i++){const x=Q.array[i*3],z=Q.array[i*3+2],y=f(x,z);Q.array[i*3+1]=y;if(colors&&cf){C.setHex(cf(y,x,z));colors.array[i*3]=C.r;colors.array[i*3+1]=C.g;colors.array[i*3+2]=C.b;}}Q.needsUpdate=true;if(colors)colors.needsUpdate=true;g.computeVertexNormals();}};},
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
  /** Vertikal ustun-indikator (energiya va h.k.): shisha naycha ichidagi suyuqlik. */
  bar(name,c,at,H=3){const g=k.group(null,at),f=mesh(new T.CylinderGeometry(.2,.2,1,28),c,{in:g,glow:.3});mesh(new T.CylinderGeometry(.27,.27,H,28,1,true),COL.glass,{in:g,opacity:.14,double:true,at:[0,H/2,0]});k.cyl(.36,.4,.14,0x39464d,{in:g,at:[0,.02,0],metal:.6});k.cyl(.3,.3,.07,0x39464d,{in:g,at:[0,H,0],metal:.6});const l=k.label(name,c,.36,{in:g,at:[0,H+.35,0]});return {group:g,label:l,set(u){u=clamp(u,0,1);f.visible=u>.002;f.scale.y=Math.max(u,.002)*H;f.position.y=u*H/2;}};},
  /** Yer sathi: ko'rinishini muhit (world) beradi, sahna faqat balandligini aytadi. */
  ground(o={}){view.floor=o.y??0;if(!view.world){if(o.c===0x7fb9cf)view.world=['field',{snow:true}];else if(o.c===0x24452f)view.world=['field',{}];}return {position:{},visible:true};},
  glassBox(w,h,d,at,parent){const g=k.group(parent,at),t=.05;for(const s of [-1,1]){mesh(new T.BoxGeometry(w,h,t),COL.glass,{in:g,opacity:.1,order:5,at:[0,0,s*d/2]});mesh(new T.BoxGeometry(t,h,d),COL.glass,{in:g,opacity:.1,order:5,at:[s*w/2,0,0]});}mesh(new T.BoxGeometry(w,t,d),COL.glass,{in:g,opacity:.14,order:5,at:[0,-h/2,0]});const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:0xe6f7ff,transparent:true,opacity:.6}));e.raycast=()=>{};g.add(e);return g;},
  liquid(w,h,d,c,o={}){const m=mesh(new T.BoxGeometry(w,h,d),c,{opacity:.46,rough:.08,order:3,...o});glassy(m.material,.25);return m;},
  glassy,
  /** Laboratoriya shtativi: tayanch, sterjen, qisqich. top — osma nuqta balandligi. */
  stand(h=4.4,o={}){const g=k.group(o.in,o.at||[0,0,0]);k.box(3,.2,2,0x3c4a52,{in:g,at:[0,.1,-.6],r:.07,rough:.5,tex:'iron'});for(const x of [-1.25,1.25])for(const z of [-1.35,.15])k.cyl(.12,.14,.06,0x15191b,{in:g,at:[x,.0,z]});k.cyl(.16,.2,.24,0x59686f,{in:g,at:[0,.3,-1.2],metal:.7});k.cyl(.07,.07,h+.25,COL.steel,{in:g,at:[0,h/2+.12,-1.2],metal:.9,rough:.4});k.sphere(.085,COL.steel,{in:g,at:[0,h+.25,-1.2],metal:.9});k.box(.3,.32,.3,0x2f3b41,{in:g,at:[0,h,-1.2],metal:.6});k.cyl(.05,.05,.34,0x8d2f2a,{in:g,at:[.26,h,-1.2],rot:[0,0,Math.PI/2]});k.cyl(.055,.055,1.5,COL.steel,{in:g,at:[0,h,-.52],rot:[Math.PI/2,0,0],metal:.9,rough:.4});k.cyl(.1,.1,.16,0x2f3b41,{in:g,at:[0,h,.05],rot:[Math.PI/2,0,0],metal:.6});return g;},
  /** Kancha va halqali mis tarozi toshi; r=1 da balandligi 1. */
  weight(o={}){const g=k.group(o.in,o.at),c=o.c??0xd9a441;k.turned([[0,1],[.2,1],[.24,.97],[.24,.86],[.3,.84],[.92,.8],[1,.74],[1,.06],[.95,0],[0,0]],c,{in:g,metal:.9,rough:.42});k.torus(.14,.045,c,{in:g,at:[0,1.12,0],metal:.9});if(o.text){const d=k.decal(1.1,.42,160,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#4a3108';x.font=`700 ${h*.7}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(o.text,w/2,h/2);},{in:g,at:[0,.42,1.01],clear:true});d.material.transparent=true;}return g;},
  /** Avtomobil; oldi +x tomonda, uzunligi ~2.1. */
  car(c,s=1,parent){const g=k.group(parent),w=[],S=(pts)=>{const q=new T.Shape();q.moveTo(...pts[0]);for(const p of pts.slice(1))p.length===4?q.quadraticCurveTo(...p):q.lineTo(...p);return q;};
   const body=new T.Shape();body.moveTo(-1.02,.2);body.lineTo(-.87,.2);body.absarc(-.62,.22,.27,Math.PI,0,true);body.lineTo(.35,.2);body.absarc(.62,.22,.27,Math.PI,0,true);body.lineTo(1.03,.2);body.quadraticCurveTo(1.1,.3,1.06,.42);body.quadraticCurveTo(.98,.53,.56,.58);body.lineTo(-.82,.61);body.quadraticCurveTo(-1.08,.6,-1.08,.42);body.quadraticCurveTo(-1.08,.24,-1.02,.2);
   k.extrude(body,.92,c,{in:g,bevel:.045,paint:true});
   k.extrude(S([[-.86,.58],[-.72,.9,-.4,.93],[.02,.94],[.24,.92,.62,.58]]),.78,0x101a20,{in:g,bevel:.05,metal:.4,rough:.08,tex:null});
   k.extrude(S([[-.6,.88],[-.5,.965,-.3,.965],[.04,.965],[.16,.96,.22,.88]]),.74,c,{in:g,bevel:.035,paint:true});
   for(const z of [-.4,.4])k.box(.05,.34,.035,c,{in:g,at:[-.14,.76,z],r:.01});
   k.box(.08,.12,.9,0x1b2327,{in:g,at:[1.06,.25,0]});k.box(.08,.12,.9,0x1b2327,{in:g,at:[-1.05,.25,0]});for(const z of [-.33,.33]){k.box(.06,.09,.2,0xfff6d8,{in:g,at:[1.045,.44,z],glow:.85});k.box(.05,.1,.2,0xff3b30,{in:g,at:[-1.085,.46,z],glow:.55});k.box(.1,.07,.05,c,{in:g,at:[.36,.66,z*1.52]});}
   k.decal(.34,.09,300,(x,W,H)=>{x.fillStyle='#f6f6f2';x.fillRect(0,0,W,H);x.fillStyle='#16202a';x.font=`700 ${H*.8}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('01 F 123 AA',W/2,H*.54);},{in:g,at:[1.115,.3,0],rot:[0,Math.PI/2,0]});
   for(const x of [-.62,.62])for(const z of [-.42,.42]){const q=k.group(g,[x,.23,z]);k.turned([[0,.09],[.17,.09],[.215,.085],[.235,.05],[.235,-.05],[.215,-.085],[.17,-.09],[0,-.09]],0x15181a,{in:q,rot:[Math.PI/2,0,0],rough:.85,seg:28});k.cyl(.145,.145,.19,0xc9d2d6,{in:q,rot:[Math.PI/2,0,0],metal:.9,seg:24});for(let i=0;i<5;i++)k.box(.03,.13,.2,0x2a3237,{in:q,rot:[0,0,i*Math.PI*.4],at:[-Math.sin(i*Math.PI*.4)*.085,Math.cos(i*Math.PI*.4)*.085,0]});w.push(q);}
   g.scale.setScalar(s);return {group:g,roll:a=>w.forEach(q=>q.rotation.z=-a)};},
  /** Odam; +x tomonga qaraydi. arms — yelkadan aylanadigan qo'llar. */
  person(c,parent,o={}){const g=k.group(parent),cap=(r,h,col,at,rot,p=g)=>mesh(new T.CapsuleGeometry(r,h,8,18),col,{in:p,at,rot,rough:.8}),skin=0xe9b48e,pants=o.pants??0x2c3f5c;
   k.sphere(.145,skin,{in:g,at:[.01,1.56,0],rough:.6}).scale.set(1,1.12,.92);const hair=mesh(new T.SphereGeometry(.158,28,18,0,Math.PI*2,0,Math.PI*.56),o.hair??0x2a1c14,{in:g,at:[-.012,1.575,0],rot:[0,0,.34],rough:.9});hair.scale.set(1,1.12,.95);k.sphere(.028,skin,{in:g,at:[.155,1.55,0],seg:12});for(const z of [-.05,.05]){k.sphere(.017,0x1c1410,{in:g,at:[.138,1.585,z],seg:10,noShadow:true});k.sphere(.03,skin,{in:g,at:[0,1.55,z*3],seg:10});}k.box(.012,.012,.06,0xa85a4a,{in:g,at:[.148,1.49,0],noShadow:true});
   k.cyl(.055,.065,.14,skin,{in:g,at:[0,1.4,0]});const tr=cap(.155,.34,c,[0,1.12,0]);tr.scale.set(.86,1,1.12);cap(.135,.1,pants,[0,.86,0]).scale.set(.95,1,1.1);
   for(const z of [-.085,.085]){cap(.078,.3,pants,[0,.62,z]);cap(.062,.3,pants,[0,.26,z]);const sh=k.box(.26,.08,.1,0x1a1d20,{in:g,at:[.045,.045,z],r:.03});sh.castShadow=true;}
   const arms=[-1,1].map(s=>{const a=k.group(g,[0,1.3,s*.2]);cap(.055,.2,c,[0,-.14,0],null,a);cap(.045,.2,c,[.015,-.37,0],[0,0,.12],a);k.sphere(.05,skin,{in:a,at:[.035,-.54,0],seg:16});return a;});return {group:g,arms};},
  /** Zarrachalar bulutchasi: uchqun, chang, sachratqi. Faqat tajriba ketayotganda chiqadi. */
  puff(at,o={}){if(!k.live)return;if(!pool)pool=makePool();for(let i=0;i<(o.n||14);i++)pool.add(at,o);},
  /** Ovoz: faqat jonli kadrda. */
  say(name,o){if(k.live&&globalThis.PhysicsSound)globalThis.PhysicsSound.play(name,o);},
  /** Davomli ovoz (dvigatel, shamol, suv): tajriba ketayotgan paytda eshitiladi. */
  hum(id,o){if(k.live&&k.live.playing&&globalThis.PhysicsSound&&o.g>.004)globalThis.PhysicsSound.hum(id,o);},
  /** Taxtacha yozuv: ustun ustidagi ikki tomonlama lavha. */
  sign(text,o={}){const g=k.group(o.in,o.at),w=o.w||.9,h=o.h||.42,y=o.y??1.1;k.cyl(.03,.03,y,0x8b979c,{in:g,at:[0,y/2,0],metal:.7});const b=k.box(w,h,.05,o.c??0xf4f6f2,{in:g,at:[0,y+h/2-.05,0],r:.02});for(const s of [1,-1])k.decal(w-.06,h-.06,160,(x,W,H)=>{x.fillStyle=css(o.c??0xf4f6f2);x.fillRect(0,0,W,H);x.fillStyle=css(o.color??0x1c2b2a);let z=H*.72;do{x.font=`700 ${z}px ${FONT}`;z*=.93;}while(x.measureText(text).width>W*.92&&z>8);x.textAlign='center';x.textBaseline='middle';x.fillText(text,W/2,H*.54);},{in:g,at:[0,y+h/2-.05,.028*s],rot:[0,s>0?0:PI2/2,0]});g.userData.bg=true;return {group:g,board:b};},
  /** Sayyora globusi: haqiqiy sirt naqshi bilan. name — PhysicsTextures dagi nom; o.air — atmosfera shu'lasi rangi. */
  planet(r,name,o={}){const g=k.group(o.in,o.at),t=X&&X.get(name),sun=name==='sun',m=k.sphere(r,t?0xffffff:o.c??0x7f9fb6,{in:g,seg:o.seg||56,rough:name==='earth'?.62:.95,basic:sun,...(o.noShadow?{noShadow:true}:{})});if(t){m.material.map=t.map;if(t.normalMap&&!sun){m.material.normalMap=t.normalMap;m.material.normalScale=new T.Vector2(1.2,1.2);}m.material.needsUpdate=true;}if(o.air){const a=mesh(new T.SphereGeometry(r*1.06,40,28),o.air,{in:g,opacity:.01,noShadow:true,order:4});a.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float av=abs(dot(normalize(normal),normalize(vViewPosition)));diffuseColor.a=smoothstep(0.,.35,av)*pow(1.-av,2.2)*1.6;outgoingLight=diffuseColor.rgb*(.25+length(outgoingLight)*.9);\n#include <opaque_fragment>');};a.material.customProgramCacheKey=()=>'air';a.userData.bg=true;a.raycast=()=>{};}return {group:g,ball:m};},
  /** Tayyor tanlovlar javoni: bosilgan narsa parametr qiymatini beradi. items = [[qiymat, yozuv, chizuvchi(guruh)], …] */
  rack(key,at,items,o={}){const g=k.group(o.in,at),n=items.length,gap=o.gap||1.15,s=o.s||1;g.scale.setScalar(s);g.rotation.y=o.turn||0;k.box(n*gap+.2,.14,o.d||1.1,o.c??0x34434b,{in:g,at:[0,.07,0],r:.04});const rg=k.box(gap-.08,.03,(o.d||1.1)-.1,COL.lime,{in:g,glow:.8,noShadow:true}),L=items.map(([v,t,make],i)=>{const x=(i-(n-1)/2)*gap,c=k.group(g,[x,.16,-.06]);make(c);k.decal(gap-.04,.34,170,(q,W,H)=>{q.fillStyle='#eef3ec';q.fillRect(0,0,W,H);q.fillStyle='#1c2b2a';let z=H*.74;do{q.font=`700 ${z}px ${FONT}`;z*=.95;}while(q.measureText(t).width>W*.93&&z>8);q.textAlign='center';q.textBaseline='middle';q.fillText(t,W/2,H*.54);},{in:g,at:[x,.13,(o.d||1.1)/2+.13],rot:[-.85,0,0]});const p=P[key];k.tap(c,typeof v==='object'?v:{[key]:v},{say:t+(typeof v==='object'||o.quiet?'':': '+String(p?p.label:key).replace(/ [^ ]{1,3}$/,'').toLowerCase()+' '+fmt(v).replace('.',',')+(p&&p.unit?' '+p.unit:''))});return {c,v,x};});autos.push(f=>{let b=null;for(const q of L){const on=typeof q.v==='object'?Object.keys(q.v).every(i=>Math.abs(q.v[i]-f.p[i])<1e-6*Math.max(1,Math.abs(q.v[i]))):Math.abs(q.v-f.p[key])<=(o.tol??1e-6)*Math.max(1,Math.abs(q.v));if(on)b=q;}rg.visible=!!b;if(b)rg.position.set(b.x,.142,0);});return g;},
  /** Yer yoki stol ustidagi uzun yo'lak: naqshi scroll(x) bilan oqadi. */
  lane(name,w,len,o={}){const t=X&&X.get(name),m=k.mesh(new T.PlaneGeometry(len,w),o.c??0xffffff,{rot:[-PI2/4,0,0],at:o.at||[0,.02,0],in:o.in,noShadow:true,rough:o.rough??.9,bg:true}),u=o.tile||3;m.receiveShadow=true;const M=[];if(t){for(const q of ['map','normalMap'])if(t[q]){const z=t[q].clone();z.wrapS=z.wrapT=T.RepeatWrapping;z.repeat.set(len/u,w/u);z.needsUpdate=true;m.material[q]=z;M.push(z);}m.material.needsUpdate=true;}return {mesh:m,scroll(x){for(const z of M)z.offset.x=(x/u)%1;}};},
  /** Tortishish tezlanishini tanlash: to'rtta globusdan birini bosish kifoya. */
  worlds(key,at,o={}){const g=k.group(o.in,at),L=[['moon','Oy',1.6],['mars','Mars',3.7],['earth','Yer',9.8],['jupiter','Yupiter',24.8]],s=o.s||1;g.scale.setScalar(s);g.rotation.y=o.turn||0;k.box(5,.16,1.1,0x34434b,{in:g,at:[0,.08,0],r:.05});const rg=k.torus(.42,.035,COL.lime,{in:g,rot:[PI2/4,0,0],glow:.7});const P2=L.map(([n,t,v],i)=>{const x=(i-1.5)*1.22,b=k.planet(.36,n,{in:g,at:[x,.72,0]});k.cyl(.05,.12,.24,COL.steel,{in:g,at:[x,.27,0],metal:.8});k.decal(1.18,.34,170,(c,W,H)=>{c.fillStyle='#eef3ec';c.fillRect(0,0,W,H);c.fillStyle='#1c2b2a';c.textAlign='center';c.textBaseline='middle';const q=t+' '+String(v).replace('.',',');let z=H*.74;do{c.font=`700 ${z}px ${FONT}`;z*=.95;}while(c.measureText(q).width>W*.93);c.fillText(q,W/2,H*.54);},{in:g,at:[x,.14,.68],rot:[-.85,0,0]});k.tap(b.ball,{[key]:v},{say:t+': g = '+String(v).replace('.',',')+' m/s²'});return {b,v,x};});autos.push(f=>{let best=null;for(const q of P2){q.b.ball.rotation.y=f.vt*.25;if(Math.abs(q.v-f.p[key])<.3)best=q;}rg.visible=!!best;if(best)rg.position.set(best.x,.72,0);});return g;},
  /** Bayroqcha: tepasidagi mato shabadada hilpiraydi. */
  flag(at,c=COL.red,o={}){const g=k.group(o.in,at),h=o.h||1.8,w=o.w||.95;k.cyl(.035,.04,h,0xe8ecea,{in:g,at:[0,h/2,0],metal:.5});k.sphere(.06,COL.gold,{in:g,at:[0,h+.03,0],metal:.8});const f=k.surface(w,.55,14,4,c,{in:g,rough:.8,noShadow:false});f.mesh.rotation.x=PI2/4;f.mesh.position.set(w/2+.03,h-.32,0);autos.push(q=>f.fn((x)=>.07*Math.sin(x*6-q.vt*5)*(x+w/2)/w));return g;},
  /** Ko'rsatkichli asbob (ampermetr, voltmetr, dinamometr): set(0–1, yozuv). */
  meter(o={}){const w=o.w||1.7,h=o.h||1.45,g=k.group(o.in,o.at),b=k.group(g,[0,h/2+.05,0]);g.rotation.y=o.turn||0;b.rotation.x=o.tilt??-.2;k.box(w,h,.6,o.c??0x23302f,{in:b,r:.08,rough:.45});k.decal(w-.18,h*.62,170,(x,W,H)=>{x.fillStyle='#f7f6ee';x.fillRect(0,0,W,H);const cx=W/2,cy=H*1.05,R=H*.82;x.strokeStyle='#1f2b2a';x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,-PI2/2+.55,-.55);x.stroke();for(let i=0;i<=20;i++){const a=-PI2/2+.55+i/20*(PI2/2-1.1),l=i%5?.07:.14;x.lineWidth=i%5?2:4;x.beginPath();x.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);x.lineTo(cx+Math.cos(a)*(R-l*H),cy+Math.sin(a)*(R-l*H));x.stroke();}x.fillStyle='#1f2b2a';x.font=`700 ${H*.3}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(o.name||'A',cx,H*.68);},{in:b,at:[0,h*.13,.305]});
   const nd=k.group(b,[0,h*.13-h*.31-h*.03,.33]);k.box(.025,h*.5,.012,0xd3362e,{in:nd,at:[0,h*.25,0],noShadow:true});k.cyl(.07,.07,.05,0x15191b,{in:nd,rot:[PI2/4,0,0]});const sc=k.screen(w-.4,h*.2,{in:b,at:[0,-h*.33,.306],color:o.color});return {group:g,body:b,set(u,text){nd.rotation.z=(PI2/2-1.1)/2*(1-2*clamp(u,-.06,1.06));if(text!==undefined)sc.text(text);}};},
  /** Alanga yoki reaktiv oqim: set(kuch 0–1). Uchi +y ga qaragan, titrashi vaqtga bog'liq. */
  flame(o={}){const g=k.group(o.in,o.at);if(o.rot)g.rotation.set(...o.rot);const r=o.r||.16,h=o.h||1,L=[[r,1,o.c??0xff7a1f,.5],[r*.66,.72,o.c2??0xffc04a,.6],[r*.36,.45,o.c3??0xfff4cf,.85]].map(([a,b,c,q])=>k.turned([[.001,h*b],[a*.4,h*b*.75],[a*.82,h*b*.42],[a,h*b*.2],[a*.7,h*b*.04],[0,0]],c,{in:g,basic:true,add:true,opacity:q,seg:20,bg:true})),hl=k.halo(r*5,o.glow??0xff9a3c,{in:g,at:[0,h*.3,0],opacity:.6});return {group:g,set(u){g.visible=u>.01;if(!g.visible)return;const t=k.now?k.now.vt:0;L.forEach((m,i)=>{const w=1+.09*Math.sin(t*(23+i*7)+i)+.06*Math.sin(t*41+i*2);m.scale.set(.6+.4*u,u*w,.6+.4*u);});hl.set(.5+.35*u+.1*Math.sin(t*29));hl.sprite.scale.setScalar(r*10*(.5+.5*u));}};},
  /** Shart yolg'ondan rostga o'tgan jonli kadrda bir marta ishlaydi (zarba, tushish, chaqnash). */
  when(id,cond,fn){const was=edges[id];if(!k.live){return;}edges[id]=!!cond;if(cond&&was===false&&k.live.playing)fn();},
  /** Uzluksiz burchak yoki faza: parametr o'zgarganda, davr qaytadan boshlanganda yoki jism qo'l bilan aylantirilganda sakramaydi. */
  flow(id,x){const q=flows[id]||(flows[id]={o:0,y:x,p:null,t:0,f:null});if(k.twist&&k.twist.id===id){if(q.f===null)q.f=q.y;return q.y=q.f+k.twist.v;}if(q.f!==null){q.o=q.y-x;q.f=null;q.p=k.now.p;q.t=k.now.t;return q.y;}if(!k.live)return x+q.o;if(q.p&&(q.p!==k.now.p||q.t>k.now.t+k.now.T*.5))q.o=q.y-x;q.p=k.now.p;q.t=k.now.t;return q.y=x+q.o;},
  /** Sahna masshtabi: qo'l bilan ushlab turilganda qotib turadi, qo'yib yuborilgach yangi qiymatga silliq o'tadi. */
  keep(id,x){const q=keeps[id]||(keeps[id]={x,y:x});if(k.held)return q.y;if(!k.live){return q.x=q.y=x;}if(!k.easing){q.y=x;return x;}q.y+=(x-q.y)*(1-Math.exp(-k.live.dt*9));if(Math.abs(x-q.y)<1e-3*Math.abs(x)){q.y=x;}else k.unrest=true;return q.y;},
  /** Qo'l bilan ushlanadigan joy. what — jism, guruh, strelka yoki ular ro'yxati; keys — u o'zgartiradigan parametr(lar).
      o: say — nima qilish kerakligi, at — ushlash nuqtasi (jism ichida yoki funksiya), go — qo'yib yuborilganda tajriba boshlansin, zero — t = 0 ga qaytsin, gain — jism siljimasa ham surish parametrni o'zgartiradi. */
  grab(what,keys,o={}){const list=[].concat(what),a=list[0],api=a&&a.head&&a.tip?a:null,obj=api?api.head:a.isObject3D?a:a.group||a.mesh;const g={objs:list.map(q=>q.isObject3D?q:q.group||q.mesh),obj,arrow:api,keys:[].concat(keys),...o};if(api&&api.label)api.label.sprite.userData.gap=17;grabs.push(g);return g;},
  /** Bosiladigan jism: tugma, kalit, pilta. */
  tap(obj,act,o={}){taps.push({objs:[].concat(obj).map(q=>q.isObject3D?q:q.group||q.mesh),act,...o});},
  /** Asbob: burama, ko'rsatkich va nomi bilan. Burama qo'l bilan buriladi. */
  dial(o){const p=P[o.key]||{min:0,max:1,step:.1,label:o.key,unit:''},w=o.w||2.3,h=o.h||1.5,g=k.group(o.in,o.at),b=k.group(g,[0,h/2+.08,0]),c=o.c??0x34434b;g.rotation.y=o.turn||0;b.rotation.x=o.tilt??-.28;k.box(w,h,.75,c,{in:b,r:.09,rough:.55});k.box(w-.12,h-.12,.05,o.face??0xdfe5e2,{in:b,at:[0,0,.375],r:.02,rough:.6,noShadow:true});for(const x of [-1,1])k.cyl(.09,.11,.1,0x15191b,{in:g,at:[x*(w/2-.25),.05,.25]});
   const R=o.r||h*.25,ky=-h*.13,kx=w/2-R-.27,A=-2.35,title=String(o.title||p.label).replace(/[₀-₉]/g,q=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(q));k.decal(w-.16,h-.16,190,(x,W,H)=>{const z=H/(h-.16),cx=(kx+w/2-.08)*z,cy=H/2-ky*z;x.clearRect(0,0,W,H);x.strokeStyle=x.fillStyle='#22302f';for(let i=0;i<=20;i++){const a=A+i/20*4.7,l=i%5?.06:.11;x.lineWidth=i%5?2:4;x.beginPath();x.moveTo(cx+Math.sin(a)*(R+.05)*z,cy-Math.cos(a)*(R+.05)*z);x.lineTo(cx+Math.sin(a)*(R+.05+l)*z,cy-Math.cos(a)*(R+.05+l)*z);x.stroke();}let q=.25*z;do{x.font=`700 ${q}px ${FONT}`;q*=.95;}while(x.measureText(title).width>W*.95&&q>8);x.textAlign='center';x.textBaseline='middle';x.fillText(title,W/2,.15*z);},{in:b,at:[0,0,.402],clear:true});
   const sc=k.screen(w-2*R-.72,h*.36,{in:b,at:[-(R+.21),ky,.405],color:o.color}),kn=k.group(b,[kx,ky,.4]);k.turned([[0,.26],[R*.72,.26],[R*.8,.22],[R*.84,.05],[R,0],[0,0]],o.knob??0x1b2226,{in:kn,rot:[Math.PI/2,0,0],rough:.5});for(let i=0;i<14;i++){const a=i/14*2*Math.PI;k.box(.03,.03,.18,0x2c363b,{in:kn,at:[Math.sin(a)*R*.82,Math.cos(a)*R*.82,.12],noShadow:true});}k.box(R*.13,R*.62,.03,COL.lime,{in:kn,at:[0,R*.42,.265],glow:.7});
   const logs=p.min>0&&p.max/p.min>=60,U=v=>logs?Math.log(v/p.min)/Math.log(p.max/p.min):(v-p.min)/((p.max-p.min)||1);autos.push(f=>{const v=f.p[o.key];kn.rotation.z=-(A+4.7*clamp(U(v),0,1));sc.text((o.show?o.show(v):fmt(v))+(p.unit?' '+p.unit:''));});
   k.grab(kn,o.key,{at:[0,R*.8,.3],say:o.say||'buramani burang: '+title[0].toLowerCase()+title.slice(1),turn:true,log:logs,...o.grab});return {group:g,body:b,knob:kn};},
  /** Relsdagi surgich: a va b nuqtalar orasida yuradi. */
  slider(o){const p=P[o.key]||{min:0,max:1},a=V(o.from),b=V(o.to),g=k.group(o.in),r=k.rod(o.r||.05,COL.steel,{in:g,metal:.9});r.set(a,b);for(const e of [a,b])k.sphere((o.r||.05)*1.7,0x2f3b41,{in:g,at:e.toArray()});const h=k.group(g);k.box(.34,.42,.34,o.c??accent,{in:h,r:.07,rough:.35});k.box(.36,.05,.36,0x1b2226,{in:h,at:[0,0,0]});const logs=p.min>0&&p.max/p.min>=60,U=v=>logs?Math.log(v/p.min)/Math.log(p.max/p.min):(v-p.min)/((p.max-p.min)||1);autos.push(f=>{h.position.copy(a).lerp(b,clamp(U(f.p[o.key]),0,1));});k.grab(h,o.key,{say:o.say||p.label,log:logs,...o.grab});return {group:g,handle:h};},
  gridPlane:null,
  /** Jonli kadr oralig'ida zarrachalarni yuritadi; hali harakat bo'lsa true. */
  tick(dt){return pool?pool.step(dt):false;},
  dispose(){root.traverse(o=>{if(o.geometry)o.geometry.dispose();for(const m of o.material?[].concat(o.material):[]){if(m.map&&m.map.isCanvasTexture&&!(X&&X.owns&&X.owns(m.map)))m.map.dispose();m.dispose();}if(o.isInstancedMesh)o.dispose();});}
 };
 const k_path_tmp=[],edges={},flows={},keeps={};let pool=null;k.reset=()=>{for(const q of [edges,flows])for(const i in q)delete q[i];};
 function makePool(){const n=260,pos=new Float32Array(n*3),col=new Float32Array(n*4),siz=new Float32Array(n),L=Array.from({length:n},()=>({life:0})),b=new T.BufferGeometry(),a1=new T.BufferAttribute(pos,3),a2=new T.BufferAttribute(col,4),a3=new T.BufferAttribute(siz,1);b.setAttribute('position',a1);b.setAttribute('tint',a2);b.setAttribute('size',a3);
  const m=new T.Points(b,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:600}},vertexShader:'attribute vec4 tint;attribute float size;varying vec4 c;uniform float h;void main(){c=tint;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=size*h/max(-p.z,.1);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec4 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=c.a*(1.-r)*(1.-r*.4);gl_FragColor=vec4(c.rgb,a);\n#include <colorspace_fragment>\n}'}));m.frustumCulled=false;m.renderOrder=7;m.userData.bg=true;m.raycast=()=>{};root.add(m);const C=new T.Color();let at=0;
  return {points:m,add(p,o){const q=L[at],i=at;at=(at+1)%n;const v=o.speed??2,a=Math.random()*2*Math.PI,z=Math.random()*2-1,r=Math.sqrt(1-z*z),d=o.dir||[0,0,0],s=v*(.35+.65*Math.random());q.p=[p[0],p[1],p[2]];q.v=[Math.cos(a)*r*s+d[0]*v,Math.abs(z)*s*(o.flat?.2:1)+d[1]*v,Math.sin(a)*r*s+d[2]*v];q.g=o.g??6;q.life=q.max=(o.life??.8)*(.6+.6*Math.random());q.s=(o.size??.09)*(.6+.8*Math.random());q.grow=o.grow||0;q.drag=o.drag??.5;C.setHex(o.colors?o.colors[Math.random()*o.colors.length|0]:o.color??0xffe2a0);col[i*4]=C.r*(o.boost||1);col[i*4+1]=C.g*(o.boost||1);col[i*4+2]=C.b*(o.boost||1);q.a=o.alpha??.95;q.floor=o.floor;},
   step(dt){let on=false;for(let i=0;i<n;i++){const q=L[i];if(q.life<=0){siz[i]=0;continue;}on=true;q.life-=dt;const f=Math.exp(-q.drag*dt);q.v[1]-=q.g*dt;for(let j=0;j<3;j++){q.v[j]*=f;q.p[j]+=q.v[j]*dt;pos[i*3+j]=q.p[j];}if(q.floor!==undefined&&q.p[1]<q.floor){q.p[1]=q.floor;q.v[1]*=-.35;}const u=Math.max(0,q.life/q.max);col[i*4+3]=q.a*Math.min(1,u*2.2);siz[i]=q.life>0?q.s*(1+q.grow*(1-u)):0;}a1.needsUpdate=a2.needsUpdate=a3.needsUpdate=true;return on;}};}
 return k;
}
const builders={};
globalThis.PhysicsScenes={
 kinds:new Set(),builders,createKit,fmt,
 /** Bir nechta sahna faylida ishlatiladigan tayyor qismlar (batareya, sayyora, linza va h.k.). */
 parts:{},
 add(kind,build){if(builders[kind])throw Error('Takroriy sahna: '+kind);builders[kind]=build;this.kinds.add(kind);},
 /** Sahna yaratadi: {root, view, kit, update(…), dispose()}. frame = {p,s,t,T,vt,ev(t),live}; live — ekranda ko'rinadigan kadr: {dt, playing}. */
 create(model,accent=0xb7f76b,params){const build=builders[model.kind];if(!build)throw Error('Sahna topilmadi: '+model.kind);const k=createKit(accent,model,params),update=build(k,model);return {root:k.root,view:k.view,kit:k,dispose:k.dispose,
  update(p,result,t,vt=t,live=null){const f={p,s:result.scene,m:result.metrics,t,T:model.duration(p),vt,live,ev:u=>model.evaluate(p,u).scene};k.live=live;k.now=f;k.unrest=false;if(live&&t<=0&&k.lastT>0)k.reset();if(live)k.lastT=t;update(f);for(const a of k.autos)a(f);k.live=null;return k.unrest;}};}
};
})();
