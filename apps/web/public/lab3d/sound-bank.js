/* Tovushlar banki: yozib olingan fayl yo'q, har bir tovush fizik modeldan hisoblanadi.
   Zarba — jismning xususiy tebranishlari yig'indisi: chastotasi shaklidan, so'nishi moddasidan (yog'och tez, po'lat sekin so'nadi) olinadi.
   Suv — havo pufakchalari tebranishi, dvigatel — silindrlardagi portlashlar ketma-ketligi, tor — Karplus–Strong modeli.
   Fayl Node'da (testda), brauzerda va Worker ichida bir xil ishlaydi. */
(function bank(G){'use strict';
const SR=44100,{PI,sin,cos,tan,exp,abs,min,max,sqrt,pow,floor,ceil,round,tanh,sign}=Math,W2=2*PI;
/** Takrorlanadigan tasodif: bitta tovush har safar bir xil chiqadi. */
const dice=seed=>{let a=(seed*2654435761)>>>0||1;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};};
/** Yozuv tasmasi. wrap — halqa: oxiridan oshgan dum boshiga tushadi, shuning uchun takrorlanganda choki sezilmaydi. */
const tape=(sec,wrap)=>{const x=new Float32Array(ceil(sec*SR));x.wrap=!!wrap;return x;};
const put=(x,i,v)=>{if(i<x.length)x[i]+=v;else if(x.wrap)x[i%x.length]+=v;};
/** So'nuvchi sinusoida: jismning bitta xususiy tebranishi. */
function ring(x,at,f,tau,a,ph=0){
 if(!(f>0)||f>SR*.45||!(a!==0)||!(tau>0))return;const w=W2*f/SR,r=exp(-1/(tau*SR)),c=2*r*cos(w),d=r*r;let i=floor(at*SR),y1=a*sin(ph-w)/r,y2=a*sin(ph-2*w)/d;const n=min(x.wrap?i+x.length:x.length,i+ceil(tau*SR*8));
 for(;i<n;i++){const y=c*y1-d*y2;y2=y1;y1=y;if(i>=0)put(x,i,y);}
}
/** Chastotasi f0 dan f1 ga siljiydigan so'nuvchi tovush; rise — kirish vaqti. */
function glide(x,at,f0,f1,tau,a,o={}){const i0=floor(at*SR),n=ceil((o.len||tau*7)*SR),rise=(o.rise||.0015)*SR,g=o.glide||tau*2;let ph=o.ph||0;for(let j=0;j<n;j++){const t=j/SR,f=f1+(f0-f1)*exp(-t/g);ph+=W2*min(f,SR*.45)/SR;const e=(j<rise?j/rise:1)*exp(-t/tau)*(n-j<400?(n-j)/400:1);put(x,i0+j,a*e*(o.sat?tanh(o.sat*sin(ph))/tanh(o.sat):sin(ph)));}}
/** Holat o'zgaruvchili filtr: 0 — past, 1 — oraliq, 2 — yuqori chastotalar o'tadi. */
function svf(mode){let a=0,b=0,lf=0,lq=0,g=0,k=0,h=0;return (v,f,q)=>{if(f!==lf||q!==lq){lf=f;lq=q;g=tan(PI*min(f,SR*.45)/SR);k=1/q;h=1/(1+g*(g+k));}const v3=v-b,v1=h*a+g*h*v3,v2=b+g*v1;a=2*v1-a;b=2*v2-b;return mode===0?v2:mode===1?v1*k:v-k*v1-v2;};}
const LOW=0,BAND=1,HIGH=2;
/** Shovqin portlashi: filtr chastotasi f dan f1 ga siljiydi. */
function puff(x,at,len,a,R,o={}){const F=svf(o.m??BAND),i0=floor(at*SR),n=ceil(len*SR),att=max(1,(o.att??.001)*SR),dec=o.dec??len/4.6,f=o.f||1000,f1=o.f1||f,q=o.q||.8;for(let j=0;j<n;j++){const u=j/n,e=(j<att?j/att:exp(-(j-att)/SR/dec))*(n-j<200?(n-j)/200:1);put(x,i0+j,a*e*F(R()*2-1,f*pow(f1/f,u),q));}}
/** Halqa uchun uzluksiz shovqin: boshi va oxiri bir-biriga silliq ulanadi. make(i, n) — bitta namuna. */
function seam(n,make,fade=.35){const f=floor(min(fade*SR,n*.4)),y=new Float32Array(n),h=new Float32Array(f);for(let i=0;i<n+f;i++){const v=make(i);if(i<n)y[i]=v;else h[i-n]=v;}for(let i=0;i<f;i++){const u=i/f;y[i]=y[i]*sqrt(u)+h[i]*sqrt(1-u);}return y;}
/** Halqani filtrdan o'tkazish: birinchi aylanishda filtr tinchiydi, ikkinchisida yoziladi. */
function round2(x,F){const n=x.length,y=new Float32Array(n);y.wrap=true;for(let i=max(0,n-SR);i<n;i++)F(x[i],i);for(let i=0;i<n;i++)y[i]=F(x[i],i);return y;}
const pinkish=R=>{let a=0,b=0,c=0;return ()=>{const w=R()*2-1;a=.99765*a+w*.099046;b=.963*b+w*.2965164;c=.57*c+w*1.0526913;return (a+b+c+w*.1848)*.22;};};
const brownish=R=>{let a=0;return ()=>{a=(a+(R()*2-1)*.06)*.9965;return a*1.9;};};
/** Halqa ichida sekin o'zgaruvchan qiymat (0…1): bir nechta butun davrli sinuslardan yig'iladi. */
const drift=(n,R,k=5)=>{const L=Array.from({length:k},(_,i)=>[i+1,R()*W2,1/(1+i*.6)]),s=L.reduce((q,l)=>q+l[2],0);const m=2048,y=new Float32Array(m+1);for(const [q,p,a] of L)for(let i=0;i<=m;i++)y[i]+=a*sin(W2*q*i/m+p);return i=>{const u=i/n*m,j=u|0;return .5+.675*(y[j]+(y[j+1]-y[j])*(u-j))/s;};};
const mix=(y,x,a=1)=>{for(let i=0;i<y.length;i++)y[i]+=a*x[i%x.length];return y;};
/** Bitta davr jadvali: garmonikalar [tartibi, kuchi, fazasi] bir marta qo'shiladi, keyin faqat o'qiladi (u — davrlar soni). */
const wave=(L,m=4096)=>{const y=new Float32Array(m+1);for(const [h,a,p] of L)for(let i=0;i<=m;i++)y[i]+=a*sin(W2*h*i/m+(p||0));return u=>{u=(u-floor(u))*m;const i=u|0;return y[i]+(y[i+1]-y[i])*(u-i);};};
const rms=x=>{let s=0;for(const v of x)s+=v*v;return sqrt(s/x.length);},peak=x=>{let m=0;for(const v of x)m=max(m,abs(v));return m;};
/** Doimiy siljishni olib tashlaydi va belgilangan balandlikka keltiradi. */
function level(x,to,byRms){let a=0,b=0;const y=new Float32Array(x.length),n=x.length;const run=w=>{for(let i=0;i<n;i++){const v=x[i];b=v-a+.9975*b;a=v;if(w)y[i]=b;}};if(byRms){run(false);}run(true);const k=to/((byRms?rms(y):peak(y))||1);for(let i=0;i<n;i++)y[i]=byRms?softly(y[i]*k):y[i]*k;return y;}
const softly=v=>abs(v)<.6?v:sign(v)*(.6+.38*tanh((abs(v)-.6)/.38));

/* ---------- Zarba ---------- */
/** Shakllarning xususiy chastotalari nisbati: tayoq (ikki uchi erkin), taxta, plita, idish cheti, qo'ng'iroq, qisqichdagi plastina, naycha. */
const BAR=[1,2.756,5.404,8.933,13.34],BOARD=[1,1.83,2.41,3.12,4.35,5.2,6.6,8.1],PLATE=[1,1.47,1.99,2.58,3.31,4.2,4.93,5.8,6.75,7.9,9.3,11],RIM=[1,2.32,4.25,6.63,9.38],BELL=[.5,1,1.19,1.5,2,2.51,2.66,3.01,4.17,5.43],REED=[1,6.27,17.55],TUBE=[1,2.64,4.9,7.62,10.8];
/** Bitta zarba: f — asosiy chastota, set — nisbatlar, loss — moddaning ichki ishqalanishi, tc — tegish vaqti (yumshoq jismda uzun), fall — yuqori tonlar kuchi. */
function strike(x,at,o,R){const tc=o.tc??.0004,H=f=>{const q=2*f*tc,d=1-q*q;return abs(d)<.02?PI/4:min(1,abs(cos(PI*f*tc)/d));};o.set.forEach((r,i)=>{const f=o.f*r*(1+(R()-.5)*(o.jit??.012)),a=(i?(.35+1.1*R())*pow(r,-(o.fall??.6)):1)*H(f);ring(x,at,f,1/(PI*f*o.loss+(o.d??3)),o.g*a,R()*.6);});
 if(o.click)puff(x,at,o.cl??.012,o.g*o.click,R,{m:HIGH,f:o.cf??1800,q:.7,dec:o.cd??.0022});if(o.body)glide(x,at,o.body*1.25,o.body,o.bt??.03,o.g*(o.bg??.5),{rise:.001});}
/** Bir necha xil nusxa: ketma-ket zarbalar bir xil eshitilmasligi uchun. */
const takes=(n,sec,to,make)=>(R0,seed)=>Array.from({length:n},(_,i)=>{const x=tape(sec),R=dice(seed*31+i*7+3),m=min(x.length,floor(.015*SR));make(x,R,i,n);for(let j=0;j<m;j++)x[x.length-1-j]*=(j/m)**2;return level(x,to);});
const hitOf=(n,sec,to,o)=>takes(n,sec,to,(x,R)=>strike(x,.0005,{g:1,...o},R));
const loopOf=(sec,to,make)=>(R0,seed)=>{const R=dice(seed*17+5),x=make(R,floor(sec*SR));return [level(x,to,true)];};

/* ---------- Suv: har bir pufakcha — o'z chastotasida tebranib so'nadigan shar (Minnaert) ---------- */
/** r — pufakcha radiusi, mm. Yuzaga yaqinlashganda tovushi ko'tariladi. */
function blob(x,at,r,a,up=.1){const f=3000/r,d=130/r+7.2e-3/pow(r*1e-3,1.5),tau=1/d,i0=floor(at*SR),n=ceil(min(tau*7,.25)*SR);let ph=0;for(let j=0;j<n;j++){const t=j/SR;ph+=W2*min(f*(1+up*d*t),SR*.45)/SR;put(x,i0+j,a*exp(-d*t)*min(1,j/24)*sin(ph));}}
const rain=(x,sec,rate,R,o={})=>{const n=round(sec*rate);for(let i=0;i<n;i++){const u=R(),r=(o.r0??.5)*pow((o.r1??6)/(o.r0??.5),pow(u,o.p??1.6));blob(x,R()*sec,r,(o.g??.1)*pow(r,o.a??.9)*pow(R(),1.6),o.up??.08*R());}};

/* ---------- Tor ---------- */
function string(x,at,f,a,R,o={}){const n=floor(SR/f-.5),y=new Float32Array(n),i0=floor(at*SR),end=min(x.length,i0+floor((o.len||2.5)*SR));let s=0,p=floor(n*(o.pick||.18));for(let i=0;i<n;i++){s+=((R()*2-1)-s)*(o.hard??.55);y[i]=s;}const z=y.slice();for(let i=0;i<n;i++)y[i]=z[i]-.8*z[(i+p)%n];let k=0,b=0;const frac=SR/f-.5-n,g=pow(.001,1/(f*(o.t60||2)));let ap=0,apx=0;const c=(1-frac)/(1+frac);for(let i=i0;i<end;i++){const v=y[k],m=g*.5*(v+b);b=v;const q=c*m+apx-c*ap;apx=m;ap=q;y[k]=q;k=(k+1)%n;x[i]+=a*v;}}

/* ---------- Bank: har bir nom — [asosiy chastota (cho'zish uchun), hisoblovchi] ---------- */
const B={},L={};
const one=(name,f,make)=>{B[name]={f,make};},loop=(name,f,make)=>{L[name]={f,make,loop:true};};

/* Qo'l va asbob tugmalari */
one('tick',2400,takes(4,.05,.22,(x,R)=>{strike(x,.0005,{f:2350,set:[1,1.62,2.9],loss:.03,g:.7,tc:.0001,d:120},R);strike(x,.0068,{f:1750,set:[1,2.1],loss:.04,g:.35,tc:.0002,d:120},R);ring(x,.0005,520,.004,.25);}));
one('grab',230,takes(3,.14,.2,(x,R)=>{puff(x,0,.09,.5,R,{f:700,f1:420,q:.6,att:.006,dec:.018});glide(x,.002,180,120,.022,.6);puff(x,.012,.05,.16,R,{f:2600,q:.7,att:.004,dec:.01});}));
one('drop',160,takes(3,.2,.26,(x,R)=>{glide(x,.001,190,95,.03,.8);puff(x,0,.06,.6,R,{m:LOW,f:900,dec:.012});strike(x,.001,{f:410,set:BOARD,loss:.035,g:.3,tc:.0009},R);}));
one('click',2100,takes(4,.12,.32,(x,R)=>{strike(x,.0005,{f:1950,set:[1,1.71,2.63,4.1],loss:.02,g:.55,tc:.0001,d:140,click:.25},R);const d=.016+.006*R();strike(x,d,{f:1320,set:[1,2.05,3.4,5.2],loss:.018,g:1,tc:.0001,d:95,click:.4,body:260,bg:.35,bt:.012},R);}));
one('switch',1300,takes(4,.16,.36,(x,R)=>{puff(x,0,.02,.12,R,{f:1500,q:1,dec:.006,att:.004});strike(x,.012,{f:980,set:[1,1.9,2.7,4.2,6.1],loss:.02,g:1,tc:.00012,d:75,click:.6,body:210,bg:.6,bt:.014},R);strike(x,.019+.003*R(),{f:1500,set:[1,2.3,3.9],loss:.02,g:.4,tc:.0001,d:110},R);}));
one('relay',1700,takes(3,.12,.34,(x,R)=>{strike(x,.0005,{f:1650,set:[1,2.2,3.7,5.8],loss:.008,g:1,tc:.00008,d:60,click:.7,body:330,bg:.3,bt:.008},R);strike(x,.005+.002*R(),{f:2400,set:[1,1.9,3.1],loss:.01,g:.35,tc:.0001,d:90},R);}));
one('notch',900,takes(4,.08,.26,(x,R)=>{strike(x,.0005,{f:880,set:[1,2.3,3.6,5.7],loss:.03,g:1,tc:.00025,d:110,click:.22,body:190,bg:.5,bt:.012},R);}));

/* Metall */
one('metal',820,hitOf(4,1.6,.34,{f:820,set:BAR,loss:.00075,d:2.4,tc:.00016,fall:.55,click:.5,cf:2600}));
one('steel',1900,hitOf(4,.9,.34,{f:1900,set:[1,1.41,2.76,3.9,5.4],loss:.0009,d:5,tc:.00009,fall:.45,click:.5,cf:3500}));
one('iron',310,takes(4,1.2,.4,(x,R)=>{strike(x,.0005,{f:310,set:PLATE,loss:.0022,d:5,tc:.00028,fall:.35,g:1,click:.45,cf:1500,body:92,bg:.8,bt:.05},R);}));
one('sheet',190,takes(3,1.4,.38,(x,R)=>{strike(x,.0005,{f:190,set:[...PLATE,12.7,14.6,17,19.8,23],loss:.0016,d:4,tc:.0003,fall:.12,g:1,click:.5,jit:.05},R);}));
one('weight',2300,takes(4,.8,.3,(x,R)=>{strike(x,.0005,{f:2300,set:[1,1.58,2.4,3.35],loss:.0016,d:9,tc:.0001,fall:.5,g:.8,click:.3,cf:3000},R);strike(x,.0005,{f:640,set:[1,1.9,2.8],loss:.012,d:24,tc:.0003,g:.45},R);strike(x,.032+.02*R(),{f:2360,set:[1,1.6],loss:.0016,d:12,tc:.0001,g:.22},R);}));
one('coin',4200,takes(4,.7,.28,(x,R)=>{const f=4200*(1+(R()-.5)*.06);for(const [t,g] of [[.0005,1],[.052+.02*R(),.5],[.09+.02*R(),.3],[.118+.02*R(),.18]])strike(x,t,{f,set:[1,1.62,2.33,3.1],loss:.0009,d:12,tc:.00006,fall:.4,g,click:.25,cf:4500},R);}));
one('chain',2600,takes(3,.5,.26,(x,R)=>{for(let i=0;i<9;i++)strike(x,.004+.28*pow(R(),1.3),{f:2000+2600*R(),set:[1,1.7,2.9],loss:.004,d:40,tc:.0001,g:.35+.6*R(),click:.3},R);}));
one('ball',1900,takes(4,.3,.36,(x,R)=>{const f=3400*(1+(R()-.5)*.08);ring(x,.0005,f,.0009,1.4);ring(x,.0005,f*1.9,.0006,.7);strike(x,.0005,{f:1900,set:[1,2.4,3.7],loss:.006,d:45,tc:.0001,g:.4},R);strike(x,.0005,{f:330,set:[1,2.2],loss:.03,d:30,tc:.0006,g:.22},R);puff(x,0,.006,.5,R,{m:HIGH,f:3000,dec:.0008});}));
one('ding',1175,takes(2,1.8,.26,(x,R)=>{strike(x,.0005,{f:1175,set:[1,2.0,3.01,4.17,5.43],loss:.0006,d:1.7,tc:.0002,fall:1.1,g:1,jit:.004},R);ring(x,.0005,1177.6,.45,.35);}));
one('gong',150,takes(1,3.2,.4,(x,R)=>{strike(x,.0005,{f:150,set:[1,1.48,2.02,2.6,3.2,4.1,5.3,6.6,8.2,10.1],loss:.0015,d:.9,tc:.0016,fall:.5,g:1,jit:.02},R);}));
one('squeak',1300,takes(3,.34,.16,(x,R)=>{let ph=0;const n=floor(.3*SR),f0=1050+500*R();for(let i=0;i<n;i++){const u=i/n,f=f0*(1+.35*sin(PI*u)+.02*sin(W2*31*i/SR));ph+=W2*f/SR;x[i]+=.6*sin(PI*u)*(.7+.3*sin(W2*38*i/SR))*(sin(ph)+.45*sin(2*ph+.4)+.3*sin(3*ph)+.15*sin(4*ph));}}));

/* Yog'och, plastmassa, tosh, rezina, qog'oz */
one('wood',340,hitOf(5,.4,.4,{f:340,set:BOARD,loss:.021,d:16,tc:.00035,fall:.35,click:.3,cf:1100,cd:.003,body:120,bg:.35,bt:.022}));
one('block',780,hitOf(5,.26,.34,{f:780,set:[1,2.57,4.05,6.2],loss:.017,d:22,tc:.0002,fall:.55,click:.3,cf:1800}));
one('plank',140,takes(4,.6,.44,(x,R)=>{strike(x,.0005,{f:140,set:BOARD,loss:.03,d:11,tc:.0009,fall:.25,g:1,click:.35,cf:700,cd:.005,body:68,bg:.8,bt:.05},R);}));
one('plastic',620,hitOf(4,.22,.32,{f:620,set:[1,1.7,2.55,3.9,5.8],loss:.045,d:30,tc:.0003,fall:.4,click:.3,cf:1500}));
one('stone',1150,takes(4,.24,.38,(x,R)=>{strike(x,.0005,{f:1150,set:[1,1.55,2.3,3.4,4.8],loss:.013,d:55,tc:.00013,fall:.25,g:1,click:.7,cf:2400,cd:.0016,body:240,bg:.4,bt:.012},R);}));
one('brick',520,takes(4,.3,.42,(x,R)=>{strike(x,.0005,{f:520,set:[1,1.7,2.4,3.6,5.1],loss:.03,d:40,tc:.0003,fall:.2,g:1,click:.8,cf:1200,cd:.004,body:110,bg:.7,bt:.03},R);for(let i=0;i<5;i++)puff(x,.02+.1*R(),.01,.12*R(),R,{f:2500+2500*R(),q:2,dec:.002});}));
one('ceramic',1650,hitOf(4,.4,.3,{f:1650,set:RIM,loss:.004,d:16,tc:.00013,fall:.6,click:.4,cf:3000}));
one('bounce',230,takes(4,.3,.44,(x,R)=>{glide(x,.0005,(300+30*R()),150,.034,1,{glide:.02});ring(x,.0005,610+60*R(),.012,.45);ring(x,.0005,1180+90*R(),.007,.2);puff(x,0,.03,.5,R,{m:LOW,f:1500,dec:.005});}));
one('thud',70,takes(4,.5,.55,(x,R)=>{glide(x,.0005,120+18*R(),52,.055,1,{glide:.03,sat:1.2});puff(x,0,.16,.9,R,{m:LOW,f:620,f1:180,q:.7,dec:.03});ring(x,.001,168+20*R(),.02,.35);for(let i=0;i<6;i++)puff(x,.01+.13*pow(R(),1.5),.012,.07*R(),R,{f:1500+2000*R(),q:1.5,dec:.003});}));
one('ground',60,takes(4,.7,.55,(x,R)=>{glide(x,.0005,92+12*R(),41,.08,1,{glide:.04,sat:1.4});puff(x,0,.3,1,R,{m:LOW,f:420,f1:110,q:.6,dec:.06});for(let i=0;i<22;i++)puff(x,.015+.36*pow(R(),1.8),.014,.16*pow(R(),2),R,{f:900+2600*R(),q:1.2,dec:.004});}));
one('sand',400,takes(3,.55,.36,(x,R)=>{puff(x,0,.2,.8,R,{m:LOW,f:700,f1:260,dec:.03});for(let i=0;i<170;i++)puff(x,.004+.42*pow(R(),2),.004,.35*pow(R(),2),R,{f:2200+4200*R(),q:1.2,dec:.0012});glide(x,.0005,96,58,.04,.6);}));
one('snow',400,takes(4,.4,.3,(x,R)=>{for(let i=0;i<150;i++){const u=pow(R(),1.25);puff(x,.002+.26*u,.005,.5*pow(R(),2)*(1-.6*u),R,{f:900+2600*R(),q:1.4,dec:.0018});}puff(x,0,.24,.35,R,{f:700,f1:420,q:.8,att:.02,dec:.06});}));
one('step',90,takes(5,.36,.34,(x,R)=>{const tap=(t,g)=>{const F=svf(BAND),i0=floor(t*SR),f=573*(1+.4*(R()-.5));for(let j=0;j<.08*SR;j++)put(x,i0+j,g*min(1,j/6)*exp(-j/SR/.0103)*F(R()*2-1,f,.68));ring(x,t,342*(1+.2*R()),.008,g*.19);glide(x,t,140,80,.02,g*.25);};tap(.002,1);tap(.085+.03*R(),.7);for(let i=0;i<140;i++)puff(x,.01+.2*R(),.005,.12*pow(R(),2.4),R,{f:900+4200*R(),q:.9,dec:.0011});puff(x,.03,.2,.3,R,{f:900,q:.6,att:.04,dec:.04});}));
one('paper',1500,takes(4,.42,.2,(x,R)=>{for(let i=0;i<130;i++){const t=R();puff(x,t*.36,.0035*(.4+R()),sin(PI*t)*pow(R(),3.4),R,{f:1730*pow(6,R()),q:1.6,dec:.0008});}puff(x,0,.4,.03,R,{f:3200,q:.5,att:.1,dec:.14});}));
one('card',900,takes(4,.12,.26,(x,R)=>{puff(x,0,.05,.8,R,{f:1900,f1:1200,q:.7,dec:.007});ring(x,.001,410+60*R(),.008,.5);ring(x,.001,930+90*R(),.005,.3);}));
one('fold',520,takes(4,.36,.24,(x,R)=>{for(let i=0;i<30;i++){const t=.27*pow(R(),.9);puff(x,t,.008,.55*pow(R(),2.2),R,{f:500+1900*R(),q:2.2,dec:.0024});if(R()<.25)ring(x,t,260+260*R(),.012,.22*R());}}));
one('cloth',600,takes(3,.34,.18,(x,R)=>{puff(x,0,.32,1,R,{f:850,f1:480,q:.5,att:.07,dec:.08});puff(x,.03,.2,.3,R,{f:2700,q:.6,att:.05,dec:.05});}));
one('rope',420,takes(4,.34,.22,(x,R)=>{const n=9+floor(6*R());let t=.004;for(let i=0;i<n;i++){t+=.012+.022*R();const a=.4+.6*R();ring(x,t,420*(1+.25*R()),.007,a);ring(x,t,980*(1+.2*R()),.0035,a*.55);puff(x,t,.007,a*.4,R,{f:1700,q:1.5,dec:.0016});}}));
one('creak',310,takes(3,.62,.24,(x,R)=>{const f0=430+110*R(),T=.5;let t=.01;for(;t<T;){const u=t/T,a=pow(sin(PI*u),.6)*(.5+.5*R()),f=f0*(1+.16*sin(PI*u*.5));for(const [k,g,h] of [[1,1,.006],[2.15,.7,.0035],[4.4,.8,.002]])ring(x,t,f*k,h,a*g,R());puff(x,t,.005,a*.25,R,{f:f*3,q:1,dec:.001});t+=1/((58+34*sin(PI*u))*(1+.28*(R()-.5)));}}));
one('cut',1200,takes(3,.34,.22,(x,R)=>{for(let i=0;i<70;i++){const u=R();puff(x,.03+.22*u,.007,.45*pow(R(),2),R,{f:900+2600*R(),q:1.3,dec:.002});}puff(x,0,.3,.45,R,{f:1200,f1:2400,q:.7,att:.06,dec:.07});ring(x,.27,210,.02,.5);puff(x,.27,.03,.4,R,{m:LOW,f:900,dec:.006});}));
one('chalk',2100,takes(4,.16,.18,(x,R)=>{ring(x,.001,1500+300*R(),.005,.6);puff(x,.001,.14,.6,R,{f:2900+700*R(),f1:2300,q:1.1,att:.012,dec:.035});ring(x,.001,240,.01,.3);}));
one('pop',640,takes(4,.12,.34,(x,R)=>{glide(x,.0005,900+200*R(),330,.012,1,{glide:.006});puff(x,0,.02,.5,R,{f:2400,q:.6,dec:.0025});}));
one('film',1500,takes(4,.1,.16,(x,R)=>{puff(x,0,.03,1,R,{f:3600,f1:1800,q:.7,dec:.003});glide(x,.0005,1500,600,.006,.5);}));
one('cork',420,takes(2,.26,.42,(x,R)=>{glide(x,.0005,760,300,.024,1,{glide:.008});puff(x,0,.05,.55,R,{f:1500,q:.7,dec:.007});puff(x,.01,.2,.12,R,{m:HIGH,f:3500,dec:.05,att:.01});}));
one('spring',95,takes(3,1,.26,(x,R)=>{for(let n=1;n<=22;n++){const f=72*n*sqrt(1+.0016*n*n);ring(x,.0005+.0011*n,f*(1+(R()-.5)*.006),.28/(1+.055*n),(.7+.6*R())*pow(n,-.55)*(n%3===0?.5:1),R()*W2);}puff(x,0,.03,.3,R,{f:3200,q:.8,dec:.006});}));
one('boing',160,takes(3,.8,.3,(x,R)=>{const f=170*(1+(R()-.5)*.08);let ph=0;const n=floor(.7*SR);for(let i=0;i<n;i++){const t=i/SR,q=f*(1+.16*sin(W2*8.5*t)*exp(-t*4)+.25*exp(-t*26));ph+=W2*q/SR;x[i]+=exp(-t*7.5)*min(1,i/60)*(sin(ph)+.6*sin(2.76*ph)*exp(-t*9)+.35*sin(5.4*ph)*exp(-t*14));}puff(x,0,.02,.4,R,{f:2600,q:.8,dec:.003});}));

/* Shisha */
one('glass',2300,hitOf(4,1.1,.26,{f:2300,set:RIM,loss:.0011,d:5,tc:.0001,fall:.75,click:.25,cf:4000}));
one('clink',3100,takes(4,.5,.26,(x,R)=>{strike(x,.0005,{f:3100,set:[1,1.62,2.4,3.3],loss:.0018,d:14,tc:.00008,fall:.6,g:1,click:.3,cf:4500},R);ring(x,.0005,1240,.02,.18);}));
one('shatter',3000,takes(2,1.4,.45,(x,R)=>{puff(x,0,.12,1.6,R,{m:HIGH,f:1500,dec:.012});for(let i=0;i<190;i++){const t=.003+.6*pow(R(),2.67);strike(x,t,{f:3000+6000*R(),set:[1,1.7,2.6],loss:.0033,d:26,tc:.00005,g:.5*pow(R(),2.5)*exp(-t*1.86),click:.65,cf:4000},R);}}));

/* Portlash, otish, chaqmoq */
one('boom',60,takes(2,2.1,.8,(x,R)=>{glide(x,.0005,150,34,.16,1.6,{glide:.05,sat:2});const F=svf(LOW),b=brownish(R);for(let i=0;i<x.length;i++){const t=i/SR,e=min(1,i/30)*(exp(-t*5.5)+.35*exp(-t*1.9));x[i]+=1.5*e*F(R()*2-1,170+2600*exp(-t*11),.6)+2.2*e*b();}puff(x,0,.05,1.6,R,{m:HIGH,f:900,dec:.008});for(let i=0;i<x.length;i++)x[i]=tanh(x[i]*1.1);}));
one('shot',120,takes(3,1.4,.75,(x,R)=>{const F=svf(LOW);for(let i=0;i<x.length;i++){const t=i/SR,w=R()*2-1;x[i]=w*exp(-t/.006)*3+F(w,3000*exp(-t/.08)+350,.6)*(exp(-t/.045)+.7*exp(-t/.3))*2;}glide(x,.0002,220,60,.03,1,{glide:.012,sat:2});for(let i=0;i<4;i++)puff(x,.07+.14*i+.05*R(),.2,.6*exp(-i*.6),R,{m:LOW,f:1500-250*i,dec:.05,att:.004});for(let i=0;i<x.length;i++)x[i]=tanh(x[i]*4)*min(1,(x.length-i)/9000);}));
one('crack',2000,takes(3,.5,.5,(x,R)=>{puff(x,0,.03,2,R,{m:HIGH,f:1500,dec:.0025});ring(x,.0003,1100,.003,1);puff(x,.002,.35,.35,R,{f:1500,f1:500,q:.6,dec:.05});}));
one('thunder',50,takes(1,6.5,.8,(x,R)=>{const F=svf(BAND),A=svf(LOW),Q=svf(LOW),H=[];let t0=.12;for(let i=0;i<27;i++){H.push([t0,(.3+.9*R())*exp(-t0*.4),.05+.06*R()]);t0+=.02+.43*R()*R();}for(let i=0;i<20;i++)puff(x,.22*pow(R(),1.6),.02,.22*R(),R,{m:HIGH,f:900+900*R(),dec:.003});for(let i=0;i<x.length;i++){const t=i/SR;let e=.2*min(1,t*6)*exp(-t*.35);for(const [h,a,d] of H)if(t>h&&t<h+d*9)e+=a*exp(-(t-h)/d)*min(1,(t-h)*7);const w=R()*2-1;x[i]+=Q(e*(F(w,260+400*exp(-t*1.5),.5)+.3*A(w,130,.8)),380,.6)*min(1,(x.length-i)/SR);}}));
one('crash',90,takes(2,1.5,.7,(x,R)=>{glide(x,.0005,150,48,.07,1.3,{sat:1.6});puff(x,0,.4,1.2,R,{m:LOW,f:3200,f1:500,dec:.06});for(let i=0;i<16;i++){const t=.002+.3*pow(R(),2);strike(x,t,{f:260+800*R(),set:PLATE,loss:.004,d:9,tc:.0002,fall:.3,g:.26*(1-t),click:.6},R);}for(let i=0;i<40;i++)puff(x,.02+.7*pow(R(),1.7),.01,.3*pow(R(),2),R,{f:2200+4000*R(),q:1.4,dec:.0025});for(let i=0;i<x.length;i++)x[i]=tanh(x[i]*.9);}));
one('steam',3000,takes(2,1.3,.2,(x,R)=>{const H=svf(HIGH),B=svf(BAND);for(let i=0;i<x.length;i++){const t=i/SR,w=R()*2-1;x[i]=min(1,t/.06)*exp(-max(0,t-.34)/.18)*(H(w,5200,.7)+.12*B(w,1310,.6));}}));
one('whoosh',700,takes(3,.7,.28,(x,R)=>{const F=svf(BAND),n=floor(.62*SR),p=pinkish(R),c=900+500*R();for(let i=0;i<n;i++){const u=i/n,e=pow(sin(PI*pow(u,.8)),2);x[i]+=e*F(p()*2.2+(R()*2-1)*.25,260+c*e,1.1);}}));
one('swish',1500,takes(3,.34,.2,(x,R)=>{const F=svf(BAND),n=floor(.3*SR),c=2100+700*R();for(let i=0;i<n;i++){const u=i/n,e=pow(sin(PI*pow(u,.75)),2);x[i]+=e*F(R()*2-1,700+c*e,1.3);}}));

/* Elektr */
one('spark',5000,takes(5,.16,.34,(x,R)=>{const n=1+floor(3*R());let t=.0004;for(let i=0;i<n;i++){const a=1-.25*i;puff(x,t,.006,2.2*a,R,{m:HIGH,f:2600,dec:.0006});ring(x,t,2900+1800*R(),.0011,a);puff(x,t,.05,.35*a,R,{f:3800,f1:1900,q:.6,dec:.008});t+=.012+.045*R();}}));
one('zap',1200,takes(3,.36,.34,(x,R)=>{let t=.0004;while(t<.2){const a=(1-t/.24)*(.5+.5*R());puff(x,t,.004,1.8*a,R,{m:HIGH,f:1900,dec:.0007});ring(x,t,1500+1700*R(),.0014,.7*a);t+=.0035+.0085*R();}puff(x,0,.3,.4,R,{f:2600,f1:1200,q:.7,dec:.05});}));
one('lamp',1900,takes(2,.4,.16,(x,R)=>{strike(x,.0005,{f:2900,set:[1,1.9],loss:.004,d:40,g:.5,tc:.0001},R);glide(x,.004,100,100,.1,.35,{rise:.03,len:.36,sat:2});}));
one('geiger',3000,takes(5,.03,.4,(x,R)=>{ring(x,.0003,2900*(1+(R()-.5)*.06),.0011,1.3);ring(x,.0003,1450,.0016,.7);puff(x,0,.004,1.1,R,{m:HIGH,f:2500,dec:.0004});}));
one('flash',2200,takes(2,.9,.24,(x,R)=>{puff(x,0,.05,1.5,R,{f:2500,q:.5,dec:.006});glide(x,.0005,320,140,.02,.7);glide(x,.05,1500,4200,.32,.05,{rise:.1,len:.8,glide:.5});}));
one('shutter',1500,takes(2,.2,.34,(x,R)=>{strike(x,.0005,{f:1450,set:[1,1.9,3.1,4.6],loss:.016,d:90,g:.9,tc:.0001,click:.6,body:240,bg:.4,bt:.012},R);puff(x,.012,.05,.22,R,{f:3100,q:1.2,att:.006,dec:.014});strike(x,.082,{f:1100,set:[1,2.1,3.4,5],loss:.018,d:80,g:1,tc:.0001,click:.6,body:190,bg:.5,bt:.014},R);}));
one('photon',1200,takes(1,.5,.16,(x,R)=>{ring(x,.0005,1200,.11,1);ring(x,.0005,2400,.06,.32);ring(x,.0005,3612,.03,.12);}));

/* Suv */
one('drip',900,takes(5,.3,.36,(x,R)=>{puff(x,0,.006,.25,R,{f:3500,q:.8,dec:.0008});const r=3.1+1.7*R();blob(x,.012+.006*R(),r,1,.22);blob(x,.034+.02*R(),r*.7,.4,.2);if(R()<.6)blob(x,.075+.03*R(),r*.5,.22,.15);}));
one('bubble',600,takes(5,.24,.3,(x,R)=>{const r=4.2+3.2*R();blob(x,.001,r,1,.14);blob(x,.03+.03*R(),r*.62,.35,.12);}));
one('glug',260,takes(4,.36,.4,(x,R)=>{const f=210+60*R();glide(x,.001,f,f*1.75,.05,1,{rise:.008,glide:.05});for(let i=0;i<7;i++)blob(x,.02+.16*R(),3+5*R(),.35*R(),.12);}));
one('splash',500,takes(3,1.5,.5,(x,R)=>{const F=svf(BAND);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=F(R()*2-1,1380+726*exp(-t*9),.45)*(1.16*exp(-t/.02)+1.34*min(1,t*36)*exp(-t/.33));}for(let i=0;i<88;i++){const t=.02+1.25*pow(R(),1.92);blob(x,t,.76*pow(9.5,pow(R(),2.23)),.52*pow(R(),1.5)*exp(-t*1.1),.2*R());}for(let i=0;i<15;i++)puff(x,.1+1.1*R(),.006,.3*R()*R(),R,{f:2500+3500*R(),q:1,dec:.0015});for(let i=0;i<x.length;i++)x[i]*=min(1,(x.length-i)/4000);}));

