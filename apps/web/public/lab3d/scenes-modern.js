/* 3D sahnalar: 10–13-bo'limlar (termodinamika, elektr, optika, atom va yadro fizikasi). */
(function(S){'use strict';
const {PI,sin,cos,tan,sqrt,abs,max,min,hypot,asin,cbrt}=Math;
const thermo=(k,at,H=3)=>{const g=k.group(null,at);k.cyl(.17,.17,H,k.COL.glass,{in:g,opacity:.25,at:[0,H/2+.2,0]});k.sphere(.28,k.COL.red,{in:g,glow:.2});const m=k.cyl(.09,.09,1,k.COL.red,{in:g,glow:.2}),l=k.label('',k.COL.red,.38,{in:g,at:[0,H+.6,0]});return (u,t)=>{u=k.clamp(u,.02,1);m.scale.y=u*H;m.position.y=.2+u*H/2;l.text(t);};};
const flame=(k,at,s=1)=>{const g=k.group(null,at),c=[[.3,.9,0xff7a2a],[.2,.62,0xffc04a],[.1,.36,0xfff2c0]].map(([r,h,q],i)=>k.cone(r*s,h*s,q,{in:g,basic:true,opacity:.65+.1*i,at:[0,h*s/2,i*.02]}));return (vt,u)=>{g.visible=u>.01;g.scale.set(u,u*(1+.13*sin(vt*17)+.07*sin(vt*29)),u);};};
/** n zarrani quti ichida sakratadi. */
const gasMove=(k,d,n,b,vt,sp,o=0)=>{for(let i=0;i<n;i++){const v=q=>(k.rnd(i*3+q+o)-.5)*2,L=hypot(v(1),v(2),v(3))||1,w=sp*(.55+.9*k.rnd(i+77+o))/L;d.at(i,k.fold(k.rnd(i+11+o)*9+v(1)*w*vt,b[0],b[1]),k.fold(k.rnd(i+22+o)*9+v(2)*w*vt,b[2],b[3]),k.fold(k.rnd(i+33+o)*9+v(3)*w*vt,b[4],b[5]));}};

/* ---------- Termodinamika ---------- */
/* ---------- Elektr va magnetizm ---------- */
/** Nuqtaviy zaryadlar maydon chiziqlari (3D). */
const fieldLines=(Q,start,sgn,steps=130,h=.07)=>{let p=start.slice();const o=[p.slice()];for(let i=0;i<steps;i++){let e=[0,0,0];for(const q of Q){const d=[p[0]-q.x,p[1],p[2]],r=hypot(...d);if(r<.27&&i>4)return o;const w=q.q/(r*r*r);e=e.map((c,j)=>c+w*d[j]);}const L=hypot(...e);if(L<1e-9)break;p=p.map((c,j)=>c+sgn*e[j]/L*h*(1+i*.012));if(hypot(...p)>6.5)break;o.push(p.slice());}return o;};
const charges=(k,y)=>{const g=k.group(null,[0,y,0]),mk=()=>{const s=k.sphere(1,k.COL.red,{in:g,metal:.2,rough:.25}),h=k.box(.34,.09,.09,0xffffff,{in:g,basic:true}),v=k.box(.09,.34,.09,0xffffff,{in:g,basic:true}),l=k.label('',k.COL.white,.36,{in:g});return {set(x,q,r,t){s.position.x=x;s.scale.setScalar(r);k.color(s,q>0?0xe5484d:q<0?0x3d7bf0:0x8a979c);h.position.set(x,0,r+.02);v.position.set(x,0,r+.02);h.visible=q!==0;v.visible=q>0;l.text(t).at([x,r+.35,0]);}};};const L=Array.from({length:40},()=>k.line(140,k.COL.field,{in:g,opacity:.75})),dt=k.dots(40,.05,0xffffff,{in:g,glow:1,bg:true});let paths=[];
 return {g,a:mk(),b:mk(),lines(Q){paths=[];Q.forEach((q,j)=>{if(!q.q)return;const o=Q[1-j],m=o&&o.q?Math.sign(q.q)===Math.sign(o.q)?20:(abs(q.q)>=abs(o.q)?(j===0||abs(q.q)>abs(o.q)?26:0):8):26;for(let i=0;i<m&&paths.length<40;i++){const h=1-2*(i+.5)/m,r=sqrt(1-h*h),a=i*2.39996+.3;const p=fieldLines(Q,[q.x+.3*h,.3*r*cos(a),.3*r*sin(a)],Math.sign(q.q));paths.push(q.q>0?p:p.reverse());}});L.forEach((l,i)=>{l.line.visible=!!paths[i]&&paths[i].length>2;if(l.line.visible)l.set(paths[i]);});},flow(vt){for(let i=0;i<40;i++){const p=paths[i];if(p&&p.length>2){const q=p[Math.floor(k.frac(vt*.22+k.rnd(i))*p.length)];dt.at(i,...q);}else dt.hide(i);}}};};
/** To'g'ri to'rtburchak kontur bo'ylab nuqta. */
const loop=(u,x0,x1,z0,z1)=>{const a=x1-x0,b=z1-z0,L=2*(a+b);let s=(u-Math.floor(u))*L;if(s<a)return [x0+s,z0];s-=a;if(s<b)return [x1,z0+s];s-=b;if(s<a)return [x1-s,z1];s-=a;return [x0,z1-s];};
const battery=(k,at,rot)=>{const g=k.group(null,at);if(rot)g.rotation.y=rot;k.cyl(.34,.34,1.2,k.COL.dark,{in:g,rot:[0,0,PI/2]});k.cyl(.345,.345,.35,k.COL.gold,{in:g,rot:[0,0,PI/2],at:[.44,0,0],metal:.6});k.cyl(.13,.13,.14,k.COL.steel,{in:g,rot:[0,0,PI/2],at:[.66,0,0],metal:.8});k.label('+',k.COL.red,.36,{in:g,at:[.5,.6,0]});k.label('−',k.COL.weight,.36,{in:g,at:[-.5,.6,0]});return g;};
const resistor=(k,at,rot)=>{const g=k.group(null,at);if(rot)g.rotation.y=rot;const b=k.cyl(.26,.26,1.3,0xd8b98a,{in:g,rot:[0,0,PI/2],glow:.001});[-.4,-.15,.1,.4].forEach((x,i)=>k.cyl(.27,.27,.1,[0x8b3a2a,0x222222,0xe08a2e,k.COL.gold][i],{in:g,rot:[0,0,PI/2],at:[x,0,0]}));return b;};
/* ---------- Optika ---------- */
const ray=(k,c,r=.045)=>k.rod(r,c,{glow:.9,noShadow:true});
const pulses=(k,n,c)=>k.dots(n,.08,c,{glow:1});
const source=(k)=>{const g=k.group();k.cyl(.2,.2,.7,k.COL.dark,{in:g,at:[0,.35,0],metal:.5});k.cyl(.21,.21,.1,k.accent,{in:g,at:[0,.04,0]});return g;};
const angArc=(k,c)=>{const p=k.path(24,.018,c),l=k.label('',c,.34);return (a0,a1,r,t,cy=0)=>{const F=(a,q)=>[q*sin(a),cy+q*cos(a),0];p.fn(u=>F(a0+(a1-a0)*u,r));const m=F((a0+a1)/2,r+.45);l.text(t).at([m[0],m[1],.15]);};};
const beamDots=(k,d,i0,n,a,b,vt)=>{for(let i=0;i<n;i++){const u=k.frac(i/n+vt);d.at(i0+i,...a.map((e,j)=>k.lerp(e,b[j],u)));}};
/** Ikki yoqlama qavariq linza geometriyasi (o'qi x bo'ylab). */
const lensMesh=(k,h=1.6,w=.36,o={})=>{const P=[],n=24;for(let i=0;i<=n;i++){const u=i/n*2-1;P.push([h*cos(asin(k.clamp(u,-1,1)))*1||1e-4,w*u]);}for(const p of P){const q=(p[1]/w);p[0]=h*sqrt(max(0,1-abs(q)));}return k.lathe(P,0xaee3ff,{rot:[0,0,-PI/2],opacity:.34,rough:.03,metal:.1,order:6,...o});};
/** Ekrandagi intensivlik naqshi: vertikal yo'laklar. */
const screen=(k,x,w,h,n)=>{const st=Array.from({length:n},(_,i)=>k.box(.03,h,w/n,0,{at:[x,h/2,(i+.5)/n*w-w/2],basic:true}));return (I,c)=>{const C=new k.T.Color(c);st.forEach((s,i)=>s.material.color.copy(C).multiplyScalar(.03+.97*I((i+.5)/n*w-w/2)));};};
/* ---------- Atom va yadro fizikasi ---------- */
const packet=(k,c,n=26,r=.03,bg=false)=>k.path(n,r,c,{radial:6,bg});
const packetFn=(p,at,dir,L,am,cyc,ph=0,nrm=[0,1,0])=>p.fn(u=>{const e=sin(PI*u),w=am*e*sin(u*cyc*2*PI+ph);return at.map((q,j)=>q+dir[j]*L*(u-.5)+nrm[j]*w);});
const nucleons=(k,parent,max_)=>k.dots(max_,.2,0xe5484d,{in:parent,rough:.3});
Object.assign(S.parts,{thermo,flame,gasMove,fieldLines,loop,battery,resistor,ray,pulses,source,angArc,beamDots,lensMesh,screen,packet,packetFn});
})(globalThis.PhysicsScenes);
