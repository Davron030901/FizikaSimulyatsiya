/* Matematika mavzularining tovushlari (qoidasi — score.js da). Son va shakl ko'rinmaydi, lekin sahnadagi buyumlar haqiqiy: taxta g'ichirlaydi, suv quyiladi, tanga jaranglaydi.
   Natija o'zgarganda esa ohang o'zgaradi: qiymat oshsa — ko'tariladi, kamaysa — pasayadi (trace — uzluksiz, tell — butun sonli). */
(function(){'use strict';
const {PI,abs,min,max,hypot,sqrt,sin,cos,floor,round,log,exp,pow}=Math,W=2*PI,{add}=PhysicsScore,lg=(x,a,b)=>max(0,min(1,log(max(x,1e-300)/a)/log(b/a)));

/* 15. Algebra va analiz: boshlang'ich */
add({
'15.1':['x:air y:air z:motor',q=>{q.loop('drone',.5,.9+.04*q.s.z);q.trace('r',q.lin(q.s.r,0,6.5),.3);}],
'15.2':['a:water b:water c:water e:water',q=>{q.trace('S',q.lin(q.s.S,0,800),.3,'hollow');}],
'15.3':['a:block b:block',q=>{q.tell('z',q.s.z,lg(q.s.z,1,100),'marimba',.45);}],
// Taxta qiya bo'lsa, sharcha o'zi dumalaydi: qiyalik ortgan sari tezroq.
'15.4':['a:creak b:creak c:crank',q=>{const v=.9*sqrt(q.s.q);if(q.s.q>.02){q.loop('roll',.9*q.sat(v,.7),.7+.45*v);q.beat('qayta',(q.vt*v)/4,'ball',.3);}}],
// Parabolaning xossasi: hamma nurning fokusgacha yo'li teng, shuning uchun ular bir xil oraliqda yetib keladi.
'15.5':['k:creak h:fine',q=>{const R=min(3.6,sqrt(4/q.s.k)),L=q.s.k*R*R+1.6+q.s.f;for(let i=0;i<14;i++)q.beat('nur'+i,(q.vt*1.6+i*.31)/L,'photon',.09,1.2);q.trace('f',1-lg(q.s.f,.25,2.5),.4);}],
'15.6':['x1:pin y1:pin z1:pin x2:pin y2:pin z2:pin',q=>{const L=hypot(...q.s.v);if(L>.3)q.beat('uchish',q.vt*.45/1.25,'plane',.4,1.15-.03*L);q.trace('L',q.lin(L,0,8),.35);}],
'15.7':['a:drag b:drag c:drag',q=>{q.trace('D',1-q.lin(q.s.D,1.7,11.6),.4,'hollow');}],
'15.8':['ax:air ay:air az:motor bx:air by:air bz:motor',q=>{q.loop('drone',.36,.96,'a',-.35);q.loop('drone',.36,1.03,'b',.35);q.trace('s',q.lin(hypot(...q.s.s),0,10),.3);if(q.chance(.35))q.hit('rope',.2,.8+.3*q.rnd());}],
'15.9':['k:arrow f:angle q:angle',q=>{q.loop('drone',.4,1);q.trace('ka',q.lin(abs(q.s.k),0,3),.4);q.on('teskari',q.s.k<0,'swish',.5);}],
'15.10':['n:switch R:rubber x:pin y:pin z:pin',q=>{q.trace('g',1-q.lin(q.s.g,-2,3),.4);}],
'15.11':['a:coin:1:14 n:coin t:switch d:coin:1:7',q=>{q.tell('S',q.s.S,lg(q.s.S,1,500),'kalimba',.35);}],
// Kulolchilik charxi: g'ildirak g'uvillashi va qo'l tagida sirpanayotgan loy.
'15.12':['r:clay h:clay c:clay',q=>{if(q.u<1){q.loop('rollsteel',.5,.55);q.loop('slide',.3,1.35);}q.beat('davr',q.vt*.8,'creak',.07,.8);}],
});

/* 16. Algebra va analiz: o'rta */
add({
'16.1':['x:roll y:roll n:switch',q=>{q.trace('z',q.lin(q.s.z,-2.5,4),.45);}],
'16.2':['a:glass b:glass c:glass',q=>{q.trace('x',q.lin(hypot(q.s.x,q.s.y,q.s.z),0,6),.35);}],
'16.3':['a:creak b:creak c:drag',q=>{q.trace('ang',1-q.lin(q.s.ang,0,1.3),.35,'hollow');q.on('parallel',q.s.par&&!q.s.same,'ding',.5);q.on('ustma-ust',q.s.same,'chime',.6);}],
'16.4':['a:arrow b:arrow f:angle',q=>{q.trace('d',q.lin(q.s.d,-20,20),.45);q.on('tik',abs(q.s.d)<.01,'ding',.5);}],
// Gayka kaliti: yelka va kuch katta bo'lsa, tishlar tezroq chertadi.
'16.5':['a:metal b:arrow f:crank',q=>{const w=abs(q.s.q);q.beat('tish',q.flow('tish',w*.4),'ratchet',.42,.95);if(w>.05)q.loop('rollsteel',.18*q.sat(w,4),.45);}],
'16.6':['a:paper b:paper h:card s:card',q=>{q.trace('V',q.lin(q.s.V,0,40),.35);}],
// Sharcha kosada tebranadi: chetda to'xtab, o'rtada tezlashadi.
'16.7':['a:creak b:creak h:fine',q=>{const {a,b}=q.s,v=hypot(4.05*sin(3/a*q.vt),3*sin(3/b*q.vt+.8));q.loop('roll',.95*q.sat(v,2.5),.7+v/11);q.trace('S',q.lin(q.m(2),0,20),.3);}],
'16.8':['a:creak h:metal',q=>{q.trace('h',q.lin(q.p.h,-2,2),.35);}],
// Sovutish minorasi: ichida yog'ayotgan suv va ko'tarilayotgan bug'. Bel siqilib uzilsa, minora yoriladi.
'16.9':['c:creak m:stone',q=>{if(q.s.c>.2)q.loop('fall',.3,.75);q.on('konus',abs(q.s.c)<.01,'ding',.5);q.on('yorildi',q.s.c<-.01,'crack',.7,.7);q.trace('bel',1-q.lin(sqrt(max(0,q.s.c)),0,2),.3,'hollow');}],
'16.10':['a:clay b:clay c:clay',q=>{q.trace('V',1-lg(q.m(0),.5,113),.35,'hollow');q.on('shar',q.s.k===3,'ding',.5);q.on('sferoid',q.s.k===1,'chime',.3);}],
'16.11':['k:glass h:sand',q=>{if(q.u>0&&q.u<1)q.loop('sandflow',.85,.95+.2*q.u);}],
'16.12':['n:switch k:fold x:roll y:roll',q=>{if(q.s.n===2){q.beat('tomchi',q.vt*2/W,'drip',.55,.9);q.loop('water',.16,.75);}q.trace('z',q.lin(q.s.z,-1.6,1.6),.4);}],
// 1 — vulqon: qaynoq lava oqadi; 2 — girdob: suv voronkaga so'riladi.
'16.13':['k:creak r:fine n:switch',q=>{if(q.s.n===1){q.loop('boil',.35,.45);q.loop('fire',.3,.7);}else{q.loop('river',.55,.75+.12*q.s.k);if(q.chance(2.2))q.hit('gurgle',.15+.12*q.rnd(),.7+.5*q.rnd());}q.trace('z',q.lin(q.s.z,-2,3),.35);}],
'16.14':['h:water q:chalk',q=>{q.loop('sea',.22,1.1);q.tell('orol',q.m(2),q.m(2)/5,'marimba',.5);}],
// Qo'yib yuborilgan sharcha eng yaqin chuqurlik yoki cho'qqi tomon o'zi dumalaydi.
'16.15':['x:roll y:roll',q=>{const v=q.s.$v||0;q.loop('roll',.95*q.sat(v,1),.7+v/4);q.trace('f',q.lin(q.s.f,-1,6),.35);q.on('tinch',q.s.crit,'ding',.5);}],
'16.16':['x:pin:.7 y:pin:.7 n:switch',q=>{q.trace('r',lg(q.s.r,.08,8),.45);q.on('nol',q.s.r<.06,'drip',.6,.7);q.on('qutb',q.s.o||q.s.r>40,'boing',.5);}],
'16.17':['a:dart b:dart r:dart',q=>{q.trace('p',lg(q.m(0),.04,2),.4);}],
// Har bir yo'nalishning o'z notasi bor: tasodifiy yo'l — tasodifiy kuy.
'16.18':['n:notch s:switch w:wind',q=>{const {L,m}=q.s;if(m>0&&q.beat('qadam',m)){const a=L[m-1],b=L[m],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],i=d.findIndex(x=>x);q.hit('kalimba',.24,pow(2,[0,2,4,7,9,12][max(0,i)*2+(d[i]>0?1:0)]/12),.12);}if(q.p.w>0)q.loop('wind',1.6*q.p.w,1.1);}],
'16.19':['a:creak b:creak s:knob',q=>{const e=q.m(0),e0=max(1e-6,q.m(1));q.trace('xato',1-lg(max(e/e0,1),1,60),.45);q.on('eng',e<e0*1.02+1e-6,'win',.35);}],
'16.20':['n:switch N:sand s:switch',q=>{if(q.tell('sepish',q.p.s+'|'+q.p.n,.5,'sand',.55,1.1))q.hit('tick',.2);q.trace('V',q.lin(q.s.V,1,7),.35);}],
'16.21':['a:sheet b:sheet c:sheet e:sheet t:switch',q=>{q.trace('z',q.lin(q.s.z,0,5),.35);}],
});

/* 17. Algebra va analiz: chuqurlashtirilgan */
add({
'17.1':['f:creak s:drag k:creak',q=>{q.trace('det',lg(abs(q.m(0)),.25,2.5),.35);}],
'17.2':['a:glass b:glass c:glass d:glass e:water',q=>{const D=q.s.D;q.trace('D',q.lin(abs(D),0,14),.35,'hollow');q.on('tekis',abs(D)<.01,'no',.35);q.on('ag‘darildi',D<-.01,'swish',.55);}],
// Xos yo'nalishga yaqinlashgan sari ohang ko'tariladi, topilganda strelka porlab turadi.
'17.3':['f:angle q:angle b:knob',q=>{const z=q.m(0);q.trace('burchak',1-q.lin(z,0,60),.4);q.on('xos',z<1.5,'star',.5);if(z<1.5)q.loop('glow',.34,1.5);}],
'17.4':['f:wood q:wood',q=>{if(q.u>0&&q.u<1)q.loop('slide',.32,1.25);q.beat('bosqich',q.s.stage,'block',.6,.8+.18*q.s.stage);}],
// Burish — g'ichirlash, cho'zish — taranglashgan rezina.
'17.5':['a:rubber b:rubber',q=>{const i=q.s.stage,on=q.u>0&&q.u<1;if(on)q.loop(i===1?'winch':'wheels',i===1?.32:.4,i===1?1.2:.7,'ish');q.beat('bosqich',i,'notch',.6);if(on&&i===1&&q.chance(5))q.hit('rope',.22,.9+.6*q.rnd());}],
'17.6':['a:knob b:knob c:knob h:knob',q=>{q.tell('shakl',q.s.text,q.s.n/3,'chime',.5);q.trace('l',q.lin(q.s.L[0],-1,2),.3);}],
'17.7':['x:drag y:drag',q=>{q.trace('f',q.lin(q.s.f,0,3.2),.35);q.on('tekis',hypot(q.s.fx,q.s.fy)<.09,'ding',.45);}],
// Alpinist qadami: nishab tik joyda tezroq yuradi, cho'qqida to'xtaydi.
'17.8':['x:step y:step',q=>{const v=hypot(q.v('x',q.s.q[0]),q.v('y',q.s.q[1]));q.beat('qadam',q.flow('yo‘l',min(3.4,v*4.5)),'step',.55,.95);q.loop('wind',.5,.85);}],
'17.9':['f:angle x:step',q=>{q.trace('D',q.lin(q.s.D,-1.6,1.6),.45);q.on('tekis',abs(q.s.D)<.02,'ding',.4);}],
'17.10':['f:train r:metal',q=>{q.trace('f',q.lin(q.s.f,.5,3.6),.4);q.on('eng',q.s.ok,'ding',.5);}],
'17.11':['n:block m:switch',q=>{q.tell('S',q.s.S,1-lg(q.m(2)+.1,.1,60),'marimba',.4);}],
'17.12':['r:knife f:knife n:switch h:knife q:knife',q=>{q.trace('V',1-q.lin(q.m(0),0,33),.3,'hollow');}],
'17.13':['f:creak h:rope v:water:.6',q=>{q.loop('river',.35+.35*q.sat(q.s.v,1.5),.75+.14*q.s.v);q.loop('water',.45*q.sat(q.s.F,5),.8+.1*q.s.v);q.trace('F',q.lin(q.s.F,-9,9),.3);}],
'17.14':['x:drip y:drip n:switch',q=>{const v=hypot(...q.s.v);q.loop('river',.25+.55*q.sat(v,1.5),.7+.2*q.sat(v,1.5));if(q.chance(.8))q.hit('drip',.1,.7+.7*q.rnd());}],
'17.15':['a:arrow b:arrow c:arrow',q=>{q.loop('water',.22,.7);const [a,b,c]=q.s.e;q.trace('V',.5+.22*log(max(1e-6,a*b*c)),.5,'hollow');if(q.t>0&&q.chance(1.5*min(2,abs(q.s.D))))q.hit('squish',.22,.8+.5*q.rnd());}],
// Parrak suvni urib aylanadi: rotor qancha katta bo'lsa, shuncha tez.
'17.16':['a:arrow b:arrow q:creak',q=>{const w=abs(q.s.w);q.loop('water',.3+.35*q.sat(w,.8),.75+.2*w);q.beat('parrak',q.flow('w',w)*6/W,'glug',.24,1.1);}],
'17.17':['n:switch r:rubber h:rubber k:knob',q=>{q.loop('roll',.45,1.1);q.glow(q.u,.3);q.on('teng',q.u>.985,'ding',.5);}],
'17.18':['n:knob x:roll m:switch',q=>{const e=abs(q.s.f-q.s.T);q.tell('n',q.s.n+'|'+q.s.m,1-lg(e+1e-6,1e-5,4),'marimba',.4);q.trace('xato',1-lg(e+1e-6,1e-5,4),.35);}],
// Garmonikalarning o'zi eshitiladi: n·f chastotali toza sinuslar yig'indisi.
'17.19':['n:knob m:switch f:none',q=>{for(const [n,a] of q.s.L)if(n*q.s.f<9000)q.tone('g'+n,n*q.s.f,.42*abs(a));}],
'17.20':['x:glass y:glass',q=>{q.trace('Z',q.lin(q.s.S[2],-1,1),.45);}],
'17.21':['n:switch s:rubber x:pin:.7 y:pin:.7',q=>{q.trace('k',lg(q.s.k,.1,8),.4);}],
'17.22':['n:knob m:knob t:switch c:knob',q=>{q.tell('n',q.s.n+'|'+q.s.m+'|'+q.s.t,q.s.n/9,'chime',.4);q.trace('V',1-q.lin(q.m(0),0,5),.3,'hollow');}],
// Ko'l: baliq ko'paygan sari suv yuzasida tez-tez shalopladi.
'17.23':['y:drip r:knob h:cloth',q=>{q.loop('water',.2,.7);const y=q.s.y;if(q.t>0&&y>.05&&q.chance(.1+.4*y))q.hit('splash',.12+.1*q.rnd(),1.3+.5*q.rnd());q.on('bo‘sh',y<.05,'no',.4);q.trace('y',q.lin(y,0,5),.35);}],
// Quyonlarning yengil sakrashlari soniga qarab ko'payadi; eng ko'p payti quyon uchun baland, tulki uchun past nota.
'17.24':['x:snow y:step a:knob',q=>{const [x,y]=q.s.v;if(q.chance(2.4*x))q.hit('step',.1+.1*q.rnd(),1.7+.4*q.rnd());if(q.chance(y))q.hit('snow',.16,.8);q.back('quyon',x,'marimba',.35,1.5);q.back('tulki',y,'marimba',.35,.75);}],
// Ikki kapalak: boshida bir xil ohang, keyin farq o'sib, ohanglar ajraladi.
'17.25':['r:knob e:knob s:knob',q=>{const {a,b}=q.s;q.loop('glow',.3,.45+a[2]/36,'a',-.35);q.loop('glow',.3,.45+b[2]/36,'b',.35);q.zero('qanot',a[0],'swish',.25,.9);}],
// 2 — haqiqiy elektr zanjir: undagi kuchlanish karnayga ulansa, xuddi shunday tartibsiz «sayraydi».
'17.26':['n:switch c:knob a:knob',q=>{const {n,v}=q.s;q.loop('glow',.36,n===1?q.pitch(q.lin(v[0],-12,14)):q.pitch(q.lin(v[0],-2.6,2.6)));if(n===1)q.on('sakrash',v[2]>7,'drip',.4,.8);else q.zero('o‘tish',v[0],'tick',.35);}],
// Soviyotgan metall qisqarib chirsillaydi, yog'och esa jim qoladi.
'17.27':['T:burner m:switch x:metal',q=>{const h=(1-q.u)*q.lin(q.s.T,60,500);if(q.t>0&&q.s.m<3&&q.chance(5*h))q.hit('tick',.2+.25*q.rnd(),.6+.7*q.rnd());if(q.s.m===3&&q.t>0&&q.chance(3*h))q.hit('crackle',.2,.9+.3*q.rnd());q.trace('T',q.lin(q.m(0),20,300),.35);}],
// Nog'ora pardasi shu chastotada jaranglaydi, ustidagi qum esa sakraydi.
'17.28':['m:none n:none q:switch',q=>{const f=q.s.f;q.tone('parda',f,.42,true);if(q.s.q===1)q.loop('sandflow',.25,1.2);q.tell('mn',q.s.m+'|'+q.s.n+'|'+q.s.q,.5,'thud',.6,q.clamp(f/170,.5,2.4));}],
'17.29':['n:none l:none m:none',q=>{q.loop('glow',.2,.5+1.6/q.s.n);q.tell('holat',q.s.name+q.s.m,1-(q.s.n-1)/3.5+.06*q.s.l,'chime',.5);}],
'17.30':['q:creak p:arrow',q=>{const [a,p]=q.s.v;q.loop('air',.8*q.sat(p,1.4),.7+.12*abs(p));q.zero('past',sin(a),'swish',.1+.3*q.sat(p,1.5),.8);if(!q.s.spin)q.back('chekka',a,'rope',.2,.9);}],
});

/* 18. Geometriya: boshlang'ich */
add({
'18.1':['h:pin f:angle d:glass',q=>{q.tell('holat',q.s.q,.2+.25*q.s.q,'clink',.45);q.trace('h',q.lin(q.s.d,-1,1.5),.25);}],
// Akvarium: suv harakati va havo pufakchalari.
'18.2':['a:glass b:glass c:glass',q=>{q.loop('water',.2,1.15);if(q.chance(2.4))q.hit('bubble',.1+.1*q.rnd(),.8+.7*q.rnd());q.trace('V',1-lg(q.m(0),1,125),.35,'hollow');}],
'18.3':['a:wood h:wood n:block',q=>{q.trace('V',1-lg(q.m(3),3,936),.35,'hollow');}],
'18.4':['a:stone h:stone n:stone x:stone',q=>{q.trace('V',1-lg(q.m(0),1,110),.35,'hollow');},[['wind',.38,.85],['air',.15]]],
'18.5':['r:sheet h:sheet',q=>{q.trace('S',1-lg(q.m(2),75,1310),.35);}],
'18.6':['r:card h:card k:water',q=>{q.follow('suv',q.s.k/3,3,'pour',.9,[.8,1.4]);q.on('to‘ldi',q.s.k>=3,'drip',.6,1.2);}],
'18.7':['r:clay d:knife',q=>{q.trace('q',1-q.lin(q.s.q,0,3),.35,'hollow');}],
'18.8':['a:card f:fold b:card c:card',q=>{q.on('yig‘ildi',q.s.u>=.999,'block',.7,.8);}],
'18.9':['r:paper l:paper n:switch u:paper',null],
'18.10':['x:drag y:drag a:brick b:brick',q=>{q.loop('drone',.55,.92+.12*abs(sin(.7*q.vt)));q.trace('L',q.lin(hypot(...q.s.v),0,11),.3);}],
'18.11':['a:rope b:rope u:rope v:rope',q=>{q.beat('fonar',q.vt*1.6/PI,'creak',.1,1.3);q.trace('m',q.lin(q.s.m[2],1,5),.35);}],
'18.12':['n:switch t:switch k:button:.5',q=>{const N=q.s.L[q.s.t-1];q.tell('k',q.s.k+'|'+q.s.t+'|'+q.s.n,q.s.k/N,'marimba',.45);q.on('hammasi',q.s.k>=N,'win',.4);}],
'18.13':['f:creak d:glass n:switch',q=>{q.trace('mos',1-q.lin(q.m(0),0,60),.4);q.on('topildi',q.s.ok,'ding',.5);}],
'18.14':['a:block b:block c:block e:block',null],
});

/* 19. Geometriya: o'rta */
add({
'19.1':['a:drag b:drag h:knife n:switch',q=>{q.trace('V',1-lg(q.m(0),.8,201),.35,'hollow');}],
// Karta yoki tanga taxlami: qiyshaysa ham hajm (demak ohang ham) o'zgarmaydi.
'19.2':['h:card/coin x:card/coin n:switch',q=>{q.trace('V',1-q.lin(q.m(0),0,16),.35,'hollow');}],
'19.3':['n:stone a:wood u:plastic',q=>{q.tell('n',q.s.n,1-q.s.n/6,'marimba',.4);}],
'19.4':['n:switch k:knife',q=>{q.tell('k',q.m(3)+'|'+q.s.k,.5,'marimba',.35);}],
'19.5':['h:knife r:clay n:switch d:knife',q=>{q.trace('V',1-q.lin(q.m(0),0,33.5),.3,'hollow');}],
'19.6':['R:clay r:clay u:rubber',q=>{q.trace('V',1-lg(q.m(0),10,617),.3,'hollow');q.on('silindr',q.s.u>=.999,'ding',.45);}],
'19.7':['f:glass d:glass a:creak',q=>{q.tell('tur',q.s.q,q.s.q/4.2,'chime',.5);q.trace('e',q.lin(q.m(0),0,3),.3);}],
'19.8':['t:knife d:knife f:knife n:switch',q=>{q.tell('n',q.m(0),q.m(0)/6.5,'marimba',.42);}],
// Ko'prik ostidan va ustidan mashinalar o'tib turadi.
'19.9':['f:creak h:crank s:drag',q=>{q.loop('tyres',.36,.85,'a',-.4);q.loop('engine',.34,.8,'b',.3);q.tell('holat',q.s.q,q.s.q/3.3,'chime',.4);}],
'19.10':['f:creak a:pin t:plastic',q=>{q.trace('f',q.lin(q.m(1),0,180),.35);q.on('yopildi',q.p.f<1,'plastic',.8,.8);}],
// Balandda shamol kuchliroq, varrak matosi silkinadi.
'19.11':['h:wind c:step y:step',q=>{q.loop('wind',.45+.5*q.lin(q.s.h,5,28),.85+.35*q.lin(q.s.h,5,28));if(q.chance(1.5))q.hit('cloth',.2+.2*q.rnd(),.9+.4*q.rnd());q.trace('f',q.lin(q.s.f,0,1.45),.3);}],
'19.12':['f:creak z:motor x:air',q=>{q.loop('drone',.5,.95+.03*q.s.Q[2]);q.beat('lazer',q.vt*1.3,'beep',.22,1.25);q.trace('e',1-q.lin(q.s.e,.5,3),.35);}],
'19.13':['u:metal v:metal f:creak h:metal',q=>{const e=q.s.l-q.s.h;q.trace('l',1-q.lin(e,0,2.5),.4);q.on('eng',e<.004,'ding',.5);}],
// Shar puflanadi: avval yoqlarga, keyin uchlarga tegadi.
'19.14':['r:pump a:metal n:switch',q=>{q.trace('r',1-q.lin(q.s.r,.2,3),.3,'hollow');q.on('ichki',q.s.st===2,'ding',.5);q.on('tashqi',q.s.st===4,'chime',.6);}],
'19.15':['z:knife r:drag n:switch',q=>{q.trace('S1',1-q.lin(q.m(0),0,12.6),.3,'hollow');}],
'19.16':['a:clay b:clay c:clay w:spin',q=>{q.loop('rollsteel',.42,.5);q.loop('slide',.22,1.3);}],
'19.17':['r:air f:air t:motor n:switch',q=>{q.loop('drone',.5,.92+.05*q.s.v[2]);}],
'19.18':['x:winch y:winch z:winch',q=>{q.on('qo‘yildi',q.p.z<=0,'iron',.55,.8);},[['air',.22],['city',.35]]],
'19.19':['f:spin n:switch',q=>{q.trace('mos',1-q.lin(q.m(1),0,60),.35);q.on('mos',q.s.ok&&q.p.f>0,'ding',.5);}],
'19.20':['k:rubber c:drag',q=>{q.trace('k',1-q.lin(abs(q.s.k),0,2.5),.35,'hollow');q.on('ag‘darildi',q.s.k<0,'swish',.55);}],
'19.21':['f:step t:crank n:switch d:step',null],
'19.22':['f:light h:stone n:switch d:step',q=>{q.trace('L',1-lg(q.s.L,.3,15),.4);}],
'19.23':['n:knob u:plastic',q=>{if(q.s.n===10?q.tell('n',q.s.n,.5,'bounce',.7):q.tell('n',q.s.n,q.m(2)/95,'marimba',.4))return;}],
'19.24':['n:knob k:plastic',q=>{q.tell('n',q.s.n,q.m(0)/125,'marimba',.4);q.on('tik',q.s.ok,'ding',.5);}],
'19.25':['n:switch k:card',q=>{q.on('tayyor',q.s.k>=q.m(2),'win',.4);}],
});

/* 20. Geometriya: chuqurlashtirilgan */
add({
'20.1':['y:spin t:spin r:spin',q=>{q.trace('zaxira',abs(cos(q.s.t)),.3);}],
'20.2':['c:glass a:fine l:glass',q=>{q.trace('r',1-lg(q.m(0),.1,30),.35);q.on('chiziq',q.s.line,'ding',.5);}],
'20.3':['a:knob b:knob n:switch',q=>{q.loop('drone',.55,.95+.08*sin(q.vt*.28*q.s.b));q.on('yopiq',q.m(1)===1,'ding',.4);}],
'20.4':['r:plastic c:plastic u:flow',q=>{q.loop('river',.4,1.05);q.trace('k',lg(q.m(0),.35,1.7),.3);}],
'20.5':['t:train h:metal',q=>{q.trace('k',lg(q.m(0),.1,3),.3);}],
'20.6':['a:angle s:ant n:switch',q=>{q.trace('d',q.lin(q.m(1),0,4),.3);}],
'20.7':['u:roll v:roll n:switch',q=>{q.trace('dS',q.lin(q.m(2),0,3),.3);}],
'20.8':['a:sheet b:sheet y:glass',q=>{q.trace('K',q.lin(q.s.K,-1,1),.35);q.tell('tur',q.s.q,q.s.q/4,'chime',.4);}],
'20.9':['h:film r:film n:switch',q=>{q.trace('S',1-q.lin(q.m(0),0,20),.3,'hollow');}],
'20.10':['f:rope m:string n:switch',q=>{q.trace('r',1-q.lin(q.m(0),0,1.2),.35,'hollow');}],
'20.11':['k:fold t:ant w:paper',q=>{q.beat('aylana',q.held||q.go?q.s.t/W:0);q.on('uyda',q.s.t>.1&&abs(q.s.t/W-round(q.s.t/W))<.01,'ding',.4,q.s.k%2&&round(q.s.t/W)%2?.75:1);}],
'20.12':['c:glass t:ant a:ant',q=>{q.on('uyda',q.s.t>.1&&abs(q.s.t/W-round(q.s.t/W))<.01,'ding',.4,round(q.s.t/W)%2?.75:1);}],
'20.13':['a:rubber c:knife',null],
'20.14':['r:rubber b:creak n:switch',q=>{q.trace('S',1-lg(q.m(2),.5,120),.3,'hollow');}],
'20.15':['p:rope q:rope w:rope',q=>{q.tell('tugun',q.s.p+'|'+q.s.q,q.m(0)/24,'marimba',.42);}],
'20.16':['n:switch u:rope',null],
'20.17':['N:pin l:switch u:plastic',null],
// Qobiqni kengaytirgan nuqta jarangli, ichkarida qolgani bo'g'iq eshitiladi.
'20.18':['N:pin k:none s:sand',q=>{const o=q.s.on.has(q.s.k-1);q.tell('k',q.s.k,.5,o?'marimba':'wood',.45,o?1.3:.75);}],
'20.19':['a:rubber c:angle n:switch',q=>{q.trace('S',q.lin(q.s.S,0,6.5),.4);}],
'20.20':['k:block n:switch',q=>{q.tell('k',q.s.k,q.s.k/5,'marimba',.4);}],
'20.21':['k:block c:knife',q=>{q.tell('k',q.s.k,q.s.k/3.3,'marimba',.4);}],
'20.22':['k:wood g:creak n:switch',q=>{q.tell('k',q.s.k,q.s.k/5,'marimba',.4);}],
'20.23':['a:glow b:glow d:arrow',null],
'20.24':['a:glow w:knife n:switch',q=>{q.tell('uch',q.m(4),lg(q.m(4),1,120),'kalimba',.3);}],
'20.25':['t:glow N:none o:glow',q=>{q.tell('N',q.s.N,q.lin(q.s.N,1,36),'chime',.4);}],
});
})();