/* Musiqiy va o'yin tovushlari */
one('marimba',440,takes(2,.9,.36,(x,R)=>{ring(x,.0005,440,.2,1);ring(x,.0005,1760,.055,.28);ring(x,.0005,4050,.018,.12);puff(x,0,.012,.18,R,{f:900,q:.8,dec:.003});ring(x,.0005,200,.012,.15);}));
one('kalimba',440,takes(2,1.3,.32,(x,R)=>{ring(x,.0005,440,.42,1);ring(x,.0005,440*2.01,.16,.18);ring(x,.0005,440*6.27,.05,.16);ring(x,.0005,190,.014,.25);puff(x,0,.01,.12,R,{f:2500,q:.8,dec:.002});}));
one('chime',880,takes(2,2,.26,(x,R)=>{[1,2.756,5.404,8.93].forEach((r,i)=>ring(x,.0005,880*r,[.6,.3,.12,.05][i],[1,.35,.18,.08][i]));ring(x,.0005,883,.5,.3);}));
one('pluck',220,takes(3,2.2,.34,(x,R)=>string(x,.0005,220,1,R,{t60:2.4,hard:.5})));
one('bass',82,takes(2,2.4,.4,(x,R)=>string(x,.0005,82,1,R,{t60:2.6,hard:.3,pick:.22})));
one('star',784,takes(1,1.4,.3,x=>[784,988,1319].forEach((f,i)=>{ring(x,.001+i*.09,f,.3,1);ring(x,.001+i*.09,f*2.756,.1,.22);ring(x,.001+i*.09,f*2,.16,.2);})));
one('win',523,takes(1,2.2,.32,x=>[523,659,784,1047,1319].forEach((f,i)=>{ring(x,.001+i*.085,f,.42,1);ring(x,.001+i*.085,f*2,.22,.25);ring(x,.001+i*.085,f*2.756,.12,.16);})));
one('no',330,takes(1,.7,.26,x=>[[330,0],[262,.13]].forEach(([f,t])=>{ring(x,.001+t,f,.1,1);ring(x,.001+t,f*2,.05,.3);ring(x,.001+t,f*3,.03,.15);})));
one('clock',2600,takes(4,.12,.26,(x,R,i)=>{const f=i%2?2150:2650;strike(x,.0005,{f,set:[1,1.7,2.6],loss:.008,d:110,g:.5,tc:.00008},R);strike(x,.008,{f:f*.8,set:[1,1.6,2.7,4],loss:.009,d:80,g:1,tc:.00008,click:.3,body:420,bg:.3,bt:.008},R);strike(x,.02,{f:f*1.1,set:[1,1.8],loss:.01,d:130,g:.3,tc:.0001},R);}));
one('crackle',2500,takes(6,.05,.3,(x,R)=>{puff(x,.0003,.012,1.6*(.4+.6*R()),R,{f:1200+4200*R(),q:1.4,dec:.0012});ring(x,.0003,700+1300*R(),.0022,.5);}));
one('flare',300,takes(2,1,.3,(x,R)=>{puff(x,0,.9,.9,R,{m:LOW,f:900,f1:300,q:.7,att:.05,dec:.2});puff(x,0,.5,.5,R,{f:2400,f1:900,q:.6,att:.02,dec:.09});for(let i=0;i<12;i++)puff(x,.05+.7*R(),.008,.4*R(),R,{f:1500+4000*R(),q:1.4,dec:.0012});}));
one('match',3500,takes(2,.8,.26,(x,R)=>{for(let i=0;i<60;i++)puff(x,.13*R(),.004,.5*R(),R,{m:HIGH,f:3500,dec:.0009});puff(x,.12,.6,1,R,{f:3100,f1:900,q:.5,att:.03,dec:.12});puff(x,.12,.5,.6,R,{m:LOW,f:600,f1:240,att:.03,dec:.12});}));
one('rail',140,takes(4,.5,.4,(x,R)=>{for(const [t,g] of [[.0005,1],[.074,.8]]){glide(x,t,130,74,.028,g);strike(x,t,{f:520,set:PLATE,loss:.007,d:22,tc:.0003,fall:.4,g:.4*g,click:.5,cf:1500},R);}}));
one('horn',400,takes(1,.9,.3,(x,R)=>{const n=floor(.8*SR);for(let i=0;i<n;i++){const t=i/SR,e=min(1,i/600)*min(1,(n-i)/1800);let v=0;for(const f of [405,508])for(let h=1;h<12;h++)v+=sin(W2*f*h*t+h)*pow(h,-.75)*(h===3||h===4?1.5:1);x[i]+=e*tanh(v*.5);}}));
one('pump',500,takes(3,.6,.24,(x,R)=>{puff(x,0,.42,1,R,{f:900,f1:2300,q:.8,att:.1,dec:.18});puff(x,.02,.4,.5,R,{m:LOW,f:420,att:.08,dec:.12});strike(x,.44,{f:480,set:[1,2.2,3.7],loss:.03,d:40,g:.55,tc:.0004},R);}));
one('squish',420,takes(3,.34,.24,(x,R)=>{for(let i=0;i<15;i++)blob(x,.01+.22*R(),2.4+6*R(),.5*R(),.18);puff(x,0,.26,.4,R,{f:620,f1:380,q:1.2,att:.04,dec:.05});}));
one('gurgle',500,takes(3,.6,.28,(x,R)=>{for(let i=0;i<46;i++)blob(x,.5*R(),1.4+5.5*pow(R(),1.4),.4*R(),.1*R());puff(x,0,.5,.25,R,{f:1300,q:.5,att:.06,dec:.14});}));
one('plane',600,takes(2,.8,.18,(x,R)=>{puff(x,0,.78,1,R,{f:900,f1:1700,q:.7,att:.16,dec:.2});for(let i=0;i<34;i++)puff(x,.06+.5*R(),.005,.22*R(),R,{f:2600+1500*R(),q:1.3,dec:.0012});}));

