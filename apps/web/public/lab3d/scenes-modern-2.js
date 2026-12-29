/* 3D sahnalar: kvant, atom, yadro fizikasi va nisbiylikning qo'shimcha mavzulari (13.11–13.20, 14.1–14.5). */
(function(S){'use strict';
const {PI,sin,cos,sqrt,abs,max,min,hypot,exp,log}=Math,{space,ray,packet,packetFn}=S.parts,E=globalThis.PhysicsEngine,CU=0xc87f4a;
const normal=(k,i)=>sqrt(-2*log(max(k.rnd(i),1e-6)))*cos(2*PI*k.rnd(i+5000));
const slate=(k,at,W,H)=>{const g=k.group(null,at);k.box(W+.3,H+.3,.06,0x15272a,{in:g,at:[0,0,-.07],rough:.8});k.rod(.014,0x9fb8a8,{in:g}).set([-W/2,-H/2,0],[W/2+.1,-H/2,0]);k.rod(.014,0x9fb8a8,{in:g}).set([-W/2,-H/2,0],[-W/2,H/2,0]);return {g,X:(x,y,z=.02)=>[-W/2+W*x,-H/2+H*y,z]};};
/** Mil bilan ko'rsatuvchi soat: set(ulush, yozuv). */
const dial=(k,at,c,r=.62,o={})=>{const g=k.group(o.in,at);k.cyl(r,r,.1,0xf3f5f4,{in:g,rot:[PI/2,0,0]});k.torus(r,.06,c,{in:g,at:[0,0,.03]});for(let i=0;i<12;i++)k.box(.025,.11*r/.62,.02,k.COL.dark,{in:g,at:[r*.8*sin(i*PI/6),r*.8*cos(i*PI/6),.06],rot:[0,0,-i*PI/6],noShadow:true});const h=k.group(g,[0,0,.08]);k.box(.05,r*.7,.03,k.COL.red,{in:h,at:[0,r*.32,0],noShadow:true});const l=k.label('',c,.36,{in:g,at:[0,-r-.32,0]});return (u,t)=>{h.rotation.z=-u*2*PI;l.text(t);};};

/* ---------- Kvant, atom va yadro ---------- */
/** Planck taqsimotidan qizigan jism rangi (eng kuchli rang to'liq yorqin). */
const glowColor=(k,T)=>{const s=[0,0,0];for(let l=390;l<=700;l+=10){const c=k.spectrum(l),w=E.planck(l,T);[16,8,0].forEach((q,i)=>s[i]+=((c>>q&255)/255)**2.2*w);}const g=[1,.83,.95],m=max(...s.map((x,i)=>x*g[i]));return s.reduce((a,x,i)=>a<<8|Math.round(255*(x*g[i]/m)**(1/2.2)),0);};
/* ---------- Nisbiylik va kosmologiya ---------- */
})(globalThis.PhysicsScenes);
