import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {compile} from './i18n/compile.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const dir=resolve(root,'apps/api/prisma/data');
const out=resolve(root,'apps/web/public/lab3d');
mkdirSync(out,{recursive:true});
export const sections=readdirSync(dir).filter(n=>/^\d\d-.*\.ts$/.test(n)).sort().map(file=>{
 const source=stripTypeScriptTypes(readFileSync(resolve(dir,file),'utf8')).replace(/export const (\w+)/,'const $1');
 const name=source.match(/const (\w+)\s*=\s*\{/)[1];
 return vm.runInNewContext(source+';'+name,{}, {timeout:1000});
});
writeFileSync(resolve(out,'catalog.js'),'globalThis.PHYSICS_CATALOG = '+JSON.stringify(sections,null,2)+';\n');
writeFileSync(resolve(out,'catalog.json'),JSON.stringify(sections,null,2));
console.log(sections.map(s=>s.code+' '+s.titleUz+': '+s.topics.length).join('\n'));
console.log('TOTAL',sections.reduce((n,s)=>n+s.topics.length,0));
if(process.argv.includes('--list'))for(const s of sections)for(const t of s.topics)console.log(t.code+' '+t.slug+' '+JSON.stringify([t.sim.paramA,t.sim.paramB]));
const require=createRequire(import.meta.url);
// Fayllar ro'yxati bitta joyda: shell.html. Brauzerga bog'liq qismlar Node'da kerak emas.
const scripts=[...readFileSync(resolve(out,'shell.html'),'utf8').matchAll(/src="([\w-]+)\.js"/g)].map(m=>m[1]).filter(f=>!['catalog','sound','viewer','hands','search','app'].includes(f));
for(const file of scripts)require(resolve(out,file+'.js'));
const topics=sections.flatMap(s=>s.topics.map(t=>({...t,sectionSlug:s.slug,sectionTitle:s.titleUz,math:s.subject==='matematika'})));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shell=readFileSync(resolve(out,'shell.html'),'utf8').replaceAll('{{sections}}',sections.length).replaceAll('{{topics}}',topics.length);
// Every topic page carries its own heading and neighbours, so a slow connection does not show the catalog until app.js arrives. app.js writes the same text again.
function put(html,from,to){if(!html.includes(from))throw Error('Not found in shell.html: '+from);return html.replace(from,()=>to);}
function neighbour(id,t){
 if(!t)return '<a id="'+id+'" hidden></a>';
 const name='<span>'+escape(t.code)+'<span class="long"> '+escape(t.titleUz)+'</span></span>',next=id==='next';
 return '<a id="'+id+'" href="'+encodeURIComponent(t.slug)+'.html" aria-label="'+(next?'Keyingi':'Oldingi')+' mavzu: '+escape(t.code+' '+t.titleUz)+'">'+(next?name+'→':'←'+name)+'</a>';
}
/** Mavzu sahifasi faqat o'z fanining sahnalarini yuklaydi: telefonda tezroq ochiladi. */
const light=(html,t)=>html.replace(t.math?/<script defer src="scenes-(?!math)[\w-]+\.js"><\/script>/g:/<script defer src="(?:scenes-)?math(?!-core)[\w-]*\.js"><\/script>/g,'');
const verb=t=>(globalThis.PHYSICS_PLAY[t.code]||{}).go||'Boshlash';
topics.forEach((t,i)=>{
 const model=globalThis.PhysicsEngine.models[t.code];
 if(!model||!globalThis.PhysicsScenes.kinds.has(model.kind))throw Error('Missing implementation: '+t.code);
 const html=[
  ['data-topic=""','data-topic="'+escape(t.slug)+'"'],
  ['<title>PhysicsLab — '+topics.length+' interaktiv tajriba</title>','<title>'+escape(t.code+' '+t.titleUz)+' — PhysicsLab</title>'],
  [sections.length+' bo‘lim, '+topics.length+' mavzu: o‘zbekcha 3D interaktiv fizika va matematika laboratoriyasi. Modellar, grafiklar va boshqariladigan tajribalar.',escape(t.summary)+' O‘zbekcha 3D interaktiv tajriba: parametrlar, grafik, formula va tushuntirish.'],
  ['<section id="catalog-view">','<section id="catalog-view" hidden>'],
  ['<section id="detail-view" hidden>','<section id="detail-view">'],
  ['<b id="breadcrumb">Barcha tajribalar</b>','<b id="breadcrumb">'+escape(t.titleUz)+'</b>'],
  ['<a id="previous" hidden></a>',neighbour('previous',topics[i-1])],
  ['<a id="next" hidden></a>',neighbour('next',topics[i+1])],
  ['id="topic-code"></span>','id="topic-code">'+escape(t.code+' / '+t.sectionTitle)+'</span>'],
  ['<h1 id="topic-title"></h1>','<h1 id="topic-title">'+escape(t.titleUz)+'</h1>'],
  ['<p id="topic-summary"></p>','<p id="topic-summary">'+escape(t.summary)+'</p>'],
  ['aria-label="Boshlash" aria-pressed="false">','aria-label="'+escape(verb(t))+'" aria-pressed="false">'],
  ['<span class="txt">Boshlash</span>','<span class="txt">'+escape(verb(t))+'</span>'],
 ].reduce((page,[from,to])=>put(page,from,to),light(shell,t));
 writeFileSync(resolve(out,t.slug+'.html'),html);
});
writeFileSync(resolve(out,'index.html'),shell);
// Rus va ingliz lug'atlari, uch tilli qidiruv ro'yxati.
const {search,...languages}=compile(sections);mkdirSync(resolve(out,'i18n'),{recursive:true});
const note='/* tools/build-labs.mjs yaratadi. Manba: tools/i18n */\n';
for(const [lang,data] of Object.entries(languages))writeFileSync(resolve(out,'i18n',lang+'.js'),note+'globalThis.PHYSICS_LANG='+JSON.stringify(data)+';\n');
writeFileSync(resolve(out,'i18n/search.js'),note+'globalThis.PHYSICS_SEARCH='+JSON.stringify(search)+';\n');
writeFileSync(resolve(root,'apps/web/src/lib/lab-index.json'),JSON.stringify(topics.map(t=>({slug:t.slug,title:t.titleUz,section:t.sectionSlug})),null,2));
writeFileSync(resolve(out,'coverage.json'),JSON.stringify(sections.map(s=>({section:s.titleUz,code:s.code,topics:s.topics.map(t=>({code:t.code,slug:t.slug,title:t.titleUz,scene:globalThis.PhysicsEngine.models[t.code].kind,formula:globalThis.PhysicsEngine.models[t.code].formula}))})),null,2));
console.log('Generated '+topics.length+' standalone topic pages and index.html');