/* Tish, signal, odam ovozi */
one('ratchet',1500,takes(5,.09,.3,(x,R)=>{strike(x,.0005,{f:1480*(1+.05*(R()-.5)),set:[1,1.83,2.9,4.4],loss:.014,d:95,g:1,tc:.0001,click:.5,cf:2600,body:420,bg:.4,bt:.007},R);strike(x,.006+.002*R(),{f:2300,set:[1,1.9],loss:.02,d:160,g:.3,tc:.0001},R);}));
one('ping',1000,takes(1,.9,.3,x=>{ring(x,.001,1000,.16,1,-PI/2);ring(x,.001,2000,.05,.1,-PI/2);for(let i=0;i<120;i++)x[i]*=i/120;}));
one('beep',1000,takes(1,.16,.24,x=>{const n=floor(.13*SR);for(let i=0;i<n;i++)x[i]=(sin(W2*1000*i/SR)+.18*sin(W2*2000*i/SR)+.1*sin(W2*3000*i/SR))*min(1,i/180,(n-i)/420);}));
/** «Hey!» — tovush paychalari impulslari og'iz va tomoq rezonanslaridan (formantlar) o'tadi. */
one('hey',185,takes(1,.62,.5,(x,R)=>{const F=[svf(BAND),svf(BAND),svf(BAND),svf(BAND)],H=svf(BAND);let ph=0;for(let i=0;i<.56*SR;i++){const t=i/SR,u=max(0,min(1,(t-.06)/.4)),f=178+46*sin(PI*min(1,u*1.25))-26*u;ph+=f/SR;const g=ph%1,src=(g<.6?pow(sin(PI*g/.6),2):0)-.33+.05*(R()*2-1),e=(t<.05?0:min(1,(t-.05)/.035))*(1-pow(u,3)),a=min(1,t/.02)*exp(-max(0,t-.045)/.02),w=pow(u,1.4);x[i]=e*(1.1*F[0](src,590-250*w,5)+.9*F[1](src,1780+480*w,9)+.55*F[2](src,2560+360*w,10)+.3*F[3](src,3500,10))+.5*a*H(R()*2-1,1700,.7);}}));

