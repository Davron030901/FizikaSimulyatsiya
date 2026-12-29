/* Matematika bo'limlari uchun hisob-kitob yadrosi: vektorlar, 3×3 matritsalar, ko'pyoqlar. Brauzerda ham, Node'da ham ishlaydi. */
(function(){'use strict';
const {sqrt,abs,atan2,hypot,sign,PI,cos,sin,max,min,round}=Math;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0),len=a=>sqrt(dot(a,a)),unit=a=>{const l=len(a);return l>1e-12?mul(a,1/l):a.map(()=>0);},mixv=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/** Matritsa — uchta satr. */
const mv=(M,v)=>M.map(r=>dot(r,v)),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((n,x,i)=>n+x*B[i][j],0))),tp=M=>M[0].map((_,j)=>M.map(r=>r[j])),det=M=>dot(M[0],cross(M[1],M[2])),I3=()=>[[1,0,0],[0,1,0],[0,0,1]];
const rot=(n,a)=>{const [x,y,z]=unit(n),c=cos(a),s=sin(a),q=1-c;return [[c+x*x*q,x*y*q-z*s,x*z*q+y*s],[y*x*q+z*s,c+y*y*q,y*z*q-x*s],[z*x*q-y*s,z*y*q+x*s,c+z*z*q]];};
/** Simmetrik matritsa: xos qiymatlar (kamayish tartibida) va o'zaro tik birlik xos vektorlar. */
function eig(S){let A=S.map(r=>[...r]),V=I3();for(let n=0;n<40;n++){let p=0,q=1;for(const [i,j] of [[0,2],[1,2]])if(abs(A[i][j])>abs(A[p][q])){p=i;q=j;}if(abs(A[p][q])<1e-13)break;const t=.5*atan2(2*A[p][q],A[q][q]-A[p][p]),c=cos(t),s=sin(t),J=I3();J[p][p]=c;J[q][q]=c;J[p][q]=s;J[q][p]=-s;A=mm(tp(J),mm(A,J));V=mm(V,J);}
 const L=[0,1,2].map(i=>({l:A[i][i],v:V.map(r=>r[i])})).sort((a,b)=>b.l-a.l);if(det(L.map(q=>q.v))<0)L[2].v=mul(L[2].v,-1);return L;}
/** M = U·Σ·Vᵀ: u, v — ustun vektorlar ro'yxati, s — singulyar qiymatlar. */
function svd(M){const L=eig(mm(tp(M),M)),s=L.map(q=>sqrt(max(0,q.l))),v=L.map(q=>q.v),u=[];for(let i=0;i<3;i++){let w=mv(M,v[i]);if(s[i]<1e-7){w=i===2?cross(u[0],u[1]):i===1?cross(u[0],abs(u[0][0])<.9?[1,0,0]:[0,1,0]):[1,0,0];}u.push(unit(w));}return {u,s,v};}
/** Haqiqiy xos qiymatlar (umumiy 3×3) va ularning vektorlari. */
function eigReal(M){const t=M[0][0]+M[1][1]+M[2][2],m=dot([1,1,1],[M[1][1]*M[2][2]-M[1][2]*M[2][1],M[0][0]*M[2][2]-M[0][2]*M[2][0],M[0][0]*M[1][1]-M[0][1]*M[1][0]]),d=det(M),f=x=>((x-t)*x+m)*x-d,R=1+max(abs(t),abs(m),abs(d)),D=t*t-3*m,cut=D>0?[-R,(t-sqrt(D))/3,(t+sqrt(D))/3,R]:[-R,R],out=[];for(let i=0;i<cut.length-1;i++){let a=cut[i],b=cut[i+1];if(abs(f(a))<1e-10&&i){if(!out.some(x=>abs(x-a)<1e-7))out.push(a);continue;}if(f(a)*f(b)>0)continue;const s=sign(f(b))||1;for(let n=0;n<80;n++){const c=(a+b)/2;if(f(c)*s>0)b=c;else a=c;}if(!out.some(x=>abs(x-a)<1e-7))out.push((a+b)/2);}
 return out.sort((a,b)=>b-a).map(l=>{const Q=M.map((r,i)=>r.map((x,j)=>x-(i===j?l:0))),C=[cross(Q[0],Q[1]),cross(Q[0],Q[2]),cross(Q[1],Q[2])].sort((a,b)=>len(b)-len(a))[0];return {l,v:len(C)>1e-9?unit(C):null};});}
