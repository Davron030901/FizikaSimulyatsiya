/* Har bir mavzuning o'yin rejasi: tajribani boshlash tugmasi va topshiriqlar (matn, shart). Shart yozilishi: game.js dagi rule(). */
(function(){'use strict';
const P=globalThis.PHYSICS_PLAY=globalThis.PHYSICS_PLAY||{};
/** go — asosiy tugma yozuvi; tasks — [matn, shart, {aim, hint}] ro'yxati; quiz — [savol, to'g'ri javob, noto'g'ri, noto'g'ri]. */
const T=(code,go,...tasks)=>{P[code]={go,tasks};};
T('1.5','Otish',['Koptokni *60 m* dagi nishonga tushiring','0~60±1.5',{aim:{x:60}}],['Koptok *30 m* dan baland ko‘tarilsin','1>30']);
})();