/* ---------- Davomli tovushlar (halqa) ---------- */
/** Ichki yonuv dvigateli: silindrlar navbat bilan portlaydi (kuchlari biroz har xil), gaz chiqish quvuridan aks-sado bilan o'tadi; ustiga klapanlar chertishi va havo so'rilishi qo'shiladi. */
function motor(R,n,f,o={}){o={cyl:4,un:.3,vary:.35,jit:.06,tau:.004,dc:.6,nz:1.2,pipe:.0085,damp:.35,fb:.55,cut:1500,drive:.8,air:.4,af:900,tap:.12,tf:2800,...o};const e=new Float32Array(n),N=round(n/SR*f),A=Array.from({length:o.cyl},()=>1+o.un*(R()-.5));
 for(let j=0;j<N;j++){const i0=floor((j+o.jit*(R()-.5))/N*n),a=A[j%o.cyl]*(1+o.vary*(R()-.5)),len=floor(o.tau*7*SR),r=exp(-1/(o.tau*SR));let g=a;for(let q=0;q<len;q++,g*=r)e[(i0+q+n)%n]+=g*min(1,q/20)*(o.dc+o.nz*(R()*2-1));}
 const dl=floor(o.pipe*SR),buf=new Float32Array(dl),F=svf(LOW),H=svf(HIGH),x=tape(n/SR,true);let y=new Float32Array(n),lp=0,k=0;for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){lp+=(buf[k]-lp)*o.damp;const v=e[i]-o.fb*lp;buf[k]=v;k=(k+1)%dl;y[i]=v;}
 y=round2(y,v=>H(F(v,o.cut,.8),28,.7));const z=rms(y);for(let i=0;i<n;i++)x[i]=tanh(y[i]/z*o.drive);
 const B2=svf(BAND),d=drift(n,R,13);mix(x,seam(n,i=>B2(R()*2-1,o.af,.5)*(.8+.4*d(i%n))),o.air);for(let j=0;j<N*2;j++)strike(x,(j+.3*R())/(2*N)*n/SR,{f:o.tf*(1+.1*(j%3)),set:[1,1.7,2.6],loss:.015,d:200,g:o.tap*(.5+R()),tc:.0001},R);return x;}
