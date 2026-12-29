/* O'yin qismi: topshiriqlar, savol, yulduzlar va daraja. Topshiriqlar matni va sharti play.js da. */
(function(){'use strict';
const KEY='physicslab-stars-v1',PLAY=globalThis.PHYSICS_PLAY=globalThis.PHYSICS_PLAY||{},E=globalThis.PhysicsEngine,{tr,f,num:local,play:translated}=globalThis.PhysicsI18n;
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch{return {};}},save=v=>{try{localStorage.setItem(KEY,JSON.stringify(v));return true;}catch{return false;}};
const count=n=>(n&1)+(n>>1&1)+(n>>2&1);
const LEVELS=[[0,'Kuzatuvchi'],[9,'Shogird'],[30,'Laborant'],[75,'Tajribachi'],[150,'Tadqiqotchi'],[260,'Olim'],[400,'Professor'],[540,'Akademik']];
/** Shart: "0~60±2 & theta<45". Son — ko'rsatkich tartib raqami, so'z — parametr kaliti. */
function rule(text){
 return String(text).split('&').map(s=>{const q=s.trim().match(/^(\w+)\s*([~<>=])\s*(-?[\d.]+(?:e-?\d+)?)(?:±([\d.]+(?:e-?\d+)?))?$/);if(!q)throw Error('Topshiriq sharti: '+text);const x=Number(q[3]);return {name:q[1],metric:/^\d+$/.test(q[1])?Number(q[1]):null,op:q[2],x,tol:q[4]?Number(q[4]):Math.abs(x)*.02};});
}
const passes=(rules,m,p)=>rules.every(r=>{const v=r.metric===null?p[r.name]:m[r.metric];if(v===null||v===undefined||!Number.isFinite(v))return false;return r.op==='~'?Math.abs(v-r.x)<=r.tol+1e-9*Math.abs(r.x):r.op==='='?Math.abs(v-r.x)<=1e-6*Math.max(1,Math.abs(r.x)):r.op==='>'?v>r.x:v<r.x;});
/** Topshiriq bajarilganini tekshirish vaqti: bir martalik tajribada — tajriba tugaganda, qolganlarida — qo'l qo'yib yuborilgach. */
const moment=(model,p)=>model.once?model.duration(p):0;

const NICE=[[4,'4 marta ortadi'],[.25,'4 marta kamayadi'],[Math.SQRT2,'1,4 marta ortadi'],[Math.SQRT1_2,'1,4 marta kamayadi'],[1,'O‘zgarmaydi'],[.5,'2 marta kamayadi'],[2,'2 marta ortadi'],[8,'8 marta ortadi'],[.125,'8 marta kamayadi']];
/** Taxmin savoli modelning o'zidan tuziladi, shuning uchun javobi har doim to'g'ri. */
function quiz(model,params,own){
 if(own)return {text:own[0],options:own.slice(1),right:0,shuffle:true};
 const base=Object.fromEntries(params.map(p=>[p.key,p.value])),at=(v,u)=>{const d=model.duration(v);return model.evaluate(v,model.dynamic?d*u:0).metrics;},still=at(base,.37).map((m,i)=>{const a=at(base,.81)[i],b=at(base,0)[i];return m.value!==null&&a.value!==null&&Math.abs(m.value-a.value)+Math.abs(m.value-b.value)<=1e-9*Math.abs(m.value||1);}),found=[];
 params.forEach((p,pi)=>{if(!(p.value>0)||p.value*2>p.max||model.integer.includes(p.key)&&p.value*2>p.max)return;const a=at(base,.37),b=at({...base,[p.key]:p.value*2},.37);a.forEach((m,i)=>{if(!still[i]||!m.value||!b[i].value||!Number.isFinite(b[i].value))return;const r=b[i].value/m.value,k=NICE.findIndex(([x])=>Math.abs(r/x-1)<.012);if(k>=0)found.push({score:k+pi*.6+i*.35+(k===4&&!pi?2:0),p,m,k});});});
 found.sort((a,b)=>a.score-b.score);
 if(found.length){const {p,m,k}=found[0],near={0:[6,4,5],1:[5,4,6],2:[6,4,3],3:[5,4,2],4:[6,5,0],5:[1,4,6],6:[0,4,5],7:[0,6,4],8:[1,5,4]}[k].slice(0,2);return {text:f('«{}» 2 marta oshirilsa, «{}» qanday o‘zgaradi?',p.label,m.label),options:[k,...near].map(i=>tr(NICE[i][1])),right:0,shuffle:true,key:p.key,metric:m.label};}
 for(const p of params)for(let i=0;i<at(base,0).length;i++){const L=[];for(let j=1;j<=6;j++){const v=p.min+(p.max-p.min)*j/7,q=at({...base,[p.key]:model.integer.includes(p.key)?Math.round(v):v},.5)[i];L.push(q&&q.value);}if(L.some(x=>x===null||!Number.isFinite(x)))continue;const up=L.every((x,j)=>!j||x>L[j-1]),down=L.every((x,j)=>!j||x<L[j-1]);if(up||down)return {text:f('«{}» oshirilsa, «{}» qanday o‘zgaradi?',p.label,at(base,0)[i].label),options:[up?'Ortadi':'Kamayadi',up?'Kamayadi':'Ortadi','O‘zgarmaydi'].map(tr),right:0,key:p.key};}
 return {text:f('«{}» o‘zgarganda natija nimaga bog‘liq?',params[0].label),options:['Formuladagi bog‘lanishga','Kamera joyiga','Tasodifga'].map(tr),right:0,shuffle:true};
}
/** Mavzuning uchta yulduzi: ikkita topshiriq va bitta savol. */
function plan(topic,model,params){const d=translated(topic.code,PLAY[topic.code]||{});return {go:d.go||tr('Boshlash'),tasks:[...(d.tasks||[]).map(([text,cond,o={}])=>({text,rules:rule(cond),aim:o.aim||null,hint:o.hint||''})),{quiz:quiz(model,params,d.quiz)}]};}
/** Maslahat: hozirgi qiymatlardan topshiriqqa eng ko'p yaqinlashtiradigan bitta o'zgarish. */
function advice(task,model,params,p){
 const num=x=>local(String(+x.toPrecision(4)).replace('.',','));if(task.hint)return task.hint+'.';
 for(const r of task.rules)if(r.metric===null&&!passes([r],[],p)){const q=params.find(x=>x.key===r.name),u=q.unit?' '+q.unit:'';return f(r.op==='>'?'«{}» ni {} dan oshiring.':r.op==='<'?'«{}» ni {} dan kamaytiring.':'«{}» ni {} ga keltiring.',q.label,num(r.x)+u);}
 const own=task.rules.filter(r=>r.metric===null),goal=task.rules.filter(r=>r.metric!==null),far=v=>{const T=model.duration(v),times=model.once?[T]:model.dynamic?[0,T*.25,T*.5,T*.75]:[0];return Math.min(...times.map(t=>{const m=model.evaluate(v,t).metrics;return goal.reduce((n,r)=>{const x=m[r.metric].value;if(x===null||!Number.isFinite(x))return n+2;const d=r.op==='~'||r.op==='='?Math.max(0,Math.abs(x-r.x)-r.tol*(r.op==='~')):r.op==='>'?Math.max(0,r.x-x):Math.max(0,x-r.x);return n+d/(d+(Math.abs(r.x)||1));},0);}));};
 const now=far(p);let best=now-1e-9,text='';if(now<=0)return tr('Qiymat to‘g‘ri. Tajribani oxirigacha o‘tkazing.');
 for(const q of params)for(const k of [-.35,-.12,-.03,.03,.12,.35]){let v=Math.min(q.max,Math.max(q.min,p[q.key]+k*(q.max-q.min)));if(model.integer.includes(q.key))v=Math.round(v)===p[q.key]?p[q.key]+Math.sign(k):Math.round(v);const o={...p,[q.key]:v};if(v===p[q.key]||v<q.min||v>q.max||!passes(own,[],o))continue;const d=far(o);if(d<best){best=d;text=f(k>0?'«{}» ni oshiring.':'«{}» ni kamaytiring.',q.label);}}
 return text||tr('Ikkita kattalikni birga o‘zgartirib ko‘ring.');
}
/** Kunlik topshiriq: hamma foydalanuvchida bir xil mavzu. */
const today=(n,d=new Date())=>{let x=Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)+7;x=(x*2654435761)>>>0;return (x>>>3)%n;};
globalThis.PhysicsGame={rule,passes,moment,quiz,plan,advice,count,today,LEVELS,load,
 stars:slug=>load()[slug]||0,
 total(){return Object.values(load()).reduce((n,x)=>n+count(x|0),0);},
 level(n){let i=0;while(i+1<LEVELS.length&&n>=LEVELS[i+1][0])i++;const a=LEVELS[i][0],b=LEVELS[i+1]?LEVELS[i+1][0]:a;return {i:i+1,name:tr(LEVELS[i][1]),next:b,u:b>a?(n-a)/(b-a):1};},
 /** Bitta mavzu o'yini. ui: draw(holat), won(raqam, yulduzlar). */
 start(topic,model,params,ui){
  const P=plan(topic,model,params);let mask=load()[topic.slug]|0,cur=0,calm=0,seen='',busy=0,wrong=false,order=null;const first=()=>{for(let i=0;i<P.tasks.length;i++)if(!(mask>>i&1))return i;return -1;};cur=first();
  const view=()=>{const all=P.tasks.length,q=cur>=0?P.tasks[cur]:null;ui.draw({stars:P.tasks.map((_,i)=>!!(mask>>i&1)),n:cur,all,text:q?q.quiz?q.quiz.text:q.text:'',hint:q&&q.hint,rules:q&&q.rules,options:q&&q.quiz?(order=order||q.quiz.options.map((o,i)=>[o,i]).sort((a,b)=>q.quiz.shuffle?((a[1]*7+topic.code.length*3+P.tasks[0].text?.length||0)%3)-((b[1]*7+topic.code.length*3+P.tasks[0].text?.length||0)%3):0)):null,wrong,done:cur<0,just:busy>0});};
  const win=()=>{mask|=1<<cur;const all=load();all[topic.slug]=mask;save(all);busy=1.9;wrong=false;order=null;ui.won(cur,count(mask),P.tasks.length);view();};
  const api={plan:P,view,help:p=>{const q=cur>=0?P.tasks[cur]:null;return q&&q.rules?advice(q,model,params,p):'';},get aim(){return cur>=0&&P.tasks[cur].aim||null;},get current(){return cur;},
   /** Boshqa topshiriqqa o'tish (yulduzcha bosilganda). */
   open(i){if(i<0||i>=P.tasks.length)return;cur=i;order=null;wrong=false;busy=0;view();ui.aim&&ui.aim();},
   answer(i){const q=cur>=0&&P.tasks[cur].quiz;if(!q||busy>0)return;if(i===q.right)win();else{wrong=true;ui.miss&&ui.miss();view();}},
   /** Har kadrda: o'tgan vaqt, parametrlar, modelning ko'rsatkichlari ({label,value,unit}), tajriba vaqti va qo'l bandligi. */
   step(dt,p,m,t,T,held){
    if(busy>0){busy-=dt;if(busy<=0){cur=first();view();ui.aim&&ui.aim();}return;}
    const q=cur>=0?P.tasks[cur]:null;if(!q||!q.rules)return;const ready=!held&&(!model.once||t>=T-1e-9);if(!ready){calm=0;return;}const key=JSON.stringify(p);if(key!==seen){seen=key;calm=0;}calm+=dt;if(calm<(model.once?.15:.55))return;if(!(mask>>cur&1)&&passes(q.rules,m.map(x=>x.value),p))win();}
  };
  return api;
 }};
})();
