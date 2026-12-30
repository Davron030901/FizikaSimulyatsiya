/* Fizika tajribalarining tovushlari (qoidasi — score.js da). Har bir qator: qo'l tegadigan kattaliklar va tajribaning o'z ovozi.
   Bu yerda faqat davomli va ritmli tovushlar: bir martalik hodisalar (zarba, portlash) sahnaning o'zida, effekti bilan birga beriladi. */
(function(){'use strict';
const {PI,abs,min,max,hypot,sqrt,sin,cos,floor,round,log,exp}=Math,W=2*PI,{add}=PhysicsScore;

Object.assign(PhysicsScore.SHARED,{slide:['whoosh','ding','thud'],carts:['wood','steel','iron','thud'],tunnel:['ding','ball'],echo:['hey'],buoyancy:['splash']});

/* 1. Kinematika */
add({
'1.1':['v:throttle t:time',q=>{q.car(q.s.v);q.loop('air',.6*q.sat(q.s.v,35),.7+q.s.v/60);}],
// Tormoz: tezlanish tezlikka qarshi va kuchli bo'lsa, shinalar chiyillaydi.
'1.2':['v0:throttle a:throttle',q=>{const {v,a}=q.s,brake=v*a<0;q.car(v,brake?0:abs(a)/10);if(brake&&abs(v)>1)q.loop('skid',.8*q.lin(abs(a),4,9),.8+abs(v)/60);}],
'1.3':['omega:creak r:step',q=>{q.loop('wheels',.7*q.sat(q.s.omega,3),.5+q.s.omega/10);q.loop('air',q.sat(q.s.v,16),.7+q.s.v/40);q.beat('davr',q.s.angle/W,'squeak',.14,.7);}],
'1.4':['omega0:creak alpha:motor',q=>{const {omega:o,alpha:a}=q.s;q.loop('wheels',.7*q.sat(o,3),.5+abs(o)/10);q.loop('air',q.sat(q.s.v,16),.7+abs(q.s.v)/40);if(a*o>0)q.loop('motor',.35+.1*abs(a),.35+abs(o)/14);else if(a*o<0)q.loop('scrape',.35*min(1,abs(a)),.5);q.beat('davr',q.s.angle/W,'squeak',.14,.7);}],
'1.5':['v0:arrow theta:crank',q=>{if(q.t>0){const v=hypot(q.s.vx,q.s.vyNow);q.loop('wind',1.2*q.sat(v,25),1.1+v/60);}}],
'1.6':['vA:throttle vB:throttle',q=>{const {vA,vB,xA,xB}=q.s;q.car(vA,0,'A',q.clamp(xA/50,-.8,.8));q.car(vB,0,'B',q.clamp(xB/50,-.8,.8));}],
'1.7':['vx:arrow vy:arrow vz:arrow',q=>{const v=q.s.mag;q.loop('drone',.55+.35*q.sat(v,12),.85+v/70);q.loop('air',.8*q.sat(v,22),.7+v/50);}],
'1.8':['v:throttle r:wheel',q=>{q.car(q.s.v,q.s.a/12);if(q.s.a>9.8)q.loop('skid',.5+.4*q.lin(q.s.a,9.8,25),.85+q.s.v/90);}],
// Trubkada havo yo'q, shuning uchun uchish jim: faqat teng oraliqda turgan datchiklar chertadi, ular orasidagi vaqt qisqarib boradi.
'1.9':['h:crank g:fine',q=>{if(q.t>0&&q.s.y>0)q.beat('datchik',6*(1-q.s.y/q.s.h),'notch',.4,1.2);}],
'1.10':['v0:arrow h0:crank',q=>{if(q.t>0)q.loop('air',1.1*q.sat(q.s.v,16),.7+abs(q.s.v)/40);}],
'1.11':['r:crank T:creak',q=>{const w=1/q.p.T;q.loop('motor',.3,.45+min(.6,w*3));q.loop('air',.9*q.sat(q.s.v,18),.7+q.s.v/50);q.beat('kabina',q.s.angle/W*8,'creak',.16,.9);}],
'1.12':['v0:arrow a:arrow',q=>{const v=abs(q.s.v);q.loop('rollsteel',1.1*q.sat(v,4),.5+v/14);q.loop('motor',.3*q.sat(q.s.a,2)+.1,.4+v/12);}],
'1.13':['omega:creak v:arrow',q=>{q.loop('wheels',.4*q.sat(q.s.omega,1.5),.4+q.s.omega/8);if(q.t>0)q.loop('roll',.9*q.sat(q.s.v,1.5),.6+q.s.v/8);}],
'1.14':['S:crank n:switch v:throttle',q=>{const {n,x}=q.s,v=q.p.v;if(n===0)q.beat('qadam',x/(.75+.05*v),'step',.6);else if(n===1)q.car(v);else{q.loop('train',.9*q.sat(v,8),.6+v/45);q.beat('ulama',x/25,'rail',.55,.9+v/150);}}],
'1.15':['k:metal v:wheel fr:switch',q=>{q.loop('wheels',.9*q.sat(q.s.v,.8),.55+q.s.v/5);q.beat('teg',q.s.a/W,q.s.k>.98&&q.s.k<1.05?'wood':'notch',.4);}],
'1.16':['n:step:1:90 R:knob',null],
'1.17':['v0:arrow h:crank g:fine',q=>{q.start('swish',.35+.4*q.sat(q.p.v0,15));if(q.t>0&&!q.s.down)q.loop('air',.9*q.sat(hypot(q.s.v0,q.s.vy),18),.7+hypot(q.s.v0,q.s.vy)/50);}],
});

/* 2. Dinamika */
add({
// Tosh muzda jim sirpanadi: ishqalanish ortgan sari qor g'ijirlashi kuchayadi.
'2.1':['m:stone mu:snow v0:arrow',q=>{const v=q.s.v,mu=q.p.mu;q.loop(mu<.05?'ice':mu<.2?'ski':'slide',(.35+.9*min(1,mu*2))*q.sat(v,4),.75+v/25,'iz');}],
'2.2':['F:throttle m:weight',q=>{q.loop('wheels',.8*q.sat(q.s.v,5),.6+q.s.v/40);if(q.p.F>0)q.loop('rocket',.25+.6*q.p.F/200,1.1+q.p.F/600);q.loop('air',.8*q.sat(q.s.v,30),.8+q.s.v/60);}],
'2.3':['m1:step m2:step',q=>{q.loop('ice',.9*q.sat(q.s.v1,4),.8+abs(q.s.v1)/12,'a',-.4);q.loop('ice',.9*q.sat(q.s.v2,4),.7+abs(q.s.v2)/12,'b',.4);}],
// Ip taranglashgan sari g'ichirlaydi, joyidan jilgach — taxta ishqalanadi.
'2.4':['m:weight mus:drag',q=>{if(q.t>0){q.loop('winch',.5,.8);if(q.s.v>0)q.loop('slide',1,.8);else q.beat('arqon',q.u*9,'rope',.35+.4*q.u,.8+.7*q.u);}}],
'2.5':['v0:throttle muk:knob',q=>{const v=q.s.v,m=q.p.muk;if(q.t>0&&v>.2)q.loop(m<.2?'ice':'skid',(m<.2?.9:.45+.5*min(1,m))*min(1,.35+v/18),.7+v/70+m*.2,'iz');}],
'2.6':['k:spring x:spring:1:14',null],
'2.7':['m:step a:metal',q=>{const v=abs(q.s.v);q.loop('motor',.3+.5*q.sat(v,4),.5+v/14);q.loop('air',.5*q.sat(v,10),.6+v/40);q.beat('qavat',abs(q.s.y)/2.5,'notch',.12,.7);}],
'2.8':['F1:weight F2:weight angle:metal',null],
'2.9':['m:step S:cloth',q=>{const v=q.s.v;q.loop('gale',1.5*q.sat(v,25),.6+v/70,'havo');if(q.p.S>10&&q.chance(1.6))q.hit('cloth',.35*q.rnd()+.2,.7+.3*q.rnd());}],
'2.10':['m:step a:metal',q=>{const v=abs(q.s.v);if(v>.02)q.loop('motor',.3+.5*q.sat(v,4),.5+v/14);if(q.s.a*q.s.v<0)q.loop('scrape',.12,.5);q.beat('qavat',q.s.u*8,'notch',.12,.7);}],
'2.11':['m2:weight m1:weight',q=>{q.loop('rollsteel',q.sat(q.s.v,1.2),.6+abs(q.s.v)/5);}],
'2.12':['v:throttle r:wheel mu:knob bank:creak',q=>{q.car(q.s.v,q.s.a/12);if(q.s.slip)q.loop('skid',.75,.85+q.s.v/90);}],
'2.13':['m:weight g:fine k:spring',q=>{q.back('chekka',q.s.x,'spring',.28,1.6-.35*log(1+q.p.m));q.loop('rollsteel',.35*q.sat(q.v('v',q.s.x),3),.7);}],
'2.14':['m:weight a:creak F:spring',null],
});

/* 3. Ish, energiya, quvvat */
add({
'3.1':['F:motor theta:arrow',q=>{q.loop('drone',.45+.4*q.p.F/200,.8+.5*q.p.F/200);if(q.s.v>0)q.loop('ski',.9*q.sat(q.s.v,1.5),.7+q.s.v/12);}],
'3.2':['m:weight v:throttle',q=>{q.car(q.s.v,q.p.m/300);q.loop('air',q.sat(q.s.v,30),.7+q.s.v/60);}],
'3.3':['m:weight h:crank',q=>{if(q.t>0&&q.t<5&&q.s.h>0){q.loop('winch',.75,.7+.03*q.s.h);q.loop('motor',.35,.75-.002*q.p.m);}}],
'3.4':['k:spring x:spring:1:12',q=>{q.back('chekka',q.s.x,'spring',.12+.8*q.p.x,.8+q.p.k/900);q.loop('rollsteel',.8*q.sat(q.s.v,2.5),.6+abs(q.s.v)/8);}],
'3.5':['h:crank m:weight',q=>{if(q.t>0&&q.s.y>0)q.loop('air',.9*q.sat(q.s.v,14),.6+q.s.v/30);}],
'3.6':['F:throttle v:throttle',q=>{q.car(q.s.v,q.p.F/1500);q.loop('air',q.sat(q.s.v,30),.7+q.s.v/60);}],
'3.7':['a:creak mu:knob m:weight',q=>{if(q.t>0&&q.s.u<1){q.loop(q.s.mu<=.06?'wheels':'slide',.35+.7*q.s.mu,.9-.2*q.s.mu,'iz');q.beat('arqon',q.s.u*10,'rope',.2+.25*q.sat(q.s.F,400),.9);}}],
});
/* 4. Impuls */
add({
'4.1':['m:weight v:arrow',q=>{q.loop('roll',1.1*q.sat(q.s.v,8),(.75+abs(q.s.v)/30)*(1.25-.006*q.s.m));}],
'4.2':['F:arrow dt:time mass:weight',q=>{if(q.t>0&&q.s.v>0)q.loop('roll',.9*q.sat(q.s.v,6),.7+min(1,q.s.v/40));}],
// Gugurt alangasi ipni kuydiradi, prujina bo'shaydi — aravachalar yengil g'ildiraydi.
'4.3':['m1:weight m2:weight E0:spring',q=>{if(!q.s.hit){if(q.t>0)q.loop('burner',.5,1.5);return;}q.loop('rollsteel',q.sat(q.s.v1,3),.6+abs(q.s.v1)/14,'a',-.4);q.loop('rollsteel',q.sat(q.s.v2,3),.55+abs(q.s.v2)/14,'b',.4);}],
// Havo yostig'i: ishqalanish yo'q, faqat teshikchalardan chiqayotgan havo eshitiladi.
'4.4':['m1:weight v1:arrow m2:weight',q=>{q.loop('gas',.5,1.15);}],
'4.5':['m1:stone v1:throttle m2:stone v2:throttle',q=>{const {v1,v2,x1,x2}=q.s;q.loop('train',.9*q.sat(v1,5),.6+abs(v1)/28,'a',-.3);q.loop('train',.9*q.sat(v2,5),.55+abs(v2)/28,'b',.3);q.beat('ua',x1/3,'rail',.35);q.beat('ub',x2/3,'rail',.3,.92);}],
'4.6':['e:rubber h0:crank',null],
'4.7':['v1:wood theta:ball',q=>{if(q.t>0){q.loop('roll',.5*q.sat(q.s.v,6),1.1+q.s.v/40);}}],
// Fazoda tovush yo'q: bu — raketa korpusi orqali eshitiladigan titrash.
'4.8':['u:valve k:water',q=>{if(q.s.on)q.loop('rocket',.5+.45*q.sat(q.s.F,4e6),.65+q.p.u/9000);}],
'4.9':['alpha:steelball n:ball',null],
'4.10':['v:crank m:metal M:wood',q=>{if(q.s.hit)q.back('chekka',q.s.angle,'creak',.3,1.2);}],
});

/* 5. Aylanma harakat */
add({
// Bosqon kuzatuvchi yonidan o'tganda shovqini kuchayadi va ohangi ko'tariladi.
'5.1':['v:spin r:metal mass:weight',q=>{const c=cos(q.s.angle),n=sin(q.s.angle),v=q.s.v;q.loop('wind',1.6*q.sat(v,14)*(.55+.45*n),(.9+v/45)*(1+.12*c),'bosqon',.7*c);q.beat('davr',q.s.angle/W,'rope',.12+.2*q.sat(q.s.F,400),.8);}],
'5.2':['omega:spin r:glass',q=>{const o=q.s.omega;q.loop('whir',.75*q.sat(o,8),.6+o/22);q.loop('fan',.6*q.sat(o,15),.6+o/22);q.loop('motor',.08+.14*q.sat(o,12),.8+o/40);}],
'5.3':['m:weight r:metal',q=>{if(q.t>0)['roll','roll','rollsteel'].forEach((n,i)=>q.loop(n,.75*q.sat(q.v('s'+i,q.s.s[i]),2.5),.7+.2*i+.25*q.sat(q.v('s'+i,q.s.s[i]),3),'j'+i,(i-1)*.5));}],
'5.4':['I:iron omega:spin',q=>{const o=q.s.omega,k=1.15-.02*q.s.I;q.loop('rollsteel',.8*q.sat(o,12),(.5+o/30)*k);q.loop('air',.9*q.sat(o,25),.6+o/45);q.beat('davr',q.s.angle/W,'notch',.12,k);}],
'5.5':['I:iron omega:spin',q=>{const o=q.s.omega,k=1.15-.02*q.s.I;q.loop('rollsteel',.8*q.sat(o,12),(.5+o/30)*k);q.loop('air',.9*q.sat(o,25),.6+o/45);q.beat('davr',q.s.angle/W,'notch',.12,k);}],
// Qo'l yig'ilganda aylanish tezlashadi: konki ovozi va shamol ohangi ko'tariladi.
'5.6':['I1:cloth I2:arrow omega1:ice',q=>{const o=q.s.omega;q.loop('ice',.25+.6*q.sat(o,5),.6+o/12);q.loop('air',1.1*q.sat(o,8),.6+o/14);q.beat('davr',q.s.angle/W,'swish',.1+.02*o,.6+o/20);}],
'5.7':['omega:spin M:weight Ig:iron',q=>{const o=q.s.omega;q.loop('whir',.9*q.sat(o,40),.6+o/90);q.loop('rollsteel',.25*q.sat(o,80),.8+o/160);q.beat('pretsessiya',q.s.prec/W,'squeak',.12,.7);}],
'5.8':['theta:creak beta:weight',q=>{if(q.t>0){const a=q.v('a',q.s.s1),b=q.v('b',q.s.s0);q.loop('rollsteel',q.sat(a,1.2),.6+a/5,'g',-.3);q.loop('ice',.8*q.sat(b,1.2),.7+b/6,'m',.3);}}],
'5.9':['r:fine R:iron',q=>{const v=q.s.v;q.loop('whir',1*q.sat(v,.3),.55+v*1.5);q.loop('air',.35*q.sat(v,.6),1.1+v*.5);}],
'5.10':['m:weight R:metal r:switch m0:weight',q=>{const w=q.s.w;if(q.t>0){q.loop('rollsteel',.8*q.sat(w,6),.5+w/22);q.beat('uch',q.s.phi/W*4,'swish',.08+.25*q.sat(w,8),.7+w/25);}}],
});
/* 6. Tebranish va to'lqinlar: chastota tovush bo'ladigan joyda aynan o'sha chastota eshitiladi. */
add({
'6.1':['l:rope g:fine A:steelball',q=>{q.loop('air',.35*q.sat(q.s.w,2),.8+abs(q.s.w)/6);q.back('chekka',q.s.angle,'rope',.08+.3*q.s.amp,.9);}],
'6.2':['I:metal d:metal mass:weight A:wood',q=>{q.back('chekka',q.s.angle,'creak',.2,.8);q.loop('air',.5*q.sat(q.v('v',q.s.angle),1),.6);}],
'6.3':['m:weight k:spring A:spring:1:12',q=>{q.back('chekka',q.s.x,'spring',.15+.6*q.p.A,(.8+q.p.k/600)*(1.1-.01*q.p.m));q.loop('rollsteel',.8*q.sat(q.s.v,2.5),.6+abs(q.s.v)/8);}],
'6.4':['m:weight k:spring',q=>{q.back('chekka',q.s.u,'spring',.32,(.8+q.p.k/500)*(1.1-.015*q.p.m));}],
// Suyuqlik quyuqlashgan sari chayqalishi bo'g'iqlashadi va tezroq tinadi.
'6.5':['gamma:water omega0:spring',q=>{const v=q.v('v',q.s.u);q.loop(q.p.gamma>0?'water':'air',1.2*q.sat(v,.5),1.15-.22*q.p.gamma,'muhit');q.back('chekka',q.s.u,'spring',q.p.gamma>1.5?0:.22*exp(-q.p.gamma*q.t),.8+q.p.omega0/14);}],
'6.6':['omegaE:crank omega0:spring',q=>{q.loop('motor',.35,.4+q.p.omegaE/14);q.back('chekka',q.s.u,'spring',min(.6,.1+1.6*abs(q.s.u)),.8+q.p.omega0/14);}],
'6.7':['omegaE:crank Q:metal',q=>{const {rods,phase,we}=q.s,top=max(...rods.map(r=>r.gain));q.loop('motor',.35,.4+we/14);q.beat('turtki',phase/PI,'thud',.18,.9+we/40);rods.forEach((r,i)=>{if(r.gain>1.6)q.zero('s'+i,sin(phase-r.phi),'marimba',min(.6,.12*r.gain),.5*r.w/4);});if(top>15)q.loop('hall',.3,1+we/30);}],
'6.8':['lambda:water f:crank',q=>{q.loop('water',.7+.25*sin(q.s.phase),1.1-.03*q.s.lambda+q.p.f/40);q.beat('turtki',q.s.phase/W,'gurgle',.2,1.1-.03*q.s.lambda);}],
'6.9':['A:spring f:crank',q=>{q.beat('turtki',q.s.phase/W,'spring',.15+.07*q.s.A,.8+q.p.f/20);q.loop('whir',.35,.7+q.p.f/9);}],
'6.10':['phase:fine lambda:water',q=>{q.loop('water',.35,1.1);q.beat('a',q.s.wt/W,'drip',.35,1.15-.05*q.s.lambda);q.beat('b',(q.s.wt+q.s.phi)/W,'drip',.35,1.05-.05*q.s.lambda);}],
'6.11':['L:string n:knob',q=>{const f=q.m(0);q.tone('asos',f,1.1);q.tone('ikki',2*f,.3);q.tone('uch',3*f,.12);}],
'6.12':['l:rope k:spring',q=>{const v=q.v('v',q.s.x1),u=q.v('u',q.s.x2);q.loop('air',.7*q.sat(v,1.2),1.1,'chap',-.5);q.loop('air',.7*q.sat(u,1.2),.8,'o‘ng',.5);if(q.zero('a',q.s.x1,null))q.hit('swish',min(.5,.5*v),1.15,.05,-.5);if(q.zero('b',q.s.x2,null))q.hit('swish',min(.5,.5*u),.8,.05,.5);}],
'6.13':['th1:steelball th2:steelball',q=>{const v=q.m(2);q.loop('air',1.2*q.sat(v,5),.6+v/9);q.loop('rollsteel',.35*q.sat(q.v('w',q.s.a1),6),.7);q.beat('aylanish',q.s.a2/W+.5,'squeak',.14,.8);}],
// Ikki chastota nisbati — musiqiy interval: 3 : 2 kvinta, 2 : 1 oktava bo'lib eshitiladi.
'6.14':['a:pin b:pin delta:fine',q=>{q.tone('a',110*q.s.a,.45,1);q.tone('b',110*q.s.b,.45,1);}],
'6.15':['d:step T:fine',null],
'6.16':['f:none a2:none a3:none',q=>{q.s.A.forEach((a,i)=>q.tone('g'+i,q.p.f*(i+1),1.2*a));}],
// Kuzatuvchi eshitadigan chastota: poyezd yonidan o'tayotganda ohang birdan pasayadi.
'6.17':['v:throttle f0:none',q=>{const u=q.s.u,near=1/(1+(5*(u-.5))**2),pan=q.clamp((u-.5)*3,-.9,.9);q.loop('signal',.2+.75*near,q.s.f/440,'signal',pan);q.loop('train',(.15+.9*near)*q.sat(q.p.v,20),.7+min(.6,q.p.v/200),'poyezd',pan);}],
'6.18':['v:throttle T:fine',q=>{const m=q.s.M;q.loop('jet',.35+.35*min(1,m/2),.8+m/6);}],
// Ikki shar cho'qqidan o'tgandagi ikki nota orasidagi vaqt — fazalar farqi.
'6.19':['f:crank a:fine A:metal',q=>{q.beat('a',q.s.a/W-.25,'marimba',.5,1.5);q.beat('b',q.s.b/W-.25,'marimba',.5,1);}],
'6.20':['k:spring A:ball m:weight',q=>{const v=abs(q.s.v);q.loop('rollsteel',.9*v,.6+.5*v);q.back('chekka',q.s.x,'spring',.15,1+q.s.k/300);}],
// Detsibel — logarifm: har 10 dB da karnay ovozi bir xil qadamga kuchayadi.
'6.21':['x:none r:step n:switch',q=>{const g=min(1.5,Math.pow(10,(q.s.L-105)/40));q.tone('karnay',440,g);q.tone('karnay2',880,.25*g);}],
// 20 Hz dan past va 20 kHz dan yuqori tovush eshitilmaydi, shuning uchun signal ham jim.
'6.22':['x:none d:water',q=>{q.loop('water',.25,.7);if(q.s.f>=20&&q.s.f<=2e4){q.start(null)&&q.note('ping',q.s.f,.8);q.on('qaytdi',q.u>=1,null)&&q.note('ping',q.s.f,.35);}}],
'6.23':['L:water b:block',q=>{q.loop('water',.45,1.2-.05*q.s.L);q.beat('turtki',q.s.ph/W,'drip',.25,1.3-.08*q.s.L);}],
});
/* 7. Gravitatsiya va kosmos. Bo'shliqda tovush yo'q: past fon — fazo muhiti, mayin ohang esa kattalikning o'zi. Kepler ham sayyoralar tezligini
   musiqiy ohang bilan ifodalagan («Olam uyg'unligi», 1619): Quyoshga yaqinlashganda sayyora tezlashadi — ohang ko'tariladi. */
add({
'7.1':['m1:planet r:glow:.4 m2:planet',q=>{q.trace('F',q.lin(log(q.s.F),log(1e17),log(1e25)));}],
'7.2':['M:planet r:none',q=>{q.trace('g',q.lin(log(q.s.g),log(.001),log(60)));}],
'7.3':['m:planet r:none',q=>{q.trace('U',q.lin(log(-q.s.U/q.s.m),log(1e6),log(7e7)));}],
'7.4':['M:planet R:none',q=>{q.loop('glow',.45,q.pitch(q.lin(log(q.s.v),log(200),log(3e4))));q.beat('signal',q.vt/1.4,'beep',.16);}],
'7.5':['M:planet R:planet',q=>{q.loop('rocket',1.1*exp(-7*q.u),.7);if(q.u>.12)q.loop('glow',.4,q.pitch(q.lin(q.s.v,0,1)));}],
'7.6':['a:none e:fine',q=>{const r=hypot(q.s.x,q.s.y)/q.s.a;q.loop('glow',.55,min(2.6,.85*Math.pow(r,-.75)));q.trace('a',q.lin(log(q.s.a),log(30),log(.3)));}],
'7.7':['e:fine a:none',q=>{const r=hypot(q.s.x,q.s.y)/q.s.a;q.loop('glow',.55,min(2.6,.85*Math.pow(r,-.75)));}],
'7.8':['a:none M:planet',q=>{const T=Math.pow(q.s.a**3/q.s.M,.5);q.beat('yil',q.s.angle/W,'chime',.4,q.clamp(Math.pow(T,-.3),.4,2.4));q.beat('yer',q.s.earth/W,'chime',.28,1);q.trace('T',q.lin(-log(T),-5.5,2.5));}],
'7.9':['T:none M:planet',q=>{q.beat('signal',q.vt/1.4,'beep',.2);q.trace('r',q.lin(-log(q.s.ratio),-4,0));}],
'7.10':['r:planet dr:planet',q=>{q.loop('sea',.25+1.1*min(1,q.s.bulge*2),.9);q.trace('a',q.lin(log(q.s.a),log(1e-8),log(1e-3)));}],
// Har bir sayyora yil tugaganda o'z notasini chaladi: Merkuriy tez-tez va ingichka, Neptun juda kam va yo'g'on.
'7.11':['n:chime years:time',q=>{q.s.turns.forEach((a,i)=>q.beat('p'+i,a,'chime',i===q.s.n-1?.5:.16,2.2*Math.pow(.8,i)));}],
'7.12':['beta:crank r:none',q=>{q.loop('glow',.4,.7+.5*q.s.lit);}],
'7.13':['r2:none r1:none',q=>{const r=hypot(q.s.x,q.s.y)/q.s.a;if(q.u<.05||q.u>.96)q.loop('rocket',.9,.8);q.loop('glow',.5,min(2.6,.85*Math.pow(r,-.75)));}],
'7.14':['m3:planet s:none',q=>{q.s.pos.forEach((p,i)=>{const v=q.v('x'+i,p[0])+q.v('y'+i,p[1]);q.loop('glow',.4*q.sat(v,.6),q.clamp((.55+.2*i)*(1+.5*v),.3,3),'j'+i,(i-1)*.6);});}],
});

/* 8. Statika va mexanizmlar */
add({
'8.1':['F1:weight alpha:rope',null],
'8.2':['F1:water F2:water',null],
'8.3':['F:crank theta:arrow r:metal',q=>{q.trace('M',q.lin(q.s.M,0,120),.3,'hollow');}],
'8.4':['F1:stone d1:drag d2:drag',q=>{q.on('chap',q.s.tilt>.02,'plank',.6);q.on('ong',q.s.tilt<-.02,'plank',.6,1.1);}],
'8.5':['dEffort:metal dLoad:stone',null],
'8.6':['m1:weight m2:weight',null],
'8.7':['d:metal h:crank tilt:creak',q=>{q.on('agdarildi',!q.s.stable,'crash',.75);q.on('qaytdi',q.s.stable,'thud',.6);}],
'8.8':['m:block n:knob',q=>{const v=q.v('v',q.s.h);q.loop('rollsteel',.7*q.sat(v,.15),.7,'blok');q.beat('chigir',q.s.h*14,'squeak',.13,.8);q.beat('arqon',q.s.h*q.s.n*5,'rope',.2,.9);}],
'8.9':['theta:snow m:stone',q=>{const v=q.v('v',q.s.s);if(q.t>0)q.loop('ice',q.sat(v,1.2),.65+v/6);}],
'8.10':['r:metal p:knob',q=>{q.beat('tish',q.s.angle/W*8,'ratchet',.3,.85);q.beat('davr',q.s.angle/W*2,'creak',.22,.7);}],
'8.11':['F:creak n:switch',null],
'8.12':['m:weight d:knob mat:switch',q=>{const u=q.s.s/q.s.top;q.on('chozildi',u>.8,'creak',.6,1.3);if(q.on('uzildi',q.s.cut,'crack',.8,1.4))q.hit('iron',.9,.9);}],
'8.13':['m:weight l:string mat:switch',null],
});
/* 9. Suyuqlik va gazlar mexanikasi */
add({
'9.1':['m:water V:block',null],
// G'avvos nafasi: olishda klapan shuvillaydi, chiqarishda pufakchalar guruldaydi; chuqurda bosim ortib, tovush bo'g'iqlashadi.
'9.2':['h:water rho:water',q=>{const d=q.p.h/50;q.beat('olish',q.vt/4.2,'steam',.28,.62-.15*d);if(q.beat('chiqarish',q.vt/4.2+.55,null))for(let i=0;i<4;i++)q.hit(i%2?'gurgle':'bubble',.5-.08*i,(1.1-.4*d)*(1+.12*i),.01);q.loop('hall',.35+.3*d,.8-.25*d);q.trace('P',q.lin(q.s.P,0,1.4e6),.3,'hollow');}],
'9.3':['F1:pump ratio:metal',q=>{const v=q.v('v',q.s.s);q.loop('water',.6*q.sat(v,.4),.55);q.loop('hollow',.35*q.sat(v,.4),.55,'moy');q.beat('press',q.s.s*6,'creak',.16+.2*q.sat(q.s.F2,2e4),.7);}],
'9.4':['rho1:water rho2:water',null],
'9.5':['V:water:.7 rho:water body:block',null],
'9.6':['rhoObj:block rhoFluid:water',q=>{q.loop('water',.28,.65);}],
'9.7':['h:water S:glass',null],
'9.8':['v:tap rho:switch',q=>{const v=q.s.v2;q.loop(q.p.rho<60?'gas':'water',.2+1.1*q.sat(v,25)*(v>0),.75+min(.7,v/70)-(q.p.rho>1100?.15:0),'oqim');if(q.p.rho>=60)q.loop('river',.8*q.lin(v,15,60),.9);}],
'9.9':['v1:tap ratio:metal',q=>{const v=q.s.v2;q.loop('water',.2+1.1*q.sat(v,20),.75+min(.7,v/70),'oqim');q.loop('river',.8*q.lin(v,15,60),.9);}],
'9.10':['h:water A:tap',q=>{q.loop('tap',(.25+.8*q.sat(q.s.A,5))*q.sat(q.s.v,4),1.25-.02*q.s.A+q.s.v/40);q.loop('pour',.2+.6*q.sat(q.s.A,6),1.2-.02*q.s.A);}],
'9.11':['eta:water r:steelball',q=>{if(q.start('bubble',.5,.8))q.hit('squish',.4*q.sat(q.s.eta,.6),.8,.01);if(q.s.v>.3)q.loop('water',.3*q.sat(q.s.v,1),1.2);}],
// Laminar oqim deyarli jim, turbulent oqim shovqinli.
'9.12':['v:tap D:metal',q=>{const {mix:m,v}=q.s;q.loop('tap',.16*q.sat(v,1),.7);q.loop('river',1.2*m*(.3+q.sat(v,2)),.8+min(.5,v/16));}],
'9.13':['sigma:switch L:metal',q=>{const v=q.v('v',q.s.x);q.loop('scrape',.16*q.sat(v,2),1.4);q.loop('fizz',.35,.8);}],
'9.14':['r:glass theta:fine sigma:water rho:water',null],
'9.15':['r:steelball eta:water',q=>{if(q.start('bubble',.5,.8))q.hit('squish',.35,.8,.01);}],
// Hujum burchagi chegaradan oshsa, oqim uziladi: qanot silkinadi va samolyotda signal yangraydi.
'9.16':['v:throttle alpha:metal S:metal',q=>{const v=q.s.v;q.loop('propeller',.5*q.sat(v,60)*(v<160),.7+v/200);q.loop('jet',.5*(v>=160),.9);q.loop('gale',1.2*q.sat(v,90),.7+v/220);if(q.s.stall){q.loop('buzz',.55,4.2);if(q.chance(7))q.hit('thud',.3+.3*q.rnd(),.8+.4*q.rnd());}}],
'9.17':['m:step S:snow',q=>{q.trace('z',1-q.lin(q.s.z,0,60),.25,'hollow');}],
'9.18':['v1:tap d1:rubber d2:metal',q=>{q.loop('tap',1.1*q.sat(q.s.v2,4),.8+min(.8,q.s.v2/18));q.loop('pour',.25+.6*q.sat(q.s.Q,1),1.1);}],
});

/* 10. Molekulyar fizika va termodinamika. Gaz gorelkasi alangasi temperaturaga ergashadi; molekulalar zarbasi — mayda do'l:
   konsentratsiya ortsa zichlashadi, temperatura ortsa tezlashadi. */
const flame=(q,T,a=285,b=700)=>q.loop('burner',(T>a)*(.25+.8*q.lin(T,a,b)),.85+.35*q.lin(T,a,b)),hail=(q,n,T,g=.4)=>q.loop('hail',g*q.sat(n,1.5)*1.6,.55+.45*sqrt(T/300));
Object.assign(PhysicsScore.HELP,{flame:['burner'],hail:['hail'],ac:['mains'],bench:['mains']});
add({
'10.1':['T:burner m:pump',q=>{flame(q,q.s.T);hail(q,q.s.n,q.s.T,.22);}],
'10.2':['T:burner V:piston',q=>{flame(q,q.s.T);hail(q,22/q.s.volume,q.s.T,.25);}],
'10.3':['V:piston T:burner',q=>{flame(q,q.s.T);}],
'10.4':['T:burner n:pump',q=>{hail(q,q.s.n,q.s.T,.55);}],
'10.5':['T:burner nu:pump',q=>{flame(q,q.s.T);hail(q,q.s.n,q.s.T,.22);}],
'10.6':['Q:burner dV:piston',q=>{flame(q,q.s.Q,0,4000);q.trace('U',q.lin(q.s.U,-1500,5500),.3,'hollow');}],
'10.7':['m:water T:burner fraction:water',q=>{const {T,fraction:x}=q.s;flame(q,T,-50,160);if(T>=100&&T<=100.5)q.loop('boil',.5+.6*(1-x));else if(T>55&&T<100)q.loop('simmer',1.2*q.lin(T,55,99),.8+.4*q.lin(T,55,99));if(T>=100)q.loop('gas',.25+.35*x,.9,'bug');if(T>=0&&T<=.5&&q.chance(2.2*x+.3))q.hit('drip',.45,.8+.5*q.rnd());if(T<0&&q.chance(.5))q.hit('crackle',.25,.5+.4*q.rnd());}],
'10.8':['T:burner S:metal',q=>{const u=q.lin(q.s.T,300,1200);q.loop('mains',.7*u,1);q.loop('air',.25+.7*u,.7+.5*u);if(u>.35&&q.chance(1.2*u))q.hit('steel',.12,.5+.3*q.rnd());}],
'10.9':['Q1:burner Q2:water',q=>{const v=q.sat(max(0,q.s.work),1200);flame(q,q.s.hot,0,9000);q.loop('gear',.7*v,.35+.7*v);q.beat('klapan',q.vt*(.6+3*v)*(v>0),'pump',.3*v+.05,.8+.3*v);}],
'10.10':['T1:burner T2:ice',q=>{if(q.s.valid)q.loop('burner',.3+.4*q.lin(q.s.Th,300,1200),.9);}],
'10.11':['Q:burner T:ice',q=>{q.loop('simmer',.5*q.sat(q.s.Q,2000),.8);q.trace('S',q.lin(q.s.Q/q.s.cold,0,25),.35,'hollow');}],
'10.12':['T:fine phi:drip',q=>{q.loop('air',.35,.7+q.s.T/90);if(q.s.humidity>70&&q.chance(2*q.lin(q.s.humidity,70,100)))q.hit('drip',.35,.8+.6*q.rnd());}],
'10.13':['T:burner r:ball',q=>{q.loop('hail',.35,.9+.4*(q.s.T-275)/95);}],
'10.14':['D:switch L:glass',q=>{if(q.t>0)q.loop('air',.7*(1-q.lin(q.s.spread,0,1))+.08,1.2-.4*q.u);}],
'10.15':['T:burner M:switch',q=>{q.loop('hail',.45,q.clamp(.5+q.s.vp/1100,.5,2.4));q.trace('v',q.lin(log(q.s.vp),log(100),log(4000)),.3);}],
'10.16':['x:piston gamma:switch',q=>{if(q.start('pump',.8,1.2))q.hit('thud',.35,1.4,.01);if(q.t>0&&q.u<.75)q.loop('gas',.7*q.sat(q.v('v',q.s.x),1.5),q.clamp(.8/sqrt(max(.05,q.s.x)),.6,2));}],
'10.17':['T:none V:none',q=>{q.trace('p',q.lin(q.s.p,0,14),.6);}],
'10.18':['dT:metal alpha:switch L0:metal',q=>{const v=q.v('v',q.p.dT/100);if(v>.05&&q.chance(6))q.hit('steel',.2,.4+.4*q.rnd());}],
'10.19':['h:burner T:fine M:switch g:fine',q=>{q.loop('wind',.25+.9*q.lin(q.s.h,0,16),.8+.4*q.lin(q.s.h,0,24),'balandda');if(q.beat('alanga',q.vt/5,null))q.hit('flare',.5,.8);}],
'10.20':['eps:crank dT:valve n:throttle',q=>{q.loop('engine',.55+.3*q.lin(q.p.dT,800,2200),q.p.n/1500);}],
'10.21':['t1:fine phi:drip v:motor',q=>{q.loop('fan',.15+.9*q.sat(q.s.v,1.5),.6+.14*q.s.v);}],
'10.22':['t:burner z:glass',q=>{const {t,z}=q.s;flame(q,t,-50,160);if(z<4){if(t>=100)q.loop('boil',.8);else if(t>55)q.loop('simmer',q.lin(t,55,99),.8+.4*q.lin(t,55,99));else if(t<0&&q.chance(.5))q.hit('crackle',.25,.5+.4*q.rnd());}else q.loop('hail',.3*q.lin(z,4,7),.6+.5*sqrt(q.s.T/300));}],
'10.23':['C:pin H:pin:1 O:pin',null],
'10.24':['m:weight sub:switch',null],
'10.25':['t:burner:.7 d:burner:.7',q=>{const u=q.s.u;if(u>=95&&u<=101)q.loop('boil',.8);else if(u>50&&u<95)q.loop('simmer',q.lin(u,50,95),.9);if(u<-60)q.loop('gas',.35*q.lin(-u,60,190),1.2);}],
'10.26':['T:burner m:weight',q=>{flame(q,q.s.T);}],
'10.27':['T:burner p1:pump',q=>{flame(q,q.s.T);if(q.s.open)q.loop('gas',1.2,1.25,'klapan');}],
'10.28':['V:piston T:water',q=>{q.trace('p',q.lin(log(q.s.p),log(45),log(620)),.35,'hollow');}],
'10.29':['n1:valve n2:valve n3:valve T:burner',q=>{q.loop('hail',.5*q.sat(q.s.s,150),.55+.45*sqrt(q.s.T/300));}],
'10.30':['m:weight sub:switch',q=>{q.loop('mains',.3,1);if(q.s.boil||q.s.w>=100)q.loop('boil',.8);else q.loop('simmer',q.lin(max(q.s.w,q.s.i<2?q.s.T:0),55,99),.9);}],
'10.31':['m1:water t1:burner t2:ice',q=>{if(q.t>0&&q.s.u<1)q.loop('pour',.9,1+.35*q.s.u);if(q.s.u>=1&&abs(q.s.a-q.s.b)>.4){q.loop('water',.4,.9);q.beat('qoshiq',q.t*3.2,'clink',.22,.9);}}],
'10.32':['Q:burner n:switch',q=>{if(q.s.Q>0&&q.s.n<4)flame(q,q.s.Q,0,2500);q.trace('T',q.lin(q.s.T,200,500),.3,'hollow');}],
'10.33':['p:pump t:burner',q=>{const {b,t,tq,p}=q.s;flame(q,t,20,140);if(b)q.loop('boil',.6+.5*q.sat(q.s.over,15),1.05-.1*(p<40));else q.loop('simmer',1.1*q.lin(t,tq-45,tq),.75+.45*q.lin(t,tq-45,tq));}],
'10.34':['V:piston t:burner',q=>{if(q.s.sat&&q.chance(1.5))q.hit('drip',.3,1+.5*q.rnd());q.trace('p',q.lin(q.s.q,0,6),.3,'hollow');}],
'10.35':['P:burner n:switch',q=>{q.loop('burner',.3+.5*q.lin(q.p.P,20,200),.85);if(q.s.so>0&&q.s.mel<1&&q.chance(1.4))q.hit('drip',.3,.7+.3*q.rnd());}],
'10.36':['m:wood f:switch M:water eta:metal',q=>{const {i,T,boil}=q.s;if(q.t>0&&q.u<1)q.loop(i<2?'fire':'burner',i<2?.85:.9,i===5?1.3:1,'olov');if(boil)q.loop('boil',.8);else q.loop('simmer',q.lin(T,55,99),.8+.4*q.lin(T,55,99));}],
});
/* 11. Elektr va magnetizm. O'zgarmas tok tovush chiqarmaydi: u o'zgarganda kattalikni mayin ohang bildiradi (trace).
   O'zgaruvchan tok esa haqiqatan g'uvillaydi: temir o'zak har davrda ikki marta tortiladi, shuning uchun 50 Hz tok 100 Hz li tovush beradi. */
const ac=(q,g,f=50)=>q.loop('mains',g,f/50),lg=(x,a,b)=>max(0,min(1,(log(max(1e-30,x))-log(a))/(log(b)-log(a))));
add({
'11.1':['q:charge r:metal q2:charge',q=>{const e=abs(q.s.q1*q.s.q2)/q.s.r**2;q.loop('corona',.15+1.1*q.sat(e,6),.8+.4*q.sat(e,20));q.trace('F',lg(e,.01,2500),.35);}],
'11.2':['q:charge d:metal',q=>{const e=q.s.q/q.s.d;q.loop('corona',.12+.8*q.sat(e,3),.9);q.trace('E',lg(e,.03,20),.35);}],
'11.3':['U:knob d:metal',q=>{q.trace('E',lg(q.s.U/q.s.d,.03,500),.4);}],
'11.4':['C:metal U:knob',q=>{q.trace('W',lg(q.s.C*q.s.U**2,1,1.6e8),.4);}],
'11.5':['q:knob t:time',q=>{q.trace('I',lg(q.s.I,.002,500),.4);}],
'11.6':['U:knob R:rheo',q=>{q.trace('I',lg(q.s.I,.002,240),.45);q.loop('fizz',.9*q.lin(q.s.I*q.s.U,3000,2e4),.8);}],
'11.7':['R1:rheo R2:rheo',q=>{q.trace('R',lg(q.s.R1*q.s.R2/(q.s.R1+q.s.R2),.5,100),.4);}],
// Elektr choynak: suv isigan sari shivirlashi kuchayadi, so'ng qaynaydi.
'11.8':['U:knob I:knob',q=>{const w=q.sat(q.s.I*q.s.U,900);ac(q,.35*w);if(w>.45&&q.u>.55)q.loop('boil',.5+.6*w,.95);else q.loop('simmer',w*(.35+1.1*q.u),.75+.5*q.u);}],
'11.9':['I:knob r:metal',q=>{q.trace('B',lg(q.s.I/q.s.r,.002,50),.45);}],
'11.10':['I:knob alpha:metal',q=>{q.trace('F',q.lin(q.s.I*sin(q.s.angle),0,30),.45);}],
'11.11':['v:knob B:knob',q=>{q.loop('neon',.3,.8+q.p.v/30);q.beat('davr',q.s.angle/W,'photon',.35,q.clamp(1.6-lg(q.s.r,1e-5,.1),.5,2));q.trace('r',1-lg(q.s.r,1e-5,.1),.4);}],
'11.12':['B:knob v:arrow',q=>{q.loop('rollsteel',q.sat(q.p.v,2.5),.6+q.p.v/18);q.trace('E',lg(q.s.B*q.p.v,1e-4,10),.4);}],
'11.13':['Q:charge d:glass',q=>{const e=abs(q.s.Q)/q.s.d;q.loop('corona',.8*q.sat(e,12),.9);}],
'11.14':['e1:knob e2:knob R3:rheo',q=>{q.trace('I',q.lin(q.s.I3,-.5,3),.4);}],
// Zaryadlanish: ohang avval tez, keyin tobora sekin ko'tariladi — eksponenta quloqqa ham eshitiladi.
'11.15':['R:rheo C:metal',q=>{q.trace('U',q.lin(q.s.U,0,10),.55);}],
'11.16':['Um:arrow f:knob',q=>{ac(q,.9*q.sat(q.s.Um,200),q.p.f);}],
'11.17':['f:none R:rheo C:metal',q=>{const {UR,UL,UC,f}=q.s,c=UR/hypot(UR,UL-UC);q.tone('galtak',f,.1+.9*c*c,1);q.tone('oberton',2*f,.35*c*c);}],
'11.18':['n2:crank U1:knob n1:crank',q=>{ac(q,.55+.5*q.sat(q.s.U2*q.s.I2,300));}],
'11.19':['B:knob f:crank N:knob I:knob',q=>{const f=q.p.f;q.loop('motor',.3+.5*q.sat(f,15),.35+f/28);q.loop('gear',.35*q.sat(f,12),.5+f/40);q.beat('chotka',q.s.a/PI,'notch',.12,1.2);}],
'11.20':['f:none E0:arrow',q=>{q.trace('f',lg(q.p.f,1,3000),.5);}],
'11.21':['U:knob Ib:knob beta:knob',q=>{q.trace('I',lg(q.s.I+q.s.Ic,.01,400),.4);}],
'11.22':['I:knob t:time',q=>{if(q.t>0&&q.u<1){q.loop('fizz',.35+.9*q.sat(q.s.I,3),.75);q.loop('simmer',.7*q.sat(q.s.I,4),1.3);}}],
'11.23':['q1:charge q2:charge x:roll y:roll',q=>{q.trace('fi',q.lin(q.s.f,-400,400),.35);}],
'11.24':['U:knob U0:knob L:metal',q=>{q.loop('neon',.28,.85+q.s.U0/6000);q.trace('Y',q.lin(q.s.Y,-8,8),.4);}],
'11.25':['S:metal d:metal U:knob src:switch',q=>{q.trace('C',lg(q.s.C,5,750),.35);q.loop('corona',.7*q.lin(q.s.E,120,1200),1);}],
'11.26':['E0:knob eps:switch',q=>{q.trace('P',q.lin(q.s.P*q.s.order,0,2.6),.4);}],
'11.27':['C1:metal C2:metal U:knob par:switch',q=>{q.trace('U',q.lin(q.s.U,0,24),.5);}],
'11.28':['R:rheo r:rheo emf:knob',q=>{q.trace('I',lg(q.s.I,.4,60),.45);q.loop('fizz',.8*q.lin(q.s.Q,40,300),.8);}],
'11.29':['U:knob Pn:switch',q=>{const u=q.lin(q.s.P,0,1.4*q.s.Pn);ac(q,.5*u);q.trace('I',u,.35);}],
// Ko'prik muvozanatlashgan sari ohang pasayib, nolda butunlay tinadi: nolni quloq bilan ham topsa bo'ladi.
'11.30':['l1:metal R0:knob n:switch',q=>{q.trace('I',q.lin(abs(q.s.I),0,2500),q.s.ok?0:.5);}],
'11.31':['t1:burner t2:ice pair:switch',q=>{q.loop('burner',.25+.7*q.lin(q.s.t1,20,400),.85+.3*q.lin(q.s.t1,20,400));}],
'11.32':['I1:knob I2:knob d:metal',q=>{q.trace('F',lg(abs(q.s.F),.01,1200),.4);}],
'11.33':['I:knob N:switch B0:arrow',q=>{q.trace('a',q.lin(q.s.a,0,1.5),.4);}],
// Magnitni dvigatel yuritadi: aravacha tezlashgan sari g'ildirak ovozi kuchayadi. Parametr eng katta EYuK ni o'zgartirsa, uni ohang bildiradi.
'11.34':['nu:motor N:knob pm:magnet',q=>{q.loop('rollsteel',.9*q.sat(q.s.v,.4),.6+.4*abs(q.s.v));q.loop('motor',.12,.75+q.p.nu/4);q.trace('E',q.lin(q.s.Em,0,30),.4);}],
'11.35':['L:iron R:rheo emf:knob',q=>{q.trace('I',q.lin(q.s.I,0,1.2*max(q.s.I0,.1)),.45);}],
'11.36':['q1:charge q2:charge k:metal',q=>{if(!q.s.touch)q.loop('corona',.5*q.sat(abs(q.s.a)+abs(q.s.b),20),.9);}],
'11.37':['I:knob S:metal',q=>{const j=q.s.j;q.loop('hail',.55*q.sat(j,4),.6+.6*q.sat(j,8));q.loop('fizz',.8*min(1,q.s.hot),.8);}],
'11.38':['l:metal n:switch S:metal',q=>{q.trace('I',lg(q.s.I,.02,4),.45);}],
'11.39':['R2:rheo R3:rheo R1:rheo',q=>{q.trace('I',lg(q.s.I,.2,6),.45);}],
'11.40':['n:switch s:switch F:switch',q=>{if(!q.s.off&&q.s.I>0)ac(q,.2+.6*min(1,q.s.load));}],
'11.41':['T:ice n:switch',q=>{q.loop('gas',.8*(1-lg(q.s.T,3,200)),.9);q.trace('ro',q.s.sc?0:lg(q.s.ro+.001,.001,3),.4);}],
'11.42':['U:knob x:pump d:metal',q=>{const {on,U,Ub,n}=q.s,hv=U*1000/Ub;if(on&&q.s.x>3.4)q.loop('arc',1,1);else if(on)q.loop('neon',.9,1);else if(hv>.5)q.loop('corona',1.2*q.lin(hv,.5,1),1);if(q.s.x<4.9)q.loop('motor',.18,.55,'nasos');}],
'11.43':['T:burner U:knob',q=>{q.loop('neon',.3*q.lin(q.s.T,1200,2800)+.1*q.sat(q.s.I,3),.9);q.trace('I',lg(q.s.I,.001,400),.4);}],
'11.44':['a:metal B:knob S:metal',q=>{q.trace('F',q.lin(abs(q.s.F),0,.05),.45);}],
'11.45':['H:knob n:switch T:burner',q=>{q.loop('burner',.8*q.lin(q.s.T,40,900),.9);q.trace('B',lg(q.s.B,.001,2.5),.35);}],
'11.46':['w:metal n:switch q:magnet',q=>{if(q.t>0&&!q.s.done){q.loop('scrape',.12*q.sat(q.s.v,.5),.45);q.loop('hollow',.5*q.sat(q.s.F,.15),.55);}}],
'11.47':['N:crank I:knob x:iron',q=>{q.trace('L',lg(q.s.L,1e-6,1),.45);}],
'11.48':['f:none C:metal L:metal',q=>{ac(q,.5,q.s.f);}],
'11.49':['R:arrow XL:arrow XC:arrow',q=>{ac(q,.2+.5*q.sat(q.s.I,2));}],
// Kuchlanish yuqori bo'lsa simlar atrofida toj razryadi shitirlaydi, tok katta bo'lsa — 100 Hz g'uvillash kuchayadi.
'11.50':['U:knob P:throttle l:knob',q=>{ac(q,.25+.5*q.lin(q.s.I,50,3000));q.loop('corona',1.1*q.lin(q.s.U,60,500),1);}],
// Kontur chastotasi tovush oralig'ida: aynan shu chastota eshitiladi, kuchi — tokka bog'liq.
'11.51':['L:iron C:metal',q=>{q.tone('kontur',1/q.s.T,.12+.45*abs(q.s.i),1);}],
'11.52':['R:rheo f:none n:switch',q=>{const {n,A,f0,f}=q.s,z=n===1?A:1/sqrt(1+(30*(f/f0-f0/f)*20/(q.s.R+5)/6)**2);q.tone('kontur',n===1?f0:f,.7*max(.03,z),1);}],
'11.53':['x:none y:burner:.6',q=>{q.trace('x',q.lin(-q.s.x,-4,14),.6);}],
'11.54':['f:none D:knob m:knob',q=>{const {on,vol,b}=q.s,near=1-min(1,abs(q.s.f-q.s.sf)/150);if(!on||vol<.02){q.loop('radio',.85-.35*near,.85+.3*near);if(near>.3&&near<1)q.tone('hushtak',400+2600*(1-near),.12*near);return;}
  q.loop('radio',.2*(1-vol),1);if(b===0)q.tune('kuy',[0,4,7,4,5,9,7,null,5,4,2,4,0,null,-5,null],3.2,'pluck',.3+.5*vol);else if(b===1)q.loop('voice',.5+.8*vol,1);else{q.loop('crowd',.4+.7*vol,1);q.loop('voice',.4*vol,1.25);}}],
});
/* 12. Optika. Yorug'lik tovush chiqarmaydi: asboblarning o'zi (shkala, murvat, rels) va rang ohangi eshitiladi.
   Rang ohangi — yorug'lik chastotasining 40 oktava pastga tushirilgani: qizil yo'g'on, binafsha ingichka. */
const bench=(q,g=.1)=>ac(q,g);
add({
'12.1':['alpha:metal n:switch',q=>{q.trace('havo',q.s.s0,.4);q.trace('shisha',q.s.s1,.3,'hollow');}],
'12.2':['alpha:angle n:switch',q=>{bench(q);}],
'12.3':['alpha:angle n:switch',q=>{bench(q);q.loop('water',.14,.6);q.trace('b',q.lin(q.s.b||0,0,1.5),.3);}],
'12.4':['alpha:angle n:switch',q=>{bench(q);q.loop('water',.14,.6);q.trace('b',q.s.tir?1:q.lin(q.s.b||0,0,1.6),.3);}],
'12.5':['alpha:angle n:switch',q=>{bench(q);}],
'12.6':['d:metal F:glass',q=>{q.loop('fire',.16,1.2);q.trace('f',q.lin(abs(q.s.image),0,120),.35);}],
'12.7':['alpha:angle n:switch',q=>{bench(q);}],
'12.8':['lambda:none d:fine',q=>{bench(q);q.color('rang',q.s.lambda);q.trace('dx',lg(q.s.dx,.5,80),.3,'hollow');}],
'12.9':['lambda:none N:fine',q=>{bench(q);q.color('rang',q.s.lambda);}],
'12.10':['phi:angle I0:knob',q=>{bench(q,.12);q.trace('I',q.s.k,.45);}],
'12.11':['d:metal R:glass type:switch',q=>{q.loop('fire',.16,1.2);q.trace('f',q.lin(abs(q.s.f),0,120),.35);}],
'12.12':['E:rubber P:glass',q=>{q.trace('r',1-q.lin(abs(q.s.r),0,8),.4);}],
'12.13':['Fob:metal Fok:switch Fm:switch',q=>{q.trace('G',lg(q.s.ratio,2,2000),.3);}],
'12.14':['N:fine lambda:none',q=>{bench(q);q.color('rang',q.s.lambda);}],
'12.15':['R:glass lambda:none',q=>{bench(q);q.color('rang',q.s.lambda);}],
'12.16':['F:knob r:metal a:angle',q=>{ac(q,.12+.14*q.p.F/1500);q.trace('E',lg(q.s.E,1,1300),.45);}],
'12.17':['d:glass n:switch a:fine',null],
'12.18':['A:glass i:angle n:switch',q=>{bench(q);q.trace('d',q.lin(q.s.dl||0,10,90),.4);}],
'12.19':['F:glass a:step:.35',q=>{q.trace('G',q.s.real?0:q.lin(abs(q.s.G),0,8),.4);}],
'12.20':['F:motor:.7 d:step s:fine N:notch',q=>{q.trace('c',1-q.lin(q.s.c,0,1),.3);}],
'12.21':['i:angle n:switch T:angle',q=>{bench(q);q.trace('I',lg(q.s.I,.0005,1),.4);}],
'12.22':['d:none n:switch s:switch a:angle',q=>{bench(q);if(q.s.best)q.color('rang',q.s.best,.65);}],
});

/* 13. Kvant, atom va yadro fizikasi. Hisoblagich shaqillashi — radioaktivlikning haqiqiy tovushi. */
add({
'13.1':['lambda:none N:knob',q=>{bench(q);q.color('rang',q.s.lambda);}],
'13.2':['lambda:none A:switch',q=>{bench(q);q.color('rang',q.s.lambda);q.trace('K',q.s.emit?q.lin(q.s.K,0,6):0,.25,'hollow');}],
'13.3':['n:none Z:switch',q=>{q.loop('glow',.16,1.5/q.s.n+.3);}],
'13.4':['n:none m:none',q=>{q.color('rang',q.s.lambda,.5);}],
'13.5':['v:arrow m:knob',q=>{q.loop('neon',.2,.9);q.trace('p',1-lg(q.s.lambda,1e-15,1e-8),.5);}],
'13.6':['Z:ball N:ball',null],
'13.7':['A:ball dm:weight',q=>{q.trace('gap',1-q.lin(q.s.gap,0,1.5),.4,'hollow');}],
'13.8':['N:weight lambda:switch',null],
'13.9':['T:switch t:rope',q=>{q.trace('n',q.s.fraction,.3,'hollow');}],
'13.10':['k:metal N:knob',q=>{q.trace('n',q.lin(q.s.gen*log(q.s.k)+2,0,6),.35,'hollow');}],
'13.11':['T:burner S:metal',q=>{const u=q.lin(q.s.T,1000,12000);q.loop('burner',.3+.7*u,.75+.6*u);ac(q,.25);q.trace('T',u,.35);}],
'13.12':['lambda:none theta:angle',q=>{ac(q,.12);q.trace('l',1-lg(q.s.l1,1,110),.35);}],
'13.13':['E:arrow U:block a:block',q=>{q.trace('T',q.lin(log(q.s.T+1e-9),-20,0),.4);}],
'13.14':['dx:metal m:switch',q=>{q.trace('w',lg(1/q.s.dx,.2,20),.4);q.loop('glow',.3*(1-q.s.u),.7+.5*q.sat(q.s.w,2));}],
'13.15':['E:knob Z:switch b:metal',q=>{const c=1-min(1,abs(q.s.u-.5)*2);q.loop('glow',.4,1.4-.8*c*q.sat(q.s.th,1));}],
'13.16':['pump:knob lambda:switch',q=>{ac(q,.15+.3*q.lin(q.s.pump,0,20));q.loop('fan',.25,.9);q.trace('W',q.lin(q.s.W,0,8),.4);}],
'13.17':['U:knob Z:switch',q=>{ac(q,.2+.5*q.sat(q.s.U,60));q.loop('corona',.5*q.lin(q.s.U,60,150),1);}],
// Reaktor: sovutish suvi va nasoslar; quvvat xavfli o'sib ketsa — sirena.
'13.18':['x:metal e:switch',q=>{q.loop('water',.35+.3*q.sat(q.s.N,2),.7);ac(q,.25);if(q.s.k>1.0065&&q.t>0)q.loop('siren',.6);if(q.chance(min(16,2+4*q.s.N)))q.hit('geiger',.18,.9+.2*q.rnd(),.02);}],
'13.19':['T:burner n:valve tau:metal',q=>{const h=q.lin(q.s.T,10,500);q.loop('hall',.4+.5*h,.8+.6*h);ac(q,.35);q.loop('rocket',.25+.6*q.sat(q.s.W,4),.7+.4*h);}],
'13.20':['B:knob U:knob R:metal',q=>{if(q.t>0&&q.u<1)q.loop('glow',.35,.6+.6*q.p.B+.4*q.u);ac(q,.2+.15*q.p.B);}],
'13.21':['a:switch D:metal T:burner',q=>{ac(q,.12+.35*q.s.wall);}],
'13.22':['r:none A:switch Ts:burner Rs:planet',q=>{q.trace('T',q.lin(q.s.T,60,900),.55);}],
'13.23':['B:knob d:metal wall:switch',null],
'13.24':['S:cloth q:switch r:none m:weight',q=>{q.trace('a',lg(q.s.a,1e-7,1),.5);}],
'13.25':['n:switch U:knob B:knob',q=>{ac(q,.2);q.loop('fan',.25,.9);}],
'13.26':['x:none n:switch',q=>{q.trace('x',q.lin(-q.s.x,9,18),.6);}],
'13.27':['n:switch k:arrow g:weight',q=>{if(!q.s.hit)q.loop('glow',.45,.55+1.5*(1-min(1,abs(q.s.x)*1.4)));}],
'13.28':['q1:switch q2:switch q3:switch r:spring',q=>{q.loop('hollow',.18+.3*q.lin(q.s.r,.5,2),.6+.7*q.lin(q.s.r,.3,2));}],
'13.29':['n:switch g:throttle:.5',q=>{if(!q.s.dead&&!q.s.land&&q.t>0)q.loop('glow',.4,.7+1.3*min(1,abs(q.s.y)));}],
'13.30':['n:chime x:motor',null],
'13.31':['a:switch b:switch s:switch',null],
});

/* 14. Nisbiylik va kosmologiya. Fazoda tovush yo'q: soat chertishi va mayin ohanglar kattalik qanday o'zgarayotganini bildiradi. */
add({
// Ikkita bir xil soat: kemadagisi γ marta sekinroq chertadi.
'14.1':['b:arrow t0:time',q=>{if(q.t>0){q.beat('yer',q.u*22,'clock',.3);q.beat('kema',q.u*22/q.s.gamma,'clock',.32,1.5);}}],
'14.2':['b:arrow L0:metal',q=>{if(q.s.b>0)q.glow(q.s.b,.32);q.trace('l',1-q.s.l,.3,'hollow');}],
'14.3':['m:weight b:arrow',q=>{bench(q);q.glow(q.s.b,.18+.2*q.s.b);q.trace('E',q.lin(log(q.s.gamma),0,2),.4,'hollow');}],
// Qora tuynukka yaqin soat sekinroq yuradi.
'14.4':['M:planet x:arrow',q=>{const n=min(1.2,1.3/q.s.x);q.loop('hollow',.35+.7*n,.55+.35*n);q.beat('uzoq',q.s.t*2,'clock',.22,1.25);q.beat('yaqin',q.s.t*2*q.s.q,'clock',.36,.72);}],
// Koinot kengaygan sari to'lqin cho'ziladi va ohang pasayadi — qizilga siljish.
'14.5':['d:arrow H:knob',q=>{q.loop('glow',.34,1.5/q.s.scale/(1+q.s.v/3e5));}],
'14.6':['v:wind a:creak L:metal',q=>{bench(q);}],
'14.7':['v:arrow x:pin t:time',q=>{q.trace('t1',q.lin(q.s.t1,-4,4),.5);q.trace('x1',q.lin(q.s.x1,-5,5),.3,'hollow');}],
'14.8':['v:throttle:.6 L:knob',q=>{const v=q.s.v;q.loop('train',.85*q.sat(v,.15),.55+v);q.beat('ulama',q.t*v*4,'rail',.4);}],
// Ikki ohang: kema va zond. Tezliklar c ga yaqinlashgan sari ular deyarli bir xil bo'lib qoladi.
'14.9':['v:arrow u:arrow',q=>{if(q.t>0&&q.u<1){q.loop('glow',.3,q.pitch(q.s.v),'kema',-.3);q.loop('glow',.34,q.pitch(q.s.w),'zond',.3);}}],
'14.10':['x:motor n:switch',q=>{ac(q,.25);q.loop('glow',.36,.55+1.35*q.s.b);}],
'14.11':['a:throttle:.6 g:planet',q=>{if(q.s.a>0)q.loop('rocket',.22+.6*q.sat(q.s.a,12),.7+q.s.a/70);q.on('raketada',q.s.ya<=0&&q.t>.1,'thud',.5,1.1);}],
'14.12':['M:planet b:arrow',q=>{q.trace('a',lg(q.s.a,.03,20),.5);}],
'14.13':['h:arrow n:switch',q=>{const d=q.s.z>=0?1:-1,r=d*.22*q.sat(q.s.z,40);q.beat('yer',q.vt*1.6,'clock',.32,.9);q.beat('yoldosh',q.vt*1.6*(1+r),'clock',.32,1.4);}],
// LIGO signalining chastotasi uch oktava ko'tarilgan: past gumburlash kichik karnayda ham eshitiladi.
'14.14':['M:planet a:arrow D:arrow',q=>{if(q.s.ok)q.tone('to‘lqin',min(2400,q.s.f*8),.14+.7*q.sat(q.s.H*1e21,1.6),true);}],
});
})();
