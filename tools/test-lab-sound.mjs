/* Tovush sinovlari. Brauzer kerak emas: sound-bank.js tovushlarni hisoblaydi, score.js nima va qachon chiqishini aytadi, sound.js esa soxta WebAudio ustida tekshiriladi. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../apps/web/public/lab3d'),require=createRequire(import.meta.url);
const read=f=>readFileSync(resolve(root,f),'utf8'),scripts=[...read('shell.html').matchAll(/src="([\w-]+)\.js"/g)].map(m=>m[1]).filter(f=>!['catalog','sound','viewer','hands','search','app'].includes(f));
vm.runInThisContext(read('vendor/three.min.js'));for(const f of scripts)require(resolve(root,f+'.js'));
const {models}=PhysicsEngine,Bank=PhysicsSoundBank,Score=PhysicsScore,topics=JSON.parse(read('catalog.json')).flatMap(s=>s.topics);
const parameters=t=>models[t.code].parameters||[t.sim.paramA,t.sim.paramB,...models[t.code].extra],defaults=t=>Object.fromEntries(parameters(t).map(p=>[p.key,p.value]));

/** Mavzuni sahifadagidek yurgizadi va chiqqan tovushlarni yozib boradi. */
function stage(topic,fps=60){
 const model=models[topic.code],params=parameters(topic),log=[],dt=1/fps;let now=0,src='';
 const add=(type,name,o)=>{log.push({type,at:now,name,src,...o});return true;},out={play:(n,o={})=>add('play',n,{g:o.g??1,k:o.k??1,f:o.f,id:o.id||n,gap:o.gap}),loop:(id,n,g,o={})=>{if(!(g<=.004))add('loop',n,{g,k:o.k??1,hz:o.hz,id});},sweep(){}};
 globalThis.PhysicsSound=out;const kit=PhysicsScenes.createKit(0x3b82f6,model,params),update=PhysicsScenes.builders[model.kind](kit,model),world=kit.view.world||['lab'],run=Score.runner(topic,model,params,world,out,{random:Math.random});
 const q={topic,model,params,log,kit,world,p:defaults(topic),t:0,vt:0,go:true,held:null,
  T:()=>model.duration(q.p),rate(){const T=q.T();return model.timeUnit==='s'&&T>=3&&T<=20?1:T/(model.timeUnit==='s'&&T<3?6:10);},
  frame(){const T=q.T(),t=Math.min(q.t,T),r=model.evaluate(q.p,t),go=q.go&&!q.held,f={p:q.p,s:r.scene,m:r.metrics,t,T,vt:q.vt,dt,go,held:q.held,live:{dt,playing:go},ev:x=>model.evaluate(q.p,x).scene};
   src='scene';kit.live=f.live;kit.now=f;kit.held=q.held;update(f);for(const a of kit.autos)a(f);kit.live=null;src='score';run.frame(f);now+=dt;if(go){q.vt+=dt;if(model.dynamic){q.t+=dt*q.rate();if(q.t>=T)q.t=model.once?T:q.t%T;}}},
  /** Tajriba boshidan oxirigacha (davriy yoki turg'un bo'lsa — sec soniya). */
  play(sec){const n=sec||(model.once?q.T()/q.rate()+.3:Math.max(8,q.T()/q.rate()));for(let i=Math.ceil(n*fps);i>0;i--)q.frame();return log;},
  /** Parametr chetidan chetigacha surib chiqiladi. */
  drag(key,sec=1.2){const s=params.find(p=>p.key===key),whole=model.integer.includes(key),n=Math.ceil(sec*fps);q.t=0;q.held={keys:[key]};for(let i=0;i<=n;i++){const v=s.min+(s.max-s.min)*i/n;q.p={...q.p,[key]:whole?Math.round(v):v};q.frame();}q.held=null;q.p=defaults(topic);return log;},
  names:()=>[...new Set(log.map(e=>e.name))],end:()=>kit.dispose()};return q;}
const of=code=>topics.find(t=>t.code===code),plays=(log,name,from='')=>log.filter(e=>e.type==='play'&&e.name===name&&(!from||e.src===from));

