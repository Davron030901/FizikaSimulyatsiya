/* Sirt naqshlari: yog'och, metall, o't, asfalt, sayyoralar va h.k. Rasm fayllari yo'q, hammasi brauzerning o'zida bir marta chiziladi. */
(function(){'use strict';
const N=256,dom=typeof document!=='undefined'&&!!document.createElement,clamp=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const rnd=(i,j=0)=>{const s=Math.sin(i*127.1+j*311.7+11.7)*43758.5453;return s-Math.floor(s);};
/** Chetlari ulanadigan shovqin jadvali: p — eng yirik katak soni. */
const tables={};
function noise(p=4,oct=6){
 const key=p+'/'+oct;if(tables[key])return tables[key];const a=new Float32Array(N*N);let amp=1,sum=0;
 for(let o=0,q=p;o<oct&&q<=N;o++,q*=2){const g=new Float32Array(q*q);for(let i=0;i<g.length;i++)g[i]=rnd(i,o*17+p);const s=q/N;
  for(let y=0;y<N;y++){const v=y*s,j=Math.floor(v),f=v-j,fy=f*f*(3-2*f),r0=(j%q)*q,r1=((j+1)%q)*q;for(let x=0;x<N;x++){const u=x*s,i=Math.floor(u),e=u-i,fx=e*e*(3-2*e),i0=i%q,i1=(i+1)%q;a[y*N+x]+=amp*mix(mix(g[r0+i0],g[r0+i1],fx),mix(g[r1+i0],g[r1+i1],fx),fy);}}
  sum+=amp;amp*=.5;}
 for(let i=0;i<a.length;i++)a[i]/=sum;
 return tables[key]=(u,v)=>{u=(u-Math.floor(u))*N;v=(v-Math.floor(v))*N;const i=u|0,j=v|0,fx=u-i,fy=v-j,i1=(i+1)&255,r0=(j&255)*N,r1=((j+1)&255)*N,i0=i&255;return mix(mix(a[r0+i0],a[r0+i1],fx),mix(a[r1+i0],a[r1+i1],fx),fy);};
}
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
/** fn(u,v,o) har bir piksel uchun o.r,o.g,o.b (0–255), o.h (balandlik), o.k (g'adir-budurlik 0–1) ni beradi. */
function paint(w,h,fn,{bump=0,rough=false}={}){
 const T=globalThis.THREE,c=sheet(w,h),x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data,H=bump?new Float32Array(w*h):null,o={r:0,g:0,b:0,h:0,k:.6},rc=rough?sheet(w,h):null,ri=rc&&rc.getContext('2d').createImageData(w,h);
 for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++,n++){fn(i/w,j/h,o);d[n*4]=o.r;d[n*4+1]=o.g;d[n*4+2]=o.b;d[n*4+3]=255;if(H)H[n]=o.h;if(ri){ri.data[n*4]=0;ri.data[n*4+1]=clamp(o.k,0,1)*255;ri.data[n*4+2]=0;ri.data[n*4+3]=255;}}
 x.putImageData(im,0,0);const wrap=(cv,srgb)=>{const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t;},out={map:wrap(c,true)};
 if(H){const nc=sheet(w,h),nx=nc.getContext('2d'),ni=nx.createImageData(w,h);for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++,n++){const dx=(H[j*w+(i+1)%w]-H[j*w+(i+w-1)%w])*bump,dy=(H[((j+1)%h)*w+i]-H[((j+h-1)%h)*w+i])*bump,l=1/Math.hypot(dx,dy,1);ni.data[n*4]=(-dx*l*.5+.5)*255;ni.data[n*4+1]=(dy*l*.5+.5)*255;ni.data[n*4+2]=(l*.5+.5)*255;ni.data[n*4+3]=255;}nx.putImageData(ni,0,0);out.normalMap=wrap(nc,false);}
 if(ri){rc.getContext('2d').putImageData(ri,0,0);out.roughnessMap=wrap(rc,false);}
 return out;
}
/* Kulrang naqshlar jism rangiga ko'paytiriladi: bitta yog'och naqshi har xil tusdagi taxtaga yaraydi. */
const recipes={
 /** Yog'och tolasi (u bo'ylab). */
 wood(){const a=noise(4),b=noise(32,3);return paint(512,256,(u,v,o)=>{const w=a(u*.5,v)*.55,ring=Math.sin((v*9+w*7)*Math.PI*2)*.5+.5,f=b(u*.25,v*4),g=.74+.2*ring*(.6+.4*f)+.1*(f-.5);o.r=clamp(255*g,0,255);o.g=clamp(250*(g-.02),0,255);o.b=clamp(240*(g-.05),0,255);o.h=ring*.5+f;o.k=.5+.25*f;},{bump:1.1,rough:true});},
 /** Silliqlangan metall: mayda yo'l-yo'l tirnalishlar. */
 steel(){const b=noise(64,3),a=noise(4,4);return paint(256,256,(u,v,o)=>{const f=b(u*.06,v*2.7),g=.86+.18*(f-.5)+.08*(a(u,v)-.5);o.r=o.g=o.b=clamp(255*g,0,255);o.h=f;o.k=.62+.7*(f-.5)+.3*(a(u,v)-.5);},{bump:.5,rough:true});},
 iron(){const a=noise(16,5);return paint(256,256,(u,v,o)=>{const f=a(u,v);o.r=o.g=o.b=clamp(255*(.8+.3*(f-.5)),0,255);o.h=f;o.k=.75;},{bump:2.2});},
 rubber(){const a=noise(32,4);return paint(256,256,(u,v,o)=>{const f=a(u,v);o.r=o.g=o.b=clamp(255*(.9+.2*(f-.5)),0,255);o.h=f;},{bump:1.3});},
 felt(){const a=noise(64,3),b=noise(4,4);return paint(256,256,(u,v,o)=>{const f=a(u,v),g=.86+.22*(f-.5)+.12*(b(u,v)-.5);o.r=o.g=o.b=clamp(255*g,0,255);o.h=f;},{bump:1.6});},
 plaster(){const a=noise(8,6);return paint(256,256,(u,v,o)=>{const f=a(u,v);o.r=o.g=o.b=clamp(255*(.93+.14*(f-.5)),0,255);o.h=f;},{bump:1.2});},
 concrete(){const a=noise(4,6),b=noise(64,3);return paint(512,512,(u,v,o)=>{const f=a(u,v),s=b(u*2,v*2),g=.8+.3*(f-.5)+.16*(s-.5);o.r=clamp(255*g,0,255);o.g=clamp(252*g,0,255);o.b=clamp(245*g,0,255);o.h=f*.6+s*.7;o.k=.85;},{bump:1.4});},
 asphalt(){const a=noise(4,5),b=noise(128,2);return paint(512,512,(u,v,o)=>{const f=a(u,v),s=b(u*2,v*2),p=s>.72?1.35:1,g=(.62+.2*(f-.5)+.55*(s-.5))*p;o.r=o.g=clamp(235*g,0,255);o.b=clamp(242*g,0,255);o.h=s;},{bump:2.4});},
 grass(){const a=noise(4,5),b=noise(64,3),c=noise(16,4);return paint(512,512,(u,v,o)=>{const f=a(u,v),s=b(u*1.5,v*1.5),t=c(u,v),l=.56+.5*(s-.42)+.26*(f-.5);o.r=clamp(mix(84,160,t*.62+.2*(f-.3))*l*1.55,0,255);o.g=clamp(mix(118,160,t)*l*1.6,0,255);o.b=clamp(62*l*1.35,0,255);o.h=s;},{bump:2.6});},
 snow(){const a=noise(4,6),b=noise(64,3);return paint(256,256,(u,v,o)=>{const f=a(u,v),s=b(u,v),g=.9+.12*(f-.5)+.07*(s-.5);o.r=clamp(236*g+6,0,255);o.g=clamp(243*g+6,0,255);o.b=clamp(255*g+6,0,255);o.h=f+.3*s;},{bump:1.6});},
 ice(){const a=noise(4,6),b=noise(8,5);const t=paint(512,512,(u,v,o)=>{const f=a(u,v),s=Math.abs(b(u,v)-.5),cr=smooth(.012,0,s),g=.88+.2*(f-.5)+.12*cr;o.r=clamp(188*g,0,255);o.g=clamp(222*g+8,0,255);o.b=clamp(246*g+12,0,255);o.h=f*.2+cr*.4;o.k=.1+.5*cr+.3*(f-.4);},{bump:.6,rough:true});const x=t.map.image.getContext('2d');x.strokeStyle='rgba(255,255,255,.35)';for(let i=0;i<60;i++){x.lineWidth=.6+rnd(i)*1.1;x.beginPath();const px=rnd(i,1)*512,py=rnd(i,2)*512,r=60+rnd(i,3)*240,s=rnd(i,4)*6.3;x.arc(px,py,r,s,s+.3+rnd(i,5)*.7);x.stroke();}return t;},
 tile(){const a=noise(8,5);return paint(512,512,(u,v,o)=>{const U=u*4,V=v*4,i=Math.floor(U),j=Math.floor(V),e=Math.min(U-i,1-U+i,V-j,1-V+j),q=smooth(.012,.03,e),f=a(u,v),g=(.76+.1*rnd(i,j)+.14*(f-.5))*mix(.45,1,q);o.r=clamp(240*g,0,255);o.g=clamp(244*g,0,255);o.b=clamp(250*g,0,255);o.h=q*.8+f*.05;o.k=mix(.95,.28+.2*f,q);},{bump:2,rough:true});},
 brick(){const a=noise(16,5);return paint(512,512,(u,v,o)=>{const V=v*10,j=Math.floor(V),U=u*5+(j%2)*.5,i=Math.floor(U),e=Math.min((U-i)*2,(1-U+i)*2,V-j,1-V+j),q=smooth(.05,.11,e),f=a(u,v),c=.8+.35*(rnd(i%5,j)-.5)+.3*(f-.5);o.r=mix(150,178*c,q);o.g=mix(145,92*c,q);o.b=mix(138,70*c,q);o.h=q+f*.35;},{bump:2.2});},
 sand(){const a=noise(4,6),b=noise(128,2);return paint(256,256,(u,v,o)=>{const f=a(u,v),s=b(u,v),g=.82+.25*(f-.5)+.2*(s-.5);o.r=clamp(232*g,0,255);o.g=clamp(204*g,0,255);o.b=clamp(156*g,0,255);o.h=f*2+s*.5;},{bump:1.6});},
 rock(){const a=noise(4,6),b=noise(16,5);return paint(512,512,(u,v,o)=>{const f=a(u,v),s=b(u,v),g=.6+.7*(f-.5)+.45*(s-.5);o.r=clamp(196*g,0,255);o.g=clamp(182*g,0,255);o.b=clamp(166*g,0,255);o.h=f*2+s;},{bump:3});},
 bark(){const a=noise(32,4);return paint(256,256,(u,v,o)=>{const f=a(u*2,v*.3),g=.6+.9*(f-.5);o.r=clamp(150*g,0,255);o.g=clamp(112*g,0,255);o.b=clamp(78*g,0,255);o.h=f;},{bump:2.5});},
};
/* ---------- Sayyoralar: ekvatorial proyeksiya, u — uzunlama, v — kenglama ---------- */
/** Yer quruqliklari: Natural Earth (jamoat mulki) xaritasidan 2° li katakka o'girilgan, har katak bitta bit. */
const LAND='AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABf+Af/gAAAAAAAAAAAAAAAAAAAAAAAf/////wAABAAAAABgAAAAAAAAAAAAAf+////wAAZAAAAABkAAAAAAAAAAAACz4f///wAAYAAAAAAHwAAAAAAAAAAOingAf//wAAAAAAAAf/4ADAAAAAAADey34AP//gAAAAAMBD///8DAAABjwADfy3/gP//gAAA4AMDf//////wAP///////////////g4NEDf//////wAP///////////////gANAAgAAAAAAAAD///////////////9////////////+CP/////xg4B4AAAH9////////////+AP/////gHgA4AAAH5///////////PwAHoP///gH0AAAAAH4//////////yIAADAB///8H+AAAAGDx/////////8A4AAAAA////v/gAAAOCr/////////wA4AAAAAP///v/wAAALv///////////AwAAAAAP/////wAAAD////////////AAAAAAAD////6QAAAD///////////9AAAAAAAD////8AAAAB///////////5AAAAAAAD////8AAAAB/f4ff//////wAAAAAAAD////gAAAAP5vwPP//////iAAAAAAAD////AAAAAfiv3/n/////+CAAAAAAAD///+AAAAAfCDf/n////+MCAAAAAAAB///8AAAAAOeBP///////EOAAAAAAAA///8AAAAAH+AA///////EsAAAAAAAAf//wAAAAAP/gB///////ggAAAAAAAAP//wAAAAAf/7////////gAAAAAAAAAD/AwAAAAAf////f/////gAAAAAAAAAB/AQAAAAB///+/n/////AAAAAAAAAAA+AAAAAAD/////0/////AAAAAAAAAAAeAAAAAAD////f/D///8AAAAAAAAAAAfEAAAAAD////v/B/z/AAAAAAAAAAAAPMAAAAAD////v+A/B+AAAAAAAAAAAADMAAAAAD////34A+B/AgAAAAAAAAAAAPAAAAAH////3wAcAfggAAAAAAAAAAAHAAAAAH////+AAcAfgAAAAAAAAAAAABDaAAAD////9gAMATAAAAAAAAAAAAAAH/AAAB/////gAKAQAIAAAAAAAAAAAAH/gAAA/////gACAICIAAAAAAAAAAAAH/8AAAfH///AAAAMGAAAAAAAAAAAAAH/+AAAAB//+AAAAUOAAAAAAAAAAAAAP/+AAAAD//8AAAAcegAAAAAAAAAAAAP//gAAAD//4AAAAMeggAAAAAAAAAAAP//8AAAB//wAAAAGcguAAAAAAAAAAAP///AAAA//wAAAACAAPgAAAAAAAAAAP///AAAA//wAAAAAAAHwAAAAAAAAAAP///AAAA//wAAAAAAACQAAAAAAAAAAH///AAAAf/wAAAAAAAAAAAAAAAAAAAD//+AAAA//wgAAAAABxAAAAAAAAAAAD//+AAAA//wgAAAAAPxgAAAAAAAAAAD//+AAAA//zgAAAAAf/gAAAAAAAAAAAf/8AAAA//DgAAAAAf/gAAAAAAAAAAAf/8AAAAf/DAAAAAD//4AAAAAAAAAAAf/4AAAAf/DAAAAAH//4AAAAAAAAAAA//AAAAAf+CAAAAAH//8AAAAAAAAAAA//AAAAAf+AAAAAAH//+AAAAAAAAAAA/+AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAHwAAAAAAD4f8AAAAAAAAAAA/4AAAAAAAAAAAAACAH4AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB/AAAAAAAAAAAAAAAAAAAEAAAAAAAAB+AAAAAAAAAAAAAAAAAQAMAAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAD4AAAAAAAAAAAAAAAAAAAgAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAA/AB/////gAAAAAAAAAAAsAAAAAAADv/8H//////gAAAAAAAAAA+AAAAH/////8////////gAAAAAAGeI+AAAD///////////////gAAB//////8AAAH//////////////+AAA///////gAAP///////////////8AAA//////4ABg////////////////8AAAf///////Hj////////////////wAAAf/////////////////////////wAAAB///////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
let bits=null;const cell=(i,j)=>{if(!bits)bits=atob(LAND);i=((i%180)+180)%180;j=clamp(j,0,89);const n=j*180+i;return bits.charCodeAt(n>>3)>>(7-(n&7))&1;};
const land=(u,v)=>{const x=u*180-.5,y=v*90-.5,i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j;return mix(mix(cell(i,j),cell(i+1,j),f),mix(cell(i,j+1),cell(i+1,j+1),f),g);};
const bands=(list)=>(v,o,k=1)=>{const x=clamp(v,0,.999)*(list.length-1),i=Math.floor(x),f=smooth(0,1,x-i),a=list[i],b=list[i+1];o.r=mix(a[0],b[0],f)*k;o.g=mix(a[1],b[1],f)*k;o.b=mix(a[2],b[2],f)*k;};
/** Kraterlar balandligi: har bir krater faqat o'z atrofidagi piksellarga yoziladi. */
const craters=(w,h,n,s)=>{const H=new Float32Array(w*h);for(let i=0;i<n;i++){const cx=rnd(i,s)*w,cy=(.08+.84*rnd(i,s+1))*h,r=(.007+.05*Math.pow(rnd(i,s+2),4))*h,q=1/Math.max(.25,Math.sin(cy/h*Math.PI)),R=r*1.25;
 for(let y=Math.max(0,Math.floor(cy-R));y<=Math.min(h-1,cy+R);y++)for(let x=Math.floor(cx-R*q);x<=cx+R*q;x++){const d=Math.hypot((x-cx)/q,y-cy)/r;if(d<1.25)H[y*w+((x%w)+w)%w]+=d<.85?-.5*(1-d*d*.6):.5*(1-Math.abs(d-1)/.25);}}
 return (u,v)=>H[Math.min(h-1,v*h|0)*w+Math.min(w-1,u*w|0)];};