loop('engine',50,loopOf(2.4,.1,(R,n)=>motor(R,n,50)));
loop('truck',34,loopOf(2.4,.11,(R,n)=>motor(R,n,34,{cyl:6,jit:.09,pipe:.0125,cut:1150,af:700,tap:.2,tf:2100,nz:1.5})));
loop('moto',45,loopOf(2.2,.1,(R,n)=>motor(R,n,45,{cyl:2,un:.7,jit:.05,pipe:.0052,cut:2600,nz:2,fb:.45,tap:.08})));
/** Elektr dvigatel: aylanish garmonikalari va cho'tka shovqini. */
loop('motor',140,loopOf(2.4,.075,(R,n)=>{const S=n/SR,x=tape(S,true),w=round(140*S)/n,d=drift(n,R,29),T=wave(Array.from({length:36},(_,h)=>[h+1,pow(h+1,-1.18)*(.4+1.2*R())*((h+1)%12?1:4.4),R()*W2])),F=svf(BAND),nz=seam(n,()=>F(R()*2-1,3500,.6));for(let i=0;i<n;i++)x[i]=T(w*i)*(1+.36*(d(i)-.5));const k=rms(x);for(let i=0;i<n;i++)x[i]=tanh(.96*(x[i]/k*.3+nz[i]*.27*(.5+.5*cos(W2*w*i))));return x;}));
/** Podshipnikda aylanayotgan og'ir jism: har aylanishda kuchayib-pasayadigan shuvillash va mayin shitirlash. */
loop('whir',32,loopOf(4,.065,(R,n)=>{const S=n/SR,x=tape(S,true),B=svf(BAND),C=svf(BAND),w=round(32*S)/n,nz=seam(n,()=>B(R()*2-1,300,4.4)+.53*C(R()*2-1,5000,1)),d=drift(n,R,11),p=R()*W2;for(let i=0;i<n;i++){const c=cos(W2*w*i);x[i]=(nz[i]*(.53+.47*c)+.5*sin(W2*w*i+p)+.21*sin(W2*2*w*i))*(.73+.54*d(i));}return x;}));
loop('gear',60,loopOf(2,.07,(R,n)=>{const x=tape(n/SR,true),N=round(60*n/SR);for(let j=0;j<N;j++)strike(x,(j+.12*(R()-.5))/N*n/SR+.001,{f:900+90*(j%7),set:[1,1.7,2.8,4.4],loss:.02,d:120,g:.6+.4*R(),tc:.0002,click:.25},R);const F=svf(LOW);return mix(x,seam(n,()=>F(R()*2-1,500,.7)),.25);}));
loop('winch',12,loopOf(2,.07,(R,n)=>{const x=tape(n/SR,true),N=round(12*n/SR);for(let j=0;j<N;j++){const t=j/N*n/SR+.002;strike(x,t,{f:1250,set:[1,1.9,3.1,4.7],loss:.01,d:70,g:.8+.2*R(),tc:.0001,click:.5},R);strike(x,t,{f:300,set:[1,2.1],loss:.03,d:40,g:.35,tc:.0006},R);}const F=svf(BAND);return mix(x,seam(n,()=>F(R()*2-1,420,.8)),.22);}));
/** Parrak: har bir kurak havoni kesib o'tganda bosim zarbasi beradi. */
function blades(R,n,f,o={}){const x=tape(n/SR,true),S=o.set||[1],P=S.map(q=>[round(f*q*n/SR)/n,R()]),F=svf(BAND),nz=seam(n,()=>F(R()*2-1,o.nf||900,.6)),T=wave(Array.from({length:o.h||9},(_,h)=>[h+1,pow(h+1,-(o.fall||1))/S.length,(h+1)*(h+1)*.7])),C=wave([[1,.5,PI/2]]);for(let i=0;i<n;i++){let v=0,e=0;for(const [w,p] of P){v+=T(w*i+p);e+=.5+C(w*i+p);}x[i]=v+nz[i]*(o.noise??1.4)*(.45+.75*e/S.length);}return x;}
loop('fan',48,loopOf(2.5,.07,(R,n)=>blades(R,n,48,{h:6,fall:1.3,noise:3.2,nf:700})));
loop('drone',202,loopOf(4,.07,(R,n)=>{const S=n/SR,x=tape(S,true),F=svf(BAND),W=[1,1.0144,.99,1.03].map(q=>round(202*q*S)/n),nz=seam(n,()=>F(R()*2-1,1740,1.9)),d=drift(n,R,17),ph=W.map(()=>R()*W2);for(let j=0;j<4;j++){const T=wave(Array.from({length:17},(_,i)=>[i+1,pow(i+1,-.65),(i+1)*(i+1)*.7]));for(let i=0;i<n;i++)x[i]+=T(W[j]*i+(ph[j]+2.07*sin(W2*2*i/n+j))/W2);}const k=rms(x);for(let i=0;i<n;i++)x[i]=tanh(2.12*(x[i]*(.79+.42*d(i))/k*.3+nz[i]*.32));return x;}));
loop('propeller',75,loopOf(2.6,.08,(R,n)=>blades(R,n,75,{h:16,fall:.8,noise:1.1,nf:1100})));
loop('heli',11.4,loopOf(3,.09,(R,n)=>{const S=n/SR,N=round(S*11.4),y=tape(S,true),F=svf(BAND),A=svf(LOW),nz=seam(n,()=>F(R()*2-1,300,.84)+1.48*A(R()*2-1,260,.8)),T=wave(Array.from({length:9},(_,h)=>[h+1,pow(h+1,-.8),h+1])),w=round(S*61)/n;for(let i=0;i<n;i++){const u=(i/n*N)%1;y[i]=nz[i]*(.26+.74*(u<.256?pow(sin(PI*u/.256),2.2):0))+.023*T(w*i);}return y;}));
/** Raketa va reaktiv oqim: past gulduros va chatnash. */
loop('rocket',100,loopOf(3.5,.1,(R,n)=>{const b=brownish(R),F=svf(LOW),H=svf(BAND),d=drift(n,R,16),x=seam(n,i=>1.6*b()+.9*F(R()*2-1,480,.6)*(.7+.5*d(i%n))+.25*H(R()*2-1,1700,.5));for(let i=0;i<x.length;i++)x[i]=tanh(1.7*x[i]);const y=tape(n/SR,true);mix(y,x);for(let i=0;i<150;i++)puff(y,R()*(n/SR-.01),.01,.5*R(),R,{f:700+1400*R(),q:.8,dec:.002});return y;}));
loop('jet',2300,loopOf(3,.09,(R,n)=>{const F=svf(BAND),G2=svf(LOW),x=seam(n,()=>F(R()*2-1,1300,.5)+1.1*G2(R()*2-1,420,.6));const w=[2300,2347,4610,6890].map(f=>[round(f*n/SR)/n,R()*W2]);for(let i=0;i<n;i++)x[i]+=.05*sin(W2*w[0][0]*i)+.04*sin(W2*w[1][0]*i+w[1][1])+.025*sin(W2*w[2][0]*i)+.012*sin(W2*w[3][0]*i);return x;}));
/** Shamol: kuchi va ohangi sekin o'zgaradigan shovqin. */
function breeze(R,n,o={}){const p=pinkish(R),A=svf(BAND),C=svf(BAND),g=drift(n,R,o.k||5),h=drift(n,R,o.k||7);return seam(n,i=>{const u=g(i%n),v=h(i%n),w=p();return (.35+.75*u*u)*(1.5*A(w,(o.f||420)*(.6+.8*u),o.q||1.1)+(o.whistle??.45)*C(w,(o.f2||980)*(.75+.5*v),o.q2||5));},.8);}
loop('wind',420,loopOf(6,.06,(R,n)=>breeze(R,n)));
loop('air',700,loopOf(4,.05,(R,n)=>breeze(R,n,{f:700,q:.7,whistle:.12,f2:1700,q2:2})));
loop('gale',500,loopOf(6,.08,(R,n)=>breeze(R,n,{f:520,f2:1250,whistle:1.1,q2:9,k:8})));
loop('hiss',3500,loopOf(3,.05,(R,n)=>{const F=svf(HIGH),H=svf(BAND),d=drift(n,R,9);return seam(n,i=>(F(R()*2-1,2400,.7)+.5*H(R()*2-1,4800,.9))*(.85+.25*d(i%n)));}));
loop('gas',1500,loopOf(3,.055,(R,n)=>{const F=svf(BAND),H=svf(LOW),d=drift(n,R,14);return seam(n,i=>F(R()*2-1,1900,.6)*(.8+.3*d(i%n))+.8*H(R()*2-1,260,.8));}));
/** Suv oqimi: minglab mayda pufakchalar. */
const flowing=(sec,rate,o,noise,f,q=.5)=>(R,n)=>{const x=tape(n/SR,true),F=svf(BAND);rain(x,n/SR,rate,R,o);const k=noise*rms(x)/.3;return mix(x,seam(n,()=>F(R()*2-1,f,q)),k);};
loop('water',900,loopOf(4,.065,flowing(4,420,{r0:.7,r1:9,p:1.7,g:.12},.55,1300)));
loop('tap',1500,loopOf(3,.055,flowing(3,650,{r0:.5,r1:3.6,p:1.3,g:.1},.8,2700)));
loop('pour',700,loopOf(4,.07,(R,n)=>{const x=tape(n/SR,true),F=svf(BAND),Q=svf(BAND),d=drift(n,R,31);rain(x,n/SR,960,R,{r0:.425,r1:4.6,p:1.07,a:-.51,g:.1,up:.056});const k=rms(x),y=mix(x,seam(n,i=>F(R()*2-1,1680,.5)*(.5+.8*d(i%n))),1.28*k/.35);return round2(y,v=>v+2.16*Q(v,765,5));}));
loop('river',600,loopOf(5,.07,(R,n)=>{const x=tape(n/SR,true),F=svf(BAND),d=drift(n,R,31);rain(x,n/SR,526,R,{r0:1.3,r1:6.4,p:1.87,a:-.52,g:.1,up:.065});const k=rms(x);return mix(x,seam(n,i=>F(R()*2-1,1600,.45)*(.5+.8*d(i%n))),2.07*k/.35);}));
loop('fall',800,loopOf(4,.08,flowing(4,900,{r0:.5,r1:8,p:1.5,g:.1},2.2,1500,.4)));
loop('boil',420,loopOf(4,.07,(R,n)=>{const x=tape(n/SR,true),L2=svf(LOW),H=svf(BAND),d=drift(n,R,31),g=drift(n,R,43);for(let i=0;i<n/SR*360;i++){const at=R()*n/SR,u=R();if(R()<.25+pow(g(floor(at*SR)%n),2))blob(x,at,.9*pow(4.4,sqrt(u)),pow(R(),1.95)/(1.5-u),.257*R());}const k=rms(x);return mix(x,seam(n,i=>L2(R()*2-1,800,1)*pow(.3+d(i%n),1.5)+.94*H(R()*2-1,2800,.5)),.05*k/.3);}));
loop('simmer',1500,loopOf(3,.04,flowing(3,210,{r0:.7,r1:3,p:1,g:.12},.25,2300)));
loop('fizz',5000,loopOf(3,.035,(R,n)=>{const x=tape(n/SR,true),F=svf(HIGH);for(let i=0;i<n/SR*900;i++)puff(x,R()*n/SR,.003,.6*pow(R(),3),R,{f:4200+5000*R(),q:1.6,dec:.0006});return mix(x,seam(n,()=>F(R()*2-1,4800,.7)),.035);}));
loop('sea',400,loopOf(8,.07,(R,n)=>{const p=pinkish(R),F=svf(LOW),H=svf(BAND);return seam(n,i=>{const a=(i%n)/n,s=pow(.5+.5*sin(W2*2*a-1.2),1.26),q=pow(.5+.5*sin(W2*3*a+2.4),1.16),e=.2+.7*s+.4*q;return e*(F(p()*3,885+300*s*s+180*q,.6)+.44*s*s*H(R()*2-1,3000,.5));},1.4);}));
loop('rain',2500,loopOf(4,.05,(R,n)=>{const x=tape(n/SR,true),F=svf(HIGH);for(let i=0;i<n/SR*420;i++){const t=R()*n/SR;if(R()<.4)blob(x,t,.8+2*R(),.3*R(),.05);else puff(x,t,.005,.5*pow(R(),2),R,{f:1800+4200*R(),q:1,dec:.0011});}return mix(x,seam(n,()=>F(R()*2-1,1800,.6)),.09);}));
/** Olov: past nafas, shitirlash va tasodifiy chirsillash. */
loop('fire',300,loopOf(5,.05,(R,n)=>{const y=tape(n/SR,true),S=n/SR,crack=(at,a)=>{const f=3200*pow(2.6,R()),len=.0031*(.3+1.4*R()*R()),N=ceil(len*8*SR),F=svf(BAND),i0=floor(at*SR);for(let j=0;j<N;j++)put(y,i0+j,a*exp(-j/SR/len)*F(R()*2-1,f,.8)*2);};
 for(let i=0;i<S*15;i++)crack(R()*S,.8*pow(R(),5.2));for(let i=0;i<S*5;i++){const at=R()*S,a=.4+.6*R();crack(at,a);if(R()<.35)crack(at+.026*R()*R(),a*.7*R());}
 const A=svf(LOW),H=svf(BAND),d=drift(n,R,19);return mix(y,seam(n,i=>{const u=d(i%n);return .03*A(R()*2-1,315,.8)*(.2+u*u)+.02*H(R()*2-1,6500,.5)*(.4+.8*u);}));}));
