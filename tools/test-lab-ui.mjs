// DOM contract tests, not browser rendering tests.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve('apps/web/public/lab3d');
// Sahifadagi sonlar o'zbekcha yoziladi: kasr qismi vergul bilan.
const dec=x=>String(x).replace('.',','),num=x=>Number(x.replace(',','.'));
const catalog=JSON.parse(readFileSync(resolve(root,'catalog.json'),'utf8'));
// Skriptlar ro'yxati shell.html da; 3D ko'rinish (viewer, hands) va tovush brauzersiz ishlamaydi, app.js ularsiz ham ishlashi kerak.
const scripts=[...readFileSync(resolve(root,'shell.html'),'utf8').matchAll(/src="((?:i18n\/)?[\w-]+)\.js"/g)].map(m=>m[1]).filter(f=>!['catalog','viewer','hands','panel','sound'].includes(f)).map(f=>new vm.Script(readFileSync(resolve(root,f+'.js'),'utf8'),{filename:f+'.js'}));
const words=Object.fromEntries(['ru','en'].map(l=>[l,new vm.Script(readFileSync(resolve(root,'i18n/'+l+'.js'),'utf8'),{filename:l+'.js'})]));
function boot(slug,lang,query=''){
 const elements=new Map(),storage=new Map(),downloads=[];
 const canvas=new Proxy({}, {get:()=>()=>{},set:()=>true});
 function el(id){if(elements.has(id))return elements.get(id);const e={id,value:'',hidden:false,disabled:false,checked:true,dataset:{},textContent:'',attrs:{},events:{},options:[],getContext:()=>canvas,addEventListener(n,f){this.events[n]=f;},setAttribute(k,v){this.attrs[k]=v;},focus(){},click(){downloads.push(this.download);},get selectedOptions(){return this.options.filter(o=>o.value===this.value);},set innerHTML(html){this.html=html;this.options=[...html.matchAll(/<option value="([^"]*)"[^>]*>(.*?)<\/option>/g)].map(m=>({value:m[1],textContent:m[2]}));if(this.options.length)this.value=this.options[0].value;},get innerHTML(){return this.html||'';}};elements.set(id,e);return e;}
 el('section-select').innerHTML='<option value="">Barcha bo‘limlar</option>';
 const tabs=['explain','formula','practice'].map(x=>{const e=el('tab-'+x);e.dataset.tab=x;return e;});
 const doc={body:{dataset:{topic:slug}},hidden:false,getElementById:el,querySelectorAll:()=>tabs,createElement:()=>el('download'),addEventListener(){}};
 const context=vm.createContext({document:doc,location:{href:'http://localhost/lab3d/index.html'+query},URL,Blob,Intl,console,setTimeout:()=>0,clearTimeout(){},requestAnimationFrame(){},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},PHYSICS_CATALOG:catalog});
 if(lang)words[lang].runInContext(context);
 for(const src of scripts)src.runInContext(context,{timeout:20000});
 return {el,elements,context,storage,downloads};
}
for(const section of catalog)test(section.titleUz+' UI initialization, controls, graphs, snapshots and export',()=>{
 for(const topic of section.topics){const {el,context,storage,downloads}=boot(topic.slug);assert.equal(el('topic-title').textContent,topic.titleUz);assert.ok(el('metrics').innerHTML.includes('metric'));
 el('favorite').onclick();assert.ok(storage.get('physicslab-favorites-v2').includes(topic.slug));el('complete').onclick();
 el('snapshot').onclick();assert.equal(el('comparison').hidden,false);el('clear-snapshots').onclick();assert.equal(el('comparison').hidden,true);
 const m=context.PhysicsEngine.models[topic.code],params=m.parameters||[topic.sim.paramA,topic.sim.paramB,...m.extra];
 for(const p of params){const top=p.min+Math.floor((p.max-p.min)/p.step+1e-9)*p.step;el('range-'+p.key).events.input({target:{value:String(top)}});assert.equal(el('number-'+p.key).value,dec(p.max),topic.code+' '+p.key+': slider end');}
 el('defaults').onclick();el('timeline').oninput({target:{value:'500'}});el('graph-y').value='0';el('graph-y').onchange();
 el('export').onclick();assert.equal(downloads.at(-1),'physicslab-'+topic.slug+'.csv');el('reset').onclick();
 }
});
// Klaviaturadan yozilganda har bir belgidan keyin input hodisasi keladi: «0», «0.», «0.6», «0.63».
test('Typing a number key by key leaves the field alone and reaches the model',()=>{
 for(const topic of catalog.flatMap(s=>s.topics)){const {el,context}=boot(topic.slug);for(const p of context.PhysicsLab.params){const field=el('number-'+p.key),where=topic.code+' '+p.key,type=text=>{for(let i=1;i<=text.length;i++){field.value=text.slice(0,i);field.events.input({target:field});assert.equal(field.value,text.slice(0,i),where+' while typing '+text);}field.events.change({target:field});};
  const inside=String(+(p.min+Math.max(1,Math.floor((p.max-p.min)/p.step*.63))*p.step).toFixed(6));type(inside);assert.equal(field.value,dec(inside),where);assert.equal(el('range-'+p.key).value,inside,where);
  type(String(p.max+1000));assert.equal(field.value,dec(p.max),where+' above the limit');
  // O'zbekcha yozuv: kasr vergul bilan ajratiladi.
  type(dec(inside));assert.equal(field.value,dec(inside),where+' with a comma');assert.equal(el('range-'+p.key).value,inside,where+' with a comma');
  type('');type('abc');assert.equal(field.value,dec(inside),where+' keeps the last number');
  const press=key=>field.events.keydown({key,target:field,preventDefault(){}});press('ArrowDown');const down=num(field.value);assert.ok(down<Number(inside)&&Number(inside)-down<=p.step*1.5+1e-9,where+' arrow down');press('ArrowUp');assert.ok(Math.abs(num(field.value)-Number(inside))<=p.step/2+1e-9,where+' arrow up');}}
});
test('Two subjects, catalog search, section and favorite filters',()=>{const {el}=boot(''),count=()=>(el('cards').innerHTML.match(/class="topic-card/g)||[]).length,change=(id,v)=>{el(id).value=v;el(id).events[id==='search'?'input':'change']();};
 // Bosh sahifada ikki eshik: «Fizika» va «Matematika».
 assert.equal((el('cards').innerHTML.match(/class="door"/g)||[]).length,2);assert.equal(count(),0);
 const maths=catalog.filter(s=>s.subject==='matematika').reduce((n,s)=>n+s.topics.length,0);
 for(const [fan,n] of [["fizika",283],['matematika',maths]]){const {el:e}=boot('',null,'?fan='+fan);assert.equal((e('cards').innerHTML.match(/class="topic-card/g)||[]).length,n,fan);assert.equal((e('sections').innerHTML.match(/data-section=/g)||[]).length,catalog.filter(s=>(s.subject||'fizika')===fan).length,fan);}
 change('search','xyz-no-match');assert.equal(el('empty').hidden,false);change('search','');change('section-select',catalog[0].slug);assert.equal(count(),catalog[0].topics.length);change('section-select',catalog.at(-1).slug);assert.equal(count(),catalog.at(-1).topics.length);});

// Sekin internetda skriptlar kelguncha sahifaning o'zidagi matn ko'rinib turadi: u app.js yozadigan matnning o'zi bo'lishi kerak.
test('Every topic page shows its own heading, neighbours and buttons before the scripts arrive',()=>{
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 for(const topic of catalog.flatMap(s=>s.topics)){const {el}=boot(topic.slug),page=readFileSync(resolve(root,topic.slug+'.html'),'utf8'),has=text=>assert.ok(page.includes(text),topic.code+': '+text);
  has('<section id="catalog-view" hidden>');has('<section id="detail-view">');has(`<meta name="description" content="${esc(topic.summary)} `);
  for(const [id,tag] of [['breadcrumb','b'],['topic-code','span'],['topic-title','h1'],['topic-summary','p']])has(`id="${id}">${esc(el(id).textContent)}</${tag}>`);
  for(const id of ['previous','next'])has(el(id).hidden?`<a id="${id}" hidden></a>`:`<a id="${id}" href="${el(id).href}" aria-label="${esc(el(id).attrs['aria-label'])}">${el(id).innerHTML}</a>`);
  for(const id of ['favorite','complete','play'])has(` aria-label="${esc(el(id).attrs['aria-label'])}" aria-pressed="false">${el(id).innerHTML}</button>`);}
});

// «Formula» bo'limi: buyruq nomi harf bo'lib chiqib qolmasin, daraja va indekslar o'z joyida bo'lsin.
test('Every LaTeX formula of the topics is drawn without leftovers',()=>{
 const {PhysicsTex:tex}=boot('').context,shown=latex=>tex(latex).replace(/<svg.*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ');let n=0;
 for(const topic of catalog.flatMap(s=>s.topics))for(const {latex} of topic.formulas){const html=tex(latex),where=topic.code+': '+latex;n++;assert.ok(shown(latex).trim(),where);assert.doesNotMatch(html,/<mark>|undefined/,where);assert.doesNotMatch(shown(latex),/[\\{}^_]/,where);
  assert.equal((html.match(/<(span|sub|sup)\b/g)||[]).length,(html.match(/<\/(span|sub|sup)>/g)||[]).length,where+' unclosed tag');}
 assert.ok(n>=295*3,'formulas read: '+n);
 for(const [latex,text] of [['F \\sim \\frac{1}{r^2}','F ~ 1r2'],['\\Gamma = \\frac{f}{d}','Γ = fd'],['\\dot{\\theta}','θ'],['6{,}67\\ \\text{N}\\cdot\\text{m}^2','6,67 N·m2'],['-273{,}15\\,^\\circ\\text{C}','−273,15 °C'],['\\Delta = m\\lambda','Δ = mλ'],['\\Delta T','ΔT'],['0, \\pm 1','0, ±1'],['a \\pm b','a ± b'],['a\' = \\sin \\alpha','a′ = sinα']])assert.equal(shown(latex),text,latex);
 assert.match(tex('^{A}_{Z}X'),/class="nuclide"><sup>A<\/sup><sub>Z<\/sub><\/span>X$/);assert.match(tex('\\sqrt{\\frac{k}{m}}'),/class="root"><svg.*<\/svg><span class="frac"><span>k<\/span><span>m<\/span><\/span><\/span>$/);
 assert.match(tex('\\frac{1}{2} x^{\\notacommand}'),/<mark>\\notacommand<\/mark>/);
});

// Til: rus va ingliz sahifasida o'zbekcha yozuv qolmasligi kerak. Lug'atdagi o'zbekcha so'zlar (tarjimada uchramaydiganlari) sahifa matnidan qidiriladi.
for(const lang of ['ru','en'])test('No Uzbek text is left on the '+lang+' pages',()=>{
 const {context:c0}=boot('',lang),split=s=>s.toLowerCase().match(/[a-z‘]{3,}/g)||[],dict=c0.PHYSICS_LANG.text,to=new Set(split(JSON.stringify(c0.PHYSICS_LANG).replace(/"text":\{.*?\},"sections"/,'')+Object.values(dict).join(' '))),uz=new Set(Object.keys(dict).flatMap(split).filter(w=>!to.has(w)&&!['const','max','min'].includes(w)));
 const clean=(e,where)=>{for(const s of [e.textContent,e.html,...Object.values(e.attrs)])if(typeof s==='string')for(const w of split(s.replace(/<[^>]*?(?:aria-label="([^"]*)")?[^>]*>/g,' $1 ')))assert.ok(!uz.has(w)&&!/[og]‘[a-z]/.test(w),where+' '+e.id+': «'+w+'» — '+s.slice(0,160));};
 for(const topic of [null,...catalog.flatMap(s=>s.topics)]){const {elements,context,el}=boot(topic?topic.slug:'',lang),t=topic&&context.PHYSICS_LANG.topics[topic.code];
  if(topic){assert.equal(el('topic-title').textContent,t.t);assert.ok(el('panel-explain').innerHTML.includes('<h3>'),topic.code+' example heading');for(let i=0;i<3;i++)context.PhysicsLab.game.open(i);}
  for(const e of elements.values())if(!topic||e.id!=='section-select')clean(e,lang+' '+(topic?topic.code:'index'));
  if(topic)for(const i of [0,1]){context.PhysicsLab.game.open(i);const html=el('mission').innerHTML;clean({id:'mission',html,attrs:{}},topic.code);assert.ok(context.PhysicsLab.game.help(context.PhysicsLab.values),topic.code);clean({id:'help',textContent:context.PhysicsLab.game.help(context.PhysicsLab.values),attrs:{}},topic.code);}}
});
test('Search finds topics in three languages, in Uzbek Cyrillic, with typos and by formula',()=>{
 const {context}=boot(''),topics=catalog.flatMap(s=>s.topics.map(t=>({...t,section:s}))),find=context.PhysicsSearch.over(topics,context.PhysicsEngine.models),slugs=q=>find(q).map(t=>t.slug);
 for(const [q,slug,place=1] of [['mayatnik','matematik-mayatnik',3],['маятник','matematik-mayatnik',4],['pendulum','matematik-mayatnik',4],['Кинетическая энергия','kinetik-energiya'],['kinetic energy','kinetik-energiya'],['yorug\'likning sinishi','yoruglikning-sinishi'],['yoruglik sinishi','yoruglikning-sinishi'],['ёруғлик синиши','yoruglikning-sinishi'],['қора туйнук','qora-tuynuk'],['black hole','qora-tuynuk'],['чёрная дыра','qora-tuynuk'],['черная дыра','qora-tuynuk'],['лазер','lazer'],['fotoefekt','fotoeffekt'],['pendulm','matematik-mayatnik',3],['закон ома','om-qonuni'],['Ohm','om-qonuni'],['13.9','yarim-yemirilish-davri'],['линзы','linzalar',2]]){const found=slugs(q),i=found.indexOf(slug);assert.ok(i>=0&&i<place,q+' → '+found.slice(0,4));}
 for(const t of topics)for(const q of [t.titleUz,t.titleEn,context.PHYSICS_SEARCH.topics[t.code][0]]){const first=slugs(q).slice(0,3);assert.ok(first.includes(t.slug),t.code+' '+q+' → '+first);}
 for(const q of ['xyz-no-match','qwertyuiop','щщщщ'])assert.equal(slugs(q).length,0,q);
 assert.equal(slugs('').length,topics.length);
});