Object.assign(recipes,{
 earth(){const a=noise(4,6),b=noise(16,5);return paint(1024,512,(u,v,o)=>{const g=(b(u*2,v*2)-.5)*.012,L=land(u+g,v-g)+(b(u*3,v*3)-.5)*.3,lat=Math.abs(v-.5)*2,f=b(u*2,v*2),ice=v>.5?smooth(.76,.82,lat+(f-.5)*.06):smooth(.86,.93,lat+(f-.5)*.12);
   if(L>.5){const dry=smooth(.22,.1,Math.abs(lat-.27))*smooth(.35,.6,a(u*1.3+.2,v*1.3)+.14),cold=smooth(.52,.8,lat),k=.72+.55*f;o.r=mix(mix(62,196,dry),128,cold*.7)*k;o.g=mix(mix(104,164,dry),126,cold*.6)*k;o.b=mix(mix(48,104,dry),102,cold*.6)*k;o.h=.35+f*.5;}
   else{const s=smooth(.2,.5,L);o.r=mix(10,30,s);o.g=mix(44,104,s)+8*(f-.5);o.b=mix(104,142,s)+14*(f-.5);o.h=0;}
   o.k=L>.5?.95:.35;if(ice>0){o.r=mix(o.r,238,ice);o.g=mix(o.g,244,ice);o.b=mix(o.b,250,ice);o.k=mix(o.k,.7,ice);}
   const c=smooth(.55,.72,a(u*2+.31,v*3+.17)*.62+b(u*2,v*3+.4)*.42)*.8;o.r=mix(o.r,250,c*.92);o.g=mix(o.g,252,c*.92);o.b=mix(o.b,255,c*.92);o.k=mix(o.k,.95,c);},{bump:1.6,rough:true});},
 moon(){const a=noise(4,6),b=noise(32,4),c=craters(1024,512,260,3);return paint(1024,512,(u,v,o)=>{const m=smooth(.44,.62,a(u,v)),h=c(u,v),g=.78-.34*m*smooth(.75,.35,Math.abs(v-.42)*2)+.16*(b(u,v)-.5)+.15*h;o.r=clamp(222*g,0,255);o.g=clamp(218*g,0,255);o.b=clamp(210*g,0,255);o.h=h*1.6+b(u,v)*.6;},{bump:2.4});},
 mars(){const a=noise(4,6),b=noise(16,5),c=craters(512,256,90,9);return paint(512,256,(u,v,o)=>{const f=a(u,v),g=.82+.5*(f-.5)+.2*(b(u,v)-.5)+.08*c(u,v),i=smooth(.86,.93,Math.abs(v-.5)*2+(f-.5)*.1),d=smooth(.5,.66,a(u+.4,v+.2));o.r=clamp(mix(214,140,d)*g,0,255);o.g=clamp(mix(120,76,d)*g,0,255);o.b=clamp(mix(74,54,d)*g,0,255);o.r=mix(o.r,240,i);o.g=mix(o.g,240,i);o.b=mix(o.b,240,i);o.h=f+.5*c(u,v);},{bump:2});},
 jupiter(){const a=noise(4,6),b=noise(8,5),B=bands([[150,130,112],[176,150,126],[208,186,158],[156,108,76],[226,208,182],[236,222,200],[172,112,74],[214,170,126],[238,226,206],[190,140,100],[222,200,170],[160,130,108],[140,122,108]]);return paint(1024,512,(u,v,o)=>{const w=(a(u,v)-.5)*.055+(b(u*2,v*3)-.5)*.022;B(clamp(v+w,0,1),o,.9+.22*(b(u,v*4)-.5));const dx=(u-.64)/.055,dy=(v-.63)/.042,d=dx*dx+dy*dy;if(d<1.4){const q=smooth(1.4,.6,d);o.r=mix(o.r,196,q);o.g=mix(o.g,92,q);o.b=mix(o.b,62,q);}});},
 saturn(){const a=noise(4,5),B=bands([[170,150,112],[198,176,132],[222,200,156],[206,182,136],[232,214,172],[240,224,186],[220,196,150],[230,210,168],[200,176,130],[176,154,116]]);return paint(512,256,(u,v,o)=>B(clamp(v+(a(u,v)-.5)*.02,0,1),o,1));},
 venus(){const a=noise(4,6);return paint(512,256,(u,v,o)=>{const f=a(u+.15*Math.sin(v*6),v*1.6);o.r=clamp(214+70*(f-.5),0,255);o.g=clamp(184+80*(f-.5),0,255);o.b=clamp(126+80*(f-.5),0,255);});},
 mercury(){const b=noise(16,5),c=craters(512,256,170,21);return paint(512,256,(u,v,o)=>{const h=c(u,v),g=.74+.3*(b(u,v)-.5)+.16*h;o.r=clamp(188*g,0,255);o.g=clamp(176*g,0,255);o.b=clamp(162*g,0,255);o.h=h*1.4+b(u,v);},{bump:2.2});},
 uranus(){const a=noise(4,4);return paint(256,128,(u,v,o)=>{const f=a(u,v);o.r=150+20*(f-.5);o.g=212+16*(f-.5);o.b=222+10*(f-.5);});},
 neptune(){const a=noise(4,5);return paint(512,256,(u,v,o)=>{const f=a(u,v*3);o.r=clamp(52+70*(f-.4),0,255);o.g=clamp(96+80*(f-.4),0,255);o.b=clamp(214+50*(f-.4),0,255);});},
 sun(){const a=noise(8,6),b=noise(32,4);return paint(1024,512,(u,v,o)=>{const f=a(u,v),s=b(u*2,v*2),g=.62+.7*(f-.5)+.7*(s-.5);o.r=255;o.g=clamp(120+175*g,0,255);o.b=clamp(-30+190*g*g,0,255);});},
 gas(){const a=noise(4,6);return paint(512,256,(u,v,o)=>{const f=a(u,v*2);o.r=o.g=o.b=clamp(255*(.8+.5*(f-.5)),0,255);});},
});
const cache={};
globalThis.PhysicsTextures={noise,rnd,paint,sheet,smooth,mix,land,names:Object.keys(recipes),
 /** Naqshni bir marta chizadi. Brauzerdan tashqarida (testlarda) null. */
 get(name){if(!dom||!globalThis.THREE)return null;if(!(name in cache)){if(!recipes[name])throw Error('Naqsh topilmadi: '+name);cache[name]=recipes[name]();}return cache[name];}};
})();