loop('burner',900,loopOf(3,.05,(R,n)=>{const F=svf(LOW),H=svf(BAND),d=drift(n,R,40),p=pinkish(R);return seam(n,i=>1.5*F(p()*2,520,.8)*(.6+.5*d(i%n))+.55*H(R()*2-1,2500,.6));}));
/** Sochiluvchi va ishqalanuvchi jismlar. */
loop('sandflow',4000,loopOf(3,.05,(R,n)=>{const x=tape(n/SR,true);for(let i=0;i<n/SR*2300;i++)puff(x,R()*n/SR,.003,.5*pow(R(),2.5),R,{f:2600+4800*R(),q:1.1,dec:.0007});return x;}));
/** Dumalash: yuzadagi mayda notekisliklar jismning xususiy tonlarini uyg'otadi. */
function rolling(R,n,o){const x=tape(n/SR,true),F=o.tones.map(([f,q])=>[svf(BAND),f,q]),e=new Float32Array(n);const turnN=round((o.turn||6)*n/SR);for(let i=0;i<n/SR*(o.rate||900);i++){const j=floor(R()*n);e[j]+=(R()*2-1)*pow(R(),3)*(1+.9*cos(W2*turnN*j/n));}for(let i=0;i<turnN;i++)e[floor((i+.1*R())/turnN*n)]+=o.bump??.5;const y=round2(e,v=>{let s=0;for(const [f,q,g] of F)s+=f(v,q,g);return s;}),G2=svf(LOW);return mix(mix(x,y,1),round2(seam(n,()=>R()*2-1),v=>G2(v,o.low||260,.8)),(o.soft??.6)*rms(y)*2.2);}
loop('roll',220,loopOf(2.5,.07,(R,n)=>rolling(R,n,{tones:[[170,3],[310,4],[620,4],[1150,3]],turn:5,low:220,soft:.8})));
loop('rollsteel',900,loopOf(2.5,.06,(R,n)=>rolling(R,n,{tones:[[420,6],[980,14],[1730,18],[2900,16],[4300,9]],turn:7,rate:1500,low:300,soft:.35,bump:.25})));
loop('wheels',120,loopOf(3,.08,(R,n)=>rolling(R,n,{tones:[[90,2],[180,3],[420,3],[900,2]],turn:3,rate:1400,low:180,soft:1.1,bump:.8})));
loop('tyres',700,loopOf(4,.06,(R,n)=>{const F=svf(BAND),H=svf(LOW),d=drift(n,R,9);return seam(n,i=>(F(R()*2-1,820,.55)+1.2*H(R()*2-1,230,.8))*(.85+.2*d(i%n)));}));
loop('train',90,loopOf(4,.08,(R,n)=>{const S=n/SR,L2=svf(LOW),F=svf(BAND),d=drift(n,R,23),p=pinkish(R),y=mix(tape(S,true),seam(n,i=>(.3*L2(R()*2-1,130,.7)+.47*F(p()*3,540,.6))*(.55+.9*d(i%n)))),N=round(S/.77);for(let j=0;j<N;j++)for(const [t,g] of [[0,1],[.114,.8],[.4,.55],[.514,.45]]){const at=j/N*S+t+.004*R();strike(y,at,{f:454*(1+.06*R()),set:PLATE,loss:.012,d:30,tc:.0004,fall:.5,g:.42*g*(.7+.5*R()),click:.5,cf:900},R);glide(y,at,150,70,.03,.1*g);}return y;}));
/** Sirpanish: yopishib-uzilish titrog'i bilan ishqalanish. */
const scrape=(R,n,o)=>{const F=svf(BAND),H=svf(BAND),d=drift(n,R,o.k||23),e=drift(n,R,(o.k||23)*2+3);return seam(n,i=>{const u=d(i%n),v=e(i%n);return (F(R()*2-1,o.f*(.85+.3*u),o.q||.8)+(o.g2??.5)*H(R()*2-1,o.f2,o.q2||1.4))*(1-(o.rough??.6)+(o.rough??.6)*1.6*u*v);});};
loop('slide',900,loopOf(3,.06,(R,n)=>scrape(R,n,{f:780,f2:2300,rough:.75,k:37})));
loop('ski',2600,loopOf(3,.045,(R,n)=>scrape(R,n,{f:2500,f2:5200,q:.6,rough:.35,k:17})));
loop('ice',4200,loopOf(3,.04,(R,n)=>scrape(R,n,{f:3700,f2:6900,q:.7,rough:.45,k:21})));
loop('scrape',2100,loopOf(3,.05,(R,n)=>scrape(R,n,{f:2100,f2:5200,q:1.4,q2:2.5,rough:.8,k:43})));
loop('skid',950,loopOf(2,.08,(R,n)=>{const x=tape(n/SR,true),F=svf(BAND),f=[940,1210,1530].map(q=>round(q*n/SR)/n),d=drift(n,R,21);for(let i=0;i<n;i++){const j=.5+.5*d(i);x[i]=.6*sin(W2*f[0]*i+2.4*sin(W2*round(37*n/SR)*i/n))*j+.35*sin(W2*f[1]*i+2*sin(W2*round(61*n/SR)*i/n)+1)*(1.2-j)+.2*sin(W2*f[2]*i+3*sin(W2*round(29*n/SR)*i/n));}return mix(x,seam(n,()=>F(R()*2-1,1300,.7)),.9);}));
/** Elektr: 50 Hz tok temirni soniyada 100 marta tortadi, shuning uchun transformator 100 Hz va karralarida g'uvillaydi. */
const mains=(fall,odd,fifty,noise,nf)=>(R,n)=>{const x=tape(n/SR,true),d=drift(n,R,5),P=[1,2,3,4,5,6,7,8,9,10,12,14,17,20,24,30].map(h=>[h*100,pow(h,-fall)*(h%2?odd:1)*(.6+.8*R()),R()*W2]);P.push([50,fifty,1]);for(let i=0;i<n;i++){let v=0;for(const [f,a,q] of P)v+=a*sin(W2*f*i/SR+q);x[i]=v*(.83+.34*d(i));}const k=rms(x),F=svf(BAND),nz=seam(n,()=>F(R()*2-1,nf,.5));for(let i=0;i<n;i++)x[i]+=noise*k*nz[i]*(.6+.8*pow(sin(W2*50*i/SR),2));return x;};
loop('mains',100,loopOf(3,.06,mains(1.45,.76,1,.29,4260)));
loop('buzz',100,loopOf(3,.06,mains(.6,.9,.3,.1,2800)));
loop('arc',2200,loopOf(3,.07,(R,n)=>{const x=tape(n/SR,true),F=svf(BAND),d=drift(n,R,27),nz=seam(n,()=>F(R()*2-1,2500,.5));for(let i=0;i<n;i++)x[i]=nz[i]*(.25+.9*pow(abs(sin(W2*50*i/SR)),1.5))*(.6+.6*d(i));for(let i=0;i<n/SR*70;i++)puff(x,R()*n/SR,.005,1.5*pow(R(),2),R,{m:HIGH,f:2200,dec:.0006});return x;}));
loop('corona',4000,loopOf(3,.035,(R,n)=>{const x=tape(n/SR,true),F=svf(HIGH);for(let i=0;i<n/SR*140;i++)puff(x,R()*n/SR,.004,pow(R(),2.5),R,{m:HIGH,f:3200,dec:.0005});return mix(x,seam(n,()=>F(R()*2-1,3800,.7)),.05);}));
loop('neon',100,loopOf(3,.035,mains(.75,.8,.05,.9,4600)));
loop('radio',1000,loopOf(4,.05,(R,n)=>{const F=svf(BAND),x=seam(n,()=>F(R()*2-1,1500,.45)),d=drift(n,R,37);for(let i=0;i<n;i++)x[i]*=.7+.5*d(i);const y=tape(n/SR,true);mix(y,x);for(let i=0;i<34;i++)puff(y,R()*n/SR,.01,.9*pow(R(),2),R,{f:1300+1500*R(),q:.8,dec:.002});return y;}));
/** Jonli tabiat va fazo fonlari. */
const chirp=(x,at,f,R,o={})=>{const n=floor((o.len||.09)*SR),i0=floor(at*SR);let ph=0;for(let j=0;j<n;j++){const u=j/n,q=f*(1+(o.bend||.18)*sin(PI*u*(o.w||1))+(o.trill||0)*sin(W2*u*(o.tn||4)));ph+=W2*q/SR;put(x,i0+j,(o.g||.3)*pow(sin(PI*u),.7)*(sin(ph)+.12*sin(2*ph)));}};
loop('birds',4100,loopOf(12,.02,(R,n)=>{const x=tape(n/SR,true),S=n/SR,sing=(at,f,len,bend,g,tr)=>{const N=floor(len*SR),i0=floor(at*SR);let ph=0;for(let j=0;j<N;j++){const u=j/N;ph+=W2*f*(1+bend*(u<.5?2*u:2-2*u)+tr*sin(W2*u*len*55))/SR;put(x,i0+j,g*pow(sin(PI*u),.8)*sin(ph));}};for(let i=0;i<28;i++){const t=(i+.9*R())/28*S,f=3470*pow(1.42,R()),m=2+floor(7*R()),len=.03+.12*R(),b=(R()-.4)*.63,g=.2+.8*R()*R(),gap=len*(1.1+.8*R()),tr=R()<.3?.05:0;for(let j=0;j<m;j++)sing(t+j*gap,f*(1+.06*(R()-.5)),len,b,g,tr);}const p=pinkish(R),F=svf(LOW);return mix(x,seam(n,()=>F(p(),1200,.6)),.035);}));
loop('crickets',4030,loopOf(6,.018,(R,n)=>{const x=tape(n/SR,true),S=n/SR;for(let c=0;c<5;c++){const f=4030*(.9+.22*R()),N=round(S/(.83*(.8+.4*R()))),g=.3+.7*R(),of=R(),len=.4/32,M=floor(len*SR);for(let i=0;i<N;i++)for(let q=0;q<14;q++){const i0=floor(((i+of)/N*S+q/32)*SR);for(let j=0;j<M;j++)put(x,i0+j,g*pow(sin(PI*j/M),.8)*sin(W2*f*j/SR+q));}}const H=svf(BAND);return mix(x,seam(n,()=>H(R()*2-1,3000,.4)),.01);}));
loop('city',160,loopOf(8,.02,(R,n)=>{const b=brownish(R),F=svf(LOW),d=drift(n,R,6);return seam(n,i=>b()+.4*F(R()*2-1,380,.6)*(.4+.8*d(i%n)),1);}));
/** Fazo: unda tovush yo'q, bu — kattalikni bildiradigan past ohang. */
const pad=(sec,P,wob=.35)=>(R,n)=>{const x=tape(n/SR,true),L2=P.map(([f,a])=>[round(f*n/SR)/n,a,1+floor(R()*4),R()*W2,R()*W2]);for(let i=0;i<n;i++){let v=0;for(const [w,a,m,p,q] of L2)v+=a*(1-wob+wob*sin(W2*m*i/n+q))*sin(W2*w*i+p);x[i]=v;}return x;};
loop('space',110,loopOf(8,.05,pad(8,[[55,.7],[82.5,.5],[110,1],[110.6,.7],[165,.5],[165.7,.35],[220,.3],[277.2,.12],[330,.16],[440,.07]],.5)));
loop('choir',220,loopOf(6,.05,pad(6,[[220,1],[221,.7],[330,.45],[440,.5],[441.4,.3],[660,.22],[880,.12],[1100,.06]],.45)));
loop('glow',440,loopOf(5,.045,pad(5,[[440,1],[441.2,.5],[880,.22],[882,.12],[1320,.08]],.35)));
loop('hollow',220,loopOf(4,.05,(R,n)=>{const x=pad(4,[[220,1],[660,.16],[1100,.05]],.12)(R,n),F=svf(BAND);return mix(x,seam(n,()=>F(R()*2-1,220,8)),.8);}));
loop('hall',60,loopOf(4,.05,pad(4,[[60,1],[120,.5],[180,.3],[240,.16],[61,.4]],.4)));
/** Odamlar shovqini, qo'shiq: unli tovush formantlari bilan. */
const vowel=(R,n,f0,F,o={})=>{const x=tape(n/SR,true),N=round(f0*n/SR),e=new Float32Array(n);for(let j=0;j<N;j++){const i=(j+(o.vib||0)*sin(W2*round(5.4*n/SR)*j/N))/N*n;e[((floor(i)%n)+n)%n]+=1;}const S=F.map(([f,q,a])=>[svf(BAND),f,q,a]),y=round2(e,v=>{let s=0;for(const [g,f,q,a] of S)s+=a*g(v,f,q);return s;});return mix(x,y);};
loop('voice',150,loopOf(2.2,.06,(R,n)=>vowel(R,n,150,[[640,7,1],[1190,9,.6],[2450,10,.3],[3400,10,.15]],{vib:.35})));
/** Avariya sirenasi: ohangi ko'tarilib tushadi. */
loop('siren',700,loopOf(3.45,.08,(R,n)=>{const x=tape(n/SR,true),T=wave(Array.from({length:8},(_,h)=>[h+1,pow(h+1,-1.03),(h+1)*(h+1)]));let s=0;const f=i=>608*(1.21-.21*cos(W2*i/n));for(let i=0;i<n;i++)s+=f(i)/SR;const k=round(s)/s;s=0;for(let i=0;i<n;i++){s+=f(i)/SR*k;x[i]=tanh(.67*T(s));}return x;}));

