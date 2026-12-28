/* 3D sahnalar: elektr, magnetizm va optikaning qo'shimcha mavzulari (11.13–11.22, 12.11–12.15). */
(function(S){'use strict';
const {PI,sin,cos,sqrt,abs,max,min,hypot}=Math,{battery,resistor,fieldLines,ray,lensMesh,beamDots}=S.parts,CU=0xc87f4a;
/** Siniq chiziq bo'ylab nuqta: at(u), u = 0…1. */
const track=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+hypot(...pts[i].map((x,j)=>x-pts[i-1][j])));return u=>{const s=u*L[L.length-1];let i=1;while(i<pts.length-1&&L[i]<s)i++;const z=(s-L[i-1])/(L[i]-L[i-1]);return pts[i].map((x,j)=>pts[i-1][j]+(x-pts[i-1][j])*z);};};
const wire=(k,pts,c=CU,r=.05)=>{for(let i=1;i<pts.length;i++){k.rod(r,c,{metal:.7}).set(pts[i-1],pts[i]);k.sphere(r,c,{at:pts[i],metal:.7,seg:14});}return track(pts);};
/** Yo'l bo'ylab oquvchi zaryadlar; q — yo'l boshidan o'tgan ulush (manfiy bo'lishi mumkin). */
const flow=(k,at,n,c,r=.075)=>{const d=k.dots(n,r,c,{glow:1});return (q,on=true)=>{for(let i=0;i<n;i++)on?d.at(i,...at(k.frac(i/n+q))):d.hide(i);};};
/** Grafik taxtasi: nuqtalar 0…1 oralig'ida beriladi. */
const board=(k,at,W,H,c,n=80)=>{const g=k.group(null,at);k.box(W+.24,H+.24,.06,0x15272a,{in:g,at:[0,0,-.06],rough:.8});k.rod(.012,0x9fb8a8,{in:g}).set([-W/2,-H/2,0],[-W/2,H/2,0]);const ax=k.rod(.012,0x9fb8a8,{in:g}),p=k.path(n,.03,c,{in:g}),d=k.sphere(.08,0xffffff,{in:g,glow:.6}),X=(x,y,z=.03)=>[-W/2+W*x,-H/2+H*y,z];return {g,axis:y=>ax.set(X(0,y,0),X(1,y,0)),curve:f=>p.fn(u=>X(...f(u))),dot:(x,y)=>d.position.set(...X(x,y,.05)),X};};

/* ---------- Optika ---------- */
})(globalThis.PhysicsScenes);