test('Bank: every sound is finite, starts and ends silently, keeps its level; loops have no click at the seam',()=>{
 const db=x=>20*Math.log10(x+1e-12);
 for(const n of Bank.names){const q=Bank.render(n);assert.equal(q.loop,Bank.isLoop(n),n);assert.ok(q.f>0,n);assert.ok(q.parts.length>=1);
  for(const x of q.parts){let s=0,peak=0,dc=0;for(const v of x){assert.ok(Number.isFinite(v),n+': NaN');s+=v*v;dc+=v;peak=Math.max(peak,Math.abs(v));}const rms=Math.sqrt(s/x.length);
   assert.ok(peak<=1,n+' peak '+peak);assert.ok(Math.abs(dc/x.length)<.02,n+' DC '+dc/x.length);
   if(q.loop){assert.ok(db(rms)>-42&&db(rms)<-14,n+' level '+db(rms).toFixed(1));assert.ok(x.length>q.rate*.9,n+' is too short to loop');
    // Chokdagi sakrash ichkaridagi odatiy qadamlardan katta bo'lmasligi kerak.
    let step=0;for(let i=1;i<x.length;i++)step=Math.max(step,Math.abs(x[i]-x[i-1]));assert.ok(Math.abs(x[0]-x[x.length-1])<=step*1.05+1e-4,n+' clicks at the seam');}
   else{assert.ok(peak>.02,n+' is inaudible');assert.ok(x.length<=q.rate*7,n+' is too long');assert.ok(Math.abs(x[0])<peak*(n==='shot'?1:.25)+.01,n+' starts with a click');let tail=0;for(let i=x.length-200;i<x.length;i++)tail=Math.max(tail,Math.abs(x[i]));assert.ok(tail<peak*.05+.002,n+' is cut off: '+tail.toFixed(4));}}}
});

test('Every topic has its own sound entry; touch kinds, parameters and sound names exist',()=>{
 assert.equal(Object.keys(Score.SET).length,topics.length);
 for(const t of topics){const E=Score.SET[t.code];assert.ok(E,t.code+' has no sound');const spec=Score.parse(E[0]),keys=parameters(t).map(p=>p.key);
  assert.deepEqual(Object.keys(spec).filter(k=>k!=='@').sort(),[...keys].sort(),t.code+': every parameter has its touch sound');
  for(const k in spec)for(const kind of spec[k].kind.split('/'))assert.ok(Score.TOUCH[kind],t.code+': '+kind);
  for(const [n] of E[2]||[])assert.ok(Bank.isLoop(n),t.code+' background '+n);}
 for(const k in Score.TOUCH){const Q=Score.TOUCH[k];if(Q.s)assert.ok(Bank.has(Q.s)&&!Bank.isLoop(Q.s),k+': '+Q.s);if(Q.l)assert.ok(Bank.isLoop(Q.l),k+': '+Q.l);}
 for(const k in Score.HELP)for(const n of Score.HELP[k])assert.ok(Bank.has(n),k+': '+n);
});

test('Every topic is heard: running or changed by hand, with sane loudness and pitch, and its sounds are prepared in advance',()=>{
 for(const t of topics){const s=stage(t,30);s.play();const ran=s.log.length;
  for(const p of s.params){const n=s.log.length;s.drag(p.key);assert.ok(Score.parse(Score.SET[t.code][0])[p.key].kind==='none'||s.log.length>n,t.code+': changing '+p.key+' is silent');}
  assert.ok(s.log.length>0,t.code+' is silent');assert.ok(ran>0||!s.model.once,t.code+': a launched experiment is silent');
  const ready=new Set(Score.names(t,s.model,s.params,s.world,Bank.has,PhysicsScenes.builders[s.model.kind]));
  for(const e of s.log){const w=t.code+' '+e.name;if(e.name[0]==='~'){assert.ok(e.type==='loop'&&e.hz>0&&Number.isFinite(e.hz),w+' tone '+e.hz);}else{assert.ok(Bank.has(e.name),w+' does not exist');assert.equal(Bank.isLoop(e.name),e.type==='loop',w+' is used as '+e.type);assert.ok(ready.has(e.name),w+' is not prepared');}
   assert.ok(e.g>=0&&e.g<=1.6+1e-9,w+' loudness '+e.g);assert.ok(e.k>0&&Number.isFinite(e.k),w+' pitch '+e.k);if(e.f!==undefined)assert.ok(e.f>=20&&e.f<=12000,w+' Hz '+e.f);}
  s.end();}
});

