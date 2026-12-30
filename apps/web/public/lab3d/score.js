/* Tovush ssenariysi: har bir tajribada nima, qachon va qanday kuch bilan eshitilishini boshqaradi.
   Mavzularning o'zi scenes-score.js (fizika) va math-score.js (matematika) da yozilgan:
     '1.1':['v:gaz t:soat', q=>{ q.loop('tyres', q.sat(q.s.v,20)); q.on('tugash',q.u>=1,'ding'); }]
   Uchinchi qismi (ixtiyoriy) — muhit foni, sahna olamiga mos kelmasa: [['wind',.3,.8]].
   Birinchi qismi — qo'l bilan o'zgartiriladigan har bir kattalikning tovushi (parametr:tur), ikkinchisi — tajribaning o'zi chiqaradigan tovushlar.
   Hamma narsa modelning hozirgi holatidan olinadi, shuning uchun tovush ko'rinib turgan hodisa bilan bir paytda va shu kuchda chiqadi. */
(function(){'use strict';
const G=globalThis,{min,max,abs,floor,exp,pow,log,round,sign}=Math,clamp=(x,a,b)=>min(b,max(a,x));
const SET={};
/** Qo'lda o'zgartirish tovushlari. s — bir qadam tovushi, n — butun oraliqdagi qadamlar soni, g — balandlik, k — ohang ko'paytuvchisi [boshida, oxirida];
    l — surib turilganda davom etadigan tovush (lg, lk); down — qiymat kamayganda boshqacha chiqadigan tovush. */
const TOUCH={
 // Asbob dastaklari
 knob:{s:'notch',n:28,g:.45},fine:{s:'tick',n:60,g:.4},notch:{s:'notch',n:14,g:.6},switch:{s:'switch',n:0,g:.7},button:{s:'click',n:0,g:.7},rheo:{s:'tick',n:80,g:.3,l:'scrape',lg:.45},valve:{s:'squeak',n:5,g:.3,l:'hiss',lg:.5,lk:[.8,1.2]},crank:{s:'ratchet',n:26,g:.5},pump:{s:'pump',n:8,g:.7},
 piston:{s:'pump',n:5,g:.35,l:'gas',lg:.6,lk:[1.5,.75]},time:{s:'clock',n:26,g:.4},throttle:{s:'notch',n:10,g:.2,l:'engine',lg:.75,lk:[.6,2.1],idle:true},motor:{s:'notch',n:20,g:.3,l:'motor',lg:.5,lk:[.5,1.9],idle:true},wheel:{l:'wheels',lg:.8,lk:[.7,1.4]},roll:{l:'roll',lg:.9,lk:[.8,1.3]},spin:{l:'rollsteel',lg:1.1,lk:[.5,1.9]},burner:{s:'notch',n:10,g:.35,l:'burner',lg:.9,lk:[.8,1.2]},tap:{s:'squeak',n:4,g:.16,l:'tap',lg:.8,lk:[.8,1.25]},
 // Jismlar
 weight:{s:'weight',n:12,g:.7,k:[1.15,.85],down:'weight'},iron:{s:'iron',n:8,g:.5,k:[1.2,.85]},metal:{s:'steel',n:10,g:.35,l:'scrape',lg:.4},wood:{s:'wood',n:10,g:.45},block:{s:'block',n:14,g:.45,k:[.85,1.3]},drag:{s:'wood',n:5,g:.2,l:'slide',lg:.8},
 stone:{s:'stone',n:10,g:.5},planet:{s:'stone',n:8,g:.4,k:[.6,.35]},brick:{s:'brick',n:10,g:.55},glass:{s:'clink',n:10,g:.32},plastic:{s:'plastic',n:12,g:.4},coin:{s:'coin',n:0,g:.6},ball:{s:'ball',n:12,g:.35},rubber:{s:'bounce',n:8,g:.3,k:[.85,1.25]},steelball:{s:'ball',n:10,g:.45},
 rope:{s:'rope',n:12,g:.6,k:[.85,1.25]},chain:{s:'chain',n:8,g:.6},spring:{s:'spring',n:8,g:.32,k:[.75,1.6]},string:{s:'pluck',n:10,g:.5,k:[.7,1.5]},cloth:{s:'cloth',n:8,g:.6},paper:{s:'paper',n:9,g:.6},card:{s:'card',n:18,g:.5},fold:{s:'fold',n:14,g:.6},creak:{s:'creak',n:7,g:.5},knife:{s:'cut',n:7,g:.6},chalk:{s:'chalk',n:9,g:.5},
 step:{s:'step',n:16,g:.55},snow:{s:'snow',n:14,g:.6},sand:{s:'sand',n:10,g:.5},
 winch:{l:'winch',lg:1.1,lk:[.85,1.15]},flow:{l:'river',lg:1.1,lk:[.85,1.25]},film:{s:'film',n:9,g:.35,k:[.8,1.2]},ant:{s:'tick',n:70,g:.25,k:[1.5,1.6]},clay:{s:'squish',n:9,g:.55,k:[.85,1.25]},dart:{s:'thud',n:14,g:.4,k:[1.9,1.5]},sheet:{s:'sheet',n:7,g:.3,k:[.8,1.3]},train:{s:'rail',n:14,g:.4,l:'rollsteel',lg:1,lk:[.75,.9]},
 // Suyuqlik, gaz, olov
 water:{l:'pour',lg:1,lk:[.75,1.35],s:'glug',n:6,g:.3,k:[.8,1.4]},drip:{s:'drip',n:14,g:.5,k:[.7,1.4]},bubble:{s:'bubble',n:14,g:.45,k:[.7,1.4]},air:{l:'air',lg:1,lk:[.8,1.4]},wind:{l:'wind',lg:1,lk:[.8,1.5]},ice:{l:'ice',lg:.8},
 // Ko'rinmas kattaliklar: strelka, burchak, maydon, nur — yengil qadam yoki ohang
 arrow:{s:'swish',n:9,g:.3,k:[.8,1.35]},angle:{s:'tick',n:36,g:.4,k:[.9,1.15]},light:{s:'photon',n:16,g:.45,k:[.6,1.9]},charge:{s:'spark',n:9,g:.3},magnet:{s:'steel',n:6,g:.25,k:[.5,.8],l:'scrape',lg:.2},
 tone:{s:'marimba',n:24,g:.55,k:[.5,2]},pin:{s:'kalimba',n:24,g:.5,k:[.5,2]},chime:{s:'chime',n:16,g:.4,k:[.5,1.6]},glow:{l:'glow',lg:.7,lk:[.5,2]},none:{}
};
/** Muhit fonlari: tajriba qayerda o'tayotganiga qarab. */
const PLACE={field:o=>o.snow?[['wind',.35,.9]]:o.dusk?[['crickets',.55],['air',.22]]:o.city?[['city',.7],['air',.18]]:[['air',.22],['birds',.6]],sea:()=>[['sea',.55]],sky:()=>[['wind',.4]],space:()=>[['space',.3,.75]],lab:()=>[],micro:()=>[]};
/** 'v:gaz n:step:1:60' → {v:{kind,g,n}}: tur, balandlik, butun oraliqdagi qadamlar soni. */
const parse=text=>Object.fromEntries(String(text||'').split(/\s+/).filter(Boolean).map(x=>{const [k,v,g,n]=x.split(':');return [k,{kind:v||'knob',g:g?+g:1,n:n?+n:0}];}));

/** 'card/coin' — sahnada n raqamli jism tanlanadi: n = 1 da karta, n = 2 da tanga tovushi. */
const pick=(kind,p)=>{if(!kind.includes('/'))return kind;const L=kind.split('/');return L[clamp(round(p.n||1)-1,0,L.length-1)];};

/** Bitta sahifadagi ssenariyni yurgizuvchi. out — PhysicsSound yoki testdagi yozuvchi. */
function runner(topic,model,params,world,out,o={}){
 const [spec,play,fon]=SET[topic.code]||['',null],touch=parse(spec),st={},P=params,rnd=o.random||Math.random,place=fon||(PLACE[world&&world[0]]||PLACE.lab)(world&&world[1]||{});
 const unit=(p,v)=>p.min>0&&p.max/p.min>=60?log(v/p.min)/log(p.max/p.min):(v-p.min)/((p.max-p.min)||1);
 let F=null,wasT=0,wasGo=false,fresh=false,quiet=true,still=true,first=true,dt=0,ended=false;
 /** Mavzu funksiyasi oladigan yordamchi: s — model holati, p — parametrlar, m(i) — i-natija, t, T, u=t/T, vt — sahna vaqti. */
 const q={p:{},s:{},t:0,T:1,u:0,vt:0,dt:0,go:false,
  m:i=>F.m[i]?F.m[i].value:0,
  /** Davomli tovush: g — kuchi (1 — tabiiy), k — tezligi yoki ohangi. */
  loop(name,g=1,k=1,id=name,pan){if(q.go&&g>.004)out.loop('q'+id,name,min(1.6,g),{k:max(.1,k),pan});},
  /** Sof ton: hodisaning o'zi shu chastotada tovush chiqarsa yoki kattalikni bildirsa. */
  tone(id,hz,g=1,soft){if(q.go)out.loop('q'+id,soft?'~soft':'~sine',g,{hz});},
  /** Hoziroq bir marta. */
  hit(name,g=1,k=1,gap,pan){out.play(name,{g,k,gap,pan});return true;},
  /** Aniq chastotadagi nota yoki signal. */
  note(name,f,g=1,gap,pan){out.play(name,{g,f,gap,pan});return true;},
  /** Shart bajarilgan zahoti bir marta. */
  on(id,cond,name,g=1,k=1){const was=st[id];st[id]=!!cond;if(!cond||was!==false||still)return false;if(name)out.play(name,{g,k,id:'q'+id});return true;},
  /** x butun songa yetgan har safar: qadam, davr, aylanish. */
  beat(id,x,name,g=1,k=1){const n=floor(x),was=st[id];st[id]=n;if(was===undefined||was===n||quiet||!Number.isFinite(x))return false;if(name)out.play(name,{g,k,id:'q'+id});return true;},
  /** x ishorasini o'zgartirganda: mayatnik eng past nuqtadan o'tdi. */
  zero(id,x,name,g=1,k=1){const n=x>=0,was=st[id];st[id]=n;if(was===undefined||was===n||quiet)return false;if(name)out.play(name,{g,k,id:'q'+id});return true;},
  /** x o'sishdan kamayishga (yoki aksincha) o'tganda: tebranishning chekka nuqtasi. */
  back(id,x,name,g=1,k=1){const w=st[id]||(st[id]={x,d:0}),d=sign(x-w.x);w.x=x;if(!d||quiet){if(d)w.d=d;return false;}const turned=w.d&&d!==w.d;w.d=d;if(turned&&name)out.play(name,{g,k,id:'q'+id});return !!turned;},
  /** x ning o'zgarish tezligi (haqiqiy soniyaga), silliqlangan. */
  v(id,x){const w=st[id]||(st[id]={x,v:0});if(dt>0){const r=abs(x-w.x)/dt;w.v+=(r-w.v)*(1-exp(-dt*14));}w.x=x;return w.v;},
  /** O'rtacha soniyasiga rate marta, tasodifiy paytda. */
  chance(rate){return q.go&&dt>0&&rnd()<rate*dt;},
  /** Tajriba t = 0 dan boshlangan zahoti va oxiriga yetgan zahoti. */
  start(name,g=1,k=1){if(!fresh)return false;if(name)out.play(name,{g,k});return true;},
  end(name,g=1,k=1){if(!ended)return false;if(name)out.play(name,{g,k});return true;},
  /** O'zgarayotgan kattalik ohangi: u (0…1) o'zgarayotgan paytdagina eshitiladi va tinadi — qo'l bilan surilganda natija qanday o'zgarishini quloq bilan ham kuzatish uchun. */
  trace(id,u,g=.55,name='glow',k){const w=st['~'+id]||(st['~'+id]={u,h:0});if(!Number.isFinite(u))return;const d=abs(u-w.u);w.u=u;if(dt>0)w.h=max(w.h-dt/.45,still?0:min(1,d/dt*2.2));if(w.h>.02)out.loop('t'+id,name,g*w.h,{k:k||q.pitch(u)});},
  /** x yangi qiymatga o'tganda natijani bildiruvchi bitta nota (butun sonli kattaliklar uchun; uzluksiz o'zgarish uchun — trace). */
  tell(id,x,u=.5,name='marimba',g=.3,k){const w=st['='+id];st['='+id]=x;if(w===undefined||w===x)return false;out.play(name,{g,k:k||q.pitch(u),gap:.07,id:'q'+id});return true;},
  /** Sahnadagi narsa x ga silliq yetib borguncha davom etadigan tovush (idish sekin to'lishi kabi): rate — sahnadagi tezlik, k — ohang [bo'sh, to'la]. */
  follow(id,x,rate,name,g=1,k=[1,1]){const w=st['>'+id]||(st['>'+id]={x}),d=x-w.x;w.x+=d*(1-exp(-dt*rate));if(abs(d)>.015)out.loop('q'+id,name,g*min(1,.35+abs(d)*3),{k:k[0]+(k[1]-k[0])*w.x});},
  /** Tezlikdan yo'l: rate (1/s) yig'ib boriladi, tajriba to'xtaganda yig'ilmaydi. beat bilan birga — qadam, tish, parrak. */
  flow(id,rate){const w='+'+id;return st[w]=(st[w]||0)+(q.go&&Number.isFinite(rate)?rate*dt:0);},
  /** Rang ohangi: yorug'lik chastotasi 40 oktava pastga tushiriladi, ko'rinadigan nurlar shunda bitta oktavani to'ldiradi: qizil — 380 Hz, binafsha — 720 Hz. nm — to'lqin uzunligi. */
  color(id,nm,g=.6){q.trace(id,-log(nm)/log(4),g,'glow',clamp(272661/nm/440,.13,5.9));},
  /** Kuy: notalar yarim tonlarda (null — pauza), rate — soniyasiga nechta nota. */
  tune(id,notes,rate,name,g=.5){const i=floor(q.vt*rate),was=st[id];st[id]=i;if(was===undefined||was===i||!q.go)return;const n=notes[((i%notes.length)+notes.length)%notes.length];if(n!==null)out.play(name,{g,k:pow(2,n/12),id:'q'+id});},
  /** Avtomobil: motor aylanishi uzatmalar almashinuviga qarab, shina shovqini tezlikka qarab. load — gaz (0–1). */
  car(v,load=0,id='mashina',pan){const V=abs(v),L=[0,8,15,23,33,70],i=clamp(L.findIndex(x=>V<x)-1,0,4),u=(V-L[i])/(L[i+1]-L[i]);q.loop('engine',.4+.3*min(1,V/30)+.3*min(1,load),V<.05?.56:i?.98+.8*u:.6+1.15*u,id,pan);if(V>1)q.loop('tyres',V/(V+22),.75+V/70,id+'g',pan);},
  /** Kattalikni bildiruvchi mayin ohang: u 0…1. */
  glow(u,g=.5,id='q'){q.loop('glow',g,q.pitch(u),id);},
  sat:(x,h)=>{x=abs(x);return x/(x+h);},lin:(x,a,b)=>clamp((x-a)/(b-a),0,1),clamp,rnd,
  /** Ohang: 0…1 → ikki oktava. */
  pitch:u=>pow(2,2*clamp(u,0,1)-1)};
 /** Surilayotgan parametrlar. */
 const was={},move={};let heldT=null;
 function hands(f){
  for(const p of P){const key=p.key,v=f.p[key],old=was[key];was[key]=v;if(old===undefined)continue;const m=move[key]||(move[key]={v:0,still:1}),K=touch[key]||{kind:model.integer&&model.integer.includes(key)?'switch':'knob',g:1},Q=TOUCH[pick(K.kind,f.p)]||TOUCH.knob,N=K.n||Q.n,u=unit(p,v),d=u-unit(p,old),whole=model.integer&&model.integer.includes(key);
   const begun=d&&m.still>.3;m.still=d?0:m.still+dt;m.v+=((dt>0?abs(d)/dt:0)-m.v)*(1-exp(-dt*(abs(d)>0?22:9)));if(begun)m.v=max(m.v,.1);if(Q.l&&m.v>.004&&abs(d)<.5&&!(Q.idle&&f.go))out.loop('h'+key,Q.l,(Q.lg||1)*K.g*min(1,m.v/(m.v+.22)*1.25),{k:Q.lk?Q.lk[0]+(Q.lk[1]-Q.lk[0])*u:1});
   if(!d)continue;const k=Q.k?Q.k[0]*pow(Q.k[1]/Q.k[0],u):1;
   // Tugma bilan birdan o'zgarsa yoki son butun bo'lsa — bitta aniq tovush; sekin surilsa — qo'l tekkan zahoti va keyin har qadamda.
   const jump=abs(d)>.22,steps=N?abs(floor(u*N)-floor((u-d)*N)):0;if(!Q.s)continue;if(whole||jump||steps||begun||!N)out.play(d<0&&Q.down||Q.s,{g:Q.g*K.g*(whole||jump?1.25:.75+.5*min(1,m.v)),k:k*(d<0?.96:1),gap:jump||whole?.02:.04,id:'h'+key});}
  // Jism harakat yo'li bo'ylab qo'lda surilganda (vaqt o'zgaradi).
  const g=f.held;if(g&&g.keys&&g.keys.includes('@t')){const x=f.t/(f.T||1);if(heldT!==null&&x!==heldT){const K=touch['@']||{kind:'air',g:.8},Q=TOUCH[K.kind],m=move['@']||(move['@']={v:0}),d=x-heldT;m.v+=((dt>0?abs(d)/dt:0)-m.v)*(1-exp(-dt*18));if(Q.l)out.loop('h@',Q.l,(Q.lg||1)*K.g*min(1,m.v*1.6),{k:Q.lk?Q.lk[0]+(Q.lk[1]-Q.lk[0])*min(1,m.v):1});if(Q.s&&Q.n&&floor(x*Q.n)!==floor(heldT*Q.n))out.play(Q.s,{g:Q.g*K.g,k:Q.k?Q.k[0]*pow(Q.k[1]/Q.k[0],x):1,id:'h@'});}heldT=x;}else heldT=null;
 }
 return {
  /** Har kadrda. f: p — parametrlar, s va m — model natijasi, t, T, vt, dt, go — tajriba ketmoqda, held — qo'ldagi jism. */
  frame(f){
   F=f;dt=min(.1,f.dt||0);const T=f.T||1;fresh=f.go&&!wasGo&&f.t<=T*.02+1e-12||f.go&&model.once&&f.t<wasT-T*.5;ended=!!model.once&&f.go&&f.t>=T&&wasT<T;
   // Vaqt chizig'i qo'lda surilganda hodisalar eslab qolinadi, lekin tovush chiqarmaydi. Ritm (beat, zero, back) faqat tajriba ketayotganda yuradi.
   still=first||model.once&&f.t<wasT-1e-9||!f.go&&!f.held&&f.t!==wasT;quiet=still||!f.go||!wasGo&&!fresh;first=false;
   q.p=f.p;q.s=f.s;q.t=f.t;q.T=T;q.u=f.t/T;q.vt=f.vt;q.dt=dt;q.go=f.go;q.held=f.held;
   hands(f);if(play)play(q);if(f.go)for(const [n,g,k] of place)out.loop('p'+n,n,g,{k:k||1});
   wasT=f.t;wasGo=f.go;},
  touch,q};
}
/** Tovush nomi matnida ko'rinmaydigan yordamchilar qaysi tovushni chiqaradi. */
const HELP={'q.car':['engine','tyres'],'q.glow':['glow'],'q.trace':['glow'],'q.color':['glow'],'q.tell':['marimba']};
/** Sahnaning umumiy funksiyalarida turgan tovushlar (sahna turi → nomlar): ularni matndan topib bo'lmaydi. */
const SHARED={};
/** Mavzuga kerak bo'ladigan tovushlar: ssenariy va sahna matnidan topiladi, shuning uchun alohida ro'yxat yuritish shart emas. */
function names(topic,model,params,world,has,scene){
 const [spec,play,fon]=SET[topic.code]||['',null],L=new Set(['notch','grab','drop','click']);
 for(const p of params){const K=parse(spec)[p.key],kinds=K?K.kind.split('/'):[model.integer&&model.integer.includes(p.key)?'switch':'knob'];for(const Q of kinds.map(x=>TOUCH[x]))if(Q)for(const n of [Q.s,Q.l,Q.down])if(n)L.add(n);}
 const at=parse(spec)['@'];{const Q=TOUCH[at?at.kind:'air'];if(at&&Q)for(const n of [Q.s,Q.l])if(n)L.add(n);}
 for(const m of String(play||'').matchAll(/'([a-z]+)'/g))if(has(m[1]))L.add(m[1]);for(const f in HELP)if(new RegExp('(^|[^\\w.])'+f.replace('.','\\.')+'\\(').test(play))for(const n of HELP[f])L.add(n);
 for(const m of String(scene||'').matchAll(/say\(([^)]*)/g))for(const w of m[1].matchAll(/'([a-z]+)'/g))if(has(w[1]))L.add(w[1]);for(const n of SHARED[model.kind]||[])L.add(n);
 for(const [n] of fon||(PLACE[world&&world[0]]||PLACE.lab)(world&&world[1]||{}))L.add(n);for(const n of ['star','win','no'])L.add(n);return [...L];
}
G.PhysicsScore={SET,TOUCH,PLACE,HELP,SHARED,parse,runner,names,add(o){for(const k in o){if(SET[k])throw new Error('Ovoz ikki marta yozilgan: '+k);SET[k]=o[k];}}};
})();