/** Poyezd signali: bir necha garmonikali karnay, balandligi hodisadagi chastotaga teng qilib qo'yiladi. */
loop('signal',440,loopOf(2,.07,(R,n)=>{const S=n/SR,x=tape(S,true),T=wave(Array.from({length:14},(_,h)=>[h+1,pow(h+1,-.75)*(h%2?.8:1)*exp(-h*.09),h*h*.6])),w=[440,441.5].map(f=>round(f*S)/n);for(let i=0;i<n;i++)x[i]=T(w[0]*i)+.6*T(w[1]*i+.3);return x;}));
/** Gaz zarralari yoki mayda sharchalarning devorga urilishi. */
loop('hail',2600,loopOf(3,.04,(R,n)=>{const x=tape(n/SR,true);for(let i=0;i<n/SR*42;i++){const t=R()*n/SR,a=.25+.75*pow(R(),1.6);strike(x,t,{f:1900+1500*R(),set:[1,2.1,3.3],loss:.03,d:150,g:a,tc:.00015,click:.25,cf:3000,body:430,bg:.3,bt:.005},R);}return x;}));
/** Stadion: yuzlab ovozning umumiy g'uvillashi, ichida ayrim qichqiriqlar. */
loop('crowd',500,loopOf(6,.07,(R,n)=>{const x=tape(n/SR,true),p=pinkish(R),F=[[520,1.6,1],[1050,2,.7],[2300,2.2,.35]].map(([f,q,a])=>[svf(BAND),f,q,a]),d=drift(n,R,9),e=drift(n,R,33);mix(x,seam(n,i=>{const w=p()*2;let v=0;for(const [g,f,q,a] of F)v+=a*g(w,f*(.92+.16*d(i%n)),q);return v*(.55+.6*d(i%n)*(.6+.6*e(i%n)));}));for(let j=0;j<34;j++){const t0=R()*n/SR,len=.35+.8*R(),f0=(R()<.4?150:260)*(1+.5*R()),N=floor(len*SR),i0=floor(t0*SR),A=svf(BAND),C=svf(BAND),a=.12*(.3+R()),up=.12*(R()-.3);let ph=0;for(let i=0;i<N;i++){const u=i/N;ph+=f0*(1+up*sin(PI*u))/SR;const g=ph%1,src=(g<.55?sin(PI*g/.55):0)-.35;put(x,i0+i,a*sin(PI*u)*(A(src,700,4)+.7*C(src,1250,6)));}}return x;}));

