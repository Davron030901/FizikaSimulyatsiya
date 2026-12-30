// 3D sahnalardagi yozuvlar: har bir mavzu rus va ingliz tilida quriladi, chizilgan va yozilgan hamma matn lug'atdan o'tishi tekshiriladi.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve('apps/web/public/lab3d'),read=f=>readFileSync(resolve(root,f),'utf8');
const scripts=[...read('shell.html').matchAll(/src="([\w-]+)\.js"/g)].map(m=>m[1]).filter(f=>!['catalog','sound','viewer','hands','search','app'].includes(f));
const catalog=JSON.parse(read('catalog.json')),split=s=>s.toLowerCase().replace(/[’']/g,'‘').match(/[a-z‘]{2,}/g)||[];
function world(lang){
 let I;const pen=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:k==='measureText'?s=>{I.tr(s);return {width:String(s).length*8};}:k==='fillText'?s=>{I.tr(s);}:k==='createImageData'||k==='getImageData'?(w,h,a,b)=>({data:new Uint8ClampedArray(4*(b?a*b:w*h)),width:a||w,height:b||h}):typeof k==='string'&&k.startsWith('create')?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>{o[k]=v;return true;}});
 const canvas=()=>{const x=pen();return {width:1,height:1,style:{},getContext:()=>x,addEventListener(){}};};
 const c=vm.createContext({console:{log(){},warn(){},error(){}},Uint8ClampedArray,Float32Array,Uint8Array,Uint16Array,Uint32Array,TextDecoder,AbortController,atob,performance,URL,setTimeout,navigator:{userAgent:''},PhysicsViewer(){},document:{createElement:canvas,createElementNS:canvas,body:{dataset:{}},addEventListener(){}},localStorage:{getItem:()=>null}});c.self=c;
 for(const f of ['vendor/three.min','i18n/'+lang,...scripts])vm.runInContext(read(f+'.js'),c,{filename:f+'.js'});I=c.PhysicsI18n;return c;
}
for(const lang of ['ru','en'])test('Every label, sign, screen and hint inside the 410 scenes is translated: '+lang,()=>{
 const c=world(lang),I=c.PhysicsI18n,dict=c.PHYSICS_LANG.text,to=new Set(Object.values(dict).flatMap(split)),uz=new Set(Object.keys(dict).flatMap(split).filter(w=>!to.has(w))),left=[];let seed=3;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;
 // Birlik va formula belgilari tarjima qilinmaydi (birliklarni i18n.js o'zi almashtiradi).
 const plain=new Set('const max min atm mol mln dptr nkt ohm det div rot lim li na dt da hz khz mwb rad mev gev tev ligo boy'.split(' '));I.missed.clear();
 for(const section of catalog)for(const topic of section.topics.map(I.topic)){const model=c.PhysicsEngine.models[topic.code],params=model.parameters||[topic.sim.paramA,topic.sim.paramB,...model.extra],kit=c.PhysicsScenes.createKit(0x3b82f6,model,params),update=c.PhysicsScenes.builders[model.kind](kit,model);let vt=0;
  for(let k=0;k<12;k++){const p={};for(const q of params){let v=k?q.min+(q.max-q.min)*(k===1?0:k===2?1:rnd()):q.value;if(model.integer.includes(q.key))v=Math.round(v);p[q.key]=v;}
   for(const u of [0,.35,1]){const T=model.duration(p),t=u*T,r=model.evaluate(p,t),f={p,s:r.scene,m:r.metrics,t,T,vt:vt+=.7,live:k%2?{dt:.05,playing:true}:null,ev:x=>model.evaluate(p,x).scene};kit.live=f.live;kit.now=f;update(f);for(const a of kit.autos)a(f);I.tr(r.warning||'');}}
  for(const g of [...kit.grabs,...kit.taps])if(g.say)I.tr(g.say);
  for(const s of I.missed)if(split(s).some(w=>!plain.has(w)&&(/[og]‘/.test(w)||uz.has(w))))left.push(topic.code+' '+s);I.missed.clear();kit.dispose();}
 assert.deepEqual([...new Set(left)],[]);
});
test('Numbers and units follow the language',()=>{
 const worlds={ru:world('ru'),en:world('en')},ru=worlds.ru.PhysicsI18n,en=worlds.en.PhysicsI18n;
 assert.equal(ru.tr('v = 3,5 m/s'),'v = 3,5 м/с');assert.equal(en.tr('v = 3,5 m/s'),'v = 3.5 m/s');
 assert.equal(ru.tr('W = 216 mJ'),'W = 216 мДж');assert.equal(ru.tr('q = CU; W = CU²/2'),'q = CU; W = CU²/2');assert.equal(ru.tr('kPa'),'кПа');
 assert.equal(ru.tr('U, V'),'U, В');assert.equal(ru.tr('R = 8,314 J/(mol·K)'),'R = 8,314 Дж/(моль·К)');assert.equal(ru.tr('N = 6,022·10²³ 1/mol'),'N = 6,022·10²³ 1/моль');assert.equal(ru.tr('F_q = 5 N'),'F_сопр = 5 Н');
 // Yolg'iz harf — kattalik (W — ish, V — hajm) yoki element (W — volfram, Si — kremniy); devordagi Mendeleyev jadvali ham shu yo'ldan chiziladi.
 for(const s of ['mv = (m + M)V; V²/2 = gh','W = CU²/2','Re = 50',...read('worlds.js').match(/const EL='([^']+)'/)[1].split(' ')])for(const I of [ru,en])assert.equal(I.tr(s),s,I.lang+' '+s);
 assert.equal(ru.tr('T = 1 yil'),'T = 1 год');assert.equal(ru.tr('T = 2,5 yil'),'T = 2,5 года');assert.equal(ru.tr('T = 12 yil'),'T = 12 лет');
 assert.equal(ru.unit('J/(mol·K)'),'Дж/(моль·К)');assert.equal(ru.unit('°C'),'°C');assert.equal(ru.tr('To‘xtadi: 25,5 m'),'Остановка: 25,5 м');assert.equal(en.tr('To‘xtadi: 25,5 m'),'Stopped: 25.5 m');
 // Har bir parametr va natijaning birligi: ruschada lotin harfi, inglizchada o'zbekcha qisqartma qolmasin (I₀, M☉, R, c, e — kattalik belgisi).
 const bad={ru:/[A-Za-zΩ]/,en:/o\.k\.|soat|kun|yil|sut|mln|mlrd|marta|ayl|shartli|a\.b\.|a\.m\.b|Mpk|dptr|[А-я‘]/};
 for(const [lang,c] of Object.entries(worlds))for(const topic of catalog.flatMap(s=>s.topics)){const model=c.PhysicsEngine.models[topic.code],params=model.parameters||[topic.sim.paramA,topic.sim.paramB,...model.extra],r=model.evaluate(Object.fromEntries(params.map(p=>[p.key,p.value])),0);
  for(const {unit} of [...params,...r.metrics])if(unit)assert.doesNotMatch(c.PhysicsI18n.unit(unit).replace(/°[CF]|I₀|M☉|^[Rce]$|\/c$/g,''),bad[lang],topic.code+' '+lang+' '+unit);}
 // Doskadagi formulada o'zbekcha qisqartma indeks bo'lib qolmasin: ρ_sh, v_ch, F_ob. Inglizchada tg emas, tan.
 for(const [lang,c] of Object.entries(worlds))for(const code in c.PhysicsEngine.models){const s=c.PhysicsI18n.tr(c.PhysicsEngine.models[code].formula);assert.doesNotMatch(s,/_(sh|ob|ok|kv|ch|kr|bot|yuk|kuch|erish|bug|arqon|um|j|q)(?![A-Za-z])/,code+' '+lang+' '+s);if(lang==='en')assert.doesNotMatch(s,/tg/,code+' '+s);}
});