test('Pause is silence until something is touched; then even the smallest change is heard at once',()=>{
 for(const t of topics){const s=stage(t,30);s.play(2);s.go=false;s.frame();s.log.length=0;for(let i=0;i<20;i++)s.frame();
  // Qo'l bilan o'zgartirilgan kattalik ohangi yarim soniyada tinadi, shundan keyin mutlaq jimlik.
  const late=s.log.filter(e=>e.type==='play'||e.at>s.log[0].at+.6);assert.equal(late.length,0,t.code+': '+late.map(e=>e.name).join());
  // Bir qadamlik o'zgarish ham darhol eshitiladi (slayderning uchida, strelka tugmasi bilan).
  const kinds=Score.parse(Score.SET[t.code][0]);for(const p of s.params){if(kinds[p.key].kind==='none')continue;const old=s.p;for(let i=0;i<16;i++)s.frame();s.log.length=0;s.p={...old,[p.key]:old[p.key]+(old[p.key]+p.step>p.max?-1:1)*p.step};s.frame();s.frame();assert.ok(s.log.length>0,t.code+': one step of '+p.key+' is silent');s.p=old;s.frame();}
  s.end();}
});

test('Sounds follow the physics: moments, pitch and loudness',()=>{
 const near=(a,b,tol,w)=>assert.ok(Math.abs(a-b)<=tol,`${w}: ${a} ≠ ${b}`);
 {// Mayatnik: har yarim davrda bir marta, T = 2π√(l/g).
  const s=stage(of('6.1'));s.play(9);const at=plays(s.log,'clock').map(e=>e.at),half=models['6.1'].evaluate(s.p,0).metrics.find(m=>/davr/i.test(m.label)).value/2/s.rate();assert.ok(at.length>=6);for(let i=1;i<at.length;i++)near(at[i]-at[i-1],half,.05,'6.1 half period');s.end();}
 {// Erkin tushish: zarba yerga yetgan zahoti.
  const s=stage(of('1.9'));s.play();near(plays(s.log,'thud','scene')[0].at,s.T()/s.rate(),.06,'1.9 landing');s.end();}
 {// Elastik to'qnashish: zarba aravachalar uchrashgan paytda, bir marta.
  const s=stage(of('4.4'));s.play();const hit=plays(s.log,'steel');assert.equal(hit.length,1);const u=hit[0].at/(s.T()/s.rate()),at=x=>models['4.4'].evaluate(s.p,x*s.T()).scene;assert.notDeepEqual([at(Math.max(0,u-.04)).v1,at(Math.max(0,u-.04)).v2],[at(Math.min(1,u+.04)).v1,at(Math.min(1,u+.04)).v2],'4.4 speeds change at the moment of the hit');s.end();}
 {// Koptok sakrashi: har zarba oldingisidan sustroq.
  const s=stage(of('4.6'));s.play();const g=plays(s.log,'bounce').map(e=>e.g);assert.ok(g.length>4);for(let i=1;i<g.length;i++)assert.ok(g[i]<=g[i-1]+1e-9,'4.6 bounce '+i);s.end();}
 {// Avtomobil tezroq — shina va motor kuchliroq.
  const loud=v=>{const s=stage(of('1.1'),30);s.p.v=v;s.play(1);const last=id=>s.log.filter(e=>e.id===id).at(-1),q=[last('qmashinag').g,last('qair').k];s.end();return q;},P=parameters(of('1.1')).find(p=>p.key==='v'),a=loud(P.max*.3),b=loud(P.max);assert.ok(b[0]>a[0]&&b[1]>a[1],'1.1 faster is louder');}
 {// Aks sado: ikkinchi tovush 2d/v dan keyin.
  const s=stage(of('6.15'));s.play();const e=plays(s.log,'hey');assert.equal(e.length,2);assert.ok(e[1].g<e[0].g,'6.15 the echo is weaker');s.end();}
});

