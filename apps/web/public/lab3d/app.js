/* Sahifa mantig'i: katalog, parametrlar, vaqt, grafik, solishtirish va o'quv matnlari. */
(function(){'use strict';
const E=globalThis.PhysicsEngine,S=globalThis.PhysicsScenes,catalog=globalThis.PHYSICS_CATALOG;
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=catalog.flatMap(s=>s.topics.map(t=>({...t,section:s})));
const store={get(k){try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[];}catch{return [];}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}};
const FAV='physicslab-favorites-v2',DONE='physicslab-completed-v2';let favorites=store.get(FAV),done=store.get(DONE);
let toastTimer=0;function toast(m){const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true;},2600);}
const fmt=x=>S.fmt(x);
const url=new URL(location.href),slug=document.body.dataset.topic,topic=topics.find(t=>t.slug===slug);
$('sections').innerHTML=catalog.map(s=>`<a href="index.html?bolim=${encodeURIComponent(s.slug)}"${topic&&topic.section.slug===s.slug?' aria-current="true"':''}><i style="background:${esc(s.color)}"></i>${esc(s.titleUz)}<small>${s.topics.length}</small></a>`).join('');
if(topic)detail(topic);else index();

function index(){
 $('catalog-view').hidden=false;$('detail-view').hidden=true;
 $('section-select').innerHTML='<option value="">Barcha bo‘limlar</option>'+catalog.map(s=>`<option value="${esc(s.slug)}">${esc(s.code+'. '+s.titleUz)}</option>`).join('');
 const q=url.searchParams.get('q')||'',b=url.searchParams.get('bolim')||'';$('search').value=q;$('section-select').value=catalog.some(s=>s.slug===b)?b:'';
 const norm=s=>String(s).toLocaleLowerCase().replace(/[‘’ʻʼ`´]/g,"'");
 function render(){
  const words=norm($('search').value).split(/\s+/).filter(Boolean),sec=$('section-select').value,mode=$('filter').value;
  const list=topics.filter(t=>(!sec||t.section.slug===sec)&&(mode==='favorites'?favorites.includes(t.slug):mode==='done'?done.includes(t.slug):true)&&words.every(w=>norm([t.code,t.titleUz,t.titleEn,t.summary,t.section.titleUz,E.models[t.code].formula,...t.keywords].join(' ')).includes(w)));
  $('cards').innerHTML=list.map(t=>`<a class="topic-card" href="${encodeURIComponent(t.slug)}.html" style="--c:${esc(t.section.color)}"><span class="card-top"><b>${esc(t.code)}</b><i>3D</i>${favorites.includes(t.slug)?'<em title="Saqlangan">★</em>':''}${done.includes(t.slug)?'<em title="O‘rganilgan">✓</em>':''}</span><strong>${esc(t.titleUz)}</strong><span>${esc(t.summary)}</span><code>${esc(E.models[t.code].formula.split(';')[0])}</code></a>`).join('');
  $('empty').hidden=list.length>0;$('result-count').textContent=list.length+' ta tajriba';const s=catalog.find(x=>x.slug===sec);$('catalog-title').textContent=s?s.titleUz:'Kashfiyotni boshlang';
 }
 $('search').addEventListener('input',render);$('section-select').addEventListener('change',render);$('filter').addEventListener('change',render);
 if(!$('filter').value)$('filter').value='all';render();
}

function detail(topic){
 const model=E.models[topic.code],params=model.parameters||[topic.sim.paramA,topic.sim.paramB,...model.extra],accent=parseInt(topic.section.color.slice(1),16);
 const integer=p=>['n','Z','N','A','m'].includes(p.key)&&['6.11','8.8','13.3','13.4','13.6','13.7'].includes(topic.code);
 let values=Object.fromEntries(params.map(p=>[p.key,p.value])),t=0,vt=0,hold=0,playing=false,speed=1,duration=model.duration(values),snapshots=[],viewer=null,stale=true;
 // Real davomiylik 3–20 s bo'lsa real vaqtda, aks holda ~10 s ga moslab o'ynatiladi.
 const rate=()=>model.timeUnit==='s'&&duration>=3&&duration<=20?1:duration/k10();const k10=()=>model.timeUnit==='s'&&duration<3?6:10;
 $('catalog-view').hidden=true;$('detail-view').hidden=false;
 $('breadcrumb').textContent=topic.titleUz;$('topic-code').textContent=topic.code+' / '+topic.section.titleUz;$('topic-title').textContent=topic.titleUz;$('topic-summary').textContent=topic.summary;$('assumptions').textContent=model.assumptions;
 const i=topics.indexOf(topic);for(const [id,n,a] of [['previous',topics[i-1],'← '],['next',topics[i+1],' →']]){const el=$(id);el.hidden=!n;if(n){el.href=encodeURIComponent(n.slug)+'.html';el.textContent=id==='next'?n.code+' '+n.titleUz+a:a+n.code+' '+n.titleUz;}}
 const flags=()=>{const f=favorites.includes(slug),d=done.includes(slug);$('favorite').textContent=f?'★ Saqlangan':'☆ Saqlash';$('favorite').setAttribute('aria-pressed',String(f));$('complete').textContent=d?'✓ O‘rganildi':'✓ O‘rgandim';$('complete').setAttribute('aria-pressed',String(d));};flags();
 const toggle=l=>l.includes(slug)?l.filter(x=>x!==slug):[...l,slug];
 $('favorite').onclick=()=>{favorites=toggle(favorites);if(!store.set(FAV,favorites))toast('Brauzer xotirasi mavjud emas');flags();};
 $('complete').onclick=()=>{done=toggle(done);if(!store.set(DONE,done))toast('Brauzer xotirasi mavjud emas');flags();};
 const A=params[0],B=params[1];$('task').textContent=`Boshqa qiymatlarni o‘zgartirmay, «${A.label}» ni ikki marta oshiring. Natija qanday o‘zgaradi? Avval taxmin qiling, keyin «${B.label}» bilan ham takrorlang.`;

 $('controls').innerHTML=params.map(p=>`<div class="control"><div><label for="range-${esc(p.key)}">${esc(p.label)}</label><span><input id="number-${esc(p.key)}" type="number" inputmode="decimal" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.value}" aria-label="${esc(p.label)} qiymati"> <small>${esc(p.unit)}</small></span></div><input id="range-${esc(p.key)}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.value}"><div class="limits"><small>${p.min}</small><small>${p.max} ${esc(p.unit)}</small></div></div>`).join('');
 function sync(){for(const p of params){$('range-'+p.key).value=String(values[p.key]);$('number-'+p.key).value=String(values[p.key]);}}
 function setValue(p,raw,source){let v=Number(raw);if(raw===''||!Number.isFinite(v))return;v=E.clamp(v,p.min,p.max);if(integer(p))v=Math.round(v);values={...values,[p.key]:v};if(source!=='range')$('range-'+p.key).value=String(v);if(source!=='number'||v!==Number(raw))$('number-'+p.key).value=String(v);const u=t/duration;duration=model.duration(values);t=model.dynamic?Math.min(1,u)*duration:0;hold=0;refresh();refit();}
 for(const p of params){$('range-'+p.key).addEventListener('input',e=>setValue(p,e.target.value,'range'));$('number-'+p.key).addEventListener('input',e=>setValue(p,e.target.value,'number'));$('number-'+p.key).addEventListener('change',()=>sync());}
 $('defaults').onclick=()=>{values=Object.fromEntries(params.map(p=>[p.key,p.value]));duration=model.duration(values);t=0;hold=0;sync();refresh();if(viewer)viewer.resetView();};

 let result=model.evaluate(values,t),names=result.metrics.map(m=>m.label);
 $('metrics').innerHTML=result.metrics.map((m,j)=>`<div class="metric"><span>${esc(m.label)}</span><strong><b id="metric-${j}"></b> <small>${esc(m.unit)}</small></strong></div>`).join('');
 function readout(){result.metrics.forEach((m,j)=>{$('metric-'+j).textContent=fmt(m.value);});$('warning').hidden=!result.warning;$('warning').textContent=result.warning||'';
  $('clock').textContent=model.dynamic?`t = ${fmt(t)} ${model.timeUnit}`:'Muvozanat holati';$('timeline').value=String(Math.round(model.dynamic?t/duration*1000:0));}
 // Kamera sahnaning butun harakatini sig'dirishi uchun vaqtning olti nuqtasi ko'rib chiqiladi.
 function probe(cb){for(let j=0;j<=5;j++){const x=model.dynamic?duration*j/5:0;viewer.current.update(values,model.evaluate(values,x),x,vt+j*1.7);cb();}viewer.current.update(values,result,t,vt);}
 let fitTimer=0;const refit=()=>{clearTimeout(fitTimer);fitTimer=setTimeout(()=>viewer&&viewer.reframe(false),160);};
 function draw(){if(viewer)viewer.update(values,result,t,vt);}
 function frame(){result=model.evaluate(values,t);readout();draw();if($('graph-x').value==='t')graph();}
 function refresh(){$('timescale').textContent=model.dynamic?`${fmt(duration)} ${model.timeUnit}`+(rate()===1?' (real vaqt)':` · 1 s = ${fmt(rate())} ${model.timeUnit}`):'';frame();if($('graph-x').value!=='t')graph();}
 $('timeline').disabled=!model.dynamic;
 $('timeline').oninput=e=>{if(!model.dynamic)return;setPlaying(false);const n=Number(e.target.value)/1000*duration;vt=Math.max(0,vt+(n-t)/rate());t=n;hold=0;frame();};
 function setPlaying(v){playing=v;$('play').textContent=v?'❚❚ To‘xtatish':'▶ Boshlash';$('play').setAttribute('aria-pressed',String(v));}
 $('play').onclick=()=>{if(!playing&&model.once&&t>=duration){t=0;hold=0;}setPlaying(!playing);};
 $('reset').onclick=()=>{t=0;vt=0;hold=0;setPlaying(false);frame();};
 $('speed').onchange=()=>{speed=Number($('speed').value)||1;};
 $('grid-toggle').onchange=()=>viewer&&viewer.showGrid($('grid-toggle').checked);
 $('label-toggle').onchange=()=>viewer&&viewer.showLabels($('label-toggle').checked);
 $('spin-toggle').onchange=()=>{if(viewer)viewer.autoRotate=$('spin-toggle').checked;};
 $('view-reset').onclick=()=>viewer&&viewer.resetView();$('zoom-in').onclick=()=>viewer&&viewer.zoom(.82);$('zoom-out').onclick=()=>viewer&&viewer.zoom(1.22);
 $('fullscreen').onclick=()=>{const p=$('stage-panel');if(document.fullscreenElement)document.exitFullscreen();else if(p.requestFullscreen)p.requestFullscreen().catch(()=>toast('To‘liq ekran bu brauzerda mavjud emas'));else toast('To‘liq ekran bu brauzerda mavjud emas');};

 /* Grafik */
 $('graph-x').innerHTML=(model.dynamic?`<option value="t">Vaqt, ${esc(model.timeUnit)}</option>`:'')+params.map(p=>`<option value="${esc(p.key)}">${esc(p.label+(p.unit?', '+p.unit:''))}</option>`).join('');
 $('graph-y').innerHTML=result.metrics.map((m,j)=>`<option value="${j}">${esc(m.label+(m.unit?', '+m.unit:''))}</option>`).join('');
 let cache={key:'',pts:[]};
 function series(){const xk=$('graph-x').value,yi=Number($('graph-y').value)||0,key=xk+'|'+yi+'|'+(xk==='t'?JSON.stringify(values):JSON.stringify({...values,[xk]:0})+t);if(cache.key===key)return {xk,yi,pts:cache.pts};const pts=[],p=params.find(q=>q.key===xk),N=160;for(let j=0;j<=N;j++){let x,m;if(xk==='t'){x=duration*j/N;m=model.evaluate(values,x);}else{x=p.min+(p.max-p.min)*j/N;if(integer(p))x=Math.round(x);const v={...values,[xk]:x};m=model.evaluate(v,model.dynamic?Math.min(t,model.duration(v)):0);}pts.push([x,m.metrics[yi]?m.metrics[yi].value:null]);}cache={key,pts};return {xk,yi,pts};}
 function graph(){
  const cv=$('graph'),c=cv.getContext('2d'),{xk,yi,pts}=series(),W=cv.clientWidth||1000,small=W<560,H=small?230:300,r=Math.min(globalThis.devicePixelRatio||1,2),L=small?66:92,Rr=small?14:22,Tp=14,Bt=small?34:44,ys=pts.map(p=>p[1]).filter(y=>y!==null&&Number.isFinite(y));
  if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r);}
  c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H);c.font=(small?12:15)+'px system-ui,sans-serif';c.fillStyle='#617066';if(!ys.length){c.textAlign='center';c.fillText('Bu shartlarda qiymat aniqlanmagan',W/2,H/2);return;}
  let y0=Math.min(...ys),y1=Math.max(...ys);if(y0>0&&y0<.5*y1)y0=0;if(y1<0&&y1>.5*y0)y1=0;if(y1-y0<=1e-12*Math.max(Math.abs(y0),Math.abs(y1),1e-300)){const d=Math.abs(y1)*.1||1;y0-=d;y1+=d;}
  const x0=pts[0][0],x1=pts[pts.length-1][0],X=x=>L+(W-L-Rr)*(x-x0)/((x1-x0)||1),Y=y=>H-Bt-(H-Tp-Bt)*(y-y0)/(y1-y0);
  c.strokeStyle='#e1e7de';c.lineWidth=1;for(let j=0;j<=4;j++){const y=y0+(y1-y0)*j/4,x=x0+(x1-x0)*j/4;c.beginPath();c.moveTo(L,Y(y));c.lineTo(W-Rr,Y(y));c.stroke();c.textAlign='right';c.fillText(fmt(y),L-9,Y(y)+5);c.textAlign='center';const s=fmt(x),m=c.measureText(s);c.fillText(s,Math.min(X(x),W-2-(m?m.width/2:0)),H-(small?10:16));}
  c.strokeStyle='#3f8f3a';c.lineWidth=3;c.beginPath();let pen=false;for(const [x,y] of pts){if(y===null||!Number.isFinite(y)){pen=false;continue;}if(pen)c.lineTo(X(x),Y(y));else c.moveTo(X(x),Y(y));pen=true;}c.stroke();
  const cx=xk==='t'?t:values[xk],cy=result.metrics[yi]?result.metrics[yi].value:null;if(cy!==null&&Number.isFinite(cy)&&cy>=y0-1e-9*Math.abs(y0)&&cy<=y1+1e-9*Math.abs(y1)){c.fillStyle='#e4572e';c.beginPath();c.arc(X(cx),Y(cy),6,0,2*Math.PI);c.fill();}
  $('graph-note').textContent='Qizil nuqta — hozirgi holat. '+(xk==='t'?'Parametrlar o‘zgarmas.':'Qolgan parametrlar va vaqt o‘zgarmas deb olingan.');
 }
 $('graph-x').onchange=graph;$('graph-y').onchange=graph;if(globalThis.addEventListener)addEventListener('resize',graph);
 // Boshlang'ich grafik to'g'ri gorizontal chiziq bo'lib qolmasligi uchun birinchi o'zgaruvchan bog'lanish tanlanadi.
 (()=>{for(const x of [...$('graph-x').options].map(o=>o.value))for(let j=0;j<names.length;j++){$('graph-x').value=x;$('graph-y').value=String(j);const ys=series().pts.map(p=>p[1]).filter(Number.isFinite);if(Math.max(...ys)-Math.min(...ys)>1e-9*Math.max(...ys.map(Math.abs)))return;}})();
 function table(){$('comparison').hidden=!snapshots.length;if(!snapshots.length)return;$('comparison-head').innerHTML='<tr><th>№</th>'+params.map(p=>`<th>${esc(p.label+(p.unit?', '+p.unit:''))}</th>`).join('')+(model.dynamic?`<th>t, ${esc(model.timeUnit)}</th>`:'')+result.metrics.map(m=>`<th>${esc(m.label+(m.unit?', '+m.unit:''))}</th>`).join('')+'</tr>';$('comparison-body').innerHTML=snapshots.map((s,j)=>`<tr><td>${j+1}</td>`+[...s.p,...(model.dynamic?[s.t]:[]),...s.m].map(x=>`<td>${esc(fmt(x))}</td>`).join('')+'</tr>').join('');}
 $('snapshot').onclick=()=>{snapshots.push({p:params.map(p=>values[p.key]),t,m:result.metrics.map(m=>m.value)});if(snapshots.length>12)snapshots.shift();table();};
 $('clear-snapshots').onclick=()=>{snapshots=[];table();};
 $('export').onclick=()=>{const {xk,yi,pts}=series(),p=params.find(q=>q.key===xk),m=result.metrics[yi],cell=x=>'"'+String(x??'').replaceAll('"','""')+'"',rows=[['Mavzu',topic.code+' '+topic.titleUz],...params.map(q=>[q.label+(q.unit?', '+q.unit:''),values[q.key]]),[],[p?p.label+(p.unit?', '+p.unit:''):'Vaqt, '+model.timeUnit,m.label+(m.unit?', '+m.unit:'')],...pts];const u=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='physicslab-'+slug+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('CSV fayl yuklandi');};

 /* O'quv matnlari */
 const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
 $('panel-explain').innerHTML=topic.theory.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{const h=b.match(/^###\s+(.+?)(?:\n([\s\S]*))?$/);return h?`<h3>${inline(h[1])}</h3>`+(h[2]?`<p>${inline(h[2])}</p>`:''):/^[-*] /.test(b)?'<ul>'+b.split('\n').map(l=>`<li>${inline(l.replace(/^[-*] /,''))}</li>`).join('')+'</ul>':`<p>${inline(b)}</p>`;}).join('');
 $('panel-formula').innerHTML=`<p class="main-formula">${esc(model.formula)}</p><div class="formulas">`+topic.formulas.map(f=>`<div><span>${esc(f.label)}</span><code>${tex(f.latex)}</code></div>`).join('')+'</div>';
 $('panel-practice').innerHTML=`<ol><li><b>Taxmin.</b> «${esc(A.label)}» ortganda «${esc(names[0])}» ortadimi yoki kamayadimi?</li><li><b>Tajriba.</b> Uch xil qiymatni tanlab, har safar «Natijani solishtirishga qo‘shish» tugmasini bosing.</li><li><b>Grafik.</b> Gorizontal o‘qqa «${esc(A.label)}» ni qo‘ying: bog‘lanish chiziqlimi, kvadratikmi yoki teskarimi?</li><li><b>Fazoda ko‘ring.</b> Sahnani yon va tepadan aylantirib, vektorlar yo‘nalishini tushuntiring.</li><li><b>Xulosa.</b> Natijani formuladan hisoblab tekshiring. Model chegarasini ham yozing.</li></ol>`;
 const tabs=[...document.querySelectorAll('[role=tab]')],show=(tab,focus)=>{for(const x of tabs){const on=x===tab;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;$('panel-'+x.dataset.tab).hidden=!on;}if(focus)tab.focus();};
 tabs.forEach((x,j)=>{x.addEventListener('click',()=>show(x));x.addEventListener('keydown',e=>{const n={ArrowRight:(j+1)%tabs.length,ArrowLeft:(j+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(n!==undefined){e.preventDefault();show(tabs[n],true);}});});

 /* 3D ko'rgazma */
 if(globalThis.PhysicsViewer){try{viewer=new PhysicsViewer($('scene'));viewer.reserved=[142,52];viewer.load(model,accent,probe);}catch(err){console.error(err);viewer=null;$('scene-error').hidden=false;$('scene').hidden=true;}}
 refresh();
 globalThis.PhysicsLab={model,params,get viewer(){return viewer;},set(v){Object.assign(values,v);duration=model.duration(values);sync();refresh();if(viewer)viewer.reframe(true);},seek(u,v){setPlaying(false);t=model.dynamic?u*duration:0;vt=v;frame();viewer.render();}};
 if(!viewer)return;
 $('scene').addEventListener('keydown',e=>{const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(d){viewer.rotate(...d);e.preventDefault();}else if(e.key==='+'||e.key==='=')viewer.zoom(.88);else if(e.key==='-')viewer.zoom(1.14);else if(e.key===' '){$('play').onclick();e.preventDefault();}});
 let visible=true;if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;}).observe($('stage-panel'));
 const calm=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(url.searchParams.get('pauza')===null)setPlaying(!calm);
 let last=0,idle=true;const tick=now=>{requestAnimationFrame(tick);const ms=last?now-last:0,dt=Math.min(ms/1000,.2)*speed;last=now;if(document.hidden||!visible){idle=true;return;}
  if(playing){vt+=dt;if(model.dynamic){if(model.once&&t>=duration){hold+=dt;if(hold>1.6){t=0;hold=0;}}else{t+=dt*rate();if(t>=duration)t=model.once?duration:t%duration;}frame();}else draw();}
  viewer.render();if(playing&&!idle)viewer.pace(ms);idle=false;};requestAnimationFrame(tick);
}
/** Seed'dagi sodda LaTeX → o'qiladigan matn (tarmoqqa bog'liq bo'lmasligi uchun MathJax'siz). */
function tex(src){
 let s=esc(src);const G={alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',theta:'θ',Theta:'Θ',omega:'ω',Omega:'Ω',lambda:'λ',mu:'μ',nu:'ν',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',varphi:'φ',Phi:'Φ',varepsilon:'ε',epsilon:'ε',eta:'η',cdot:'·',times:'×',approx:'≈',leq:'≤',le:'≤',geq:'≥',ge:'≥',neq:'≠',ne:'≠',sum:'Σ',int:'∫',infty:'∞',to:'→',rightarrow:'→',Rightarrow:'⇒',pm:'±',mp:'∓',parallel:'∥',perp:'⊥',circ:'°',propto:'∝',ll:'≪',gg:'≫',hbar:'ħ',quad:' ',qquad:' ',ldots:'…',dots:'…',cdots:'⋯',sin:'sin',cos:'cos',tan:'tan',ln:'ln',log:'log',exp:'exp',arcsin:'arcsin',arctan:'arctan',max:'max',min:'min',psi:'ψ',Psi:'Ψ',chi:'χ',kappa:'κ',xi:'ξ',zeta:'ζ',ell:'ℓ',partial:'∂',angle:'∠',star:'★',oplus:'⊕',odot:'⊙'};
 s=s.replace(/\\left|\\right|\\!|\\displaystyle|\\limits/g,'').replace(/\\[,;: ]/g,' ').replace(/\{,\}/g,',').replace(/\\%/g,'%');
 const arg='\\{((?:[^{}]|\\{(?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*\\})*)\\}';let prev;
 const rule=[[new RegExp('\\\\[dt]?frac'+arg+arg),(m,a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`],[/\\sqrt\[([^\]]+)\]/,(m,a)=>`<sup>${a}</sup>\\sqrt`],[new RegExp('\\\\sqrt'+arg),(m,a)=>`√<span class="root">${a}</span>`],[new RegExp('\\\\(?:text|mathrm|mathbf|operatorname|textbf)'+arg),(m,a)=>a],[new RegExp('\\\\vec'+arg),(m,a)=>`<span class="vec">${a}</span>`],[new RegExp('\\\\(?:overline|bar)'+arg),(m,a)=>`<span class="over">${a}</span>`],[new RegExp('\\\\boxed'+arg),(m,a)=>a],[new RegExp('_'+arg),(m,a)=>`<sub>${a}</sub>`],[new RegExp('\\^'+arg),(m,a)=>`<sup>${a}</sup>`]];
 for(let n=0;n<60;n++){prev=s;for(const [r,f] of rule)s=s.replace(r,f);if(prev===s)break;}
 s=s.replace(/\\([A-Za-z]+)/g,(m,a)=>a in G?G[a]:a);
 return s.replace(/_(\w|[^\s<\w])/g,'<sub>$1</sub>').replace(/\^(\w|[^\s<\w])/g,'<sup>$1</sup>').replace(/[{}]/g,'').replace(/\\/g,'');
}
globalThis.PhysicsTex=tex;
})();
