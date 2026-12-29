/* Fizik modellar yadrosi: har bir mavzu define() orqali ro'yxatdan o'tadi. Brauzerda ham, Node'da ham ishlaydi. */
(function(){'use strict';
const C={g:9.8,R:8.314462618,kB:1.380649e-23,k:8.9875517923e9,mu0:4e-7*Math.PI,e:1.602176634e-19,me:9.1093837015e-31,
 G:6.6743e-11,c:299792458,h:6.62607015e-34,AU:1.495978707e11,Msun:1.98847e30,year:3.15576e7,u:1.66053906660e-27,Ry:1.0973731568e7};
const models={},{tr,unit:local}=globalThis.PhysicsI18n||{tr:x=>x,unit:x=>x};
const rad=x=>x*Math.PI/180,deg=x=>x*180/Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/** Yaxlitlash qoldig'ini nolga keltiradi: ref ga nisbatan 10⁻¹² dan kichik son — aslida nol. */
const tidy=(x,ref=1)=>Math.abs(x)<=1e-12*Math.abs(ref)?0:x;
/** Gradusdagi burchak uchun: sin 180° va cos 90° aynan nol chiqadi. */
const sind=x=>tidy(Math.sin(rad(x))),cosd=x=>tidy(Math.cos(rad(x)));
const param=(key,label,unit,min,max,step,value)=>({key,label:tr(label),unit:local(unit),min,max,step,value});
const metric=(label,value,unit='')=>({label:tr(label),value,unit:local(unit)});
const result=(scene,...metrics)=>({scene,metrics});
/** opts: extra (qo'shimcha parametrlar), dynamic (vaqtga bog'liq), timeUnit, duration(p), once, integer (butun son bo'lishi shart parametrlar kaliti) */
function define(code,kind,formula,assumptions,evaluate,opts={}){
 if(models[code])throw Error('Takroriy model: '+code);
 models[code]={code,kind,formula:tr(formula),assumptions:tr(assumptions),evaluate:(p,t=0)=>evaluate(p,t),extra:opts.extra||[],parameters:opts.parameters||null,
  integer:opts.integer||[],dynamic:!!opts.dynamic,once:!!opts.once,timeUnit:opts.timeUnit||'s',duration:p=>opts.duration?opts.duration(p):10};
}
/** Bir o'lchovli to'qnashish; e — tiklanish koeffitsiyenti. */
function collision(m1,m2,v1,v2,e){
 const p=m1*v1+m2*v2,M=m1+m2,u1=(p-m2*e*(v1-v2))/M,u2=(p+m1*e*(v1-v2))/M;
 return {v1:u1,v2:u2,p,before:.5*(m1*v1*v1+m2*v2*v2),after:.5*(m1*u1*u1+m2*u2*u2)};
}
/** x'' + 2γx' + ω²x = 0, x(0)=1, x'(0)=0 yechimi: uchala rejim uchun. */
function damped(g,w,t){
 const d=w*w-g*g;
 if(Math.abs(d)<1e-9)return Math.exp(-g*t)*(1+g*t);
 if(d>0){const q=Math.sqrt(d);return Math.exp(-g*t)*(Math.cos(q*t)+g/q*Math.sin(q*t));}
 const q=Math.sqrt(-d),a=-g+q,b=-g-q;return (a*Math.exp(b*t)-b*Math.exp(a*t))/(a-b);
}
/** Kepler tenglamasi E − e sinE = M. Fokus koordinata boshida, perigeliy +x tomonda. */
function kepler(a,e,M){
 M=((M%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let lo=0,hi=2*Math.PI,E=e<.8?M:Math.PI;
 for(let i=0;i<60;i++){const f=E-e*Math.sin(E)-M;if(f>0)hi=E;else lo=E;let n=E-f/(1-e*Math.cos(E));if(!(n>=lo&&n<=hi))n=(lo+hi)/2;if(Math.abs(n-E)<1e-14){E=n;break;}E=n;}
 return {E,x:a*(Math.cos(E)-e),y:a*Math.sqrt(1-e*e)*Math.sin(E),r:a*(1-e*Math.cos(E))};
}
/** Formulasi yo'q harakat: y' = f(y) ni Runge–Kutta usulida qadamlab yechadi. Natija xotirada turadi va faqat so'ralgan vaqtgacha hisoblanadi.
    parts(y) — bitta qadamni nechta mayda qadamga bo'lish kerakligi (jismlar yaqinlashganda). */
const tracks=new Map();
function track(key,y0,f,dt,parts){
 let q=tracks.get(key);if(!q){q=[y0];tracks.set(key,q);if(tracks.size>8)tracks.delete(tracks.keys().next().value);}
 const mix=(a,b,h)=>a.map((x,i)=>x+h*b[i]);
 return t=>{const n=Math.max(0,t/dt),i=Math.floor(n);
  while(q.length<i+2){let y=q[q.length-1];const m=parts?parts(y):1,h=dt/m;for(let j=0;j<m;j++){const a=f(y),b=f(mix(y,a,h/2)),c=f(mix(y,b,h/2)),d=f(mix(y,c,h));y=y.map((x,k)=>x+h/6*(a[k]+2*b[k]+2*c[k]+d[k]));}q.push(y);}
  return q[i].map((x,k)=>x+(q[i+1][k]-x)*(n-i));};
}
globalThis.PhysicsEngine={C,models,define,param,metric,result,rad,deg,clamp,tidy,sind,cosd,collision,damped,kepler,track};
})();