/* ---------- sound.js: soxta WebAudio ---------- */
function device(o={}){
 const param=()=>{const p={value:0,log:[]};for(const n of ['setTargetAtTime','setValueAtTime','linearRampToValueAtTime','cancelScheduledValues'])p[n]=(v,t)=>{if(!Number.isFinite(v))throw TypeError(n);p.log.push([n,v,t]);if(n==='setTargetAtTime'&&!(t>ctx.currentTime))p.value=v;};return p;};
 const node=extra=>({connect(){},disconnect(){},...extra}),started=[],storage=new Map(o.off?[['physicslab-sound','off']]:[]),events={},docEvents={},timers=[];let ctx=null;
 class Audio{constructor(){ctx=this;this.sampleRate=o.rate||48000;this.currentTime=0;this.state='suspended';this.destination=node();}createGain(){return node({gain:param()});}createDynamicsCompressor(){return node({threshold:param(),knee:param(),ratio:param(),attack:param(),release:param()});}createConvolver(){const rate=this.sampleRate,n=node();Object.defineProperty(n,'buffer',{set(b){if(b.sampleRate!==rate)throw Error('NotSupportedError: '+b.sampleRate+' ≠ '+rate);n.now=b;}});return this.hall=n;}createBiquadFilter(){return node({Q:param(),frequency:param()});}createStereoPanner(){return node({pan:param()});}
  createBuffer(c,n,r){return {duration:n/r,length:n,sampleRate:r,getChannelData:()=>new Float32Array(n),copyToChannel(){}};}createOscillator(){return this.source('osc');}createBufferSource(){return this.source('buffer');}
  source(kind){const s=node({kind,playbackRate:param(),frequency:param(),start(){started.push(s);s.on=true;},stop(){s.on=false;if(s.onended)s.onended();}});return s;}
  resume(){this.state='running';if(this.onstatechange)this.onstatechange();return Promise.resolve();}suspend(){this.state='suspended';if(this.onstatechange)this.onstatechange();return Promise.resolve();}}
 const document={hidden:false,addEventListener:(n,f)=>{docEvents[n]=f;}},g={document,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>{if(o.locked)throw Error('blocked');storage.set(k,v);}},addEventListener:(n,f)=>{(events[n]||=[]).push(f);},requestIdleCallback:f=>f(),setTimeout:f=>{timers.push(f);return timers.length;},clearTimeout(){},performance:{now:()=>(ctx?ctx.currentTime:0)*1000},Math,Map,Set,URL,Float32Array,Array,Number,Promise,console};
 if(!o.none)g.AudioContext=Audio;g.globalThis=g;const c=vm.createContext(g);vm.runInContext(read('sound-bank.js'),c);vm.runInContext(read('sound.js'),c);
 return {S:c.PhysicsSound,get ctx(){return ctx;},started,storage,document,timers,tap:(n='pointerdown')=>(events[n]||[]).forEach(f=>f({})),fire:(n,e)=>(events[n]||[]).forEach(f=>f(e)),doc:n=>docEvents[n]&&docEvents[n](),sounding:()=>started.filter(s=>s.on).length};}

