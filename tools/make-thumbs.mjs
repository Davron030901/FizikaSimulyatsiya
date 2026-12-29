/* Katalog kartalaridagi rasmlar (apps/web/public/lab3d/thumbs/<mavzu>.webp).
   Har bir mavzu sahifasi brauzerda ochiladi va 3D sahnadan yozuvsiz kadr olinadi. Sahifada xato chiqsa, shu yerda ko'rinadi.

   node tools/serve-labs.mjs                 — avval server ishga tushiriladi
   node tools/make-thumbs.mjs                — hamma mavzular
   node tools/make-thumbs.mjs 1.5 12.7       — tanlangan mavzular
   node tools/make-thumbs.mjs 0-46           — tartib raqami bo'yicha bo'lak

   Playwright loyiha paketlariga kiritilmagan: npm i --no-save playwright && npx playwright install chromium */
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {availableParallelism} from 'node:os';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),lab=resolve(root,'apps/web/public/lab3d'),out=resolve(lab,'thumbs'),base=(process.env.LAB_URL||'http://127.0.0.1:4173/lab3d/').replace(/\/?$/,'/');
const {chromium}=createRequire(import.meta.url)('playwright');
const all=JSON.parse(readFileSync(resolve(lab,'catalog.json'),'utf8')).flatMap(s=>s.topics),args=process.argv.slice(2),range=args.length===1&&args[0].match(/^(\d+)-(\d+)$/);
const list=range?all.slice(+range[1],+range[2]+1):args.length?args.map(c=>all.find(t=>t.code===c)||(()=>{throw Error('Mavzu topilmadi: '+c);})()):all;
/** Kadr uchun qulay payt va qiymatlar: [vaqt ulushi, parametrlar, rakurs]. Yozilmaganlari — boshlang'ich qiymatlar, tajribaning 40 % i. */
const SHOT={'7.12':[0]};
mkdirSync(out,{recursive:true});
let next=0,bad=0,bytes=0;
/** Har bir ishchi — alohida brauzer: videokartasiz kompyuterda chizish shunda bir necha yadroga bo'linadi. */
async function work(){const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});for(;next<list.length;){
 const topic=list[next++],page=await browser.newPage({viewport:{width:900,height:620}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
 // Sahifaning o'z animatsiyasi to'xtatiladi: faqat kerakli kadr chiziladi.
 await page.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
 try{
  await page.goto(base+encodeURIComponent(topic.slug)+'.html?pauza');await page.waitForFunction(()=>window.PhysicsLab&&PhysicsLab.viewer&&PhysicsLab.viewer.hands,null,{timeout:30000,polling:50});
  const [u=.4,params=null,look=null]=SHOT[topic.code]||[];
  const data=await page.evaluate(([u,params,look])=>{
   const L=PhysicsLab,v=L.viewer,box=v.canvas.parentElement;for(const q of ['.mission','.view-tools','.hint','.follow','.view-menu'])for(const e of box.querySelectorAll(q))e.hidden=true;
   box.style.cssText='position:fixed;left:0;top:0;width:800px;height:500px;z-index:99';v.hands.demoAt=Infinity;v.hands.used=true;v.hands.layer.visible=false;v.labels=false;v.resize();v.margins();
   if(params)L.set(params);L.seek(u,u*6);v.resetView();if(look){v.look(look);const g=v.goal;v.goal=null;v.camera.position.copy(g.pos);v.controls.target.copy(g.target);}
   v.dirty=true;v.render(.03);
   const c=document.createElement('canvas'),x=c.getContext('2d');c.width=400;c.height=250;x.imageSmoothingQuality='high';x.drawImage(v.canvas,0,0,400,250);return c.toDataURL('image/webp',.82);
  },[u,params,look]);
  const file=Buffer.from(data.split(',')[1],'base64');bytes+=file.length;writeFileSync(resolve(out,topic.slug+'.webp'),file);
 }catch(e){errors.push(e.message.split('\n')[0]);}
 if(errors.length){bad++;console.log(topic.code,topic.slug,errors.join(' | '));}
 await page.close();
}await browser.close();}
const t0=Date.now();await Promise.all(Array.from({length:Math.min(list.length,4,availableParallelism())},work));
console.log(`${list.length} ta rasm, ${Math.round(bytes/1024)} KB, ${bad} ta xato, ${Math.round((Date.now()-t0)/1000)} s`);process.exitCode=bad?1:0;
