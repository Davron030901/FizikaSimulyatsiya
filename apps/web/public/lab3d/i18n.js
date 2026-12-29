/* Til qatlami. Manba matn — o'zbekcha; i18n/ru.js yoki i18n/en.js yuklangan bo'lsa, yozuvlar shu lug'atdan olinadi.
   Lug'at tools/i18n dagi matnlardan yig'iladi. Lug'atsiz (o'zbekcha sahifa, Node) hamma funksiya matnni o'zgarishsiz qaytaradi. */
(function(){'use strict';
const D=globalThis.PHYSICS_LANG||null,lang=D?D.lang:'uz',hasDom=typeof document!=='undefined'&&!!document.documentElement;
const RU=lang==='ru',EN=lang==='en',text=D?D.text:{},own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
/** O'lchov birliklari: hisob modelida lotincha turadi, ruscha sahifada kirillcha ko'rsatiladi. */
const UNITS=RU?{m:'м',km:'км',cm:'см',mm:'мм',dm:'дм',nm:'нм',pm:'пм',fm:'фм',am:'ам','μPa':'мкПа',TeV:'ТэВ',c:'c',e:'e','μm':'мкм','µm':'мкм',s:'с',ms:'мс',ns:'нс',fs:'фс',ps:'пс','μs':'мкс',min:'мин',h:'ч',soat:'ч',kun:'сут',sut:'сут',yil:'год',kg:'кг',g:'г',mg:'мг',t:'т',kt:'кт',N:'Н',kN:'кН',MN:'МН',mN:'мН','μN':'мкН',nN:'нН',J:'Дж',kJ:'кДж',MJ:'МДж',GJ:'ГДж',TJ:'ТДж',mJ:'мДж',nJ:'нДж','μJ':'мкДж',W:'Вт',kW:'кВт',MW:'МВт',GW:'ГВт',mW:'мВт',Wh:'Вт·ч',kWh:'кВт·ч',V:'В',kV:'кВ',mV:'мВ',MV:'МВ','μV':'мкВ',A:'А',mA:'мА','μA':'мкА',kA:'кА',C:'Кл',nC:'нКл','μC':'мкКл',mC:'мКл','Ω':'Ом','kΩ':'кОм','μΩ':'мкОм',F:'Ф',nF:'нФ',pF:'пФ','μF':'мкФ',H:'Гн',mH:'мГн',T:'Тл',mT:'мТл','μT':'мкТл',Wb:'Вб',mWb:'мВб',Pa:'Па',kPa:'кПа',MPa:'МПа',GPa:'ГПа',hPa:'гПа',mPa:'мПа',atm:'атм',Hz:'Гц',kHz:'кГц',MHz:'МГц',GHz:'ГГц',THz:'ТГц',K:'К',mol:'моль',kmol:'кмоль',eV:'эВ',keV:'кэВ',MeV:'МэВ',GeV:'ГэВ',rad:'рад',l:'л',ml:'мл',dptr:'дптр',D:'дптр',dB:'дБ',Mpk:'Мпк',Bq:'Бк',Lm:'лм',lm:'лм',lx:'лк',cd:'кд'}:EN?{l:'L',ml:'mL',dptr:'D',Mpk:'Mpc',soat:'h',kun:'d',sut:'d',yil:'yr'}:{};
const SUP='[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*',ONE='[A-Za-zμµΩ]+'+SUP,EXPR='(?:1/)?'+ONE+'(?:[·/](?:'+ONE+'|\\('+ONE+'(?:[·/]'+ONE+')*\\)))*',END='(?![A-Za-zА-Яа-яёμΩ‘₀-₉_])';
const AFTER=new RegExp('([\\d⁰¹²³⁴⁵⁶⁷⁸⁹—]\\s)('+EXPR+')'+END,'g'),TAIL=new RegExp('(, )('+EXPR+')$');
const word=u=>RU&&!(u.match(/°?[A-Za-zμµΩ]+/g)||[]).every(x=>x[0]==='°'||own(UNITS,x))?u:u.replace(/°?[A-Za-zμµΩ]+/g,x=>own(UNITS,x)?UNITS[x]:x);
const num=s=>EN?String(s).replace(/(\d),(?=\d)/g,'$1.'):String(s);
/** «1 год, 3 года, 5 лет, 2,5 года». */
const years=s=>s.replace(/(\d+)(,\d+)?( )лет(?![а-я])/g,(m,a,b,sp)=>a+(b||'')+sp+(b?'года':/(^|[^1])1$/.test(a)?'год':/(^|[^1])[234]$/.test(a)?'года':'лет'));
const ASTRO=RU?['а.е.','а.е.м.']:['AU','u'];
const finish=s=>num(D?(RU?years:String)(s.replace(/([\d⁰-⁹¹²³]\s|^|, )a\.(m\.)?b\./g,(m,a,k)=>a+ASTRO[k?1:0]).replace(AFTER,(m,a,u)=>a+word(u)).replace(TAIL,(m,a,u)=>a+word(u))):s);
const NUMBER=/−?\d+(?:[.,]\d+)?(?:·10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g,fill=(t,a)=>{let i=0;return t.replace(/\{\}/g,()=>String(a[i++]??''));};
let shapes=null;
/** «{} m ga ko‘tarildi» kabi qoliplar; eng ko'p so'zlisi birinchi sinaladi. */
function patterns(){return shapes=Object.keys(text).filter(k=>k.includes('{}')).map(k=>{const bits=k.split('{}');return {to:text[k],size:k.length-2*(bits.length-1),key:bits.reduce((a,b)=>b.length>a.length?b:a,''),re:new RegExp('^'+bits.map(b=>b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.*?)')+'$')};}).filter(p=>/[A-Za-z‘]{2}/.test(p.key)).sort((a,b)=>b.size-a.size);}
/** Asbob yuzasidagi yolg'iz birlik: «kPa», «N·m». Yolg'iz W, V, J bu yerda yo'q: ular ish, hajm, tok zichligi yoki element (volfram, vanadiy) belgisi. */
const SIGNS=/^([kM]?Pa|[kM]?Hz|[kM]J|N·m|m\/s²?|km\/h|rad\/s|[mkμ]V|[mμ]A|[kM]?eV|kg|km|cm|mm|nm|kW)$/;
const memo=new Map(),missed=new Set();
function find(s){
 if(own(text,s))return text[s];
 if(SIGNS.test(s))return word(s);
 const nums=[],shape=s.replace(NUMBER,x=>{nums.push(x);return '{}';});
 if(nums.length&&own(text,shape))return fill(text[shape],nums);
 if(!/[A-Za-z‘’]{2}/.test(s))return s;
 for(const p of shapes||patterns())if(s.includes(p.key)){const m=s.match(p.re);if(m)return fill(p.to,m.slice(1).map(x=>x.trim()?tr(x):x));}
 // Qavsli birlik bo'laklarga ajralib ketmasin: «8,314 J/(mol·K)».
 s=s.replace(AFTER,(m,a,u)=>u.includes('(')?a+word(u):m);
 // Bir necha bo'lakdan tuzilgan yozuv: har bo'lagi alohida qidiriladi. «p, kPa» dagi birlikni finish() almashtiradi.
 const parts=s.split(/(\s{2,}|\s+[·=≈→—–]\s+|[,;:]\s+|\s*[()«»\n]\s*)/);
 if(parts.length>1){let hit=false;const out=parts.map((x,i)=>{if(i%2||!x||SIGNS.test(x))return x;const y=tr(x);if(y!==x)hit=true;return y;});if(hit)return out.join('');}
 if(/[A-Za-z‘’]{3}/.test(s)&&missed.size<800)missed.add(s);
 return s;
}
function tr(s){
 s=String(s);if(!D||!s)return s;
 let v=memo.get(s);if(v===undefined&&own(text,s)&&text[s]===s)return s;if(v===undefined){v=finish(find(s));if(memo.size>4000)memo.clear();memo.set(s,v);}return v;
}
/** Bo'sh joylari {} bilan belgilangan jumla: avval tarjima qilinadi, so'ng to'ldiriladi. */
const f=(t,...a)=>fill(own(text,t)?text[t]:t,a);
const unit=u=>!u||!D?u:own(text,u)?text[u]:word(u);
/** Katalogdagi mavzu va bo'lim: title, summary, theory, formulas, sim tanlangan tilda. Asl maydonlar joyida qoladi. */
const section=s=>{const q=D&&D.sections[s.code];return {...s,title:q?q[0]:s.titleUz,description:q?q[1]:s.description};};
const topic=t=>{const q=D&&D.topics[t.code],par=(p,l)=>({...p,label:l||p.label,unit:unit(p.unit)});return q?{...t,title:q.t,summary:q.s,theory:q.h,formulas:t.formulas.map((x,i)=>({latex:q.x&&q.x[i]||x.latex,label:q.f[i]})),sim:{...t.sim,paramA:par(t.sim.paramA,q.p[0]),paramB:par(t.sim.paramB,q.p[1])}}:{...t,title:t.titleUz};};
/** O'yin matnlari: ikki topshiriq va savol. */
const play=(code,d)=>{const q=D&&D.play[code];return q&&d.tasks?{...d,go:tr(d.go),tasks:d.tasks.map(([a,b,o],i)=>[q[i]||a,b,o&&o.hint?{...o,hint:tr(o.hint)}:o]),quiz:d.quiz?q.slice(2):d.quiz}:d;};
/** Sahifadagi tayyor matnlar va aria yozuvlari. */
function dom(root){
 if(!D)return;const flat=s=>s.replace(/\s+/g,' ').trim(),swap=s=>{const k=flat(s);if(!k)return s;const v=tr(k);return v===k?s:s.match(/^\s*/)[0]+v+s.match(/\s*$/)[0];};
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());)if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&!n.parentNode.closest('[translate=no]')){const v=swap(n.data);if(v!==n.data)n.data=v;}
 for(const a of ['aria-label','placeholder','title','alt'])for(const e of root.querySelectorAll('['+a+']'))if(!e.closest('[translate=no]'))e.setAttribute(a,swap(e.getAttribute(a)));
}
const KEY='physicslab-lang',NAMES={uz:'O‘zbekcha',ru:'Русский',en:'English'};
let kept=true;
/** Tanlovni eslab qoladi va sahifani shu tilda qayta ochadi. Xotira yopiq bo'lsa, til manzilda (?til=) yuradi. */
function choose(l){
 if(!own(NAMES,l)||l===lang)return;const u=new URL(location.href);u.searchParams.delete('til');
 try{localStorage.setItem(KEY,l);if(localStorage.getItem(KEY)!==l)throw 0;}catch{u.searchParams.set('til',l);}
 if(u.href===location.href)location.reload();else location.replace(u.href);
}
globalThis.PhysicsI18n={lang,tr,f,unit,num,section,topic,play,dom,choose,names:NAMES,missed};
if(!hasDom||!document.querySelectorAll||!document.createTreeWalker)return;

const page=document.body.dataset.topic;
if(D){
 const by=Object.fromEntries(Object.entries(D.topics).map(([code,t])=>[t.slug,{code,...t}])),t=by[page],put=(id,s)=>{const e=document.getElementById(id);if(e)e.textContent=s;};
 dom(document.body);const about=document.querySelector('meta[name=description]');
 if(t){document.title=t.code+' '+t.t+' — PhysicsLab';put('breadcrumb',t.t);put('topic-title',t.t);put('topic-summary',t.s);put('topic-code',t.code+' / '+D.sections[t.code.split('.')[0]][0]);if(about)about.content=t.s;
  for(const id of ['previous','next']){const e=document.getElementById(id),n=e&&e.getAttribute('href')&&by[decodeURIComponent(e.getAttribute('href').replace('.html',''))];if(n)e.querySelector('.long').textContent=' '+n.t;}}
 else{document.title=tr(document.title);if(about)about.content=tr(about.content);}
}
document.documentElement.classList.remove('wait');document.documentElement.lang=lang;
/* Til tugmalari. */
for(const box of document.querySelectorAll('.lang')){box.innerHTML=Object.entries(NAMES).map(([l,n])=>`<button type="button" lang="${l}" data-lang="${l}" title="${n}" aria-label="${n}" aria-pressed="${l===lang}">${l==='uz'?'O‘z':l==='ru'?'Рус':'Eng'}</button>`).join('');box.addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(b.dataset.lang);});}
try{kept=localStorage.getItem(KEY)===lang||lang==='uz'&&!localStorage.getItem(KEY);}catch{kept=false;}
// Xotira ishlamasa, til havolalar bilan birga ko'chadi.
if(!kept)document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||!/\.html$/.test(a.pathname)||a.hash&&a.pathname===location.pathname)return;const u=new URL(a.href);u.searchParams.set('til',lang);a.href=u.href;},true);
/* Chizilgan yozuvlar (doska, asbob, ekran): har bir fillText lug'atdan o'tadi. O'lchanmasdan yozilgan uzun tarjima joyiga siqiladi. */
if(D&&typeof CanvasRenderingContext2D!=='undefined'){
 const P=CanvasRenderingContext2D.prototype,draw=P.fillText,size=P.measureText,last=new WeakMap();
 P.measureText=function(s){last.set(this,s);return size.call(this,tr(s));};
 P.fillText=function(s,x,y,w){const v=tr(s);if(w===undefined&&v!==s&&last.get(this)!==s){const room=size.call(this,s).width*1.2;if(size.call(this,v).width>room&&room>0)return draw.call(this,v,x,y,room);}return w===undefined?draw.call(this,v,x,y):draw.call(this,v,x,y,w);};
}
})();
