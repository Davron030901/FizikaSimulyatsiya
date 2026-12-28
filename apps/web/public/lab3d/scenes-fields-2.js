/* 3D sahnalar: gravitatsiya, suyuqlik va issiqlikning qo'shimcha mavzulari (7.11–7.14, 9.13–9.16, 10.13–10.18). */
(function(S){'use strict';
const {PI,sin,cos,sqrt,abs,max,min,hypot,exp,log}=Math,{space,planet,earth,sun,thermo,gasMove}=S.parts;
/** O'rtachasi 0, dispersiyasi 1 bo'lgan tasodifiy son (i ga bog'liq, har safar bir xil). */
const normal=(k,i)=>sqrt(-2*log(max(k.rnd(i),1e-6)))*cos(2*PI*k.rnd(i+5000));
/** Jismning Quyoshdan teskari, soyadagi yarmi; o'qi +x. */
const night=(k,r,g)=>k.mesh(new k.T.SphereGeometry(r*1.015,32,18,-PI/2,PI),0x02050a,{in:g,basic:true,opacity:.72,order:4,rot:[0,PI,0]});

/* ---------- Suyuqliklar ---------- */
/* Jukovskiy qanoti: aylana atrofidagi aniq oqim z = ζ + b²/ζ orqali qanotga ko'chiriladi, sirkulyatsiya o'tkir orqa chetdagi shartdan topiladi. */
const foil=(()=>{const b=.78,m=[-.075,.1],R=hypot(b-m[0],m[1]),map=(x,y)=>{const r=x*x+y*y;return [x+b*b*x/r,y-b*b*y/r];};
 return {shape:Array.from({length:64},(_,i)=>{const a=2*PI*i/64;return map(m[0]+R*cos(a),m[1]+R*sin(a));}),
  /** α burchakdagi N ta oqim chizig'i: nuqtalar va oqim har biriga yetib boradigan vaqt. */
  lines(al,N){const G=-4*PI*R*sin(al+Math.asin(m[1]/R)),vel=(x,y)=>{const X=x-m[0],Y=y-m[1],r=X*X+Y*Y,q=R*R/(r*r),ca=cos(al),sa=sin(al),c2=X*X-Y*Y,s2=2*X*Y;return [ca-q*(ca*c2+sa*s2)-G*Y/(2*PI*r),sa-q*(ca*s2-sa*c2)+G*X/(2*PI*r)];},ca=cos(al),sa=sin(al),turn=p=>[p[0]*ca+p[1]*sa,-p[0]*sa+p[1]*ca],out=[];
   for(let i=0;i<N;i++){const h0=(i+.5)/N*4.6-2.3;let x=-4.6*ca-h0*sa,y=-4.6*sa+h0*ca,T=0;const pts=[],tm=[];
    for(let j=0;j<520;j++){const w=map(x,y),q=turn(w);pts.push(q);tm.push(T);if(q[0]>4.6)break;const v=vel(x,y),n=max(hypot(...v),1e-3),h=.05*min(1,max(.25,(hypot(x-m[0],y-m[1])-R)*2)),x1=x+v[0]/n*h/2,y1=y+v[1]/n*h/2,v1=vel(x1,y1),n1=max(hypot(...v1),1e-3);x+=v1[0]/n1*h;y+=v1[1]/n1*h;const e=hypot(x-m[0],y-m[1]);if(e<R*1.004){x=m[0]+(x-m[0])*R*1.004/e;y=m[1]+(y-m[1])*R*1.004/e;}const w2=map(x,y);T+=hypot(w2[0]-w[0],w2[1]-w[1])*hypot(w2[0]-w[0],w2[1]-w[1])/max(n1*h,1e-6);}
    tm.length=pts.length;out.push({pts,tm,T:tm[tm.length-1]});}return out;}};})();
/* ---------- Issiqlik ---------- */
})(globalThis.PhysicsScenes);