test('Nothing sounds before the first touch; the sound of that very touch is not lost',()=>{
 const d=device();d.S.need(['click','engine']);d.S.loop('a','engine',1);assert.equal(d.S.play('click'),false);assert.equal(d.started.length,0);assert.equal(d.S.live,false);
 // Brauzer ruxsatni biroz kechikib beradi: shu orada so'ralgan tovush navbatda turadi.
 const slow=device();slow.S.need(['click']);slow.S.wake();slow.ctx.state='suspended';assert.equal(slow.S.play('click'),false);slow.ctx.resume();assert.equal(slow.started.length,1);
 d.tap();assert.equal(d.S.live,true);assert.equal(d.S.play('click'),true);assert.equal(d.started.length,1);
});
test('Echo works at the sample rate of any device: the browser rejects a filter of another rate',()=>{
 for(const rate of [16000,44100,48000,96000]){const d=device({rate});d.S.place('space');d.tap();const far=d.ctx.hall.now;assert.equal(far.sampleRate,rate);d.S.place('lab');const near=d.ctx.hall.now;assert.equal(near.sampleRate,rate);assert.ok(far.duration>near.duration*3,'space echoes longer than a room');assert.ok(Math.abs(near.duration-.42)<.05,rate+' Hz keeps the length: '+near.duration);}
});
test('The user can turn the sound off: everything stops, the choice is remembered on every page and works for touch, keyboard and other tabs',()=>{
 const d=device();let seen=0;d.S.watch(()=>seen++);d.tap();d.S.need(['engine','click']);d.S.loop('a','engine',1);assert.equal(d.sounding(),1);
 assert.equal(d.S.toggle(),false);assert.equal(d.S.on,false);assert.equal(d.storage.get('physicslab-sound'),'off');assert.equal(d.sounding(),0);assert.ok(seen>0);
 d.S.loop('a','engine',1);assert.equal(d.S.play('click'),false);assert.equal(d.sounding(),0);d.timers.forEach(f=>f());assert.equal(d.ctx.state,'suspended');d.tap();assert.equal(d.ctx.state,'suspended');
 assert.equal(d.S.toggle(),true);assert.equal(d.storage.get('physicslab-sound'),'on');assert.equal(d.S.live,true);d.S.loop('a','engine',1);assert.equal(d.sounding(),1);
 // Oldin o'chirilgan bo'lsa, sahifa jim ochiladi va tovushlarni hisoblab ham o'tirmaydi.
 const off=device({off:true});assert.equal(off.S.on,false);off.tap();off.S.need(['engine']);assert.equal(off.ctx,null);off.S.toggle();off.S.loop('a','engine',1);assert.equal(off.sounding(),1);
 // Boshqa oynada o'chirildi.
 const kept=(q,v)=>q.storage.set('physicslab-sound',v);kept(d,'off');d.fire('storage',{key:'physicslab-sound'});assert.equal(d.S.on,false);assert.equal(d.sounding(),0);
 // Keyingi sahifada yoqildi va «orqaga» bosildi: brauzer eski sahifani xotiradan qaytaradi.
 kept(d,'on');d.fire('pageshow',{persisted:false});assert.equal(d.S.on,false);d.fire('pageshow',{persisted:true});assert.equal(d.S.on,true);
 // Xotira yopiq (maxfiy oyna) yoki WebAudio yo'q: xatosiz ishlaydi.
 const locked=device({locked:true});assert.equal(locked.S.toggle(),false);locked.fire('pageshow',{persisted:true});assert.equal(locked.S.on,false,'the choice holds even when it cannot be saved');const none=device({none:true});none.tap();none.S.loop('a','engine',1);assert.equal(none.S.play('click'),false);assert.equal(none.S.toggle(),false);
});
test('Loops fade when the scene stops asking for them, when the page is hidden, and never pile up',()=>{
 const d=device();d.tap();d.S.need(['engine','air','click']);const frame=(...L)=>{for(const n of L)d.S.loop(n,n,.5);d.S.sweep();d.ctx.currentTime+=.05;};
 for(let i=0;i<20;i++)frame('engine','air');assert.equal(d.started.length,2);assert.equal(d.sounding(),2);for(let i=0;i<8;i++)frame('engine');assert.equal(d.sounding(),1);assert.deepEqual([...d.S.playing],['engine']);
 // Sekin qurilma (2 kadr/s) ham tovushni uzmaydi.
 for(let i=0;i<6;i++){frame('engine');d.ctx.currentTime+=.45;}assert.equal(d.started.length,2);
 d.document.hidden=true;d.doc('visibilitychange');assert.equal(d.sounding(),0);assert.equal(d.ctx.state,'suspended');d.document.hidden=false;d.doc('visibilitychange');assert.equal(d.ctx.state,'running');
 let n=0;for(let i=0;i<80;i++){d.S.play('click',{id:'c'+i});n=Math.max(n,d.sounding());}assert.ok(n<=30,'voices: '+n);
 const before=d.started.length;d.ctx.currentTime+=1;for(let i=0;i<5;i++)d.S.play('click',{gap:.1});assert.equal(d.started.length,before+0,'full: no more voices');
});
test('Sound buttons are on every page in three languages',()=>{
 const ui=read('../../../../tools/i18n/ui.txt').split('\n').map(l=>l.split('¦')),app=read('app.js');
 for(const s of ['Ovoz','Ovozni o‘chirish','Ovozni yoqish','Ovoz o‘chirildi','Ovoz yoqildi']){const row=ui.find(r=>r[0]===s);assert.ok(row&&row[1]&&row[2],s);assert.ok(app.includes(`'${s}'`),s);}
 for(const f of ['index.html',topics[0].slug+'.html',topics.at(-1).slug+'.html']){const html=read(f);assert.equal((html.match(/ data-sound /g)||[]).length,3,f);assert.ok(html.includes('id="sound" data-sound'));for(const s of ['sound-bank','sound','score'])assert.ok(html.includes(`src="${s}.js"`),f+' '+s);}
 assert.ok(read(topics[0].slug+'.html').includes('scenes-score.js')&&!read(topics[0].slug+'.html').includes('math-score.js'));assert.ok(read(topics.at(-1).slug+'.html').includes('math-score.js')&&!read(topics.at(-1).slug+'.html').includes('scenes-score.js'));
});