const all={...B,...L};
/** Bitta tovushni hisoblaydi: {f, loop, parts: [Float32Array, …], rate}. */
const seedOf=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return abs(h)%9973+1;};
function render(name){const q=all[name];if(!q)return null;const parts=q.make(null,seedOf(name)).map(x=>x.wrap===undefined?x:Float32Array.from(x));return {name,f:q.f,loop:!!q.loop,rate:SR,parts};}
/** Xona aks-sadosi: tasodifiy qaytishlar, yuqori tonlari tezroq so'nadi. */
function echo(sec,bright,early){return [11,29].map(seed=>{const R=dice(seed),n=ceil(sec*SR),x=new Float32Array(n),F=svf(LOW);for(let i=0;i<n;i++){const t=i/SR;x[i]=F(R()*2-1,max(300,bright*exp(-t*2.6/sec)),.6)*exp(-6.9*t/sec)*(t<early?t/early:1);}for(let i=0;i<7;i++)x[floor((.004+early*3*R())*SR)]+=.7*(R()-.3);let s=0;for(const v of x)s+=v*v;const k=1/sqrt(s);for(let i=0;i<n;i++)x[i]*=k;return x;});}
G.PhysicsSoundBank={rate:SR,names:Object.keys(all),loops:Object.keys(L),has:n=>n in all,isLoop:n=>n in L,render,echo,source:()=>`(${bank})(self);`};
if(typeof WorkerGlobalScope!=='undefined'&&G instanceof WorkerGlobalScope)G.onmessage=e=>{const q=e.data.echo?{name:e.data.name,echo:true,rate:SR,parts:echo(...e.data.echo)}:render(e.data.name);if(q)G.postMessage(q,q.parts.map(p=>p.buffer));};
if(typeof module!=='undefined'&&module.exports)module.exports=G.PhysicsSoundBank;
})(typeof globalThis!=='undefined'?globalThis:self);
