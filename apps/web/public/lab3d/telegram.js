/* Telegram Mini App: sayt Telegram ichida ochilganda ishlaydi, oddiy brauzerda hech narsa qilmaydi.
   Telegram ma'lumotni manzil oxirida (#tgWebApp…) beradi; keyingi sahifalarda u yo'q, shuning uchun belgi sessiyada saqlanadi.
   Telegram skripti sahifani to'xtatib qo'ymaydi: u kelmasa ham laboratoriya oddiy sahifa bo'lib ishlayveradi. */
(function(){'use strict';
if(typeof location==='undefined')return; // Node'dagi testlar
const KEY='physicslab-telegram',FULL=KEY+'-full',session={get(k){try{return sessionStorage.getItem(k);}catch{return null;}},set(k,v){try{sessionStorage.setItem(k,v);}catch{}}};
let on=/[#&]tgWebApp(Data|Version|Platform)=/.test(location.hash||'');
if(on)session.set(KEY,'1');else on=session.get(KEY)==='1';
if(!on)return;
const root=document.documentElement,lab=()=>document.getElementById('lab'),isFull=()=>!!lab()&&lab().classList.contains('full');
let app=null,wanted=false;root.classList.add('tg');
/** To'liq ekran Telegram 8.0 dan boshlab bor; eskisida CSS ko'rinishining o'zi qoladi. */
function screen(){if(!app||!app.isVersionAtLeast('8.0')||wanted===(session.get(FULL)==='1'))return;session.set(FULL,wanted?'1':'');if(wanted)app.requestFullscreen();else app.exitFullscreen();}
function oldCopy(text){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy');}catch{}a.remove();return ok;}
globalThis.PhysicsTelegram={
 full(v){wanted=v;screen();},
 async copy(text){try{await navigator.clipboard.writeText(text);return true;}catch{return oldCopy(text);}},
};
/** Telegramning «Orqaga» tugmasi: avval to'liq ekrandan chiqadi, keyin oldingi sahifaga, u bo'lmasa katalogga qaytadi. */
function back(){
 if(isFull()){document.getElementById('fullscreen').click();return;}
 let inside=false;try{inside=new URL(document.referrer).origin===location.origin;}catch{}
 if(inside&&history.length>1)history.back();else location.href='index.html';
}
const home=()=>document.body.dataset.topic===''&&!/[?&](fan|bolim)=/.test(location.search);
function start(){
 app=globalThis.Telegram&&Telegram.WebApp;if(!app)return;
 const from=v=>app.isVersionAtLeast(v);
 app.ready();app.expand();
 if(from('6.1')){app.BackButton.onClick(back);show();}
 if(from('6.9')){app.setHeaderColor('#15271f');app.setBackgroundColor('#f7f8f5');}
 // Jismni pastga tortganda oyna yopilib ketmasin.
 if(from('7.7'))app.disableVerticalSwipes();
 if(from('7.10'))app.setBottomBarColor('#f7f8f5');
 app.onEvent('fullscreenChanged',()=>{if(app.isFullscreen||!wanted)return;session.set(FULL,'');wanted=false;if(isFull())document.getElementById('fullscreen').click();});
 app.onEvent('fullscreenFailed',()=>session.set(FULL,''));
 screen(); // oldingi sahifa to'liq ekranda qolgan bo'lsa, undan chiqadi
}
function show(){if(app&&app.isVersionAtLeast('6.1'))app.BackButton[home()?'hide':'show']();}
addEventListener('pageshow',e=>{if(e.persisted){show();screen();}});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||!app||e.defaultPrevented||!/^https?:$/.test(a.protocol)||a.origin===location.origin)return;e.preventDefault();app.openLink(a.href);});
const s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.async=true;s.onload=start;document.head.append(s);
})();
