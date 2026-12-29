// Tarjima manbalarini o'qiydi va tekshiradi: har bir matnning ruscha va inglizcha juftligi bo'lishi shart.
import {readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),read=f=>readFileSync(resolve(here,f),'utf8').replace(/\r/g,''),rows=(f,n)=>read(f).split('\n').filter(Boolean).map(l=>{const q=l.split('¦');if(q.length!==n)throw Error(f+': '+n+' ustun kerak: '+l);return q;});
export const LANGS=['ru','en'];
const EXAMPLE={ru:'### Пример из жизни',en:'### Real-life example'},words=s=>s.split(',').map(x=>x.trim()).filter(Boolean),holes=s=>(s.match(/\{\}/g)||[]).length;
/** sections — build-labs.mjs dagi katalog. Natija: {ru:{lang,text,sections,topics,play}, en:{…}, search:{code:[ru nomi, ru so'zlari, en nomi, en so'zlari]}}. */
export function compile(sections){
 const out=Object.fromEntries(LANGS.map(lang=>[lang,{lang,text:{},sections:{},topics:{},play:{}}])),search={topics:{},sections:{}};
 for(const f of ['ui.txt','phrases.txt'])for(const [uz,...to] of rows(f,3))to.forEach((s,i)=>{const T=out[LANGS[i]].text;if(!s.trim()||holes(s)!==holes(uz))throw Error(f+': '+LANGS[i]+': '+uz);if(uz in T&&T[uz]!==s)throw Error(f+': ikki xil tarjima: '+uz+' → '+T[uz]+' / '+s);T[uz]=s;});
 for(const [code,...q] of rows('missions.txt',5)){out.ru.play[code]=q.slice(0,2);out.en.play[code]=q.slice(2);}
 for(const [code,...q] of rows('quiz.txt',9)){out.ru.play[code].push(...q.slice(0,4));out.en.play[code].push(...q.slice(4));}
 const topics=new Map(sections.flatMap(s=>s.topics.map(t=>[t.code,t]))),theory={};
 for(const s of sections)for(const lang of LANGS)for(const part of read('theory/'+s.code+'.'+lang+'.md').split(/^# /m).slice(1)){const i=part.indexOf('\n');theory[lang+part.slice(0,i).trim()]=part.slice(i+1).trim().replace(/^###$/m,EXAMPLE[lang]);}
 const index=Object.fromEntries(rows('latex.txt',3).map(([uz,...to])=>[uz,to])),exact=Object.keys(index).filter(k=>k.includes('_')),latex=(s,i)=>exact.reduce((q,k)=>q.replaceAll(k,index[k][i]),s).replace(/_\{([A-Za-z]{2,})\}/g,(m,w)=>w in index?'_{\\text{'+index[w][i]+'}}':m);
 const blocks=read('topics.txt').split(/^@/m).slice(1);
 for(const b of blocks){
  if(b[0]==='@'){const [code,ru,aboutRu,aboutEn]=b.slice(1).trim().split('¦'),s=sections.find(x=>x.code===code);out.ru.sections[code]=[ru,aboutRu];out.en.sections[code]=[s.titleEn,aboutEn];search.sections[code]=[ru,s.titleEn];continue;}
  const [code,...L]=b.trimEnd().split('\n'),t=topics.get(code);if(!t||L.length!==9)throw Error('topics.txt: '+code);
  const make=(lang,title,sum,labels,params)=>{const f=labels.split(' | '),p=params.split(' | '),h=theory[lang+code];if(f.length!==t.formulas.length||p.length!==2||!h)throw Error('topics.txt: '+lang+' '+code);const x=t.formulas.map(q=>latex(q.latex,LANGS.indexOf(lang)));out[lang].topics[code]={slug:t.slug,t:title,s:sum,f,p,h,...(x.some((q,i)=>q!==t.formulas[i].latex)?{x}:{})};};
  make('ru',L[0],L[1],L[3],L[4]);make('en',t.titleEn,L[5],L[7],L[8]);search.topics[code]=[L[0],words(L[2]),t.titleEn,words(L[6])];
 }
 for(const lang of LANGS){for(const s of sections)if(!out[lang].sections[s.code])throw Error(lang+': bo‘lim '+s.code);for(const code of topics.keys())if(!out[lang].topics[code]||out[lang].play[code]?.length!==6)throw Error(lang+': mavzu '+code);}
 return {...out,search};
}
