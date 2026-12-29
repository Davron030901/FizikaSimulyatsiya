/* Matematika sahnalarining umumiy qismlari: koordinatalar qutisi, sirtlar, ko'pyoqlar. Matematikadagi z o'qi sahnada tik yuqoriga qaraydi. */
(function(S){'use strict';
const {PI,sin,cos,sqrt,abs,max,min,hypot,floor,ceil,round}=Math,C=globalThis.MathCore;
const X3=[0xff6b5e,0x7ef29a,0x6cb6ff];
/** (x, y, z) → sahna nuqtasi. */
const V=p=>[p[0],p[2],-p[1]];
/** 0–1 → rang: chuqur ko'kdan sariq-qizilgacha, xaritadagidek. */
const STOPS=[[43,76,168],[38,140,190],[64,184,140],[170,210,84],[250,196,72],[240,104,70]];
const ramp=u=>{u=min(.9999,max(0,u||0))*5;const i=floor(u),a=STOPS[i],b=STOPS[i+1];return a.reduce((n,x,j)=>n<<8|round(x+(b[j]-x)*(u-i)),0);};
/** Burchak (radian) → rang aylanasi. */
const wheel=a=>{const h=((a/(2*PI))%1+1)%1*6,f=q=>{const x=(q+h)%6;return round(255*(.22+.75*max(0,min(1,min(x,4-x)))));};return f(5)<<16|f(3)<<8|f(1);};
const mixc=(a,b,t)=>{t=min(1,max(0,t));let n=0;for(const s of [16,8,0]){const p=a>>s&255,q=b>>s&255;n|=round(p+(q-p)*t)<<s;}return n;};

/** Parametrik sirt: to'r chiziqlari va kesib turish videokartada hisoblanadi, shuning uchun yaqindan ham silliq.
    set(kalit, (u, v) => sahna nuqtasi, (nuqta, u, v) => rang). lines — to'r chiziqlari soni, clip — balandlik chegaralari, contour — qatlam chiziqlari qadami. */
function surf(k,nu,nv,o={}){
 const T=k.T,n=(nu+1)*(nv+1),g=new T.BufferGeometry(),P=new Float32Array(n*3),Q=new Float32Array(n*3),U=new Float32Array(n*2),I=[];
 for(let j=0,i=0;j<=nv;j++)for(let q=0;q<=nu;q++,i++){U[i*2]=q/nu;U[i*2+1]=j/nv;if(q<nu&&j<nv)I.push(i,i+1,i+nu+1,i+1,i+nu+2,i+nu+1);}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(Q,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);
 const m=k.mesh(g,0xffffff,{double:true,rough:.42,tex:null,...o}),W={uN:{value:new T.Vector2(...(o.lines||[0,0]))},uClip:{value:new T.Vector2(...(o.clip||[-1e6,1e6]))},uCon:{value:new T.Vector2(o.contour||0,0)},uInk:{value:o.ink??.5}},c=new T.Color();
 m.material.vertexColors=true;m.frustumCulled=false;if(o.clip)m.castShadow=false;
 m.material.onBeforeCompile=s=>{Object.assign(s.uniforms,W);s.vertexShader='varying vec3 vGr;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGr=vec3(uv,position.y);');
  s.fragmentShader='varying vec3 vGr;uniform vec2 uN,uClip,uCon;uniform float uInk;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(vGr.z<uClip.x-1e-3||vGr.z>uClip.y+1e-3)discard;
vec2 gq=vGr.xy*uN,gw=max(fwidth(gq),vec2(1e-5)),gl=abs(fract(gq-.5)-.5)/gw;float ln=0.;if(uN.x>0.)ln=max(ln,1.-smoothstep(.4,1.3,gl.x));if(uN.y>0.)ln=max(ln,1.-smoothstep(.4,1.3,gl.y));ln*=1.-smoothstep(.25,.6,max(gw.x*step(.5,uN.x),gw.y*step(.5,uN.y)));
if(uCon.x>0.){float ch=(vGr.z-uCon.y)/uCon.x,cw=max(fwidth(ch),1e-5);ln=max(ln*.5,1.6*(1.-smoothstep(.8,1.9,abs(fract(ch-.5)-.5)/cw)));}
diffuseColor.rgb*=1.-uInk*min(ln,1.8);`);};m.material.customProgramCacheKey=()=>'gsurf';
 let last;return {mesh:m,u:W,set(key,f,col){if(key===last)return;last=key;for(let j=0,i=0;j<=nv;j++)for(let q=0;q<=nu;q++,i++){const p=f(q/nu,j/nv);P[i*3]=p[0];P[i*3+1]=p[1];P[i*3+2]=p[2];c.setHex(col?col(p,q/nu,j/nv):o.color??0x5fb7d8);Q[i*3]=c.r;Q[i*3+1]=c.g;Q[i*3+2]=c.b;}
  g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals();
  // Yopiq sirtning chokida normallar bir xil bo'lsin.
  const N=g.attributes.normal.array,join=(a,b)=>{if(hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2])>1e-5)return;let d=0;for(let e=0;e<3;e++)d+=N[a*3+e]*N[b*3+e];const w=d<0?-1:1;let v=[0,1,2].map(e=>N[a*3+e]+w*N[b*3+e]);const l=hypot(...v)||1;for(let e=0;e<3;e++){N[a*3+e]=v[e]/l;N[b*3+e]=w*v[e]/l;}};
  for(let j=0;j<=nv;j++)join(j*(nu+1),j*(nu+1)+nu);for(let q=0;q<=nu;q++)join(q,nv*(nu+1)+q);g.computeBoundingSphere();}};}

/** Koordinatalar qutisi: katak qog'ozli taxta, uchta sterjen o'q. x, y, z — oraliqlar, s — gorizontal, sz — vertikal o'lcham (1 birlik necha dm). P(x,y,z) — quti ichidagi nuqta. */
function graph(k,o={}){
 const r={x:[-3,3],y:[-3,3],z:[0,3],...o},s=o.s||1,sz=o.sz||s,g=k.group(o.in,o.at||[0,.12,0]),z0=r.z[0],P=(x,y,z)=>[x*s,(z-z0)*sz,-y*s],w=(r.x[1]-r.x[0])*s,d=(r.y[1]-r.y[0])*s,cx=(r.x[0]+r.x[1])/2*s,cz=-(r.y[0]+r.y[1])/2*s,st=o.step||1,nm=o.names||['x','y','z'],fm=q=>String(+q.toFixed(3)).replace('.',',').replace('-','−');
 if(o.board!==false){k.box(w+.7,.12,d+.7,o.wood??0x8a5f38,{in:g,at:[cx,-.075,cz],r:.03});k.decal(w+.5,d+.5,110,(x,W,H)=>{x.fillStyle='#fbfaf3';x.fillRect(0,0,W,H);const u=W/(w+.5),X=q=>(q*s-cx+w/2+.25)*u,Y=q=>(cz+d/2+.25+0-(q*s))*u-0;const Yy=q=>H/2-(q*s+cz)*u;
   for(const [step,col,lw] of [[st/5,'rgba(70,130,170,.18)',1],[st,'rgba(50,105,150,.55)',2]]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(let q=ceil(r.x[0]/step-1e-6)*step;q<=r.x[1]+1e-6;q+=step){x.moveTo(X(q),Yy(r.y[0]));x.lineTo(X(q),Yy(r.y[1]));}for(let q=ceil(r.y[0]/step-1e-6)*step;q<=r.y[1]+1e-6;q+=step){x.moveTo(X(r.x[0]),Yy(q));x.lineTo(X(r.x[1]),Yy(q));}x.stroke();}
   x.font=`700 ${.2*u}px system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';const e=o.each||1;for(let q=ceil(r.x[0]/st/e-1e-6)*st*e;q<=r.x[1]+1e-6;q+=st*e){x.fillStyle='#b8372c';x.fillText(fm(q),X(q),H-.125*u);}for(let q=ceil(r.y[0]/st/e-1e-6)*st*e;q<=r.y[1]+1e-6;q+=st*e){x.fillStyle='#2b7a3d';x.save();x.translate(W-.13*u,Yy(q));x.fillText(fm(q),0,0);x.restore();}},{in:g,at:[cx,-.008,cz],rot:[-PI/2,0,0]});}
 if(o.axes!==false){const ox=o.origin||[max(r.x[0],min(0,r.x[1])),max(r.y[0],min(0,r.y[1])),max(z0,min(0,r.z[1]))];[['x',0],['y',1],['z',2]].forEach(([q,i])=>{const a=[...ox],b=[...ox];a[i]=r[q][0];b[i]=r[q][1];const A=P(...a),B=P(...b),D=C.unit(C.sub(B,A)),E=C.add(B,C.mul(D,.38));k.rod(.028,X3[i],{in:g,metal:.3}).set(A,E);const h=k.cone(.085,.26,X3[i],{in:g,at:C.add(B,C.mul(D,.46)),noShadow:true});h.quaternion.setFromUnitVectors(new k.T.Vector3(0,1,0),new k.T.Vector3(...D));k.label(nm[i],X3[i],o.size||.34,{in:g,at:C.add(B,C.mul(D,.82))});});
  const zs=o.zstep||st;for(let q=ceil(r.z[0]/zs-1e-6)*zs;q<=r.z[1]+1e-6;q+=zs){if(abs(q-ox[2])<1e-6&&o.board!==false)continue;const p=P(ox[0],ox[1],q);k.cyl(.065,.065,.018,X3[2],{in:g,at:p,noShadow:true});if(o.znum!==false)k.label(fm(q),0xcfe4ff,.21,{in:g,at:[p[0]-.27,p[1],p[2]],bg:true});}}
 const api={g,P,r,s,sz,cx,cz,
  /** z = f(x, y) grafigi. */
  height(n,q={}){const m=surf(k,n,q.ny||n,{in:g,lines:q.lines||[(r.x[1]-r.x[0])/(q.grid||st),(r.y[1]-r.y[0])/(q.grid||st)],clip:q.clip===false?undefined:[0,(r.z[1]-z0)*sz],...q});return {...m,fn(key,f,col){m.set(key,(u,v)=>{const x=r.x[0]+(r.x[1]-r.x[0])*u,y=r.y[0]+(r.y[1]-r.y[0])*v,z=f(x,y);return P(x,y,Number.isFinite(z)?max(z0-4,min(r.z[1]+4,z)):z0-4);},col?(p,u,v)=>col(r.x[0]+(r.x[1]-r.x[0])*u,r.y[0]+(r.y[1]-r.y[0])*v,p[1]/sz+z0):p=>ramp(p[1]/((r.z[1]-z0)*sz)));}};},
  surf:(nu,nv,q={})=>{const m=surf(k,nu,nv,{in:g,...q});return {...m,fn(key,f,col){m.set(key,(u,v)=>P(...f(u,v)),col);}};},
  vec(c,q={}){const a=k.arrow(c,{in:g,w:.05,...q});return {...a,put(from,v,t){a.set(P(...from),C.sub(P(...C.add(from,v)),P(...from)),t);}};},
  ball(c,R=.14,q={}){const b=k.sphere(R,c,{in:g,glow:.35,...q});return Object.assign(b,{put:(x,y,z)=>b.position.set(...P(x,y,z))});},
  path(n,w,c,q={}){const p=k.path(n,w,c,{in:g,...q});return {...p,pts:(L,t)=>p.set(L.map(a=>P(...a)),t),fn:(f,t)=>p.fn(u=>P(...f(u)),t)};}};
 return api;}

/** Ko'pyoq: yoqlari tekis, qirralari sterjen, uchlari sharcha. set(kalit, uchlar, yoqlar, yoq ranglari) — uchlar matematik koordinatada. */
function poly(k,o={}){
 const T=k.T,g=k.group(o.in,o.at),n=o.n||60,m=k.mesh(new T.BufferGeometry(),0xffffff,{in:g,rough:.5,tex:null,double:o.opacity!==undefined||o.double,order:o.opacity!==undefined?3:0,...o.skin,...(o.opacity!==undefined?{opacity:o.opacity}:{}),in:g,at:[0,0,0]}),E=o.edge===0?null:k.path(n,o.edge||.025,o.ec??0x1d2b33,{in:g,glow:0,rough:.5}),D=o.vert===0?null:k.dots(o.vn||n,o.vert||.055,o.vc??0xf4f7f5,{in:g}),c=new T.Color(),map=o.map||V;m.material.vertexColors=true;let last;m.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));m.frustumCulled=false;
 return {group:g,mesh:m,edges:E,dots:D,set(key,P,F,col){if(key===last)return;last=key;const Q=P.map(map),a=[],nn=[],cc=[];F.forEach((f,i)=>{let N=[0,0,0];for(let j=0;j<f.length;j++)N=C.add(N,C.cross(Q[f[j]],Q[f[(j+1)%f.length]]));N=C.unit(N);c.setHex(typeof col==='function'?col(i,f):Array.isArray(col)?col[i%col.length]:col??o.color??0x5fb7d8);for(let j=1;j<f.length-1;j++)for(const q of [f[0],f[j],f[j+1]]){a.push(...Q[q]);nn.push(...N);cc.push(c.r,c.g,c.b);}});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(new Float32Array(a.length?a:9),3));G.setAttribute('normal',new T.BufferAttribute(new Float32Array(a.length?nn:9),3));G.setAttribute('color',new T.BufferAttribute(new Float32Array(a.length?cc:9),3));m.geometry.dispose();m.geometry=G;
  const L=C.edges(F);if(E){const M=[];for(const [x,y] of L)M.push([Q[x],Q[y]]);sticks(E,M);}if(D){D.count(Q.length);Q.forEach((q,i)=>D.at(i,...q));}}};}
