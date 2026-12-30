/* Sahifa mantig'i: katalog, parametrlar, vaqt, qo'l bilan boshqarish, topshiriqlar, grafik va o'quv matnlari. */
(function(){'use strict';
const E=globalThis.PhysicsEngine,S=globalThis.PhysicsScenes,G=globalThis.PhysicsGame,I=globalThis.PhysicsI18n,TG=globalThis.PhysicsTelegram,{tr,f:L}=I,catalog=globalThis.PHYSICS_CATALOG.map(I.section);
const sound=(name,o)=>globalThis.PhysicsSound&&PhysicsSound.play(name,o);
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Oddiy matndagi formula: F_A va e^(−γt) indeks hamda daraja ko'rinishida chiqadi.
// ₖ, ₙ kabi harfli indekslar ko'p telefon shriftlarida yo'q, shuning uchun oddiy harfga almashtiriladi.
const LOW={'ᵢ':'i','ₑ':'e','ₓ':'x','ₖ':'k','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t','⟂':'⊥','⟨':'‹','⟩':'›'};
const nice=s=>esc(s).replace(/[ᵢₑₓₖₙₚₛₜ]/g,c=>`<sub>${LOW[c]}</sub>`).replace(/[⟂⟨⟩]/g,c=>LOW[c]).replace(/_([A-Za-zА-Яа-яё0-9]+‘?)/g,'<sub>$1</sub>').replace(/\^\(([^()]*)\)|\^([\wА-Яа-яё]+)/g,(m,a,b)=>`<sup>${a||b}</sup>`);
// "Kuch F1" → "Kuch F₁"
const named=s=>String(s).replace(/(^|[\s/])([A-Za-zα-ωΑ-Ω])(\d)(?=$|[\s,/])/g,(m,a,b,d)=>a+b+'₀₁₂₃₄₅₆₇₈₉'[d]);
const icon=n=>`<svg class="ic" aria-hidden="true"><use href="#i-${n}"></use></svg>`,fill=(el,u)=>{if(el.style)el.style.setProperty('--fill',(100*u).toFixed(1)+'%');};
/** Ikki fan: bo'limda subject yozilmagan bo'lsa — fizika. */
const FANS=['fizika','matematika'].map((id,i)=>({id,title:tr(['Fizika','Matematika'][i]),about:tr(['Mexanikadan atom yadrosigacha: jismlarni ushlang, otib yuboring va o‘lchang.','Sirtlar, vektorlar, jismlar va fraktallar: formulani qo‘lingiz bilan buring va ichiga qarang.'][i]),list:catalog.filter(s=>(s.subject||'fizika')===id)})).filter(f=>f.list.length),fanOf=s=>FANS.find(f=>f.list.includes(s));
const topics=catalog.flatMap(s=>s.topics.map(t=>({...I.topic(t),section:s})));
const store={get(k){try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[];}catch{return [];}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}};
const FAV='physicslab-favorites-v2',DONE='physicslab-completed-v2';let favorites=store.get(FAV),done=store.get(DONE);
let toastTimer=0;function toast(m){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true;},2600);}
const fmt=x=>I.num(S.fmt(x)),dec=x=>I.num(String(x).replace('.',','));
const url=new URL(location.href),slug=document.body.dataset.topic,topic=topics.find(t=>t.slug===slug);
/** Tanlangan bo'limni menyuda belgilaydi; tor ekranda menyu yonga suriladi, shuning uchun u ko'rinadigan joyga keltiriladi. */
function mark(sec){const n=$('sections');if(!n.querySelectorAll)return;for(const a of n.querySelectorAll('a[data-section]')){if(a.dataset.section===sec)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');}const c=n.querySelector('[data-section][aria-current]');n.scrollLeft=c?c.offsetLeft-n.offsetLeft-12:0;}
/** Chap menyu: fanlar, tanlangan fan ostida esa uning bo'limlari. */
function menu(fan){$('sections').innerHTML=FANS.map(f=>`<a class="fan" href="index.html?fan=${f.id}"${f===fan?' aria-current="true"':''}>${icon(f.id==='fizika'?'atom':'solid')}${esc(f.title)}<small>${f.list.reduce((n,s)=>n+s.topics.length,0)}</small></a>`+(f===fan?f.list.map(s=>`<a href="index.html?bolim=${encodeURIComponent(s.slug)}" data-section="${esc(s.slug)}"><i style="background:${esc(s.color)}"></i>${esc(s.title)}<small>${s.topics.length}</small></a>`).join(''):'')).join('');}
/** Ovoz tugmalari: yuqori qatorda, menyuda va sahnada. Tanlov hamma sahifada saqlanadi; klaviaturada — M. */
const mute=()=>{const Z=globalThis.PhysicsSound;if(!Z)return;const on=Z.toggle();toast(tr(on?'Ovoz yoqildi':'Ovoz o‘chirildi'));if(on)sound('click');};
function voice(){const on=!globalThis.PhysicsSound||PhysicsSound.on;for(const b of document.querySelectorAll('[data-sound]')){b.innerHTML=icon(on?'sound':'mute')+`<span class="txt">${tr('Ovoz')}</span>`;b.title=tr(on?'Ovozni o‘chirish':'Ovozni yoqish')+' (M)';b.setAttribute('aria-pressed',String(on));b.onclick=mute;}}
voice();if(globalThis.PhysicsSound)PhysicsSound.watch(voice);
document.addEventListener('keydown',e=>{const q=e.target;if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(q&&/^(INPUT|SELECT|TEXTAREA)$/.test(q.tagName)&&q.type!=='range'))mute();});
if(topic){menu(fanOf(topic.section));mark(topic.section.slug);detail(topic);PhysicsSearch.box(PhysicsSearch.over(topics,E.models),{tr,L,esc,topics});}else index();

function index(){
 $('catalog-view').hidden=false;$('detail-view').hidden=true;
 $('section-select').innerHTML='<option value="">'+tr('Barcha bo‘limlar')+'</option>'+FANS.map(f=>`<optgroup label="${esc(f.title)}">`+f.list.map(s=>`<option value="${esc(s.slug)}">${esc(s.code+'. '+s.title)}</option>`).join('')+'</optgroup>').join('');
 const q=url.searchParams.get('q')||'',b=url.searchParams.get('bolim')||'',fan=FANS.find(f=>f.id===url.searchParams.get('fan'));$('search').value=q;$('section-select').value=catalog.some(s=>s.slug===b)?b:'';
 const row=n=>`<span class="stars" role="img" aria-label="${L('{} ta yulduz',n)}">${[0,1,2].map(i=>`<i${i<n?' class="on"':''}>★</i>`).join('')}</span>`,saved=G.load(),sum=G.total(),rank=G.level(sum),day=topics[G.today(topics.length)];
 $('progress').hidden=false;$('progress').innerHTML=`<div class="level"><b>${rank.i}</b><span><strong>${esc(rank.name)}</strong><small>${L('{} / {} yulduz',sum,topics.length*3)}${rank.u<1?' '+L('· keyingi darajaga {} ta',rank.next-sum):''}</small><i class="bar"><i style="width:${(100*rank.u).toFixed(0)}%"></i></i></span></div><a class="daily" href="${encodeURIComponent(day.slug)}.html"><img src="thumbs/${encodeURIComponent(day.slug)}.webp" width="400" height="250" alt=""><span><small>${tr('Bugungi tajriba')}</small><strong>${esc(day.code+' '+day.title)}</strong>${row(G.count(saved[day.slug]|0))}</span></a>`;
 const find=PhysicsSearch.over(topics,E.models);
 function render(){
  const words=$('search').value.trim(),sec=$('section-select').value,mode=$('filter').value;
  const list=(words?find(words):topics).filter(t=>(sec||words||mode!=='all'||!fan||fan.list.includes(t.section))&&(!sec||t.section.slug===sec)&&(mode==='favorites'?favorites.includes(t.slug):mode==='done'?done.includes(t.slug):true));
  // Hamma mavzular ko'rsatilganda ro'yxat bo'limlarga ajratiladi.
  const parts=!words&&!sec&&mode==='all',from=sec?fanOf(catalog.find(s=>s.slug===sec)):words||mode!=='all'?null:fan,card=t=>`<a class="topic-card" href="${encodeURIComponent(t.slug)}.html" style="--c:${esc(t.section.color)}"><span class="pic"><img src="thumbs/${encodeURIComponent(t.slug)}.webp" width="400" height="250" loading="lazy" decoding="async" alt=""><b>${esc(t.code)}</b>${favorites.includes(t.slug)||done.includes(t.slug)?`<em>${favorites.includes(t.slug)?`<i title="${tr('Saqlangan')}">${icon('star')}</i>`:''}${done.includes(t.slug)?`<i title="${tr('O‘rganilgan')}">${icon('check')}</i>`:''}</em>`:''}<u aria-hidden="true">${icon('play')}</u></span>${row(G.count(saved[t.slug]|0))}<strong>${esc(t.title)}</strong><span class="about">${esc(t.summary)}</span></a>`;
  menu(from);const doors=parts&&!fan&&FANS.length>1;$('cards').classList&&$('cards').classList.toggle('doors',doors);if(doors){$('cards').innerHTML=FANS.map(f=>{const n=f.list.reduce((a,s)=>a+s.topics.length,0),got=f.list.reduce((a,s)=>a+s.topics.reduce((m,q)=>m+G.count(saved[q.slug]|0),0),0),pick=[0,.22,.41,.58,.77,.95].map(u=>f.list[Math.floor(u*f.list.length)]).map((s,i)=>s.topics[(i*3+1)%s.topics.length]);return `<a class="door" href="index.html?fan=${f.id}"><span class="mosaic">${pick.map(q=>`<img src="thumbs/${encodeURIComponent(q.slug)}.webp" width="400" height="250" alt="">`).join('')}</span><strong>${icon(f.id==='fizika'?'atom':'solid')}${esc(f.title)}</strong><span class="about">${esc(f.about)}</span><small>${L('{} bo‘lim · {} ta tajriba',f.list.length,n)} · ${got} ★</small></a>`;}).join('');$('empty').hidden=true;$('result-count').textContent=L('{} ta tajriba',topics.length);$('catalog-title').textContent=tr('Fanni tanlang');return;}
  $('cards').innerHTML=list.map((t,j)=>(parts&&(!j||list[j-1].section!==t.section)?`<h3 class="part" style="--c:${esc(t.section.color)}">${esc(t.section.code+'. '+t.section.title)}<small>${t.section.topics.reduce((n,q)=>n+G.count(saved[q.slug]|0),0)} / ${t.section.topics.length*3} ★</small></h3>`:'')+card(t)).join('');
  $('empty').hidden=list.length>0;$('result-count').textContent=L('{} ta tajriba',list.length);const s=catalog.find(x=>x.slug===sec);$('catalog-title').textContent=s?s.title:words||!from?tr(words?'Qidiruv natijalari':'Kashfiyotni boshlang'):from.title;mark(sec);
 }
 $('search').addEventListener('input',()=>{const v=$('search').value.trim();if(v)url.searchParams.set('q',v);else url.searchParams.delete('q');if(typeof history!=='undefined')try{history.replaceState(null,'',url.href);}catch{}render();});$('section-select').addEventListener('change',render);$('filter').addEventListener('change',render);
 if(!$('filter').value)$('filter').value='all';render();
}

function detail(topic){
 const model=E.models[topic.code],params=(model.parameters||[topic.sim.paramA,topic.sim.paramB,...model.extra]).map(p=>({...p,label:named(p.label)})),accent=parseInt(topic.section.color.slice(1),16);
 const integer=p=>model.integer.includes(p.key),tu=I.unit(model.timeUnit);
 let values=Object.fromEntries(params.map(p=>[p.key,p.value])),t=0,vt=0,hold=0,playing=false,speed=1,duration=model.duration(values),snapshots=[],viewer=null,easing=0,was=null;
 // Real davomiylik 3–20 s bo'lsa real vaqtda, aks holda ~10 s ga moslab o'ynatiladi.
 const rate=()=>model.timeUnit==='s'&&duration>=3&&duration<=20?1:duration/k10();const k10=()=>model.timeUnit==='s'&&duration<3?6:10;
 $('catalog-view').hidden=true;$('detail-view').hidden=false;
 $('breadcrumb').textContent=topic.title;$('topic-code').textContent=topic.code+' / '+topic.section.title;$('topic-title').textContent=topic.title;$('topic-summary').textContent=topic.summary;$('assumptions').innerHTML=nice(model.assumptions);
 const i=topics.indexOf(topic);for(const [id,n,a] of [['previous',topics[i-1],'←'],['next',topics[i+1],'→']]){const el=$(id);el.hidden=!n;if(n){el.href=encodeURIComponent(n.slug)+'.html';const name=`<span>${esc(n.code)}<span class="long"> ${esc(n.title)}</span></span>`;el.innerHTML=id==='next'?name+a:a+name;el.setAttribute('aria-label',L(id==='next'?'Keyingi mavzu: {}':'Oldingi mavzu: {}',n.code+' '+n.title));}}
 const flag=(id,on,sign,text)=>{text=tr(text);const b=$(id);b.innerHTML=icon(sign)+`<span class="txt">${text}</span>`;b.setAttribute('aria-label',text);b.setAttribute('aria-pressed',String(on));},flags=()=>{const f=favorites.includes(slug),d=done.includes(slug);flag('favorite',f,'star',f?'Saqlangan':'Saqlash');flag('complete',d,'check',d?'O‘rganildi':'O‘rgandim');};flags();
 const toggle=l=>l.includes(slug)?l.filter(x=>x!==slug):[...l,slug];
 $('favorite').onclick=()=>{favorites=toggle(favorites);if(!store.set(FAV,favorites))toast(tr('Brauzer xotirasi mavjud emas'));flags();};
 $('complete').onclick=()=>{done=toggle(done);if(!store.set(DONE,done))toast(tr('Brauzer xotirasi mavjud emas'));flags();};
 const A=params[0],B=params[1];$('task').textContent=L('Boshqa qiymatlarni o‘zgartirmay, «{}» ni ikki marta oshiring. Natija qanday o‘zgaradi? Avval taxmin qiling, keyin «{}» bilan ham takrorlang.',A.label,B.label);
 let game=null;

 // type=number brauzer tiliga qarab verguldan («0,35») yoki nuqtadan bittasini tashlab yuboradi, shuning uchun son matn maydonida yoziladi va ikkisi ham o'qiladi.
 // iPhone'ning o'nlik klaviaturasida minus yo'q: manfiy qiymatli maydonda to'liq klaviatura ochiladi.
 const read=raw=>{const s=String(raw).replace(/\s/g,'').replace(',','.').replace('−','-');return s?Number(s):NaN;};
 $('controls').innerHTML=params.map(p=>`<div class="control"><div class="control-head"><label for="range-${esc(p.key)}">${nice(p.label)}</label><span><input id="number-${esc(p.key)}" type="text"${p.min<0?'':' inputmode="decimal"'} autocomplete="off" spellcheck="false" value="${dec(p.value)}" aria-label="${esc(L('{} qiymati',p.label))}"> <small>${nice(p.unit)}</small></span></div><div class="control-line"><small>${dec(p.min).replace('-','−')}</small><input id="range-${esc(p.key)}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.value}"><small>${dec(p.max)}</small></div></div>`).join('');
 const slide=p=>fill($('range-'+p.key),(values[p.key]-p.min)/((p.max-p.min)||1));params.forEach(slide);
 function sync(){for(const p of params){$('range-'+p.key).value=String(values[p.key]);$('number-'+p.key).value=dec(values[p.key]);slide(p);}}
 // Son terilayotganda maydonga tegilmaydi: «0.63» ning boshidagi «0» hali chegaradan past, uni tuzatish yozuvni buzadi. Chegara maydondan chiqqanda qo'llanadi.
 // Oraliq qadamga qoldiqsiz bo'linmasa (1–5000, qadam 10), slayder 10, 20, … bo'ylab yuradi va oxirgi chegaraga ham yetadi.
 const uneven=p=>Math.abs((p.max-p.min)/p.step-Math.round((p.max-p.min)/p.step))>1e-6,snap=(p,v)=>!uneven(p)?v:p.max-v<p.step?p.max:v-p.min<p.step/2?p.min:+(Math.round(v/p.step)*p.step).toFixed(9);
 function setValue(p,raw,source){let v=read(raw);if(!Number.isFinite(v)||source==='number'&&(v<p.min||v>p.max))return;v=E.clamp(source==='range'?snap(p,v):v,p.min,p.max);if(integer(p))v=Math.round(v);values={...values,[p.key]:v};if(source!=='range')$('range-'+p.key).value=String(v);if(source!=='number')$('number-'+p.key).value=dec(v);slide(p);rescale();refresh();refit();}
 function rescale(){const u=t/duration;duration=model.duration(values);t=model.dynamic?Math.min(1,u)*duration:0;hold=0;}
 /** Qiymatlarni birdaniga o'rnatadi (sahnadagi jism surilganda yoki tugma bosilganda). */
 function apply(put,exact){for(const p of params)if(p.key in put&&Number.isFinite(put[p.key])){let v=E.clamp(put[p.key],p.min,p.max);if(!exact){v=p.max-v<p.step/2?p.max:E.clamp(p.min+Math.round((v-p.min)/p.step)*p.step,p.min,p.max);v=+v.toFixed(9);}if(integer(p))v=Math.round(v);values={...values,[p.key]:v};}rescale();sync();frame();}
 // Barmoq slayder ustidan sahifani surish uchun o'tsa, brauzer uni baribir siljitadi: surish boshlanganda (pointercancel) avvalgi qiymat qaytariladi.
 const steady=(el,get,put)=>{let old=null;el.addEventListener('pointerdown',()=>{old=get();});el.addEventListener('pointercancel',()=>{if(old!==null)put(old);old=null;});};
 for(const p of params){steady($('range-'+p.key),()=>values[p.key],v=>setValue(p,v));$('range-'+p.key).addEventListener('input',e=>setValue(p,e.target.value,'range'));$('number-'+p.key).addEventListener('input',e=>setValue(p,e.target.value,'number'));$('number-'+p.key).addEventListener('change',e=>{setValue(p,e.target.value);sync();});
  $('number-'+p.key).addEventListener('keydown',e=>{const d={ArrowUp:1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();setValue(p,e.target.value);setValue(p,snap(p,+(values[p.key]+d*p.step).toFixed(9)));sync();});}
 $('defaults').onclick=()=>{values=Object.fromEntries(params.map(p=>[p.key,p.value]));duration=model.duration(values);t=0;hold=0;sync();if(model.once)setPlaying(false);refresh();if(viewer)viewer.resetView();};

 let result=model.evaluate(values,t),names=result.metrics.map(m=>named(m.label));
 $('metrics').innerHTML=result.metrics.map((m,j)=>`<div class="metric"><span>${nice(names[j])}</span><strong><b id="metric-${j}"></b> <small>${nice(m.unit)}</small></strong></div>`).join('');
 function readout(){result.metrics.forEach((m,j)=>{$('metric-'+j).textContent=fmt(m.value);});$('warning').hidden=!result.warning;$('warning').textContent=tr(result.warning||'');
  if(game)game.show(result.metrics);$('clock').textContent=model.dynamic?tr(`t = ${fmt(t)} ${tu}`):tr('Muvozanat holati');$('timeline').value=String(Math.round(model.dynamic?t/duration*1000:0));fill($('timeline'),model.dynamic?t/duration:0);}
 // Kamera sahnaning butun harakatini sig'dirishi uchun vaqtning olti nuqtasi ko'rib chiqiladi.
 function probe(cb){for(let j=0;j<=5;j++){const x=model.dynamic?duration*j/5:0;viewer.current.update(values,model.evaluate(values,x),x,vt+j*1.7);cb();}viewer.current.update(values,result,t,vt);}
 let fitTimer=0;const refit=()=>{clearTimeout(fitTimer);fitTimer=setTimeout(()=>viewer&&viewer.reframe(false),160);};
 function draw(){if(viewer)viewer.update(values,result,t,vt,live);}
 const live={dt:0,playing:false};let graphSeen=true,late=0;
 function frame(){result=model.evaluate(values,t);readout();draw();if($('graph-x').value==='t'&&graphSeen)graph();else if(!playing){clearTimeout(late);late=setTimeout(()=>graph(),90);}}
 function refresh(){$('timescale').innerHTML=model.dynamic?esc(tr(`${fmt(duration)} ${tu}`))+`<span class="rate">${esc(rate()===1?' '+tr('(real vaqt)'):tr(` · 1 ${I.unit('s')} = ${fmt(rate())} ${tu}`))}</span>`:'';frame();if($('graph-x').value!=='t')graph();}
 $('timeline').hidden=$('timescale').hidden=!model.dynamic;const verb=G.plan(topic,model,params).go;
 steady($('timeline'),()=>[t,vt,playing],([a,b,on])=>{t=a;vt=b;hold=0;setPlaying(on);frame();});
 $('timeline').oninput=e=>{if(!model.dynamic)return;setPlaying(false);const n=Number(e.target.value)/1000*duration;vt=Math.max(0,vt+(n-t)/rate());t=n;hold=0;frame();};
 function setPlaying(v){playing=v;const b=$('play'),end=model.once&&t>=duration&&t>0,s=v?tr('To‘xtatish'):end?tr('Yana bir bor'):model.dynamic&&t>0?tr('Davom ettirish'):verb;b.innerHTML=icon(v?'pause':end?'reset':'play')+`<span class="txt">${s}</span>`;b.setAttribute('aria-label',s);b.setAttribute('aria-pressed',String(v));}setPlaying(false);
 $('play').onclick=()=>{if(!playing&&model.once&&t>=duration){t=0;hold=0;}sound('click');setPlaying(!playing);};
 $('reset').onclick=()=>{t=0;hold=0;setPlaying(!model.once);frame();};
 $('speed').onchange=()=>{speed=Number($('speed').value)||1;};
 $('grid-toggle').onchange=()=>viewer&&viewer.showGrid($('grid-toggle').checked);
 $('label-toggle').onchange=()=>viewer&&viewer.showLabels($('label-toggle').checked);
 $('spin-toggle').onchange=()=>{if(viewer)viewer.autoRotate=$('spin-toggle').checked;};
 $('view-reset').onclick=()=>{$('view-menu').hidden=true;if(viewer)viewer.resetView();};$('views').onclick=()=>{const m=$('view-menu');m.hidden=!m.hidden;$('views').setAttribute('aria-expanded',String(!m.hidden));};$('view-menu').onclick=e=>{const b=e.target.closest('[data-look]');if(b&&viewer)viewer.look(b.dataset.look);};$('follow').onclick=()=>viewer&&viewer.unfollow();$('zoom-in').onclick=()=>viewer&&viewer.zoom(.82);$('zoom-out').onclick=()=>viewer&&viewer.zoom(1.22);
 // To'liq ekran: model bilan birga slayderlar ham ochiladi. iPhone'dagi Safari bunga ruxsat bermaydi, u yerda sahifa ustini CSS yopadi.
 // Ba'zi ilovalar ichidagi brauzer (masalan, Telegram) to'liq ekranni ochib, shu zahoti yopadi: unda ham CSS ko'rinishi qoladi.
 let since=0;const lab=$('lab'),panel=globalThis.PhysicsPanel?PhysicsPanel(lab,tr):null,native=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function wide(on){lab.classList.toggle('full',on);document.documentElement.classList.toggle('no-scroll',on);if(panel)panel.layout();$('fullscreen').innerHTML=icon(on?'small':'full');$('fullscreen').setAttribute('aria-pressed',String(on));if(viewer)viewer.immersive(on);if(TG)TG.full(on);}
 $('fullscreen').onclick=()=>{const on=!lab.classList.contains('full');wide(on);if(!on){if(native())(document.exitFullscreen||document.webkitExitFullscreen).call(document);return;}since=Date.now();if(TG)return;const ask=lab.requestFullscreen||lab.webkitRequestFullscreen,r=ask&&ask.call(lab);if(r&&r.catch)r.catch(()=>{});};
 for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{if(!native()&&Date.now()-since>700)wide(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!native()&&lab.classList.contains('full'))wide(false);});

 /* Grafik */
 $('graph-x').innerHTML=(model.dynamic?`<option value="t">${esc(L('Vaqt, {}',tu))}</option>`:'')+params.map(p=>`<option value="${esc(p.key)}">${esc(p.label+(p.unit?', '+p.unit:''))}</option>`).join('');
 $('graph-y').innerHTML=result.metrics.map((m,j)=>`<option value="${j}">${esc(names[j]+(m.unit?', '+m.unit:''))}</option>`).join('');
 let cache={key:'',pts:[]};
 function series(){const xk=$('graph-x').value,yi=Number($('graph-y').value)||0,key=xk+'|'+yi+'|'+(xk==='t'?JSON.stringify(values):JSON.stringify({...values,[xk]:0})+t);if(cache.key===key)return {xk,yi,pts:cache.pts};const pts=[],p=params.find(q=>q.key===xk),N=160;for(let j=0;j<=N;j++){let x,m;if(xk==='t'){x=duration*j/N;m=model.evaluate(values,x);}else{x=p.min+(p.max-p.min)*j/N;if(integer(p))x=Math.round(x);const v={...values,[xk]:x};m=model.evaluate(v,model.dynamic?Math.min(t,model.duration(v)):0);}pts.push([x,m.metrics[yi]?m.metrics[yi].value:null]);}cache={key,pts};return {xk,yi,pts};}
 function graph(){
  const cv=$('graph'),c=cv.getContext('2d'),{xk,yi,pts}=series(),W=cv.clientWidth||1000,k=globalThis.getComputedStyle?parseFloat(getComputedStyle(document.documentElement).fontSize)/16||1:1,small=W<560*k,H=Math.round((small?230:300)*k),r=Math.min(globalThis.devicePixelRatio||1,2),L=(small?60:86)*k,Rr=(small?14:22)*k,Tp=14*k,Bt=(small?32:42)*k,ys=pts.map(p=>p[1]).filter(y=>y!==null&&Number.isFinite(y));
  if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r);}
  c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H);c.font=(small?12:14.5)*k+'px system-ui,sans-serif';c.fillStyle='#617066';if(!ys.length){c.textAlign='center';c.fillText(tr('Bu shartlarda qiymat aniqlanmagan'),W/2,H/2);return;}
  let y0=Math.min(...ys),y1=Math.max(...ys);if(y0>0&&y0<.5*y1)y0=0;if(y1<0&&y1>.5*y0)y1=0;if(y1-y0<=1e-12*Math.max(Math.abs(y0),Math.abs(y1),1e-300)){const d=Math.abs(y1)*.1||1;y0-=d;y1+=d;}
  const x0=pts[0][0],x1=pts[pts.length-1][0],X=x=>L+(W-L-Rr)*(x-x0)/((x1-x0)||1),Y=y=>H-Bt-(H-Tp-Bt)*(y-y0)/(y1-y0);
  c.strokeStyle='#e1e7de';c.lineWidth=1;for(let j=0;j<=4;j++){const y=y0+(y1-y0)*j/4,x=x0+(x1-x0)*j/4;c.beginPath();c.moveTo(L,Y(y));c.lineTo(W-Rr,Y(y));c.stroke();c.textAlign='right';c.fillText(fmt(y),L-9*k,Y(y)+5*k);c.textAlign='center';const s=fmt(x),m=c.measureText(s);c.fillText(s,Math.min(X(x),W-2-(m?m.width/2:0)),H-(small?10:15)*k);}
  c.strokeStyle='#3f8f3a';c.lineWidth=3*k;c.beginPath();let pen=false;for(const [x,y] of pts){if(y===null||!Number.isFinite(y)){pen=false;continue;}if(pen)c.lineTo(X(x),Y(y));else c.moveTo(X(x),Y(y));pen=true;}c.stroke();
  const cx=xk==='t'?t:values[xk],cy=result.metrics[yi]?result.metrics[yi].value:null;if(cy!==null&&Number.isFinite(cy)&&cy>=y0-1e-9*Math.abs(y0)&&cy<=y1+1e-9*Math.abs(y1)){c.fillStyle='#e4572e';c.beginPath();c.arc(X(cx),Y(cy),6*k,0,2*Math.PI);c.fill();}
  $('graph-note').textContent=tr('Qizil nuqta — hozirgi holat. '+(xk==='t'?'Parametrlar o‘zgarmas.':'Qolgan parametrlar va vaqt o‘zgarmas deb olingan.'));
 }
 $('graph-x').onchange=graph;$('graph-y').onchange=graph;if(globalThis.addEventListener)addEventListener('resize',graph);if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{graphSeen=es[es.length-1].isIntersecting;if(graphSeen)graph();}).observe($('graph'));
 // Boshlang'ich grafik to'g'ri gorizontal chiziq bo'lib qolmasligi uchun birinchi o'zgaruvchan bog'lanish tanlanadi.
 (()=>{for(const x of [...$('graph-x').options].map(o=>o.value))for(let j=0;j<names.length;j++){$('graph-x').value=x;$('graph-y').value=String(j);const ys=series().pts.map(p=>p[1]).filter(Number.isFinite);if(Math.max(...ys)-Math.min(...ys)>1e-9*Math.max(...ys.map(Math.abs)))return;}})();
 function table(){$('comparison').hidden=!snapshots.length;if(!snapshots.length)return;$('comparison-head').innerHTML='<tr><th>№</th>'+params.map(p=>`<th>${esc(p.label+(p.unit?', '+p.unit:''))}</th>`).join('')+(model.dynamic?`<th>t, ${esc(tu)}</th>`:'')+result.metrics.map((m,j)=>`<th>${esc(names[j]+(m.unit?', '+m.unit:''))}</th>`).join('')+'</tr>';$('comparison-body').innerHTML=snapshots.map((s,j)=>`<tr><td>${j+1}</td>`+[...s.p,...(model.dynamic?[s.t]:[]),...s.m].map(x=>`<td>${esc(fmt(x))}</td>`).join('')+'</tr>').join('');}
 $('snapshot').onclick=()=>{snapshots.push({p:params.map(p=>values[p.key]),t,m:result.metrics.map(m=>m.value)});if(snapshots.length>12)snapshots.shift();table();};
 $('clear-snapshots').onclick=()=>{snapshots=[];table();};
 // Telegram ichida fayl yuklab bo'lmaydi, shuning uchun jadval nusxalanadi.
 if(TG)$('export').innerHTML=icon('down')+' '+tr('Jadvalni nusxalash');
 $('export').onclick=()=>{const {xk,yi,pts}=series(),p=params.find(q=>q.key===xk),m=result.metrics[yi],cell=x=>'"'+String(x??'').replace(/"/g,'""')+'"',rows=[[tr('Mavzu'),topic.code+' '+topic.title],...params.map(q=>[q.label+(q.unit?', '+q.unit:''),values[q.key]]),[],[p?p.label+(p.unit?', '+p.unit:''):L('Vaqt, {}',tu),names[yi]+(m.unit?', '+m.unit:'')],...pts];if(TG){TG.copy(rows.map(r=>r.join('\t')).join('\n')).then(ok=>toast(tr(ok?'Jadval nusxalandi. Uni xabarga yoki Excelga qo‘ying.':'Nusxalab bo‘lmadi')));return;}const u=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='physicslab-'+slug+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast(tr('CSV fayl yuklandi'));};

 /* O'quv matnlari */
 const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 $('panel-explain').innerHTML=topic.theory.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{const h=b.match(/^###\s+(.+?)(?:\n([\s\S]*))?$/);return h?`<h3>${inline(h[1])}</h3>`+(h[2]?`<p>${inline(h[2])}</p>`:''):/^[-*] /.test(b)?'<ul>'+b.split('\n').map(l=>`<li>${inline(l.replace(/^[-*] /,''))}</li>`).join('')+'</ul>':`<p>${inline(b)}</p>`;}).join('');
 $('panel-formula').innerHTML=`<p class="main-formula">${nice(model.formula)}</p><div class="formulas">`+topic.formulas.map(f=>`<div><span>${esc(f.label)}</span><code>${tex(f.latex)}</code></div>`).join('')+'</div>';
 $('panel-practice').innerHTML=`<ol>`+[['Taxmin.','«{}» ortganda «{}» ortadimi yoki kamayadimi?',A.label,names[0]],['Tajriba.','Uch xil qiymatni tanlab, har safar «Natijani solishtirishga qo‘shish» tugmasini bosing.'],['Grafik.','Gorizontal o‘qqa «{}» ni qo‘ying: bog‘lanish chiziqlimi, kvadratikmi yoki teskarimi?',A.label],['Fazoda ko‘ring.','Sahnani yon va tepadan aylantirib, vektorlar yo‘nalishini tushuntiring.'],['Xulosa.','Natijani formuladan hisoblab tekshiring. Model chegarasini ham yozing.']].map(([head,...x])=>`<li><b>${tr(head)}</b> ${esc(L(...x))}</li>`).join('')+'</ol>';
 const tabs=[...document.querySelectorAll('[role=tab]')],show=(tab,focus)=>{for(const x of tabs){const on=x===tab;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;$('panel-'+x.dataset.tab).hidden=!on;}if(focus)tab.focus();};
 tabs.forEach((x,j)=>{x.addEventListener('click',()=>show(x));x.addEventListener('keydown',e=>{const n={ArrowRight:(j+1)%tabs.length,ArrowLeft:(j+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(n!==undefined){e.preventDefault();show(tabs[n],true);}});});

 /* Topshiriqlar */
 let folded=false;const box=$('mission'),bits=text=>nice(text).replace(/\*(.+?)\*/g,(_,s)=>'<b>'+s.replace(/(\d) (?=\S{1,8}$)/,'$1\u00a0')+'</b>'); // «3 s» ikki qatorga bo'linmasin
 function mission(q){
  box.hidden=false;box.className='mission'+(folded?' folded':'')+(q.just?' won':'')+(q.done?' done':'');
  const stars=q.stars.map((on,i)=>`<button data-open="${i}" class="${on?'on':''}${i===q.n?' now':''}" aria-label="${L(on?'{}-topshiriq, bajarildi':'{}-topshiriq',i+1)}">★</button>`).join('');
  box.innerHTML=`<div class="m-head"><span class="m-stars">${stars}</span><b>${tr(q.done?'Hammasi bajarildi!':q.just?'Ajoyib!':q.options?'Savol':'Topshiriq')}</b><button data-fold aria-label="${tr('Topshiriqni yig‘ish yoki ochish')}" aria-expanded="${!folded}">${icon('fold')}</button></div>`+(q.done?`<p>${tr('Uchala yulduz ham sizniki. Endi erkin tajriba qiling.')}${topics[i+1]?` <a href="${encodeURIComponent(topics[i+1].slug)}.html">${tr('Keyingi mavzu →')}</a>`:''}</p>`:`<p>${bits(q.text)}</p>`+(q.options?`<div class="m-options">${q.options.map(([o,j])=>`<button data-answer="${j}"${q.just?' disabled':''}>${esc(o)}</button>`).join('')}</div>`+(q.wrong?`<small>${tr('Unday emas. Qiymatni o‘zgartirib, natijani kuzating.')}</small>`:''):`<div class="m-foot"><small id="m-now"></small><button data-help>${tr('Maslahat')}</button></div><p class="m-help" id="m-help" hidden></p>`));
  watch=q.rules&&!q.done?q.rules.find(r=>r.metric!==null):null;if(result&&watch)game&&game.show(result.metrics);if(viewer)viewer.card();
 }
 let watch=null;box.onclick=e=>{const b=e.target.closest('button');if(!b||!game)return;if('fold' in b.dataset){folded=!folded;game.view();}else if('help' in b.dataset){$('m-help').innerHTML=bits(game.help(values));$('m-help').hidden=false;if(viewer)viewer.card();}else if(b.dataset.open){folded=false;game.open(Number(b.dataset.open));}else if(b.dataset.answer)game.answer(Number(b.dataset.answer));};
 const party=n=>{sound(n===3?'win':'star');if(calm||!document.createDocumentFragment)return;const f=document.createDocumentFragment(),C=['#b7f76b','#ffd24a','#62d6ff','#ff8ad8','#ff6b5e'];for(let j=0;j<(n===3?70:34);j++){const q=document.createElement('i');q.className='bit';q.style.cssText=`left:${50+(Math.random()-.5)*50}%;background:${C[j%5]};--x:${(Math.random()-.5)*26}rem;--y:${-6-Math.random()*13}rem;--r:${Math.random()*1400-700}deg;animation-delay:${Math.random()*.18}s`;f.append(q);setTimeout(()=>q.remove(),2300);}$('stage-panel').querySelector('.viewport').append(f);};
 const calm=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 game=G.start(topic,model,params,{draw:mission,won:(j,n)=>party(n),miss:()=>sound('no'),aim:()=>{if(viewer){viewer.current.kit.aim=game.aim;draw();}}});
 game.show=m=>{if(!watch)return;const q=m[watch.metric];$('m-now').textContent=L('Hozir: {}',`${names[watch.metric]} = ${fmt(q.value)}${q.unit?' '+q.unit:''}`).replace(/ (?=[^ ]*$)/,'\u00a0');};

 /* 3D ko'rgazma */
 const trouble=text=>{$('scene-error-text').textContent=text;$('scene-reload').hidden=$('scene-error').hidden=false;};$('scene-reload').onclick=()=>location.reload();
 if(!globalThis.THREE||!globalThis.PhysicsViewer||!S.kinds.has(model.kind)){trouble(tr('3D tasvir fayllaridan biri yuklanmadi. Hisoblash va grafiklar quyida ishlayveradi.'));$('scene').hidden=$('hint').hidden=true;}
 else try{viewer=new PhysicsViewer($('scene'));viewer.load(model,accent,probe,params,topic.title);viewer.current.kit.aim=game.aim;}catch(err){console.error(err);viewer=null;$('scene-error').hidden=false;$('scene').hidden=$('hint').hidden=true;}
 game.view();refresh();
 globalThis.PhysicsLab={model,params,game,get viewer(){return viewer;},get values(){return {...values};},get time(){return {t,vt,duration,playing};},set(v){Object.assign(values,v);duration=model.duration(values);sync();refresh();if(viewer)viewer.reframe(true);},seek(u,v){setPlaying(false);t=model.dynamic?u*duration:0;vt=v;frame();viewer.render();}};
 if(!viewer)return;

 /* Qo'l bilan boshqarish: sahnadagi jismni surish parametrni o'zgartiradi. */
 const bubble=$('bubble'),unitOf=p=>p.unit?' '+p.unit:'',kit=()=>viewer.current.kit;
 const host={params,values:()=>({...values,'@t':t}),time:()=>({t,T:duration,loop:!model.once}),whole:k=>model.integer.includes(k),once:!!model.once,running:()=>playing,calm,
  /** Sahnani ko'rsatmasdan boshqa qiymatda ko'rib chiqadi; null — asl holatiga qaytaradi. */
  pose(v,at){if(!v){draw();return;}v={...v};delete v['@t'];const T=model.duration(v),x=at!==undefined?at:model.dynamic?Math.min(1,t/duration)*T:0;viewer.current.update(v,model.evaluate(v,x),x,vt);},
  begin(g){was=playing;if(g.zero??(model.once&&!g.turn&&!g.keys.includes('@t'))){t=0;hold=0;if(playing)setPlaying(false);else setPlaying(false);frame();}kit().held=g;kit().easing=false;fade();awake=60;},
  change(put){if('@t' in put){t=model.once?E.clamp(put['@t'],0,duration):((put['@t']%duration)+duration)%duration;hold=0;frame();}else apply(put);},
  end(g,old){kit().held=null;kit().easing=true;easing=.9;if(old){const {'@t':q,...v}=old;values=v;rescale();if(g.keys.includes('@t'))t=q;sync();}else if(g.go){t=0;hold=0;setPlaying(true);}refresh();refit();awake=60;},
  tap(act){awake=60;fade();if(act==='play')$('play').onclick();else if(act==='reset')$('reset').onclick();else{const r=typeof act==='function'?act({...values},{t,T:duration,playing}):act;if(r){apply(r,true);kit().easing=true;easing=.9;refresh();refit();}else draw();}},
  text:k=>{if(k==='@t')return tr(`t = ${fmt(t)} ${tu}`);const p=params.find(q=>q.key===k);return p?`${p.label} = ${fmt(values[k])}${unitOf(p)}`:'';},
  say(text,x,y,tip,touch){text=text&&tr(text);bubble.hidden=!text;if(!text)return;bubble.textContent=text;bubble.className=tip?'tip':'';const w=viewer.w,half=Math.min(w/2-6,bubble.offsetWidth/2+6);bubble.style.left=Math.min(w-half,Math.max(half,x))+'px';bubble.style.top=Math.max(34,y-(touch?74:tip?46:58))+'px';}};
 const hands=new PhysicsHands(viewer,host);hands.setup();viewer.reframe(true);
 const list=[...new Set([...kit().grabs.map(g=>g.say),...kit().taps.map(g=>g.say)].filter(Boolean).map(tr))];if(list.length){$('task-title').textContent=tr('Qo‘lingiz bilan');$('task').innerHTML=list.map(x=>`<span>${esc(x[0].toUpperCase()+x.slice(1))}</span>`).join('');}

 /* Ovoz: tajribaning o'zi chiqaradigan tovushlar (score.js), joyning aks-sadosi. Kerakli tovushlar sahna ochilib bo'lgach hisoblab qo'yiladi. */
 const Z=globalThis.PhysicsSound,world=kit().view.world||['lab'],score=Z&&globalThis.PhysicsScore?PhysicsScore.runner(topic,model,params,world,Z):null;
 if(score){Z.place(...world);setTimeout(()=>Z.need(PhysicsScore.names(topic,model,params,world,PhysicsSoundBank.has,S.builders[model.kind])),500);}

 // Telefon xotirasi yetmaganda brauzer 3D tasvirni o'chirib qo'yadi: o'zi tiklanmasa, qayta yuklash taklif qilinadi.
 let lost=0;viewer.onlost=v=>{clearTimeout(lost);if(!v){$('scene-error').hidden=true;return;}lost=setTimeout(()=>trouble(tr('3D tasvir to‘xtab qoldi.')),2500);};
 viewer.onfollow=on=>{$('follow').hidden=!on;};
 let hinted=true;function fade(){if(!hinted)return;hinted=false;$('hint').style.opacity='0';viewer.dirty=true;}setTimeout(fade,14000);
 $('scene').addEventListener('pointerdown',()=>{awake=60;$('view-menu').hidden=true;});$('scene').addEventListener('wheel',()=>{awake=60;},{passive:true});
 $('scene').addEventListener('keydown',e=>{const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key],m={ArrowLeft:[-1,0,0],ArrowRight:[1,0,0],ArrowUp:[0,1,0],ArrowDown:[0,-1,0]}[e.key];awake=60;if(d){if(e.shiftKey)viewer.shift(...m);else viewer.rotate(...d);e.preventDefault();}else if(e.key==='+'||e.key==='=')viewer.zoom(.88);else if(e.key==='-')viewer.zoom(1.14);else if(e.key===' '){$('play').onclick();e.preventDefault();}});
 let visible=true;if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;}).observe($('stage-panel'));
 // Bir martalik tajribani foydalanuvchining o'zi boshlaydi; davriy hodisa esa o'zi ketayotgan bo'ladi.
 if(url.searchParams.get('pauza')===null)setPlaying(!calm&&!model.once);
 let last=0,idle=true,awake=60,odd=false;const tick=now=>{requestAnimationFrame(tick);const ms=last?now-last:0,real=Math.min(ms/1000,.1),dt=Math.min(ms/1000,.2)*speed;last=now;if(document.hidden||!visible){if(!idle&&Z)Z.sweep(true);idle=true;return;}
  const K=kit(),go=playing&&!K.held;live.dt=real;live.playing=go;
  if(go){vt+=dt;if(model.dynamic){if(model.once&&t>=duration){hold+=real;if(hold>.5)setPlaying(false);}else{t+=dt*rate();if(t>=duration)t=model.once?duration:t%duration;}frame();}else draw();}
  else if(easing>0||K.held)draw();
  if(easing>0){easing-=real;if(easing<=0){K.easing=false;draw();}}
  game.step(real,values,result.metrics,t,duration,!!K.held);if(score){score.frame({p:values,s:result.scene,m:result.metrics,t,T:duration,vt,dt:real,go,held:K.held});Z.sweep();}
  // Tajriba to'xtab turganda ham atrof jonli: bulut, suv, soat. Uzoq tegilmasa, batareyani tejash uchun to'xtaydi.
  if(!go&&(awake-=real)>0&&(odd=!odd))viewer.dirty=true;
  viewer.render(real);if(go&&!idle)viewer.pace(ms);idle=false;};requestAnimationFrame(tick);
}
/** Seed'dagi LaTeX → HTML. Tarmoqqa bog'liq bo'lmasligi uchun MathJax'siz. Notanish buyruq <mark> ichida chiqadi: test shuni ushlaydi. */
function tex(src){
 const SIGN={subset:'⊂',supset:'⊃',alpha:'α',beta:'β',gamma:'γ',Gamma:'Γ',delta:'δ',Delta:'Δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',Theta:'Θ',kappa:'κ',lambda:'λ',Lambda:'Λ',mu:'μ',nu:'ν',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',varphi:'φ',Phi:'Φ',chi:'χ',psi:'ψ',Psi:'Ψ',omega:'ω',Omega:'Ω',ell:'ℓ',hbar:'ħ',partial:'∂',infty:'∞',sum:'Σ',int:'∫',cdot:'·',times:'×',pm:'±',mp:'∓',approx:'≈',sim:'~',propto:'∝',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',ll:'≪',gg:'≫',to:'→',rightarrow:'→',Rightarrow:'⇒',Leftrightarrow:'⇔',nabla:'∇',iint:'∬',iiint:'∭',oint:'∮',prod:'Π',in:'∈',cup:'∪',cap:'∩',langle:'⟨',rangle:'⟩',triangle:'△',cong:'≅',equiv:'≡',wedge:'∧',mapsto:'↦',lVert:'‖',rVert:'‖',parallel:'∥',perp:'⊥',angle:'∠',circ:'°',ldots:'…',dots:'…',cdots:'⋯',odot:'⊙',oplus:'⊕',star:'★',quad:' ',qquad:' ',displaystyle:'',limits:''};
 const WORD=['sin','cos','tan','cot','sinh','cosh','tanh','det','lim','arg','deg','arcsin','arccos','arctan','ln','log','exp','max','min'],TEXT=['text','mathrm','mathbf','textbf','operatorname'];
 const T=(I.lang==='en'?String(src).replace(/\{,\}/g,'.'):String(src)).match(/\\[A-Za-z]+|\\?[\s\S]/g)||[],box=(name,html)=>`<span class="${name}">${html}</span>`;let i=0,low=0;
 const skip=()=>{while(T[i]===' ')i++;},times=html=>html.replace(/·/g,'<span class="times">·</span>');
 const arg=()=>{skip();if(T[i]==='{'){i++;return run();}return i<T.length?atom(T[i++],''):'';};
 const plain=before=>{skip();let s='';if(T[i]==='{')for(i++;i<T.length&&T[i]!=='}';i++)s+=T[i];i++;return times(esc(low||/°$/.test(before)?s:I.unit(s)));};
 function run(){let html='';while(i<T.length){const t=T[i++];if(t==='}')break;html+=atom(t,html);}return html;}
 function atom(t,before){
  if(t==='{')return run();
  if(t==='_'){low++;const q=arg();low--;return `<sub>${q}</sub>`;} // indeksdagi yozuv birlik emas: T_{C-14} da C — uglerod
  if(t==='^'){const up=arg();if(up==='°')return up;
   // Yadro belgisi (^{A}_{Z}X): asosidan oldin turgan daraja va indeks ustma-ust yoziladi.
   if(T[i]==='_'&&/(^|\s)$/.test(before)){i++;return box('nuclide',`<sup>${up}</sup><sub>${arg()}</sub>`);}return `<sup>${up}</sup>`;}
  if(t[0]!=='\\'||t.length<2)return t==='-'?'−':t==="'"||t==='’'?'′':esc(t);
  const c=t.slice(1);
  if(c==='left'||c==='right'){if(T[i]==='.')i++;return '';}
  if(/^[dt]?frac$/.test(c)){const top=arg();return box('frac',`<span>${top}</span><span>${arg()}</span>`);}
  if(c==='sqrt'){let n='';if(T[i]==='['){for(i++;i<T.length&&T[i]!==']';i++)n+=T[i];i++;n=`<sup>${esc(n)}</sup>`;}return n+box('root',`<svg viewBox="0 0 9 20" preserveAspectRatio="none" role="img" aria-label="${tr('ildiz ostida')}"><path d="M0 12.6 2.2 11.4 5 19.4 9 0"/></svg>`+arg());}
  if(c==='vec')return box('vec','<svg viewBox="0 0 12 5" aria-hidden="true"><path d="M0 2.5H11.4M8.6.4 11.4 2.5 8.6 4.6"/></svg>'+arg());
  if(c==='overline'||c==='bar')return box('over',arg());
  if(c==='dot')return box('dotted',arg());
  if(c==='boxed')return arg();
  if(TEXT.includes(c))return box('upright',plain(before));
  if(WORD.includes(c)){skip();return box('upright word',c);}
  if(c in SIGN){
   // «ΔT», «Σm» va «0, ±1» orasiz yoziladi; «Δ = mλ» dagi bo'sh joy esa qoladi.
   if((c==='Delta'||c==='sum')&&T.slice(i).find(x=>x!==' ')!=='='||c==='pm'&&/(^|,)\s*$/.test(before))skip();
   return times(SIGN[c]);}
  if(c==='!')return '';
  return /^[,;: ]$/.test(c)?' ':/^[A-Za-z]/.test(c)?`<mark>${esc(t)}</mark>`:esc(c);
 }
 let html='';while(i<T.length)html+=run();return html;
}
globalThis.PhysicsTex=tex;
})();