/** Qavariq qobiq: nuqtalar → yoqlar (bir tekislikdagilar birlashtirilgan, tashqaridan qaraganda soat miliga teskari). */
function hull(P,eps=1e-6){const F=[],seen=new Set(),n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let N=cross(sub(P[j],P[i]),sub(P[k],P[i]));const l=len(N);if(l<1e-9)continue;N=mul(N,1/l);let d=dot(N,P[i]),up=false,dn=false;const on=[];for(let q=0;q<n&&!(up&&dn);q++){const h=dot(N,P[q])-d;if(h>eps)up=true;else if(h<-eps)dn=true;else on.push(q);}if(up&&dn||!up&&!dn)continue;if(up){N=mul(N,-1);d=-d;}const key=on.join();if(seen.has(key))continue;seen.add(key);F.push(ring(P,on,N));}return F;}
/** Bir tekislikdagi nuqtalarni normal atrofida tartiblaydi. */
function ring(P,on,N){const c=mul(on.reduce((s,i)=>add(s,P[i]),[0,0,0]),1/on.length),u=unit(sub(P[on[0]],c)),v=cross(N,u);return [...on].sort((a,b)=>{const p=sub(P[a],c),q=sub(P[b],c);return atan2(dot(p,v),dot(p,u))-atan2(dot(q,v),dot(q,u));});}
const edges=F=>{const S=new Map();for(const f of F)f.forEach((a,i)=>{const b=f[(i+1)%f.length];S.set(min(a,b)+','+max(a,b),[min(a,b),max(a,b)]);});return [...S.values()];};
const normal=(P,f)=>{let N=[0,0,0];for(let i=0;i<f.length;i++)N=add(N,cross(P[f[i]],P[f[(i+1)%f.length]]));return N;};
const area=(P,F)=>F.reduce((s,f)=>s+len(normal(P,f))/2,0),volume=(P,F)=>F.reduce((s,f)=>s+dot(normal(P,f),P[f[0]])/6,0);
/** Qavariq ko'pyoqni n·x = d tekisligi bilan kesadi: n·x ≤ d tomoni qoladi. cut — kesim ko'pburchagi. */
function slice(P,F,n,d){const h=P.map(p=>dot(n,p)-d),V=[],map=new Map(),put=(k,p)=>{if(!map.has(k)){map.set(k,V.length);V.push(p);}return map.get(k);},out=[],on=new Set();
 for(const f of F){const g=[];f.forEach((a,i)=>{const b=f[(i+1)%f.length];if(h[a]<=1e-9){const q=put('v'+a,P[a]);if(g.at(-1)!==q)g.push(q);if(abs(h[a])<=1e-9)on.add(q);}if(h[a]>1e-9&&h[b]<-1e-9||h[a]<-1e-9&&h[b]>1e-9){const q=put('e'+min(a,b)+','+max(a,b),mixv(P[a],P[b],h[a]/(h[a]-h[b])));g.push(q);on.add(q);}});if(new Set(g).size>2)out.push(g);}
 const L=[...on];let cut=null;if(L.length>2){cut=ring(V,L,unit(n));if(h.some(x=>x>1e-9)&&h.some(x=>x<-1e-9))out.push(cut);}return {P:V,F:out,cut:cut?cut.map(i=>V[i]):[]};}
/** Muntazam n burchakli prizma va piramida uchlari (o'q — z). */
const ngon=(n,r,z=0,a0=0)=>Array.from({length:n},(_,i)=>[r*cos(a0+i*2*PI/n),r*sin(a0+i*2*PI/n),z]);
const prism=(n,r,h,a0=0)=>({P:[...ngon(n,r,0,a0),...ngon(n,r,h,a0)],F:[ngon(n,1).map((_,i)=>n-1-i),ngon(n,1).map((_,i)=>n+i),...ngon(n,1).map((_,i)=>[i,(i+1)%n,n+(i+1)%n,n+i])]});
const pyramid=(n,r,h,a0=0,top=[0,0,h])=>({P:[...ngon(n,r,0,a0),top],F:[ngon(n,1).map((_,i)=>n-1-i),...ngon(n,1).map((_,i)=>[i,(i+1)%n,n])]});
/** Barcha ishora almashinuvlari va o'rin almashtirishlar: Arximed jismlari shunday beriladi. even — faqat juft almashtirishlar. */
function signs(v){let L=[[]];for(const x of v)L=x===0?L.map(q=>[...q,0]):[...L.map(q=>[...q,x]),...L.map(q=>[...q,-x])];return L;}
const uniq=L=>{const S=new Set(),o=[];for(const p of L){const k=p.map(x=>round(x*1e5)).join();if(!S.has(k)){S.add(k);o.push(p);}}return o;};
const perms=(v,even)=>uniq([[0,1,2],[1,2,0],[2,0,1],...(even?[]:[[0,2,1],[2,1,0],[1,0,2]])].flatMap(q=>signs(q.map(i=>v[i]))));
const G=(1+sqrt(5))/2;
const PLATO={4:()=>[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],6:()=>perms([1,1,1]),8:()=>perms([1,0,0]),12:()=>[...perms([1,1,1]),...perms([0,1/G,G],true)],20:()=>perms([0,1,G],true)},hulls=new Map();
/** Tayyor jism: uchlari markazdan 1 masofada (yoki o'lchami saqlangan). */
const solid=(key,make,norm=true)=>{let q=hulls.get(key);if(!q){let P=make();if(norm){const r=max(...P.map(len));P=P.map(p=>mul(p,1/r));}const F=hull(P);q={P,F,E:edges(F)};hulls.set(key,q);}return q;},plato=n=>solid('p'+n,PLATO[n]);
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
/** Shovqin: takrorlanadigan tasodifiy sonlar (0–1) va me'yoriy taqsimot. */
const rnd=(i,j=0)=>{let h=(i|0)*374761393+(j|0)*668265263+1274126177;h=Math.imul(h^(h>>>13),1103515245);h=Math.imul(h^(h>>>16),2654435761);return ((h^(h>>>15))>>>0)/4294967296;},gauss=(i,j=0)=>sqrt(-2*Math.log(max(1e-12,rnd(i,j*2+1))))*cos(2*PI*rnd(i,j*2+2));
globalThis.MathCore={add,sub,mul,dot,len,unit,mixv,cross,mv,mm,tp,det,I3,rot,eig,svd,eigReal,hull,ring,edges,normal,area,volume,slice,ngon,prism,pyramid,signs,perms,uniq,PLATO,plato,solid,qmul,rnd,gauss,G};
})();
