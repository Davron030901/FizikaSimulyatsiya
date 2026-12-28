/* 3D sahnalar: 7–9-bo'limlar (gravitatsiya, statika, suyuqliklar). */
(function(S){'use strict';
const {PI,sin,cos,sqrt,abs,max,min,cbrt,hypot}=Math;
const space=k=>{k.view.space=true;k.view.floor=null;const d=k.dots(260,.05,0xffffff,{glow:1,seg:6});for(let i=0;i<260;i++){const a=k.rnd(i)*2*PI,h=k.rnd(i+300)*2-1,q=sqrt(1-h*h);d.at(i,38*q*cos(a),38*h,38*q*sin(a),.6+1.6*k.rnd(i+600));}};
/** Sayyora: chiziqli va dog'li sirt. */
const planet=(k,r,c,o={})=>{const g=k.group(o.in);k.sphere(r,c,{in:g,rough:.75});if(o.land)for(let i=0;i<26;i++){const a=k.rnd(i+3)*2*PI,h=(k.rnd(i+50)*2-1)*.85,q=sqrt(1-h*h),s=r*(.1+.2*k.rnd(i+90)),m=k.sphere(1,o.land,{in:g,seg:14,rough:.9,noShadow:true});m.position.set(r*q*cos(a),r*h,r*q*sin(a)).multiplyScalar(.985);m.scale.set(s,s,r*.045);m.lookAt(0,0,0);m.up.set(0,1,0);}if(o.air)k.sphere(r*1.06,o.air,{in:g,opacity:.16,noShadow:true});return g;};
const earth=(k,r,o={})=>planet(k,r,0x2b6fc2,{land:0x4d9a58,air:0x8fd0ff,...o});
const sun=(k,r)=>{const g=k.group();k.sphere(r,0xffcf4a,{in:g,basic:true});k.sphere(r*1.18,0xffa53a,{in:g,opacity:.22,basic:true});k.sphere(r*1.4,0xff8a2a,{in:g,opacity:.1,basic:true});return g;};
const satellite=(k)=>{const g=k.group();k.box(.2,.2,.26,k.COL.gold,{in:g,metal:.7});for(const x of [-.32,.32])k.box(.38,.02,.2,0x2c5fae,{in:g,at:[x,0,0],metal:.5});return g;};

/* ---------- Gravitatsiya ---------- */
const S_kepler=(a,e,M)=>globalThis.PhysicsEngine.kepler(a,e,M);
/* ---------- Statika ---------- */
/* ---------- Suyuqliklar ---------- */
const tab=[];
Object.assign(S.parts,{space,planet,earth,sun,satellite});
})(globalThis.PhysicsScenes);