/** Alohida kesmalar: path ning har bo'g'ini — mustaqil sterjen. */
const _m=[];function sticks(E,L,w=1){const im=E.mesh,n=min(L.length,im.instanceMatrix.count),T=globalThis.THREE;if(!_m.length)_m.push(new T.Matrix4(),new T.Quaternion(),new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3(0,1,0));const [M,Q,A,B,Z,Y]=_m;im.count=n;for(let i=0;i<n;i++){A.set(...L[i][0]);B.set(...L[i][1]).sub(A);const l=B.length();if(l<1e-6)M.makeScale(0,0,0);else{A.addScaledVector(B,.5);Q.setFromUnitVectors(Y,B.divideScalar(l));Z.set(w,l,w);M.compose(A,Q,Z);}im.setMatrixAt(i,M);}im.instanceMatrix.needsUpdate=true;}
/** Yog'och taglik va sterjen: stol ustidagi model uchun. */
const stand=(k,at,h=.9,r=.7)=>{const g=k.group(null,at);k.cyl(r,r*1.12,.16,0x6f4526,{in:g,at:[0,.08,0],rough:.6});k.cyl(.05,.05,h,k.COL.steel,{in:g,at:[0,.16+h/2,0],metal:.9});return g;};
/** Kitoblar uyumi va chizg'ich: maktab stolining bezagi. */
const books=(k,at,turn=0)=>{const g=k.group(null,at);g.rotation.y=turn;[[1.9,.28,1.35,0x8c3b36],[1.75,.24,1.25,0x2f5f86],[1.6,.2,1.15,0xd9a441]].reduce((y,[w,h,d,c],i)=>{k.box(w,h,d,c,{in:g,at:[i*.04,y+h/2,0],r:.03,rough:.8,tex:null});k.box(w-.08,h-.08,d-.03,0xf3eee0,{in:g,at:[.06+i*.04,y+h/2,0],tex:null});return y+h;},0);return g;};
/** Rangli nuqta-tutqich: x, y, z bo'yicha suriladi. */
const drag3=(k,b,keys,say)=>k.grab(b,keys,{pick:true,say});
Object.assign(S.parts,{graph,surf,poly,sticks,ramp,wheel,mixc,V3:V,X3,mstand:stand,books,drag3});
})(globalThis.PhysicsScenes);
