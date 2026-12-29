import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../apps/web/public/lab3d');
const require=createRequire(import.meta.url);
// Skriptlar ro'yxati shell.html da: brauzerga bog'liq qismlardan tashqari hammasi Node'da ham ishlaydi.
const scripts=[...readFileSync(resolve(root,'shell.html'),'utf8').matchAll(/src="([\w-]+)\.js"/g)].map(m=>m[1]).filter(f=>!['catalog','sound','viewer','hands','search','app'].includes(f));
vm.runInThisContext(readFileSync(resolve(root,'vendor/three.min.js'),'utf8'));
for(const file of scripts)require(resolve(root,file+'.js'));
const {models,collision,damped,kepler}=globalThis.PhysicsEngine;
const catalog=JSON.parse(readFileSync(resolve(root,'catalog.json'),'utf8'));
const topics=catalog.flatMap(s=>s.topics);
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
function parameters(topic){const m=models[topic.code];return m.parameters||[topic.sim.paramA,topic.sim.paramB,...m.extra];}
function defaults(code){const t=topics.find(t=>t.code===code);return Object.fromEntries(parameters(t).map(p=>[p.key,p.value]));}
function calc(code,p,t=0){return models[code].evaluate({...defaults(code),...p},t);}
function finiteTree(value,path){if(typeof value==='number')assert.ok(Number.isFinite(value),path);else if(value&&typeof value==='object')for(const [k,v] of Object.entries(value))finiteTree(v,path+'.'+k);}
// 3D sahnadagi har bir obyekt o'rni, o'lchami va geometriyasi chekli son bo'lishi shart (WebGL'siz tekshiriladi).
function finiteScene(root,where){root.updateMatrixWorld(true);root.traverse(o=>{for(const x of o.matrixWorld.elements)assert.ok(Number.isFinite(x),where+' matrix '+o.type);if(!o.visible)return;const list=[o.geometry&&o.geometry.attributes.position,o.isInstancedMesh&&o.instanceMatrix].filter(Boolean);for(const a of list){const r=a.usage===35048||o.isInstancedMesh?a.array:[];const n=a===o.instanceMatrix?o.count*16:Math.min(r.length,(Number.isFinite(o.geometry.drawRange.count)?o.geometry.drawRange.count:Infinity)*3);for(let i=0;i<n;i++)assert.ok(Number.isFinite(r[i]),where+' vertex '+o.type);}});}
test('20 sections, 410 unique topics, exact model and scene coverage',()=>{
 assert.equal(catalog.length,20);assert.equal(topics.length,410);assert.equal(new Set(topics.map(t=>t.slug)).size,410);
 assert.deepEqual(Object.keys(models).sort(),topics.map(t=>t.code).sort());
 for(const t of topics){assert.ok(PhysicsScenes.kinds.has(models[t.code].kind),t.code);assert.ok(existsSync(resolve(root,t.slug+'.html')),t.slug);assert.match(readFileSync(resolve(root,t.slug+'.html'),'utf8'),new RegExp('data-topic="'+t.slug+'"'));}
});
for(const section of catalog)test(section.code+' '+section.titleUz+': all parameter corners and times yield finite models and 3D scenes',()=>{
 for(const topic of section.topics){const model=models[topic.code],params=parameters(topic),base=defaults(topic.code);assert.equal(new Set(params.map(p=>p.key)).size,params.length,'duplicate parameters '+topic.code);
  const scene=PhysicsScenes.create(model,0x3b82f6,params);const cases=[base];for(let mask=0;mask<2**params.length;mask++)cases.push(Object.fromEntries(params.map((p,i)=>[p.key,mask&(1<<i)?p.max:p.min])));
  for(const p of cases){const end=model.duration(p);assert.ok(Number.isFinite(end)&&end>0,topic.code+' duration');for(const time of [0,end*.25,end*.5,end]){const result=model.evaluate(p,time);assert.ok(result.metrics.length,topic.code);finiteTree(result,topic.code);scene.update(p,result,time,time/end*10);finiteScene(scene.root,topic.code+' '+JSON.stringify(p)+' t='+time);}}
  scene.dispose();}
});
test('Every parameter sweep used by graphs is defined; no NaN/Infinity',()=>{
 for(const topic of topics){const model=models[topic.code],base=defaults(topic.code);for(const p of parameters(topic))for(let i=0;i<=40;i++){let value=p.min+(p.max-p.min)*i/40;if(model.integer.includes(p.key))value=Math.round(value);const input={...base,[p.key]:value};const result=model.evaluate(input,model.duration(input)/2);finiteTree(result,topic.code+' '+p.key);}}
});
test('Opening values lie inside each formula’s range: no topic starts with a warning',()=>{
 for(const topic of topics){const model=models[topic.code],p=defaults(topic.code),end=model.duration(p);for(const time of [0,end/2,end])assert.equal(model.evaluate(p,time).warning||'','',topic.code);}
});
test('Momentum: recoiling carts sum to exactly zero, and the 3D label carries the sign of the velocity',()=>{
 for(const m1 of [.5,1.3,7.7,20])for(const m2 of [.5,2.9,20])for(const E0 of [1,37,200])assert.equal(calc('4.3',{m1,m2,E0},2).metrics[2].value,0);
 const p={m:.1,v:-30},scene=PhysicsScenes.create(models['4.1'],0x3b82f6,parameters(topics.find(t=>t.code==='4.1'))),labels=[];scene.update(p,models['4.1'].evaluate(p,1),1,0);scene.root.traverse(o=>{if(o.userData.txt)labels.push(o.userData.txt);});scene.dispose();
 near(calc('4.1',p,1).metrics[0].value,-3);assert.ok(labels.includes('p = −3 kg·m/s'),labels.join(' | '));
});
test('Projectile landing, complementary ranges, free-fall energy',()=>{
 const a=calc('1.5',{v0:20,theta:30}),b=calc('1.5',{v0:20,theta:60});near(a.scene.range,b.scene.range);
 near(calc('1.5',{v0:20,theta:30},a.scene.flight).scene.y,0);
 for(const t of [0,.2,.5,1]){const r=calc('3.5',{h:10,m:5},t);near(r.scene.kinetic+r.scene.potential,490);}
});
test('Collision momentum and restitution hold for all masses and e; energy never grows',()=>{
 for(const m1 of [.5,3,20])for(const m2 of [.5,8,20])for(const e of [0,.25,.75,1]){const r=collision(m1,m2,8,-2,e);near(m1*r.v1+m2*r.v2,r.p);near(r.v2-r.v1,e*10);assert.ok(r.after<=r.before+1e-9);if(e===1)near(r.after,r.before);if(e===0)near(r.v1,r.v2);}
});
test('Damped motion initial conditions and critical/overdamped limits',()=>{
 for(const [g,w] of [[.3,5],[1,1],[3,.5],[0,5]]){near(damped(g,w,0),1);near((damped(g,w,1e-6)-1)/1e-6,0,1e-4);assert.ok(Math.abs(damped(g,w,3))<=1);}
 near(damped(1,1,1),2/Math.E);
});
test('Kepler solutions lie on ellipse and obey equation',()=>{
 for(const e of [0,.2,.9,.95])for(let mean=0;mean<6.2;mean+=.1){const q=kepler(2,e,mean);near(q.E-e*Math.sin(q.E),mean);near((q.x+2*e)**2/4+q.y*q.y/(4*(1-e*e)),1);}
 near(calc('7.8',{a:4,M:1}).metrics[0].value,8);
});
test('Hydraulics, energy, and circuit reference values',()=>{
 near(calc('9.3',{F1:100,ratio:20}).metrics[0].value,2000);
 near(calc('9.2',{rho:1000,h:10}).metrics[0].value,98000);
 near(calc('10.2',{T:600,V:22}).metrics[0].value/calc('10.2',{T:300,V:22}).metrics[0].value,2);
 near(calc('10.6',{Q:1000,dV:2}).metrics[1].value,800);
 near(calc('11.6',{U:12,R:30}).metrics[0].value,.4);
 near(calc('11.7',{R1:20,R2:30}).metrics[1].value,12);
});
test('Optical singularities and quantum thresholds are explicit',()=>{
 near(calc('12.3',{alpha:40,n:1}).metrics[0].value,40);
 assert.equal(calc('12.4',{alpha:60,n:1.5}).scene.tir,true);
 assert.equal(calc('12.6',{d:10,F:10}).scene.image,null);
 assert.ok(calc('12.6',{d:5,F:10}).scene.image<0);
 near(calc('12.10',{phi:90,I0:50}).metrics[0].value,0);
 assert.equal(calc('13.2',{lambda:800,A:6}).scene.emit,false);
 assert.equal(calc('13.2',{lambda:100,A:1}).scene.emit,true);
 assert.ok(calc('13.4',{n:3,m:3}).warning);
 near(calc('13.9',{T:5730,t:5730},5730).scene.fraction,.5);
});
test('Invalid physical combinations are identified',()=>{
 assert.ok(calc('10.9',{Q1:100,Q2:9000}).warning);
 assert.ok(calc('10.10',{T1:300,T2:600}).warning);
 assert.ok(calc('6.2',{I:.05,d:2,mass:50}).warning);
 assert.ok(calc('9.11',{eta:.001,r:20}).warning);
});
test('New mechanics and wave models match reference values',()=>{
 near(calc('1.9',{h:4.9,g:9.8}).metrics[0].value,1);near(calc('1.10',{v0:9.8,h0:0}).metrics[0].value,4.9);
 near(calc('2.11',{m1:2,m2:3}).metrics[0].value,1.96);near(calc('2.11',{m1:2,m2:3}).metrics[1].value,23.52);
 near(calc('4.8',{u:3000,k:Math.E},60).metrics[1].value,3000);assert.ok(Math.abs(calc('2.9',{m:80,S:.5},30).metrics[1].value-51.12)<.1);
 near(calc('5.8',{theta:30,beta:.5}).metrics[0].value,9.8/3);assert.ok(Math.abs(calc('6.15',{T:20}).metrics[1].value-343.2)<.2);
 near(calc('6.17',{v:34.3,f0:900}).metrics[0].value,1000);near(calc('6.18',{v:1000,T:0}).metrics[1].value,Math.asin(331.3/1000)*180/Math.PI);
 // Yer → Mars uchishi ≈ 259 kun, Δv ≈ 5.6 km/s.
 const h=calc('7.13',{r1:1,r2:1.524}).metrics;assert.ok(Math.abs(h[0].value-259)<1&&Math.abs(h[3].value-5.59)<.05);
 // «Sakkizlik» orbita 6.3259 davrdan keyin boshlang'ich holatga qaytadi.
 const a=calc('7.14',{},0).scene.pos,b=calc('7.14',{},6.3259).scene.pos;a.forEach((p,i)=>p.forEach((x,j)=>assert.ok(Math.abs(x-b[i][j])<.01)));
});
test('Heat and circuit models match reference values',()=>{
 near(calc('10.14',{D:.2,L:40},0).scene.part,0);assert.ok(calc('10.14',{D:.2,L:40},1e6).scene.part>.499);
 assert.ok(Math.abs(calc('10.15',{T:300,M:28}).metrics[0].value-422.1)<.2);near(calc('10.16',{x:.5,gamma:1.4},4).metrics[0].value,300*2**.4);
 const k=calc('11.14',{e1:12,e2:6,R3:10}).metrics;near(k[0].value+k[1].value,k[2].value);near(12,k[0].value*2+k[2].value*10);
 near(calc('11.15',{R:10,C:100},1).metrics[1].value,10*(1-1/Math.E));near(calc('11.16',{Um:400}).metrics[0].value,400/Math.SQRT2);
 const f0=calc('11.17',{}).metrics[3].value;near(calc('11.17',{f:f0,R:50}).metrics[1].value,50);near(calc('11.18',{U1:220,n1:1000,n2:250}).metrics[0].value,55);
 assert.ok(Math.abs(calc('11.22',{I:2,t:30},30).metrics[0].value-1.1855)<1e-3);
});
test('Optics, quantum and relativity models match reference values',()=>{
 near(calc('12.11',{d:30,R:20,type:1}).metrics[0].value,15);assert.equal(calc('12.11',{d:10,R:20,type:1}).metrics[0].value,null);assert.ok(calc('12.11',{d:30,R:20,type:-1}).metrics[0].value<0);
 near(calc('12.12',{E:-3,P:-3}).metrics[0].value,0);near(calc('12.15',{R:5,lambda:500}).metrics[0].value,Math.sqrt(2.5e-6)*1000);
 assert.ok(Math.abs(calc('13.11',{T:5800}).metrics[0].value-499.6)<.1);near(calc('13.12',{lambda:10,theta:180}).metrics[1].value,4.85262);
 // Tunnel: aniq formula T = 1/(1 + U²sh²(κa)/(4E(U − E))), to'lqin funksiyasi to'siq chegaralarida uzluksiz.
 const q=26.24684,ka=Math.sqrt(q*2)*.2,t=calc('13.13',{E:3,U:5,a:.2});near(t.scene.T,1/(1+25*Math.sinh(ka)**2/(4*3*2)),1e-7);
 for(const [E,U] of [[3,5],[5,5],[8,5]]){const s=calc('13.13',{E,U,a:.2}).scene;for(const x of [0,.2]){const l=s.psi(x-1e-9),r=s.psi(x+1e-9);near(l[0],r[0],1e-6);near(l[1],r[1],1e-6);}}
 near(calc('13.15',{E:5,Z:79,b:0}).metrics[1].value,180);near(calc('14.1',{b:.6,t0:4}).metrics[0].value,5);near(calc('14.2',{b:.8,L0:100}).metrics[0].value,60);
 assert.ok(Math.abs(calc('14.4',{M:1,x:4}).metrics[0].value-2.953)<.001);near(calc('14.4',{x:4}).metrics[1].value,Math.sqrt(.75));near(calc('14.5',{d:100,H:70}).metrics[0].value,7000);
});
// O'yin qismi: sahnadagi qo'l dastalari, topshiriqlar va savollar.
test('Every parameter can be changed by hand inside its 3D scene',()=>{
 for(const topic of topics){const params=parameters(topic),scene=PhysicsScenes.create(models[topic.code],0x3b82f6,params),{grabs,taps}=scene.kit,keys=new Set(params.map(p=>p.key));
  const acts=[...taps,...grabs.map(g=>({act:g.tap}))],byHand=new Set([...grabs.flatMap(g=>g.keys),...taps.flatMap(t=>t.sets||[]),...acts.flatMap(t=>t.act&&typeof t.act==='object'?Object.keys(t.act):[])]);
  for(const p of params)assert.ok(byHand.has(p.key),topic.code+': nothing in the scene changes '+p.key);
  for(const g of grabs){assert.ok(g.say,topic.code+': handle '+g.keys+' has no description');for(const k of g.keys)assert.ok(k==='@t'||keys.has(k),topic.code+': unknown parameter '+k);}
  scene.dispose();}
});
// Sahifadagi kabi jonli kadrlar: ijro, jismni qo'lda surish, aylantirish, bosish. Yo'q maydon o'qilsa (nomi xato yozilgan bo'lsa), test shuni ushlaydi.
test('Live frames, held handles and taps work in every scene and read only fields that exist',()=>{
 for(const topic of topics){const model=models[topic.code],params=parameters(topic),base=defaults(topic.code),kit=PhysicsScenes.createKit(0x3b82f6,model,params);let vt=0;
  const known=(o,name)=>new Proxy(o,{get(q,k){if(typeof k==='string'&&k[0]!=='_'&&k!=='toJSON')assert.ok(k in q,topic.code+': '+name+'.'+k+' does not exist');return q[k];}}),update=PhysicsScenes.builders[model.kind](known(kit,'k'),model);
  const frame=(p,u,playing,where)=>{const T=model.duration(p),t=u*T,r=model.evaluate(p,t),f={p,s:r.scene,m:r.metrics,t,T,vt:vt+=.05,live:{dt:.05,playing},ev:x=>model.evaluate(p,x).scene};kit.live=f.live;kit.now=f;update({...f,p:known(p,'f.p'),s:known(r.scene,'f.s')});for(const a of kit.autos)a(f);kit.live=null;finiteScene(kit.root,topic.code+' '+where);};
  for(let i=0;i<=8;i++)frame(base,i/8,true,'playing');
  for(const g of kit.grabs){const span=typeof g.span==='function'?g.span(base):g.span;assert.ok(span===undefined||span>0,topic.code+': span of '+g.keys);kit.held=known({moved:true,...g},'k.held');
   for(const u of [0,.15,.7]){const p={...base};for(const k of g.keys)if(k!=='@t'){const q=params.find(q=>q.key===k),v=q.min+(q.max-q.min)*u;p[k]=model.integer.includes(k)?Math.round(v):v;}frame(p,g.keys.includes('@t')?u:0,false,'held '+g.keys);if(typeof g.at==='function')for(const x of g.at())assert.ok(Number.isFinite(x),topic.code+': place of '+g.keys);}
   if(g.whirl){kit.twist={id:g.whirl.id||'a',v:0};for(let i=0;i<4;i++){kit.twist.v+=.4;frame(base,.2,false,'whirled '+g.keys);}kit.twist=null;}
   kit.held=null;frame(base,.2,true,'released '+g.keys);}
  for(const {act} of [...kit.taps,...kit.grabs.map(g=>({act:g.tap}))]){if(typeof act==='string'){assert.ok(['play','reset'].includes(act),topic.code+': '+act);continue;}const put=typeof act==='function'?act({...base},{t:0,T:model.duration(base),playing:false}):act;for(const [k,v] of Object.entries(put||{})){const q=params.find(q=>q.key===k);assert.ok(q&&v>=q.min-1e-9&&v<=q.max+1e-9,topic.code+': tap sets '+k+' = '+v);}}
  kit.dispose();}
});
/** Topshiriqning biror yechimini slayder qadamlarida qidiradi: avval shartda aytilgan parametrlar, keyin qolganlari navbat bilan. */
function solve(topic,rules){
 const model=models[topic.code],params=parameters(topic),base=defaults(topic.code);let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;
 const snap=(q,v)=>{v=q.max-v<q.step/2?q.max:Math.min(q.max,Math.max(q.min,q.min+Math.round((v-q.min)/q.step)*q.step));return +v.toFixed(9);};
 const states=p=>{const T=model.duration(p);return (model.once?[T]:model.dynamic?[0,T*.25,T*.5,T*.75,T*.99]:[0]).map(t=>model.evaluate(p,t).metrics.map(m=>m.value));};
 const done=p=>states(p).some(m=>PhysicsGame.passes(rules,m,p)),own=rules.filter(r=>r.metric===null),rest=rules.filter(r=>r.metric!==null);
 if(done(base))return {atStart:true};
 const fits=(q,v)=>PhysicsGame.passes(own.filter(r=>r.name===q.key),[],{[q.key]:v});
 const grid=params.map(q=>{const list=new Set();for(let i=0;i<=60;i++){list.add(snap(q,q.min+(q.max-q.min)*i/60));if(q.min>0)list.add(snap(q,q.min*(q.max/q.min)**(i/60)));}for(const r of own)if(r.name===q.key)for(let i=-3;i<=3;i++)list.add(snap(q,r.x+i*q.step));return [...list].filter(v=>fits(q,v));});
 const miss=p=>Math.min(...states(p).map(m=>rest.reduce((n,r)=>{const v=m[r.metric];if(v===null||!Number.isFinite(v))return n+9;const d=r.op==='~'?Math.max(0,Math.abs(v-r.x)-r.tol):r.op==='='?Math.abs(v-r.x):r.op==='>'?Math.max(0,r.x-v):Math.max(0,v-r.x),size=Math.abs(r.x)||1;return n+d/(d+size)+(PhysicsGame.passes([r],m,p)?0:1e-6);},0)));
 for(let k=0;k<60;k++){const p=Object.fromEntries(params.map((q,i)=>[q.key,k<2&&fits(q,base[q.key])?base[q.key]:grid[i][Math.floor(rnd()*grid[i].length)]]));let best=miss(p);
  for(let round=0,moved=true;round<40&&moved&&best>0;round++){moved=false;
   for(let i=0;i<params.length&&best>0;i++){const q=params[i],near=[];for(let j=-12;j<=12;j++)near.push(snap(q,p[q.key]+j*q.step));for(const v of [...grid[i],...near.filter(v=>fits(q,v))]){if(best<=0)break;const n=miss({...p,[q.key]:v});if(n<best-1e-12){best=n;p[q.key]=v;moved=true;}}}
   // Bir xil birlikdagi ikki kattalik birga o'zgaradi (masalan, ikkala yuk teng).
   for(let i=0;i<params.length&&best>0;i++)for(let j=i+1;j<params.length;j++)if(params[i].unit===params[j].unit)for(const v of grid[i]){if(best<=0||!fits(params[j],v)||v<params[j].min||v>params[j].max)continue;const o={...p,[params[i].key]:v,[params[j].key]:snap(params[j],v)},n=miss(o);if(n<best-1e-12){best=n;Object.assign(p,o);moved=true;}}}
  if(best<=0&&done(p))return {p};}
 return {};
}
test('Every topic has two missions that are not solved at the start and can be solved with the sliders',()=>{
 for(const topic of topics){const params=parameters(topic),plan=PhysicsGame.plan(topic,models[topic.code],params),keys=params.map(p=>p.key),count=models[topic.code].evaluate(defaults(topic.code),0).metrics.length;assert.equal(plan.tasks.length,3,topic.code);assert.ok(plan.go,topic.code);
  plan.tasks.slice(0,2).forEach((task,i)=>{const where=topic.code+' mission '+(i+1)+': '+task.text;assert.match(task.text,/\*[^*]+\*/,where+' has nothing in bold');for(const r of task.rules)assert.ok(r.metric===null?keys.includes(r.name):r.metric<count,where+' unknown '+r.name);const found=solve(topic,task.rules);assert.ok(!found.atStart,where+' is already solved');assert.ok(found.p,where+' cannot be solved');});}
});
test('Every topic asks its own question with three different answers, the right one first in the source',()=>{
 const seen=new Set();for(const topic of topics){const q=PhysicsGame.plan(topic,models[topic.code],parameters(topic)).tasks[2].quiz;assert.ok(globalThis.PHYSICS_PLAY[topic.code].quiz,topic.code+' has no question');assert.equal(new Set(q.options).size,3,topic.code);assert.equal(q.right,0);assert.ok(!seen.has(q.text),topic.code+' repeats a question');seen.add(q.text);assert.ok(q.text.endsWith('?'),topic.code);}
});
// O'yinning o'zi: qiymat to'g'ri bo'lib, qo'l qo'yib yuborilgach yulduz beriladi va saqlanadi.
test('Playing a topic: missions are won with the real model output, the question closes it, stars are saved',()=>{
 const store=new Map();globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
 for(const topic of topics){const model=models[topic.code],params=parameters(topic),won=[];let view=null,missed=0;const game=PhysicsGame.start(topic,model,params,{draw:q=>{view=q;},won:(i,n)=>won.push([i,n]),miss:()=>missed++});game.view();
  for(const [i,task] of game.plan.tasks.slice(0,2).entries()){const {p}=solve(topic,task.rules),T=model.duration(p),times=model.once?[T]:model.dynamic?[0,.25,.5,.75,.99].map(u=>u*T):[0];assert.equal(game.current,i,topic.code);assert.equal(view.text,task.text);
   const run=held=>{for(const t of times)for(let k=0;k<12;k++)game.step(.1,p,model.evaluate(p,t).metrics,t,T,held);};run(true);assert.equal(won.length,i,topic.code+' won while still holding the object');
   if(model.once){for(let k=0;k<12;k++)game.step(.1,p,model.evaluate(p,T*.5).metrics,T*.5,T,false);assert.equal(won.length,i,topic.code+' won before the run ended');}
   run(false);assert.deepEqual(won.at(-1),[i,i+1],topic.code+' mission '+(i+1)+' is not won');for(let k=0;k<25;k++)game.step(.1,p,model.evaluate(p,0).metrics,0,T,true);}
  assert.equal(view.options.length,3,topic.code);game.answer(1);assert.equal(missed,1);assert.equal(view.wrong,true);game.answer(0);assert.deepEqual(won.at(-1),[2,3]);assert.equal(PhysicsGame.stars(topic.slug),7);}
 assert.equal(PhysicsGame.total(),410*3);assert.equal(PhysicsGame.level(PhysicsGame.total()).name,'Akademik');delete globalThis.localStorage;
});
test('Mission rules: tolerance, comparison and parameter names',()=>{
 const {rule,passes}=PhysicsGame,ok=(text,m,p={})=>passes(rule(text),m,p);
 assert.ok(ok('0~60±2',[61.9]));assert.ok(!ok('0~60±2',[62.1]));assert.ok(ok('0~-2.25e-5±1e-6',[-2.2e-5]));assert.ok(ok('0>5 & theta<45',[6],{theta:44}));assert.ok(!ok('0>5 & theta<45',[6],{theta:45}));assert.ok(ok('T=300',[],{T:300}));assert.ok(!ok('0>5',[null]));assert.throws(()=>rule('0 ga teng'));
});
test('Every topic has its picture on the catalog card',()=>{
 const files=readdirSync(resolve(root,'thumbs')).sort(),names=topics.map(t=>t.slug+'.webp').sort();
 assert.deepEqual(files,names,'node tools/make-thumbs.mjs');
 for(const f of files){const b=readFileSync(resolve(root,'thumbs',f));assert.equal(b.toString('latin1',0,4)+b.toString('latin1',8,12),'RIFFWEBP',f);assert.ok(b.length>1500&&b.length<60000,f+': '+b.length+' B');}
});
test('Every local script and stylesheet reference resolves',()=>{
 const html=readFileSync(resolve(root,'index.html'),'utf8');for(const match of html.matchAll(/(?:src|href)="([^"#?']+\.(?:js|css))"/g))assert.ok(existsSync(resolve(root,match[1])),match[1]);
});
