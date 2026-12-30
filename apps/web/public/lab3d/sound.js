/* Ovozlar: fayl yo'q, hammasi WebAudio bilan shu yerda hosil qilinadi. Brauzer ovozga faqat birinchi bosishdan keyin ruxsat beradi. */
(function(){'use strict';
const KEY='physicslab-sound';let ctx=null,out=null,noiseBuf=null,on=true;try{on=localStorage.getItem(KEY)!=='off';}catch{}
const hums=new Map(),last={};
function open(){
 if(ctx||!on)return ctx;const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return null;
 try{ctx=new A();}catch{return null;}
 const lim=ctx.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=8;out=ctx.createGain();out.gain.value=.5;out.connect(lim);lim.connect(ctx.destination);
 noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return ctx;
}
const env=(g,at,a,peak,dec)=>{g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+a);g.gain.exponentialRampToValueAtTime(1e-4,at+a+dec);};
function tone(f,g,dec,o={}){const t=ctx.currentTime+(o.at||0),s=ctx.createOscillator(),a=ctx.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.glide||dec));env(a,t,o.a||.003,g,dec);s.connect(a);a.connect(out);s.start(t);s.stop(t+dec+.08);}
function hiss(g,dec,o={}){const t=ctx.currentTime+(o.at||0),s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=noiseBuf;s.loop=true;f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+dec);f.Q.value=o.q??1;env(a,t,o.a||.004,g,dec);s.connect(f);f.connect(a);a.connect(out);s.start(t,Math.random()*1.5);s.stop(t+dec+.1);}
const bell=(f,g,dec,parts)=>parts.forEach(([r,k,d])=>tone(f*r,g*k,dec*d));
const bank={
 tick:v=>tone(1500+900*(v.u||0),.05*v.g,.02,{type:'triangle'}),
 grab:v=>{hiss(.16*v.g,.05,{f:900});tone(230,.12*v.g,.07);},
 drop:v=>{hiss(.14*v.g,.06,{f:600});tone(160,.14*v.g,.09,{to:90});},
 click:v=>{tone(2100,.12*v.g,.018,{type:'square'});tone(900,.1*v.g,.03);},
 metal:v=>bell((v.f||820),.2*v.g,.55,[[1,1,1],[2.76,.55,.7],[5.4,.3,.4],[8.93,.16,.25]]),
 ball:v=>{bell((v.f||1900),.17*v.g,.12,[[1,1,1],[2.4,.5,.6]]);hiss(.1*v.g,.02,{f:3500});},
 wood:v=>{bell((v.f||340),.3*v.g,.09,[[1,1,1],[2.2,.5,.6],[3.9,.25,.5]]);hiss(.14*v.g,.03,{f:1200});},
 glass:v=>bell((v.f||2300),.12*v.g,.7,[[1,1,1],[1.51,.5,.8],[2.63,.35,.5]]),
 thud:v=>{tone(130,.5*v.g,.16,{to:46});hiss(.35*v.g,.1,{type:'lowpass',f:420});},
 bounce:v=>{tone(v.f||230,.32*v.g,.12,{to:(v.f||230)*.55});hiss(.08*v.g,.03,{f:900});},
 boom:v=>{tone(105,.9*v.g,.4,{to:32});hiss(.9*v.g,.32,{type:'lowpass',f:1500,to:180});},
 shot:v=>{hiss(.8*v.g,.09,{type:'highpass',f:900});tone(180,.6*v.g,.12,{to:60});},
 whoosh:v=>hiss(.32*v.g,.38,{f:380,to:1500,q:1.4,a:.09}),
 crash:v=>{hiss(.6*v.g,.35,{type:'highpass',f:700,to:300});bank.metal({g:v.g*.8,f:420});tone(95,.6*v.g,.22,{to:40});},
 splash:v=>{hiss(.45*v.g,.42,{f:900,to:380,q:.7,a:.01});for(let i=0;i<4;i++)tone(420+300*Math.random(),.07*v.g,.07,{at:.07+i*.055,to:900+400*Math.random()});},
 drip:v=>tone(700+300*Math.random(),.16*v.g,.07,{to:1500}),
 bubble:v=>tone(280+260*Math.random(),.1*v.g,.08,{to:620+300*Math.random()}),
 spark:v=>{for(let i=0;i<4;i++)hiss(.28*v.g*Math.random(),.02,{type:'highpass',f:3200,at:i*.022*Math.random()*3});},
 zap:v=>{tone(1900,.16*v.g,.1,{to:240,type:'sawtooth'});hiss(.12*v.g,.08,{type:'highpass',f:3500});},
 geiger:v=>hiss(.35*v.g,.006,{type:'highpass',f:2500}),
 flash:v=>tone(900,.13*v.g,.1,{to:2200}),
 photon:v=>tone(v.f||1200,.07*v.g,.06,{to:(v.f||1200)*1.5}),
 steam:v=>hiss(.2*v.g,.5,{type:'highpass',f:2600,a:.06}),
 ding:v=>bell(v.f||1175,.22*v.g,.9,[[1,1,1],[2,.35,.6],[3.01,.15,.4]]),
 star:v=>[784,988,1319].forEach((f,i)=>tone(f,.2*v.g,.35,{at:i*.09,type:'triangle'})),
 win:v=>[523,659,784,1047,1319].forEach((f,i)=>{tone(f,.2*v.g,.5,{at:i*.085,type:'triangle'});tone(f*2,.05*v.g,.35,{at:i*.085});}),
 no:v=>[330,262].forEach((f,i)=>tone(f,.16*v.g,.22,{at:i*.13,type:'triangle'})),
 rope:v=>hiss(.12*v.g,.12,{f:500,q:3}),
 crackle:v=>hiss(.12*v.g*Math.random(),.015,{type:'bandpass',f:1500+2500*Math.random(),q:2}),
};
/** Davomli ovoz turlari: [tebranish shakli, filtr, filtr chastotasi ko'paytuvchisi]. */
const VOICE={tone:['sine',null],soft:['triangle','lowpass',4],engine:['sawtooth','lowpass',5],buzz:['square','lowpass',8],wind:['noise','bandpass',1],water:['noise','lowpass',1],fire:['noise','lowpass',1],hiss:['noise','highpass',1]};
const S=globalThis.PhysicsSound={
 get on(){return on;},
 wake(){open();if(ctx&&ctx.state==='suspended')ctx.resume();},
 toggle(v){on=v===undefined?!on:v;try{localStorage.setItem(KEY,on?'on':'off');}catch{}if(!on){for(const q of hums.values())q.a.gain.setTargetAtTime(0,ctx.currentTime,.03);}else S.wake();return on;},
 /** o: g — balandlik (0–1), f — asosiy chastota, gap — takrorlar orasidagi eng kichik vaqt, s. */
 play(name,o={}){if(!on||!ctx||ctx.state!=='running'||!bank[name])return;const n=ctx.currentTime,gap=o.gap??.045;if(last[name]&&n-last[name]<gap)return;last[name]=n;const g=Math.min(1,Math.max(0,o.g??1));if(g<.02)return;bank[name]({...o,g});},
 /** Har kadrda chaqiriladi; chaqirilmay qolsa ovoz o'zi so'nadi. */
 hum(id,o){if(!on||!ctx||ctx.state!=='running')return;const t=ctx.currentTime;let q=hums.get(id);const [shape,filt,mul]=VOICE[o.type||'tone'];if(!q||q.type!==(o.type||'tone')){if(q)q.kill();const a=ctx.createGain();a.gain.value=0;let s;if(shape==='noise'){s=ctx.createBufferSource();s.buffer=noiseBuf;s.loop=true;}else{s=ctx.createOscillator();s.type=shape;}let f=null;if(filt){f=ctx.createBiquadFilter();f.type=filt;f.Q.value=shape==='noise'?.8:.6;s.connect(f);f.connect(a);}else s.connect(a);a.connect(out);s.start();q={type:o.type||'tone',a,s,f,kill(){a.gain.setTargetAtTime(0,ctx.currentTime,.04);s.stop(ctx.currentTime+.3);hums.delete(id);}};hums.set(id,q);}
  q.t=t;const fr=Math.min(9000,Math.max(18,o.f||200));if(shape!=='noise')q.s.frequency.setTargetAtTime(fr,t,.03);if(q.f)q.f.frequency.setTargetAtTime(Math.min(12000,fr*mul),t,.04);q.a.gain.setTargetAtTime(Math.min(.5,Math.max(0,o.g??.1)),t,.05);},
 /** So'nggi 0,2 s da yangilanmagan davomli ovozlarni o'chiradi. */
 sweep(){if(!ctx)return;const t=ctx.currentTime;for(const q of [...hums.values()])if(t-q.t>.2)q.kill();},
};
if(typeof addEventListener==='function')for(const n of ['pointerdown','keydown'])addEventListener(n,()=>S.wake(),{passive:true,capture:true});
})();
