/* Tovush qurilmasi: sound-bank.js hisoblagan tovushlarni WebAudio orqali ijro etadi. Qachon nima eshitilishini score.js hal qiladi.
   Brauzer tovushga faqat foydalanuvchining birinchi harakatidan keyin ruxsat beradi. Sahifa yashirinsa, tajriba to'xtasa yoki tovush o'chirilsa — jimlik. */
(function(){'use strict';
const G=globalThis,KEY='physicslab-sound',{min,max,abs,floor,pow,random}=Math,clamp=(x,a,b)=>min(b,max(a,x)),Bank=G.PhysicsSoundBank||{has:()=>false,render:()=>null};
let on=true,kept=true;const saved=()=>{try{return localStorage.getItem(KEY)!=='off';}catch{return on;}};on=saved();
let ctx=null,out=null,dry=null,wet=null,hall=null,room='@lab',nap=0,pend=[],turn=0;
const raw=new Map(),made=new Map(),asked=new Set(),wish=new Set(),queue=[],late=new Map(),loops=new Map(),last={},voices=new Set(),listeners=[];

/* ---------- Hisoblash: alohida oqimda, u bo'lmasa brauzer bo'sh turgan paytda ---------- */
let worker=null,now=null;const home=typeof document!=='undefined'&&document.currentScript&&document.currentScript.src||'';
const rest=f=>typeof requestIdleCallback==='function'?requestIdleCallback(f,{timeout:300}):setTimeout(f,12);
function boot(){
 if(worker!==null)return;worker=false;if(typeof Worker==='undefined'||!home)return;
 // Diskdan ochilgan sahifada (file://) Worker'ga fayl berib bo'lmaydi: bankning matni xotiradan beriladi.
 try{const w=new Worker(/^https?:/.test(home)?new URL('sound-bank.js',home).href:URL.createObjectURL(new Blob([Bank.source()],{type:'text/javascript'})));
  w.onmessage=e=>take(e.data);w.onerror=e=>{if(e&&e.preventDefault)e.preventDefault();if(worker!==w)return;worker=false;if(now!==null)queue.unshift(now);now=null;next();};worker=w;}catch{}
}
function next(){if(now!==null||!queue.length)return;const n=now=queue.shift(),r=ROOM[n];if(worker)worker.postMessage(r?{name:n,echo:r.echo}:{name:n});else rest(()=>{if(now===n)take(r?{name:n,echo:true,rate:Bank.rate,parts:Bank.echo(...r.echo)}:Bank.render(n));});}
function take(q){now=null;if(q){raw.set(q.name,q);if(q.echo)tune();const w=late.get(q.name);if(w){late.delete(q.name);if(ctx&&ctx.currentTime-w.t<.14)S.play(q.name,w.o);}}next();}
function ask(names){if(!on)return;boot();for(const n of names)if(!asked.has(n)&&(ROOM[n]||Bank.has(n))){asked.add(n);queue.push(n);}next();}
const buffer=(L,rate)=>{const b=ctx.createBuffer(L.length,L[0].length,rate);L.forEach((x,i)=>{if(b.copyToChannel)b.copyToChannel(x,i);else b.getChannelData(i).set(x);});return b;};
/** Tayyor tovush. Hali hisoblanmagan bo'lsa, navbatning boshiga o'tkaziladi. */
function get(name){let q=made.get(name);if(q)return q;const r=raw.get(name);if(!r){if(!asked.has(name))ask([name]);const i=queue.indexOf(name);if(i>0)queue.unshift(...queue.splice(i,1));return null;}q={f:r.f,loop:r.loop,list:r.parts.map(x=>buffer([x],r.rate)),i:-1};made.set(name,q);raw.delete(name);return q;}

/* ---------- Joy: xona, ochiq havo, fazo aks-sadosi ---------- */
/** echo — [uzunligi, yorqinligi, dastlabki qaytish], wet — aks-sado ulushi. */
const ROOM={'@lab':{echo:[.42,4600,.012],wet:.2},'@dark':{echo:[.6,3800,.016],wet:.24},'@field':{echo:[.8,2400,.05],wet:.07},'@space':{echo:[2.2,2600,.09],wet:.42},'@micro':{echo:[1.3,5200,.03],wet:.3}};
const roomOf=(name,o={})=>name==='space'?'@space':name==='micro'?'@micro':name==='lab'?(o.dark?'@dark':'@lab'):'@field';
/** Aks-sado filtri faqat qurilmaning o'z chastotasida qabul qilinadi (ko'p telefon va kompyuterda 48 000 Hz), shuning uchun unga moslab qayta hisoblanadi. */
const fit=(x,k)=>{if(k===1)return x;const y=new Float32Array(max(1,floor(x.length*k)));for(let i=0;i<y.length;i++){const u=i/k,j=floor(u),a=x[j]||0;y[i]=(a+((x[j+1]||0)-a)*(u-j))/k;}return y;};
function tune(){if(!hall)return;let q=made.get(room);if(!q){const r=raw.get(room);if(!r)return;q={buffer:buffer(r.parts.map(x=>fit(x,ctx.sampleRate/r.rate)),ctx.sampleRate)};made.set(room,q);raw.delete(room);}hall.buffer=q.buffer;wet.gain.value=ROOM[room].wet;}

function open(){
 if(ctx||!on)return;const A=G.AudioContext||G.webkitAudioContext;if(!A)return;try{ctx=new A();}catch{return;}
 // Bir vaqtda ko'p tovush chiqsa ham ovoz bo'g'ilib yoki yorilib ketmasligi uchun chegaralagich.
 const lim=ctx.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=8;lim.ratio.value=14;lim.attack.value=.002;lim.release.value=.16;
 out=ctx.createGain();out.gain.value=LOUD;out.connect(lim);lim.connect(ctx.destination);dry=ctx.createGain();dry.connect(out);
 hall=ctx.createConvolver();hall.normalize=false;wet=ctx.createGain();wet.gain.value=0;hall.connect(wet);wet.connect(out);tune();
 ctx.onstatechange=()=>{if(ctx.state==='running'){const t=clock(),L=pend;pend=[];for(const [n,o,at] of L)if(t-at<350)S.play(n,o);}tell();};
}
const LOUD=.95,clock=()=>typeof performance!=='undefined'?performance.now():Date.now(),tell=()=>{for(const f of listeners)f();};
/** Asosiy balandlik: silliq o'tadi, aks holda chertish eshitiladi. */
const volume=v=>{out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(v,ctx.currentTime,.02);};
/** Manbani yo'lga ulaydi: filtr → balandlik → chap yoki o'ng tomon → to'g'ri va aks-sado yo'llari. */
function route(src,g,o){const a=ctx.createGain();let x=src,p=null;if(o.top){const f=ctx.createBiquadFilter();f.type='lowpass';f.Q.value=.4;f.frequency.value=o.top;x.connect(f);x=f;}x.connect(a);a.gain.value=g;let y=a;if(o.pan!==undefined&&ctx.createStereoPanner){p=ctx.createStereoPanner();p.pan.value=clamp(o.pan,-1,1);a.connect(p);y=p;}y.connect(dry);y.connect(hall);return {a,p};}

/** Ohangi aniq tovushlar: ular tasodifan balandroq yoki pastroq chiqmaydi. */
const PURE=new Set(['marimba','kalimba','chime','ding','star','win','no','photon','pluck','bass','glass','horn','ping','beep','clock']);
const S=G.PhysicsSound={
 get on(){return on;},
 /** Tovush haqiqatan chiqyaptimi (brauzer ruxsat berganmi). */
 get live(){return !!ctx&&on&&ctx.state==='running';},
 wake(){if(!on)return;open();if(ctx&&ctx.state!=='running'&&ctx.state!=='closed'&&!(typeof document!=='undefined'&&document.hidden)){clearTimeout(nap);const p=ctx.resume();if(p&&p.catch)p.catch(()=>{});}},
 toggle(v){on=v===undefined?!on:!!v;try{localStorage.setItem(KEY,on?'on':'off');kept=true;}catch{kept=false;}
  if(on){ask([room,...wish]);S.wake();if(ctx)volume(LOUD);}
  else if(ctx){pend=[];volume(0);S.sweep(true);clearTimeout(nap);nap=setTimeout(()=>{if(!on&&ctx.state==='running')ctx.suspend();},160);}
  tell();return on;},
 /** Holat o'zgarganda (yoqildi, o'chirildi, brauzer ruxsat berdi) chaqiriladi. */
 watch(f){listeners.push(f);},
 /** Kerak bo'ladigan tovushlarni oldindan hisoblab qo'yadi; tovush o'chiq bo'lsa, yoqilganda hisoblanadi. */
 need(names){for(const n of names)wish.add(n);ask(names);},
 /** Tajriba o'tadigan joy: sahna olami (lab, field, space…) aks-sadoni belgilaydi. */
 place(name,o){room=roomOf(name,o);ask([room]);tune();},
 /** Bir martalik tovush. o: g — balandlik (0–1), f — ohangi (Hz), k — ohang ko'paytuvchisi, gap — takrorlar orasidagi eng kichik vaqt (s), pan — chap/o'ng, id — alohida hisob. */
 play(name,o={}){
  if(!on||!ctx||!Bank.has(name))return false;if(ctx.state!=='running'){if(pend.length<8)pend.push([name,o,clock()]);else pend=pend.slice(1).concat([[name,o,clock()]]);return false;}
  const n=ctx.currentTime,key=o.id||name,g=clamp(o.g??1,0,1);if(g<.015||last[key]!==undefined&&n-last[key]<(o.gap??.045)&&n>=last[key])return false;
  const q=get(name);if(!q||q.loop){if(!q)late.set(name,{t:n,o});return false;}if(voices.size>=30)return false;last[key]=n;
  // Bir tovushning bir necha nusxasi bor: ketma-ket bir xili takrorlanmaydi.
  let i=floor(random()*q.list.length);if(i===q.i&&q.list.length>1)i=(i+1)%q.list.length;q.i=i;
  const s=ctx.createBufferSource(),pure=PURE.has(name);s.buffer=q.list[i];s.playbackRate.value=clamp((o.f?o.f/q.f:1)*(o.k||1)*(pure?1:1+(random()-.5)*.05),.03,24);
  // Sekin zarba bo'g'iqroq, kuchlisi yorqinroq eshitiladi.
  route(s,g,{pan:o.pan,top:!pure&&g<.55?1500*pow(12,g/.55):0});voices.add(s);s.onended=()=>{voices.delete(s);s.disconnect();};s.start(n);return true;},
 /** Davomli tovush: har kadrda chaqiriladi, chaqirilmay qolsa o'zi so'nadi. g: 1 — tabiiy balandlik; o.k — tezlik/ohang ko'paytuvchisi, o.hz — sof ton chastotasi. */
 loop(id,name,g,o={}){
  if(!on||!ctx||ctx.state!=='running'||!(g>.004))return;const t=ctx.currentTime;let q=loops.get(id);if(q&&q.name!==name){q.kill();q=null;}if(q)q.turn=turn;if(q&&t>=q.t&&t-q.t<.02)return;
  const pure=name[0]==='~',hz=clamp(o.hz||220,16,12000),k=clamp(o.k||1,.12,8);
  if(!q){let s;if(pure){s=ctx.createOscillator();s.type=name==='~soft'?'triangle':'sine';s.frequency.value=hz;}else{const b=get(name);if(!b||!b.loop)return;s=ctx.createBufferSource();s.buffer=b.list[0];s.loop=true;s.playbackRate.value=k;}
   const r=route(s,0,{pan:o.pan,top:name==='~soft'?1400:0});if(pure)s.start();else s.start(t,random()*s.buffer.duration*.98);
   q={name,s,...r,turn,kill(){const n=ctx.currentTime;q.a.gain.cancelScheduledValues(n);q.a.gain.setTargetAtTime(0,n,.045);s.stop(n+.32);if(loops.get(id)===q)loops.delete(id);s.onended=()=>s.disconnect();}};loops.set(id,q);}
  // Sahifa qotib qolsa ham tovush osilib qolmaydi: 0,6 soniyadan keyin so'nishi oldindan yozib qo'yiladi.
  q.t=t;q.a.gain.cancelScheduledValues(t);q.a.gain.setTargetAtTime(min(1.6,g)*(pure?.075:1),t,.05);q.a.gain.setTargetAtTime(0,t+.6,.08);
  if(pure)q.s.frequency.setTargetAtTime(hz,t,.03);else q.s.playbackRate.setTargetAtTime(k,t,.05);if(q.p&&o.pan!==undefined)q.p.pan.setTargetAtTime(clamp(o.pan,-1,1),t,.05);
 },
 /** Har kadr oxirida: ketma-ket uch kadrda chaqirilmagan davomli tovushlarni so'ndiradi; all — hammasini. */
 sweep(all){turn++;if(!ctx)return;const t=ctx.currentTime;for(const q of [...loops.values()])if(all||turn-q.turn>3&&t-q.t>.1)q.kill();},
 /** Hozir eshitilayotgan davomli tovushlar (tekshiruv uchun). */
 get playing(){return [...loops.values()].map(q=>q.name);},
};
// Barmoq bilan bosilganda ruxsat faqat qo'yib yuborilganda (pointerup, touchend) beriladi, sichqonchada esa bosilgan zahoti.
if(typeof addEventListener==='function'){for(const n of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(n,()=>S.wake(),{passive:true,capture:true});
 if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){S.sweep(true);if(ctx.state==='running')ctx.suspend();}else S.wake();});
 // Boshqa oynada yoki boshqa sahifada o'chirilsa (keyin «orqaga» bosib shu sahifaga qaytilsa ham), bu yerda ham o'zgaradi.
 const same=()=>{if(kept&&saved()!==on)S.toggle(saved());};addEventListener('storage',e=>{if(e.key===KEY)same();});addEventListener('pageshow',e=>{if(e.persisted)same();});}
})();
