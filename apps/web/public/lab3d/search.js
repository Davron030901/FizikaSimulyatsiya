/* Mavzu qidirish: sahifa qaysi tilda bo'lmasin, o'zbekcha (lotin va kirill), ruscha va inglizcha so'zlar topiladi.
   Apostrof, katta-kichik harf va kichik imlo xatosi farq qilmaydi. Ruscha va inglizcha nomlar i18n/search.js dan olinadi. */
(function(){'use strict';
const CYR={'а':'a','б':'b','в':'v','г':'g','ғ':'g','д':'d','е':'e','ё':'yo','ж':'j','з':'z','и':'i','й':'y','к':'k','қ':'q','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ў':'o','ф':'f','х':'x','ҳ':'h','ц':'s','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya'};
const DIGIT={'₀':0,'₁':1,'₂':2,'₃':3,'₄':4,'₅':5,'₆':6,'₇':7,'₈':8,'₉':9,'²':2,'³':3};
const flat=s=>String(s).toLowerCase().replace(/[‘’ʻʼ`´'ʹ]/g,'').replace(/[₀-₉²³]/g,c=>DIGIT[c]);
const norm=s=>flat(s).replace(/ё/g,'е');
const split=s=>flat(s).split(/[^\p{L}\p{N}.]+/u).map(w=>w.replace(/^\.+|\.+$/g,'')).filter(Boolean);
const words=s=>split(s).map(norm);
/** O'zbekcha kirill yozuvi → lotin: «ёруғлик» → «yoruglik», «ер» → «yer». */
const latin=w=>/[а-яёғқўҳ]/.test(w)?[...w.replace(/^е/,'йе')].map(c=>CYR[c]??c).join(''):w;
const SMALL=new Set('va bilan uchun ham bu и в на с по для о об от к the of a an and in on for to is what qanday nima как что'.split(' '));
/** Harf xatolari soni (qo'shni ikki harf almashsa — bitta xato); limitdan oshsa hisob to'xtaydi. */
function typos(a,b,limit){
 if(Math.abs(a.length-b.length)>limit)return limit+1;let p2=null,p=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const q=[i];let low=i;for(let j=1;j<=b.length;j++){const c=a[i-1]===b[j-1]?0:1;let v=Math.min(p[j]+1,q[j-1]+1,p[j-1]+c);if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);q.push(v);low=Math.min(low,v);}if(low>limit)return limit+1;p2=p;p=q;}
 return p[b.length];
}
/** So'zdagi harflar to'plami, 32 bit. Izlangan so'zda bor, lug'atdagida yo'q har bir harf kamida bitta xato degani. */
const bits=w=>{let b=0;for(let i=0;i<w.length;i++)b|=1<<(w.charCodeAt(i)&31);return b;},count=b=>{let n=0;for(;b;b&=b-1)n++;return n;};
/** Izlangan so'z lug'atdagi x so'ziga qanchalik mos: 1 — aynan, 0 — mos emas. */
function match(w,x,extra){
 const n=w.length;if(x===w)return 1;
 if(x.startsWith(w))return .6+.3*n/x.length;
 if(n>=4&&x.length>=4&&n-x.length<=5&&w.startsWith(x))return .55;       // «tezlikni» → «tezlik»
 if(n>=3&&x.includes(w))return .42;
 if(n<4||!/\p{L}/u.test(w))return 0;
 const lim=n>=8?2:1;if(count(extra)>lim)return 0;const d=Math.min(typos(w,x,lim),x.length>n?typos(w,x.slice(0,n),lim):9);return d<=lim?.42-.1*d:0;
}
/** Qidiruvchi: over(mavzular, modellar) → matn → eng mosidan boshlab saralangan mavzular. */
function over(topics,models){
 // Har bir so'z lug'atda bir marta turadi: yozilgan har harfda hamma mavzu matni emas, faqat shu lug'at tekshiriladi.
 const book=new Map(),index=list=>[...new Set(list)].map(w=>{if(!book.has(w))book.set(w,book.size);return book.get(w);});
 const X=globalThis.PHYSICS_SEARCH||{topics:{},sections:{}},all=topics.map((t,i)=>{const q=X.topics[t.code]||['',[],'',[]],s=t.section,h=X.sections[s.code]||[];
  return {t,i,formula:norm(models[t.code]?models[t.code].formula:'').replace(/\s/g,''),fields:[[100,index(words([t.titleUz,t.titleEn,q[0],q[2]].join(' ')))],[62,index(words([...t.keywords,...q[1],...q[3]].join(' ')))],[26,index(words([s.titleUz,s.titleEn,...h].join(' ')))],[20,index(words(t.summary))]]};});
 const known=[...book.keys()],letters=known.map(bits),rate=w=>{const b=bits(w);return known.map((x,i)=>match(w,x,b&~letters[i]));};
 return query=>{
  const code=norm(query).trim(),raw=split(query),big=raw.filter(w=>!SMALL.has(w)),list=big.length?big:raw,compact=code.replace(/\s/g,''),out=[];if(!code)return topics.slice();
  const marks=list.map(w=>{const a=rate(norm(w)),l=latin(w);return l===w?a:rate(l).map((v,i)=>Math.max(a[i],.95*v));});
  for(const e of all){
   let score=0,ok=list.length>0;
   for(const [k,w] of list.entries()){const m=marks[k];let best=e.t.code===w?200:/^\d+(\.\d*)?$/.test(w)&&e.t.code.startsWith(w)?120:0;for(const [weight,f] of e.fields)for(const i of f)if(weight*m[i]>best)best=weight*m[i];if(!best){ok=false;break;}score+=best;}
   if(!ok)score=0;else score/=list.length;
   if(/[=·/²^]|\d[a-z]|[a-z]\d/.test(compact)&&compact.length>1&&e.formula.includes(compact))score=Math.max(score,90);
   if(score>0)out.push([score,e]);
  }
  const top=out.reduce((m,[s])=>Math.max(m,s),0);
  // Aniq moslik bo'lsa, taxminiy o'xshashlar ro'yxatni to'ldirib yubormaydi.
  return out.filter(([s])=>s>=top*.22).sort((a,b)=>b[0]-a[0]||a[1].i-b[1].i).map(([,e])=>e.t);
 };
}
/** Yuqori paneldagi qidiruv maydoni: yozilganda ro'yxat ochiladi, strelka va Enter bilan ham tanlanadi. */
function box(find,{tr,L,esc}){
 const $=id=>document.getElementById(id),root=$('finder'),input=$('finder-input'),list=$('finder-list'),open=$('finder-open');if(!root||!root.contains)return;
 let hits=[],at=-1;const href=t=>encodeURIComponent(t.slug)+'.html',all=()=>'index.html?q='+encodeURIComponent(input.value.trim());
 const close=()=>{list.hidden=true;at=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');},fold=()=>{close();root.classList.remove('open');open.setAttribute('aria-expanded','false');};
 const pick=i=>{const L2=[...list.querySelectorAll('[role=option]')];if(!L2.length)return;at=(i+L2.length)%L2.length;L2.forEach((e,j)=>e.setAttribute('aria-selected',String(j===at)));L2[at].scrollIntoView({block:'nearest'});input.setAttribute('aria-activedescendant',L2[at].id);};
 function show(){
  const q=input.value.trim();if(!q){close();return;}hits=find(q);at=-1;input.removeAttribute('aria-activedescendant');
  list.innerHTML=hits.length?hits.slice(0,7).map((t,i)=>`<a role="option" aria-selected="false" tabindex="-1" id="finder-${i}" href="${href(t)}"><img src="thumbs/${encodeURIComponent(t.slug)}.webp" width="64" height="40" alt=""><span><strong>${esc(t.title)}</strong><small>${esc(t.code+' · '+t.section.title)}</small></span></a>`).join('')+(hits.length>7?`<a role="option" aria-selected="false" tabindex="-1" id="finder-all" class="all" href="${esc(all())}">${esc(L('Barcha natijalar: {}',hits.length))}</a>`:''):`<p>${esc(tr('Hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.'))}</p>`;
  list.hidden=false;list.scrollTop=0;input.setAttribute('aria-expanded','true');$('finder-count').textContent=L('Topildi: {}',hits.length);
 }
 input.addEventListener('input',show);input.addEventListener('focus',show);
 input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden)show();pick(at<0?(e.key==='ArrowDown'?0:-1):at+(e.key==='ArrowDown'?1:-1));}else if(e.key==='Enter'){const a=at>=0?list.querySelectorAll('[role=option]')[at]:null;if(a)a.click();else if(hits.length===1)list.querySelector('a').click();else if(input.value.trim())location.href=all();}else if(e.key==='Escape'){if(input.value&&!list.hidden)close();else{fold();input.blur();}}});
 open.addEventListener('click',()=>{const on=!root.classList.contains('open');if(on){root.classList.add('open');open.setAttribute('aria-expanded','true');input.focus();}else fold();});
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))fold();});root.addEventListener('focusout',e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))fold();});
}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;const topic=document.body.dataset.topic,el=document.getElementById(topic?'finder-input':'search');if(!el||topic&&document.getElementById('lab').classList.contains('full'))return;e.preventDefault();if(topic&&!el.offsetParent)document.getElementById('finder-open').click();el.focus();});
globalThis.PhysicsSearch={over,box,norm};
})();
