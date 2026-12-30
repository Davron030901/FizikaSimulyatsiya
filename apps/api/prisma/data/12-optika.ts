import type { SectionSeed } from './types';

const ACCENT = '#14B8A6';

export const optika: SectionSeed = {
  code: '12',
  slug: 'optika',
  order: 12,
  titleUz: 'Optika',
  titleEn: 'Optics',
  description:
    "Yorug'likning qaytishi va sinishi, ko'zgular, linzalar hamda to'lqin xossalari.",
  icon: 'lightbulb',
  color: ACCENT,
  topics: [
    {
      code: '12.1',
      slug: 'yoruglikning-togri-chiziqli-tarqalishi',
      order: 1,
      titleUz: "Yorug'likning to'g'ri chiziqli tarqalishi",
      titleEn: 'Rectilinear propagation of light',
      difficulty: 'OSON',
      summary: "Nur tushunchasi, soya va yarim soya hosil bo'lishi.",
      keywords: ['nur', 'soya', 'yarim soya', 'tutilish', 'yorugllik tezligi'],
      theory: `Bir jinsli muhitda yorug'lik to'g'ri chiziq bo'ylab tarqaladi. Shu sodda tasdiqdan geometrik optikaning butun binosi qurilgan.

Nur — yorug'lik tarqalish yo'nalishini ko'rsatuvchi chiziq. Bu matematik model: aslida yorug'lik to'lqin, lekin to'siqlar to'lqin uzunligidan ancha katta bo'lganda nur tasavvuri juda aniq natija beradi.

Nuqtaviy manba jism ortida aniq chegarali soya hosil qiladi. Manba o'lchamli bo'lsa, soya atrofida yarim soya paydo bo'ladi — u yerga yorug'likning bir qismi yetib boradi.

Yorug'lik tezligi vakuumda sekundiga 300 000 kilometrga yaqin va bu tabiatdagi eng katta tezlik.

### Hayotiy misol
Quyosh tutilishi aynan shu hodisa: Oy soyasi Yer yuzasiga tushadi. To'liq tutilish soya ichida, qisman tutilish yarim soyada kuzatiladi.`,
      formulas: [
        { latex: 'c = 3 \\times 10^8\\ \\text{m/s}', label: "Yorug'lik tezligi" },
        { latex: 'v = \\frac{c}{n}', label: 'Muhitdagi tezlik' },
        { latex: '\\frac{H}{h} = \\frac{L}{l}', label: 'Soya o\u2018lchami' },
        { latex: 't = \\frac{L}{c}', label: 'Tarqalish vaqti' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'v = \\frac{c}{n}',
        paramA: { key: 'alpha', label: 'Tushish burchagi', unit: '°', min: 0, max: 85, step: 1, value: 30 },
        paramB: { key: 'n', label: 'Sindirish ko\u2018rsatkichi', unit: '', min: 1, max: 2.4, step: 0.05, value: 1.5 },
      },
    },
    {
      code: '12.2',
      slug: 'yoruglikning-qaytishi',
      order: 2,
      titleUz: "Yorug'likning qaytish qonuni",
      titleEn: 'Law of reflection',
      difficulty: 'OSON',
      summary: "Tushish va qaytish burchaklarining tengligi hamda yassi ko'zgu.",
      keywords: ['qaytish', 'kozgu', 'tushish burchagi', 'mavhum tasvir'],
      theory: `Yorug'lik sirtga tushganda undan qaytadi. Qaytish qonuni ikki qismdan iborat: tushuvchi nur, qaytgan nur va normal bir tekislikda yotadi, hamda qaytish burchagi tushish burchagiga teng.

Burchaklar har doim normalga nisbatan o'lchanadi — sirtning o'ziga nisbatan emas. Bu boshlang'ich xato tez-tez uchraydi.

Sirt silliq bo'lsa, parallel nurlar parallel holda qaytadi va aks ettirish oynadagidek aniq bo'ladi. Sirt g'adir-budur bo'lsa, nurlar turli tomonga sochiladi — shu sabab devorda o'z aksingizni ko'rmaysiz.

Yassi ko'zgu mavhum tasvir beradi: u ko'zgu ortida, jismgacha bo'lgan masofada va jism bilan bir xil o'lchamda joylashadi.

### Hayotiy misol
Ko'zgudagi aksingiz o'ng va chapni almashtirgandek ko'rinadi, lekin aslida ko'zgu oldinni orqaga aylantiradi.`,
      formulas: [
        { latex: '\\alpha = \\beta', label: 'Qaytish qonuni' },
        { latex: 'd_{tasvir} = d_{jism}', label: 'Yassi ko\u2018zguda masofa' },
        { latex: 'H_{tasvir} = H_{jism}', label: 'Tasvir o\u2018lchami' },
        { latex: '\\Gamma = 1', label: 'Chiziqli kattalashtirish' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\alpha = \\beta',
        paramA: { key: 'alpha', label: 'Tushish burchagi', unit: '°', min: 0, max: 85, step: 1, value: 45 },
        paramB: { key: 'n', label: 'Sindirish ko\u2018rsatkichi', unit: '', min: 1, max: 2.4, step: 0.05, value: 1 },
      },
    },
    {
      code: '12.3',
      slug: 'yoruglikning-sinishi',
      order: 3,
      titleUz: "Yorug'likning sinish qonuni",
      titleEn: 'Refraction and Snell’s law',
      difficulty: 'ORTA',
      summary: "Snellius qonuni va sindirish ko'rsatkichi.",
      keywords: ['sinish', 'Snellius', 'sindirish korsatkichi', 'optik zichlik'],
      theory: `Yorug'lik bir muhitdan boshqasiga o'tganda o'z yo'nalishini o'zgartiradi. Sabab — turli muhitlarda tarqalish tezligining farqi.

Snellius qonuniga ko'ra, tushish va sinish burchaklari sinuslarining nisbati o'zgarmas va muhitlarning sindirish ko'rsatkichlari nisbatiga teng.

Optik zichroq muhitga o'tganda nur normalga yaqinlashadi, kamroq zich muhitga o'tganda esa undan uzoqlashadi. Suvning sindirish ko'rsatkichi taxminan 1,33, oynaniki 1,5, olmosniki esa 2,42.

Sindirish ko'rsatkichi vakuumdagi va muhitdagi yorug'lik tezliklari nisbatiga teng, shuning uchun u har doim birdan katta.

Nur chegaraga tik tushsa, ya'ni tushish burchagi nolga teng bo'lsa, u umuman sinmaydi va yo'nalishini o'zgartirmaydi. Faqat tezligi o'zgaradi.

Yana bir muhim jihat: sinishda chastota o'zgarmaydi, chunki u manbaga bog'liq. O'zgaradigan narsa — tezlik va to'lqin uzunligi. Shuning uchun suv ostida ham qizil nur qizil bo'lib qolaveradi.

### Hayotiy misol
Suvga tushirilgan qoshiq singandek ko'rinadi. Hovuz ham aslida ko'ringanidan chuqurroq — shuning uchun chuqurlikni ko'z bilan chamalash xavfli.`,
      formulas: [
        { latex: '\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{n_2}{n_1}', label: 'Snellius qonuni' },
        { latex: 'n = \\frac{c}{v}', label: 'Sindirish ko\u2018rsatkichi' },
        { latex: 'n_1 \\sin\\alpha = n_2 \\sin\\beta', label: 'Simmetrik ko\u2018rinish' },
        { latex: 'n_{suv} \\approx 1{,}33', label: 'Suv uchun' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'n_1 \\sin\\alpha = n_2 \\sin\\beta',
        paramA: { key: 'alpha', label: 'Tushish burchagi', unit: '°', min: 0, max: 85, step: 1, value: 40 },
        paramB: { key: 'n', label: 'Sindirish ko\u2018rsatkichi n₂', unit: '', min: 1, max: 2.4, step: 0.05, value: 1.33 },
      },
    },
    {
      code: '12.4',
      slug: 'toliq-ichki-qaytish',
      order: 4,
      titleUz: "To'liq ichki qaytish",
      titleEn: 'Total internal reflection',
      difficulty: 'ORTA',
      summary: "Chegaraviy burchak va optik tolalar ishlash prinsipi.",
      keywords: ['toliq ichki qaytish', 'chegaraviy burchak', 'optik tola', 'olmos'],
      theory: `Yorug'lik optik zichroq muhitdan kamroq zich muhitga o'tayotganda sinish burchagi tushish burchagidan katta bo'ladi. Tushish burchagini oshirib borsak, bir paytda sinish burchagi to'qson darajaga yetadi.

Shu holatga mos tushish burchagi chegaraviy burchak deb ataladi. Undan katta burchaklarda yorug'lik umuman sinmaydi — hammasi qaytib ketadi. Bu to'liq ichki qaytish.

Chegaraviy burchak muhitlar sindirish ko'rsatkichlariga bog'liq. Suv-havo chegarasi uchun u taxminan 49 daraja, oyna-havo uchun 42 daraja.

Olmosda chegaraviy burchak juda kichik — atigi 24 daraja. Shuning uchun unga tushgan yorug'lik ichida ko'p marta qaytadi va tosh yaltiraydi.

### Hayotiy misol
Optik tolali aloqa shu hodisaga asoslangan: yorug'lik tola ichida minglab marta qaytib, yuzlab kilometrga deyarli yo'qotishsiz yetib boradi.`,
      formulas: [
        { latex: '\\sin\\alpha_0 = \\frac{n_2}{n_1}', label: 'Chegaraviy burchak' },
        { latex: '\\alpha > \\alpha_0', label: "To'liq qaytish sharti" },
        { latex: 'n_1 > n_2', label: 'Zarur shart' },
        { latex: '\\alpha_0 \\approx 49^\\circ', label: 'Suv-havo uchun' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\sin\\alpha_0 = \\frac{n_2}{n_1}',
        paramA: { key: 'alpha', label: 'Tushish burchagi', unit: '°', min: 0, max: 85, step: 1, value: 60 },
        paramB: { key: 'n', label: 'Sindirish ko\u2018rsatkichi', unit: '', min: 1, max: 2.4, step: 0.05, value: 1.1 },
      },
    },
    {
      code: '12.5',
      slug: 'linzalar',
      order: 5,
      titleUz: 'Linzalar',
      titleEn: 'Lenses',
      difficulty: 'ORTA',
      summary: "Yig'uvchi va sochuvchi linzalar, fokus masofasi va optik kuch.",
      keywords: ['linza', 'fokus', 'optik kuch', 'dioptriya', 'yiguvchi', 'sochuvchi'],
      theory: `Linza — ikki sferik sirt bilan chegaralangan shaffof jism. Ikki turi bor: o'rtasi qalin yig'uvchi linza va o'rtasi yupqa sochuvchi linza.

Yig'uvchi linzaga parallel tushgan nurlar bir nuqtada — fokusda kesishadi. Sochuvchi linzada esa nurlar tarqalib ketadi va ularning davomi mavhum fokusda kesishadi.

Optik kuch fokus masofasiga teskari kattalik bo'lib, dioptriyada o'lchanadi. Yig'uvchi linza uchun u musbat, sochuvchi uchun manfiy.

Ko'zoynak tanlashda aynan shu qiymat ishlatiladi: uzoqni ko'ra olmaydiganlarga manfiy, yaqinni ko'ra olmaydiganlarga musbat linza beriladi.

Linza qanchalik qavariq bo'lsa, fokus masofasi shunchalik qisqa va optik kuchi shunchalik katta bo'ladi. Fokus masofasi linza materialining sindirish ko'rsatkichiga ham bog'liq: shisha o'rniga olmos ishlatilsa, xuddi shu shakldagi linza ancha kuchliroq bo'lardi.

Linzada uchta xarakterli nur bor va ular tasvirni yasashda ishlatiladi: optik markazdan sinmasdan o'tuvchi nur, bosh optik o'qqa parallel kelib fokusdan o'tuvchi nur va fokusdan kelib o'qqa parallel chiquvchi nur.

### Hayotiy misol
Lupa — oddiy yig'uvchi linza. Uni quyoshga tutsangiz, nurlar fokusda to'planib qog'ozni yondiradi.`,
      formulas: [
        { latex: 'D = \\frac{1}{F}', label: 'Optik kuch' },
        { latex: '[D] = \\text{dptr}', label: 'Dioptriya' },
        { latex: 'D > 0', label: 'Yig\u2018uvchi linza' },
        { latex: 'D < 0', label: 'Sochuvchi linza' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'D = \\frac{1}{F}',
        paramA: { key: 'alpha', label: 'Nur burchagi', unit: '°', min: 0, max: 85, step: 1, value: 10 },
        paramB: { key: 'n', label: 'Linza materiali n', unit: '', min: 1.3, max: 2, step: 0.05, value: 1.5 },
      },
    },
    {
      code: '12.6',
      slug: 'linza-formulasi',
      order: 6,
      titleUz: 'Linza formulasi va tasvir',
      titleEn: 'Thin lens equation',
      difficulty: 'QIYIN',
      summary: "Jism va tasvir masofalari, kattalashtirish, haqiqiy va mavhum tasvir.",
      keywords: ['linza formulasi', 'tasvir', 'kattalashtirish', 'haqiqiy tasvir', 'mavhum'],
      theory: `Yupqa linza formulasi jism masofasi, tasvir masofasi va fokus masofasini bog'laydi. Ularning teskari qiymatlari orasidagi bog'lanish juda ixcham.

Tasvir turi jismning fokusga nisbatan joylashuviga bog'liq. Jism ikkilangan fokusdan uzoqda bo'lsa, tasvir haqiqiy, teskari va kichraytirilgan bo'ladi — fotoapparat shunday ishlaydi.

Jism fokus va ikkilangan fokus orasida bo'lsa, tasvir haqiqiy, teskari va kattalashtirilgan bo'ladi. Proyektor aynan shu rejimda.

Jism fokusdan yaqinroq bo'lsa, tasvir mavhum, to'g'ri va kattalashtirilgan bo'ladi. Bu lupa rejimi.

Chiziqli kattalashtirish tasvir va jism masofalari nisbatiga teng.

### Hayotiy misol
Ko'z ham linza: gavhar shaklini o'zgartirib fokus masofasini sozlaydi va turli uzoqlikdagi narsalarni aniq ko'rsatadi.`,
      formulas: [
        { latex: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}', label: 'Linza formulasi' },
        { latex: '\\Gamma = \\frac{f}{d}', label: 'Chiziqli kattalashtirish' },
        { latex: '\\Gamma = \\frac{H}{h}', label: 'O\u2018lchamlar orqali' },
        { latex: 'd > 2F', label: 'Kichraytirilgan haqiqiy tasvir' },
        { latex: 'd < F', label: 'Kattalashtirilgan mavhum tasvir' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}',
        paramA: { key: 'd', label: 'Jism masofasi d', unit: 'cm', min: 2, max: 100, step: 1, value: 30 },
        paramB: { key: 'F', label: 'Fokus masofasi F', unit: 'cm', min: 2, max: 50, step: 1, value: 10 },
      },
    },
    {
      code: '12.7',
      slug: 'yoruglik-dispersiyasi',
      order: 7,
      titleUz: "Yorug'lik dispersiyasi",
      titleEn: 'Dispersion of light',
      difficulty: 'ORTA',
      summary: "Oq yorug'likning spektrga ajralishi va rangin kamalak.",
      keywords: ['dispersiya', 'spektr', 'prizma', 'kamalak', 'tolqin uzunligi'],
      theory: `Sindirish ko'rsatkichi yorug'lik to'lqin uzunligiga bog'liq. Aynan shu bog'liqlik dispersiya deb ataladi.

Binafsha yorug'lik uchun sindirish ko'rsatkichi qizilnikidan kattaroq, shuning uchun prizmada binafsha nur kuchliroq buriladi. Natijada oq yorug'lik yetti xil rangga ajraladi.

Nyuton buni tajribada isbotladi: prizmadan chiqqan spektrni ikkinchi prizma orqali o'tkazib, yana oq yorug'lik oldi. Demak, ranglar prizmada paydo bo'lmaydi — ular oq yorug'lik ichida allaqachon bor edi.

Har bir rangga o'z to'lqin uzunligi mos keladi: qizil taxminan 700 nanometr, binafsha esa 400 nanometr atrofida.

### Hayotiy misol
Kamalak — havodagi suv tomchilarida sodir bo'ladigan dispersiya va ichki qaytishning birgalikdagi natijasi.`,
      formulas: [
        { latex: 'n = f(\\lambda)', label: 'Dispersiya' },
        { latex: 'n_{binafsha} > n_{qizil}', label: 'Burilish farqi' },
        { latex: '\\lambda_{qizil} \\approx 700\\ \\text{nm}', label: 'Qizil chegara' },
        { latex: '\\lambda_{binafsha} \\approx 400\\ \\text{nm}', label: 'Binafsha chegara' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'n = f(\\lambda)',
        paramA: { key: 'alpha', label: 'Tushish burchagi', unit: '°', min: 0, max: 85, step: 1, value: 35 },
        paramB: { key: 'n', label: 'Prizma n', unit: '', min: 1.3, max: 2, step: 0.01, value: 1.52 },
      },
    },
    {
      code: '12.8',
      slug: 'yoruglik-interferensiyasi',
      order: 8,
      titleUz: "Yorug'lik interferensiyasi",
      titleEn: 'Interference of light',
      difficulty: 'QIYIN',
      summary: "Yung tajribasi, yo'l farqi va yupqa pardalardagi ranglar.",
      keywords: ['interferensiya', 'Yung', 'yol farqi', 'kogerentlik', 'yupqa parda'],
      theory: `Interferensiya yorug'likning to'lqin tabiatini eng aniq isbotlaydi. Ikki kogerent to'lqin qo'shilganda ekranda yorug' va qorong'i yo'llar navbatlashadi.

Yung tajribasida yorug'lik ikki yupqa tirqishdan o'tkaziladi. Agar yorug'lik zarrachalar oqimi bo'lganda, ekranda ikkita yorug' chiziq ko'rinardi. Aslida esa ko'plab chiziqlar paydo bo'ladi.

Qaysi joyda yorug' chiziq bo'lishi yo'l farqiga bog'liq. Yo'l farqi butun sondagi to'lqin uzunligiga teng bo'lsa maksimum, yarim to'lqin uzunligining toq soniga teng bo'lsa minimum kuzatiladi.

Kogerentlik shart: to'lqinlar bir xil chastotali va doimiy faza farqiga ega bo'lishi kerak.

### Hayotiy misol
Suvdagi neft pardasi va sovun pufagining rangin tovlanishi — yupqa pardalardagi interferensiya.`,
      formulas: [
        { latex: '\\Delta = m\\lambda', label: 'Maksimum sharti' },
        { latex: '\\Delta = \\left(m + \\tfrac{1}{2}\\right)\\lambda', label: 'Minimum sharti' },
        { latex: '\\Delta x = \\frac{\\lambda L}{d}', label: 'Yo\u2018llar orasidagi masofa' },
        { latex: '\\Delta = \\frac{x d}{L}', label: 'Yo\u2018l farqi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\Delta x = \\frac{\\lambda L}{d}',
        paramA: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 380, max: 750, step: 5, value: 550 },
        paramB: { key: 'd', label: 'Tirqishlar orasi d', unit: 'μm', min: 10, max: 500, step: 5, value: 100 },
      },
    },
    {
      code: '12.9',
      slug: 'yoruglik-difraksiyasi',
      order: 9,
      titleUz: "Yorug'lik difraksiyasi",
      titleEn: 'Diffraction of light',
      difficulty: 'QIYIN',
      summary: "To'siq chetida yorug'likning egilishi va difraksion panjara.",
      keywords: ['difraksiya', 'panjara', 'tosiq', 'Gyuygens', 'spektr'],
      theory: `Difraksiya — yorug'likning to'siq chetida egilib, geometrik soya sohasiga kirishi. Bu ham to'lqin xossasi.

Effekt to'siq o'lchami to'lqin uzunligiga yaqinlashganda seziladi. Yorug'lik to'lqin uzunligi juda kichik bo'lgani uchun kundalik hayotda difraksiya deyarli ko'rinmaydi — shuning uchun soyalar aniq chegarali.

Difraksion panjara — ko'plab parallel tirqishlar. Undan o'tgan yorug'lik aniq burchaklarda maksimumlar beradi va bu burchaklar to'lqin uzunligiga bog'liq.

Shu sabab panjara spektral asbob sifatida ishlatiladi: u oq yorug'likni prizmadan ham aniqroq spektrga ajratadi.

### Hayotiy misol
CD diskining rangin tovlanishi — uning yuzasidagi mikroskopik yo'llar difraksion panjara vazifasini bajaradi.`,
      formulas: [
        { latex: 'd \\sin\\varphi = m\\lambda', label: 'Panjara formulasi' },
        { latex: 'd = \\frac{1}{N}', label: 'Panjara doimiysi' },
        { latex: 'm = 0, \\pm 1, \\pm 2 \\ldots', label: 'Maksimum tartibi' },
        { latex: '\\lambda = \\frac{d \\sin\\varphi}{m}', label: "To'lqin uzunligini topish" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'd \\sin\\varphi = m\\lambda',
        paramA: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 380, max: 750, step: 5, value: 600 },
        paramB: { key: 'N', label: 'Panjara zichligi', unit: '1/mm', min: 100, max: 1200, step: 10, value: 500 },
      },
    },
    {
      code: '12.10',
      slug: 'yoruglik-polarizatsiyasi',
      order: 10,
      titleUz: "Yorug'lik polarizatsiyasi",
      titleEn: 'Polarisation of light',
      difficulty: 'QIYIN',
      summary: "Ko'ndalang to'lqin isboti, polyarizator va Malyus qonuni.",
      keywords: ['polarizatsiya', 'Malyus', 'polyarizator', 'kondalang tolqin'],
      theory: `Yorug'lik ko'ndalang elektromagnit to'lqin: elektr maydoni tarqalish yo'nalishiga perpendikulyar tebranadi. Oddiy yorug'likda bu tebranishlar barcha yo'nalishlarda tartibsiz sodir bo'ladi.

Polyarizator faqat bitta yo'nalishdagi tebranishlarni o'tkazadi. Undan chiqqan yorug'lik chiziqli polarizatsiyalangan bo'ladi va intensivligi ikki barobar kamayadi.

Ikkinchi polyarizator qo'yilsa, o'tgan yorug'lik intensivligi ular orasidagi burchak kosinusi kvadratiga proporsional bo'ladi — bu Malyus qonuni. Burchak to'qson daraja bo'lsa, yorug'lik butunlay to'xtaydi.

Polarizatsiya hodisasi yorug'lik bo'ylama emas, ko'ndalang to'lqin ekanini isbotlaydi: tovush kabi bo'ylama to'lqinni polarizatsiyalab bo'lmaydi.

### Hayotiy misol
Polarizatsion ko'zoynak suv va asfaltdan qaytgan yorqin nurni to'sadi, chunki bunday nur asosan polarizatsiyalangan bo'ladi.`,
      formulas: [
        { latex: 'I = I_0 \\cos^2\\varphi', label: 'Malyus qonuni' },
        { latex: 'I_1 = \\frac{I_0}{2}', label: 'Birinchi polyarizatordan keyin' },
        { latex: '\\varphi = 90^\\circ \\Rightarrow I = 0', label: 'To\u2018liq to\u2018sish' },
        { latex: '\\tan\\alpha_B = n', label: 'Bryuster burchagi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'I = I_0 \\cos^2\\varphi',
        paramA: { key: 'phi', label: 'Burchak φ', unit: '°', min: 0, max: 90, step: 1, value: 45 },
        paramB: { key: 'I0', label: 'Boshlang\u2018ich intensivlik', unit: 'W/m²', min: 1, max: 100, step: 1, value: 50 },
      },
    },
    {
      code: '12.11',
      slug: 'kozgular',
      order: 11,
      titleUz: "Sferik ko'zgular",
      titleEn: 'Spherical mirrors',
      difficulty: 'ORTA',
      summary: "Botiq va qavariq ko'zguda tasvirning joyi, kattaligi va turi.",
      keywords: ["botiq ko'zgu", "qavariq ko'zgu", 'fokus', 'tasvir', 'spherical mirror'],
      theory: `Sferik ko'zgu — shar sirtining nur qaytaruvchi bo'lagi. **Botiq** ko'zgu parallel nurlarni oldidagi fokus nuqtasida yig'adi. **Qavariq** ko'zgu esa ularni sochadi, lekin qaytgan nurlarning davomi ko'zgu orqasidagi fokusda kesishadi. Fokus masofasi egrilik radiusining yarmiga teng.

Botiq ko'zguda tasvir buyumning joyiga bog'liq. Buyum fokusdan uzoqda bo'lsa, tasvir haqiqiy va to'nkarilgan, uni ekranga tushirish mumkin. Fokusdan yaqinda bo'lsa, tasvir mavhum, to'g'ri va kattalashgan bo'ladi. Aynan fokusda nurlar parallel qaytadi va tasvir hosil bo'lmaydi.

Qavariq ko'zgu har doim mavhum, to'g'ri va **kichraygan** tasvir beradi. Evaziga uning ko'rish maydoni keng.

### Hayotiy misol
Pardoz va tish shifokori ko'zgusi botiq — u yaqindagi narsani kattalashtiradi. Avtomobil yon oynasi va chorrahadagi ko'zgu qavariq: ko'proq joyni ko'rsatadi, lekin mashinalar uzoqroqdek tuyuladi.`,
      formulas: [
        { latex: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}', label: "Ko'zgu formulasi" },
        { latex: 'F = \\frac{R}{2}', label: 'Fokus masofasi' },
        { latex: '\\Gamma = -\\frac{f}{d}', label: 'Kattalashtirish' },
        { latex: 'F = -\\frac{R}{2}', label: "Qavariq ko'zgu uchun" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}',
        paramA: { key: 'd', label: 'Buyumgacha masofa d', unit: 'cm', min: 2, max: 100, step: 1, value: 30 },
        paramB: { key: 'R', label: 'Egrilik radiusi R', unit: 'cm', min: 10, max: 100, step: 1, value: 20 },
      },
    },
    {
      code: '12.12',
      slug: 'koz-va-kozoynak',
      order: 12,
      titleUz: "Ko'z va ko'zoynak",
      titleEn: 'The eye and glasses',
      difficulty: 'ORTA',
      summary: "Yaqindan va uzoqdan ko'rishda tasvir to'r pardaga tushmaydi, linza buni tuzatadi.",
      keywords: ["ko'z", 'miopiya', 'gipermetropiya', 'dioptriya', 'eyeglasses'],
      theory: `Ko'z — kichik fotoapparat: shox parda va gavhar nurlarni sindirib, tasvirni to'r pardaga tushiradi. Uning umumiy optik kuchi taxminan 59 dioptriya. Mushaklar gavhar qavariqligini o'zgartirib, yaqin va uzoqdagi buyumga moslashadi — bu **akkomodatsiya**.

**Yaqindan ko'rishda** (miopiya) ko'z soqqasi cho'zilgan yoki optik kuch ortiqcha bo'ladi. Uzoqdagi buyumning tasviri to'r pardaning oldida hosil bo'ladi va xira ko'rinadi. Bunga sochuvchi, ya'ni manfiy linza kerak.

**Uzoqdan ko'rishda** (gipermetropiya) tasvir to'r parda orqasiga tushadi. Bunga yig'uvchi, musbat linza yordam beradi.

Ko'zoynak kuchi dioptriyada o'lchanadi: u fokus masofasiga (metrda) teskari son. −2 dioptriyali linza fokusi −0,5 m.

### Hayotiy misol
−3 dioptriya kerak bo'lgan odam ko'zoynaksiz faqat 33 santimetrgacha aniq ko'radi. Kontakt linza va lazer jarrohligi ham xuddi shu tuzatishni boshqa usulda bajaradi. Retseptni faqat shifokor yozadi.`,
      formulas: [
        { latex: 'D = \\frac{1}{F}', label: 'Optik kuch (dioptriya)' },
        { latex: 'D = \\frac{1}{d} + \\frac{1}{f}', label: 'Linza formulasi' },
        { latex: 'D_{um} = D_{koz} + D_{linza}', label: "Ko'z va ko'zoynakning umumiy kuchi" },
        { latex: 'd_{uzoq} = \\frac{1}{|D|}', label: "Yaqindan ko'rishda eng uzoq aniq nuqta" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'D_{um} = D_{koz} + D_{linza}',
        paramA: { key: 'E', label: 'Kerakli tuzatish (retsept)', unit: 'dptr', min: -8, max: 8, step: 0.25, value: -3 },
        paramB: { key: 'P', label: "Taqilgan ko'zoynak kuchi", unit: 'dptr', min: -8, max: 8, step: 0.25, value: 0 },
      },
    },
    {
      code: '12.13',
      slug: 'mikroskop-va-teleskop',
      order: 13,
      titleUz: 'Mikroskop va teleskop',
      titleEn: 'Microscope and telescope',
      difficulty: 'ORTA',
      summary: 'Ikki linzali asboblar: biri mayda narsani, ikkinchisi uzoqdagini kattalashtiradi.',
      keywords: ['mikroskop', 'teleskop', 'obyektiv', 'okulyar', 'kattalashtirish', 'telescope'],
      theory: `Mikroskop ham, teleskop ham ikki yig'uvchi linzadan iborat: **obyektiv** oraliq tasvir hosil qiladi, **okulyar** esa shu tasvirni lupa kabi kattalashtiradi. Farq obyektivda.

Teleskopda buyum juda uzoqda, undan parallel nurlar keladi. Obyektiv ularni o'z fokusida yig'adi, shuning uchun fokus masofasi **katta** bo'lishi kerak. Kattalashtirish ikki fokus masofasining nisbatiga teng.

Mikroskopda buyum obyektiv fokusidan sal nariga qo'yiladi. Obyektiv fokusi juda **kichik** bo'lib, u buyumning o'nlab marta kattalashgan tasvirini beradi.

Kattalashtirishni cheksiz oshirib bo'lmaydi: yorug'likning to'lqin tabiati, ya'ni difraksiya mayda tafsilotlarni qo'shib yuboradi. Yorug'lik mikroskopi 0,2 mikrometrdan kichik narsani ajrata olmaydi.

### Hayotiy misol
Galiley 1610-yilda o'zi yasagan, taxminan 20 marta kattalashtiradigan teleskopda Yupiterning to'rt yo'ldoshini ko'rgan. Levenguk esa mikroskopda birinchi bo'lib bakteriyalarni kuzatgan.`,
      formulas: [
        { latex: '\\Gamma_T = \\frac{F_{ob}}{F_{ok}}', label: 'Teleskop kattalashtirishi' },
        { latex: '\\Gamma_M = \\frac{\\Delta \\cdot d_0}{F_{ob} F_{ok}}', label: 'Mikroskop kattalashtirishi' },
        { latex: 'L = F_{ob} + F_{ok}', label: 'Teleskop uzunligi' },
        { latex: 'd_0 = 25\\ \\text{cm}', label: "Eng yaxshi ko'rish masofasi" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\Gamma_T = \\frac{F_{ob}}{F_{ok}}',
        paramA: { key: 'Fob', label: 'Teleskop obyektivi fokusi', unit: 'cm', min: 20, max: 200, step: 1, value: 100 },
        paramB: { key: 'Fok', label: 'Okulyar fokusi (ikkalasida)', unit: 'cm', min: 1, max: 10, step: 0.1, value: 2.5 },
      },
    },
    {
      code: '12.14',
      slug: 'difraksion-panjara',
      order: 14,
      titleUz: 'Difraksion panjara',
      titleEn: 'Diffraction grating',
      difficulty: 'ORTA',
      summary: "Minglab tirqishli panjara oq yorug'likni ranglarga aniq ajratadi.",
      keywords: ['difraksion panjara', 'spektr', 'panjara doimiysi', 'spektroskop', 'diffraction grating'],
      theory: `Difraksion panjara — bir-biriga juda yaqin joylashgan minglab bir xil tirqishlar. Har bir tirqishdan chiqqan to'lqinlar qo'shiladi. Qo'shni tirqishlar orasidagi yo'l farqi to'lqin uzunligiga karrali bo'lgan burchaklarda hammasi bir-birini kuchaytiradi, boshqa hamma joyda esa deyarli to'liq so'ndiradi.

Maksimum burchagi to'lqin uzunligiga bog'liq. Shu sababli oq yorug'lik tushsa, har bir tartibda **spektr** hosil bo'ladi: binafsha markazga yaqin, qizil uzoqroq. Prizmada tartib teskari: u binafshani ko'proq og'diradi. Markaziy, nolinchi maksimum oq bo'lib qoladi.

Bir millimetrdagi chiziqlar qancha ko'p bo'lsa, spektr shuncha keng yoyiladi, lekin ko'rinadigan tartiblar soni kamayadi. Yuqori tartiblarda qo'shni spektrlar bir-birining ustiga tushadi.

### Hayotiy misol
Kompakt-disk sirtidagi yo'lakchalar orasi 1,6 mikrometr, shuning uchun u kamalakdek tovlanadi. Astronomlar yulduz tarkibini, kimyogarlar esa modda tarkibini panjarali spektrometrda aniqlaydi.`,
      formulas: [
        { latex: 'd \\sin\\varphi = m \\lambda', label: 'Bosh maksimumlar sharti' },
        { latex: 'd = \\frac{1}{N}', label: 'Panjara doimiysi' },
        { latex: 'm_{max} = \\frac{d}{\\lambda}', label: 'Eng katta tartib (butun qismi)' },
        { latex: '\\frac{\\lambda}{\\Delta\\lambda} = m N_{um}', label: 'Ajrata olish qobiliyati' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'd \\sin\\varphi = m \\lambda',
        paramA: { key: 'N', label: 'Chiziqlar soni N', unit: '1/mm', min: 50, max: 1200, step: 10, value: 300 },
        paramB: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 380, max: 780, step: 1, value: 550 },
      },
    },
    {
      code: '12.15',
      slug: 'nyuton-halqalari',
      order: 15,
      titleUz: 'Nyuton halqalari',
      titleEn: "Newton's rings",
      difficulty: 'QIYIN',
      summary: 'Linza va shisha orasidagi yupqa havo qatlamida interferensiya halqalari.',
      keywords: ['Nyuton halqalari', 'yupqa parda', 'interferensiya', 'egrilik radiusi', "Newton's rings"],
      theory: `Yassi-qavariq linza qavariq tomoni bilan tekis shishaga qo'yilsa, ular orasida markazdan chetga qarab qalinlashib boruvchi havo qatlami qoladi. Yuqoridan yorug'lik tushganda ikki nur qaytadi: biri qatlamning ustki, ikkinchisi pastki chegarasidan. Ular qo'shilib, yorug' va qorong'i **halqalar** hosil qiladi.

Halqalar chetga borgan sari zichlashadi: radius halqa raqamining kvadrat ildiziga proporsional, chunki qatlam chetda tezroq qalinlashadi.

Markazda qalinlik nolga teng, demak yo'l farqi yo'q, lekin u yer **qorong'i**. Sababi — zichroq muhitdan, ya'ni shishadan qaytgan to'lqin fazasi yarim to'lqinga siljiydi va ikkinchi nurni so'ndiradi.

Halqalar radiusini o'lchab, linzaning egriligini yoki yorug'likning to'lqin uzunligini topish mumkin.

### Hayotiy misol
Optik zavodlarda linza sirti namuna shishaga qo'yib tekshiriladi: halqalar qiyshaysa, sirtda mikrometrning o'ndan biricha nuqson bor. Suvdagi benzin dog'ining kamalak ranglari ham yupqa parda interferensiyasidir.`,
      formulas: [
        { latex: 'r_m = \\sqrt{m \\lambda R}', label: "Qorong'i halqalar radiusi" },
        { latex: 'r_m = \\sqrt{(m - \\tfrac{1}{2}) \\lambda R}', label: "Yorug' halqalar radiusi" },
        { latex: 'h = \\frac{r^2}{2R}', label: 'Havo qatlami qalinligi' },
        { latex: 'R = \\frac{r_m^2 - r_n^2}{(m - n)\\lambda}', label: "Linza egriligini o'lchash" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'r_m = \\sqrt{m \\lambda R}',
        paramA: { key: 'R', label: 'Linza egrilik radiusi R', unit: 'm', min: 0.5, max: 20, step: 0.1, value: 5 },
        paramB: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 380, max: 780, step: 1, value: 589 },
      },
    },
    {
      code: '12.16',
      slug: 'fotometriya-qonunlari',
      order: 16,
      titleUz: 'Fotometriya qonunlari',
      titleEn: 'Laws of Photometry',
      difficulty: 'OSON',
      summary:
        "Lampa ikki marta uzoqlashsa, kitob to'rt marta xira yoritiladi: yorug'lik kuchi, masofa va burchakning ta'siri.",
      keywords: [
        'yoritilganlik',
        "yorug'lik kuchi",
        "yorug'lik oqimi",
        'lyuks',
        'lyumen',
        'kandela',
        'illuminance',
      ],
      theory: `Fotometriya yorug'likni ko'z sezadigan kattaliklarda o'lchaydi. Lampa har sekundda sochadigan yorug'lik **yorug'lik oqimi** (lyumen), uning birlik fazoviy burchakka to'g'ri kelgan qismi **yorug'lik kuchi** (kandela), sirtning 1 m² iga tushgani esa **yoritilganlik** (lyuks) deyiladi.

Nuqtaviy manbadan chiqqan nurlar kengayib boradi: masofa ikki marta ortsa, xuddi shu oqim to'rt marta katta yuzaga yoyiladi. Shuning uchun yoritilganlik masofa **kvadratiga** teskari mutanosib. Sirt qiya tursa, oqim yanada kattaroq yuzaga taqsimlanadi va yoritilganlik tushish burchagining kosinusiga mutanosib kamayadi.

O'qish uchun kamida **300 lx** kerak. Ochiq kunda Quyosh 100 000 lx, to'lin oy esa atigi 0,2 lx beradi, ko'z ikkalasiga ham moslasha oladi. 60 vattli cho'g'lanma lampa 710 lm yorug'lik chiqaradi, LED lampaga esa buning uchun atigi 8 vatt kerak.

### Hayotiy misol
Stol lampasi shiftdagi chiroqdan yaqin turgani uchun kitobni ancha kuchliroq yoritadi va elektrni tejaydi. Yozda Quyosh tikroq turadi va yer kuchliroq isiydi, qishda nurlar qiya tushadi: fasllar ham shu kosinusga bog'liq.`,
      formulas: [
        { latex: 'E = \\frac{I}{r^2} \\cos \\alpha', label: 'Yoritilganlik' },
        { latex: '\\Phi = 4 \\pi I', label: "Nuqtaviy manbaning to'liq oqimi" },
        { latex: 'E = \\frac{\\Phi}{S}', label: "Yoritilganlikning ta'rifi" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'E = \\frac{I}{r^2} \\cos \\alpha',
        paramA: {
          key: 'F',
          label: "Lampaning yorug'lik oqimi Φ",
          unit: 'lm',
          min: 100,
          max: 1500,
          step: 5,
          value: 710,
        },
        paramB: { key: 'r', label: 'Lampagacha masofa r', unit: 'm', min: 0.3, max: 3, step: 0.05, value: 1 },
      },
    },
    {
      code: '12.17',
      slug: 'tuyulma-qalinlik',
      order: 17,
      titleUz: "Tuyulma qalinlik va sindirish ko'rsatkichi",
      titleEn: 'Apparent Depth and Refractive Index',
      difficulty: 'ORTA',
      summary:
        "Shisha ostidagi chiziq nega ko'tarilib ko'rinadi va mikroskop yordamida shishaning sindirish ko'rsatkichi qanday o'lchanadi.",
      keywords: [
        'tuyulma qalinlik',
        'tuyulma chuqurlik',
        "sindirish ko'rsatkichi",
        'mikroskop',
        'shisha plastina',
        'apparent depth',
      ],
      theory: `Shisha plastinaning pastki sirtidagi chiziqqa tepadan qarasangiz, u haqiqiy joyidan **yuqoriroqda** ko'rinadi. Chiziqdan chiqqan nurlar shishadan havoga o'tayotganda sinib, kattaroq burchak ostida tarqaladi. Ko'z esa nurlarni to'g'ri chiziq bo'ylab orqaga davom ettiradi va ular kesishgan joyda tasvirni ko'radi.

Deyarli tik qaralganda tuyulma qalinlik haqiqiysidan **n marta** kichik: h = d/n. Demak, haqiqiy qalinlikni shtangensirkul bilan, tuyulma qalinlikni esa mikroskop bilan o'lchab, sindirish ko'rsatkichini topish mumkin. Mikroskop avval ustki, keyin pastki chiziqqa fokuslanadi va tubusning siljishi h ga teng bo'ladi.

Bu usulda nurlarning burchagini o'lchash shart emas, kichik namuna ham yetarli. Oddiy shishada n taxminan 1,5, og'ir flint shishada 1,6–1,75, olmosda esa 2,42.

### Hayotiy misol
Hovuz tubi sayoz ko'rinishining sababi ham shu: 2 m chuqurlik 1,5 m bo'lib tuyuladi. Nayza bilan baliq ovlagan odam baliq ko'ringan joydan pastroqni mo'ljalga oladi. Zargarlar esa toshning haqiqiyligini sindirish ko'rsatkichidan bilib oladi.`,
      formulas: [
        { latex: 'n = \\frac{d}{h}', label: "Sindirish ko'rsatkichi" },
        { latex: '\\Delta = d \\left( 1 - \\frac{1}{n} \\right)', label: "Chiziqning ko'tarilib ko'rinishi" },
        { latex: 'n = \\frac{\\sin \\alpha}{\\sin \\gamma}', label: "Yorug'likning sinish qonuni" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'n = \\frac{d}{h}',
        paramA: {
          key: 'd',
          label: 'Plastina qalinligi d',
          unit: 'mm',
          min: 2,
          max: 30,
          step: 0.5,
          value: 12,
        },
        paramB: {
          key: 'n',
          label: "Sindirish ko'rsatkichi n",
          unit: '',
          min: 1.3,
          max: 2.5,
          step: 0.01,
          value: 1.52,
        },
      },
    },
    {
      code: '12.18',
      slug: 'prizmada-ogish-burchagi',
      order: 18,
      titleUz: "Prizmada nurning og'ishi",
      titleEn: 'Deviation of Light in a Prism',
      difficulty: 'ORTA',
      summary: "Lazerni buring va nur prizmada qanchaga og'ishini kuzating. Bitta burchakda og'ish eng kichik bo'ladi: nur prizmadan simmetrik o'tadi.",
      keywords: ['prizma', "og'ish burchagi", 'sindirish burchagi', 'sinish', "sindirish ko'rsatkichi", "to'la ichki qaytish", 'deviation of light in a prism'],
      theory: `Prizmada nur **ikki marta** sinadi: kirishda va chiqishda. Har ikki safar u prizmaning asosi tomon og'adi. Umumiy burilish **og'ish burchagi** δ deyiladi va prizma burchagi A ga, sindirish ko'rsatkichi n ga hamda tushish burchagiga bog'liq.

Tushish burchagini kichikdan kattaga o'zgartirsangiz, δ avval kamayadi, keyin yana ortadi. **Eng kichik og'ish** nur prizma ichida asosga parallel ketganda, ya'ni kirish va chiqish burchaklari teng bo'lganda kuzatiladi.

Shu holatda δ₀ ni o'lchab, shishaning sindirish ko'rsatkichini juda aniq topish mumkin. Ichkaridagi nur ikkinchi yoqqa katta burchakda tushsa, umuman chiqmaydi: **to'la ichki qaytish** ro'y beradi.

### Hayotiy misol
Durbin ichida aynan shunday prizmalar bor: ular yorug'likni ko'zgudan ham yaxshi qaytaradi va durbinni kalta qiladi. Fotoapparatdagi ko'rish oynasi ham prizma orqali ishlaydi.`,
      formulas: [
        { latex: '\\delta = \\alpha_1 + \\alpha_2 - A', label: "Og'ish burchagi" },
        { latex: 'n = \\frac{\\sin \\frac{A + \\delta_0}{2}}{\\sin \\frac{A}{2}}', label: "Eng kichik og'ish bo'yicha n" },
        { latex: '\\delta \\approx (n - 1) A', label: 'Ingichka prizma uchun' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\delta = \\alpha_1 + \\alpha_2 - A',
        paramA: { key: 'A', label: 'Prizma burchagi A', unit: '°', min: 10, max: 70, step: 1, value: 60 },
        paramB: { key: 'i', label: 'Tushish burchagi α₁', unit: '°', min: 0, max: 85, step: 1, value: 60 },
      },
    },
    {
      code: '12.19',
      slug: 'lupa',
      order: 19,
      titleUz: 'Lupa',
      titleEn: 'Magnifying Glass',
      difficulty: 'OSON',
      summary: "Chumolini linzaga yaqinlashtiring va ko'z nimani ko'rishini kuzating. Fokusdan o'tib ketsangiz, tasvir birdan teskari ag'dariladi.",
      keywords: ['lupa', 'kattalashtirish', 'fokus masofasi', 'mavhum tasvir', "yig'uvchi linza", 'dioptriya', 'magnifying glass'],
      theory: `Buyumni kattaroq ko'rish uchun uni ko'zga yaqinlashtiramiz, lekin 25 cm dan yaqinda ko'z zo'riqadi. **Lupa** — kichik fokusli yig'uvchi linza — aynan shu yerda yordam beradi.

Buyum linza va fokus orasiga qo'yilsa, nurlar linzadan keyin ham yoyilib ketadi. Ko'z ularni orqaga davom ettirib, **mavhum, to'g'ri va kattalashgan** tasvirni ko'radi. Buyum fokusga yaqinlashgani sari tasvir kattalashadi va uzoqlashadi, aynan fokusda esa cheksizlikka ketadi: ko'z bunday tasvirga zo'riqmay qaraydi.

Fokusdan narida tasvir haqiqiy va **teskari** bo'lib qoladi. Lupaning kattalashtirishi odatda 25/F deb yoziladi: fokus 5 cm bo'lsa, 5×.

### Hayotiy misol
Soatsoz, zargar va buvingizning gazeta o'qiydigan oynasi — hammasi shu. Lupa quyosh nurini ham fokusga yig'adi, shuning uchun uni derazada qoldirmang: qog'oz yonib ketishi mumkin.`,
      formulas: [
        { latex: 'G = \\frac{F}{F - a}', label: 'Tasvir kattalashishi' },
        { latex: 'G_0 = \\frac{25}{F}', label: 'Lupaning kattalashtirishi (F — cm)' },
        { latex: 'D = \\frac{1}{F}', label: 'Optik kuch' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'G = \\frac{F}{F - a}',
        paramA: { key: 'F', label: 'Fokus masofasi F', unit: 'cm', min: 2, max: 25, step: 0.5, value: 10 },
        paramB: { key: 'a', label: 'Buyumgacha masofa a', unit: 'cm', min: 0.5, max: 20, step: 0.5, value: 4 },
      },
    },
    {
      code: '12.20',
      slug: 'fotoapparat',
      order: 20,
      titleUz: 'Fotoapparat',
      titleEn: 'The Camera',
      difficulty: 'ORTA',
      summary: "Fokusni odamga to'g'rilang, diafragmani oching va orqa fonni xiralashtiring: professional portret siri shu uch g'ildirakchada.",
      keywords: ['fotoapparat', 'obyektiv', 'diafragma', 'fokus', 'matritsa', 'tiniqlik chuqurligi', 'portret', 'the camera'],
      theory: `Fotoapparat ham ko'zga o'xshaydi: **obyektiv** haqiqiy, teskari va kichraygan tasvirni yorug'likka sezgir **matritsaga** tushiradi. Obyektivni oldinga-orqaga surib, kerakli masofa tiniqlashtiriladi.

Boshqa masofadagi nuqta matritsada nuqta emas, kichik dog' bo'lib chiqadi. Dog' 0,03 mm dan kichik bo'lsa, ko'z uni sezmaydi: bunday masofalar oralig'i **tiniqlik chuqurligi** deyiladi.

**Diafragma** — obyektivdagi teshik. Uni yopsangiz (N katta), dog'lar kichrayadi va hamma narsa tiniq chiqadi, lekin yorug'lik kamayadi. N ni 2 marta oshirsangiz, matritsaga 4 marta kam yorug'lik tushadi. Uzun fokusli obyektiv esa odamni yaqinlashtiradi va fonni kuchli xiralashtiradi.

### Hayotiy misol
Telefonning kamerasi juda kichik, shuning uchun unda deyarli hamma narsa tiniq. «Portret» rejimida fonni optika emas, dastur xiralashtiradi: soch atrofiga diqqat bilan qarasangiz, xatosini ko'rasiz.`,
      formulas: [
        { latex: '\\frac{1}{F} = \\frac{1}{s} + \\frac{1}{f}', label: 'Linza formulasi' },
        { latex: 'H = \\frac{h F}{d - F}', label: "Tasvir o'lchami" },
        { latex: 'N = \\frac{F}{D}', label: 'Diafragma soni' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\frac{1}{F} = \\frac{1}{s} + \\frac{1}{f}',
        paramA: { key: 'F', label: 'Obyektiv fokusi F', unit: 'mm', min: 10, max: 200, step: 5, value: 50 },
        paramB: { key: 'd', label: 'Odamgacha masofa d', unit: 'm', min: 0.5, max: 20, step: 0.1, value: 3 },
      },
    },
    {
      code: '12.21',
      slug: 'bryuster-qonuni',
      order: 21,
      titleUz: 'Bryuster qonuni',
      titleEn: "Brewster's Law",
      difficulty: 'QIYIN',
      summary: "Yaltirashning siri: shishadan qaytgan nur bitta burchakda butunlay qutblanadi. Polaroidni buring va yaltirash yo'qoladi.",
      keywords: ['bryuster burchagi', 'qutblanish', 'polaroid', 'qaytish', 'yaltirash', 'frenel formulalari', "brewster's law"],
      theory: `Tabiiy yorug'likda tebranishlar har tomonga yo'nalgan. Ularni ikki turga ajratish mumkin: tushish tekisligida yotganlar va unga tik bo'lganlar. Sirt bu ikkisini **turlicha qaytaradi**.

Bir burchakda tushish tekisligidagi tebranish umuman qaytmaydi va qaytgan nur **to'liq qutblangan** bo'ladi. Bu **Bryuster burchagi**: tg α = n. Shisha uchun u 56°, suv uchun 53°. Aynan shu holatda qaytgan va singan nurlar bir-biriga tik.

Bunday nur yo'liga polaroid qo'yib, uni 90° ga bursangiz, yorug'lik butunlay yo'qoladi.

### Hayotiy misol
Baliqchi va haydovchilarning polaroid ko'zoynagi shu qonunga tayanadi: suv yoki ho'l yo'ldan qaytgan yaltirash gorizontal qutblangan, ko'zoynak esa faqat vertikal tebranishni o'tkazadi va suv ostidagi baliq ko'rinadi. Fotograflar vitrinani ham shunday suratga oladi.`,
      formulas: [
        { latex: '\\tan \\alpha_B = n', label: 'Bryuster qonuni' },
        { latex: '\\alpha_B + \\beta = 90°', label: 'Qaytgan va singan nur orasi 90°' },
        { latex: 'I = I_0 \\cos^2 \\theta', label: 'Malyus qonuni' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\tan \\alpha_B = n',
        paramA: { key: 'i', label: 'Tushish burchagi α', unit: '°', min: 0, max: 89, step: 1, value: 30 },
        paramB: { key: 'n', label: "Sindirish ko'rsatkichi n", unit: '', min: 1.3, max: 2.4, step: 0.01, value: 1.5 },
      },
    },
    {
      code: '12.22',
      slug: 'yupqa-pardalar',
      order: 22,
      titleUz: 'Yupqa pardalar',
      titleEn: 'Thin Films',
      difficulty: 'QIYIN',
      summary: "Sovun pufagi nega kamalakdek tovlanadi? Pardani nanometrlab qalinlashtiring va uning rangi qanday almashishini ko'ring.",
      keywords: ['yupqa parda', 'sovun pufagi', 'interferensiya', "optik yo'l farqi", 'yoritilgan optika', 'qoplama', 'thin films'],
      theory: `Sovun pufagining devori soch tolasidan yuz marta yupqa. Yorug'lik uning **ikki sirtidan** qaytadi: tashqi va ichki. Ikkinchi nur parda ichida ortiqcha yo'l bosadi, shuning uchun ikkala nur uchrashganda biri boshqasini kuchaytiradi yoki so'ndiradi.

Qaysi rang kuchayishi pardaning qalinligiga bog'liq. Pufak devori hamma joyda bir xil emas va oqib turadi, shu sababli ranglar suzib yuradi. Parda juda yupqalashganda esa pufak **qorayadi**: tashqi sirtdan qaytishda yo'qolgan yarim to'lqin tufayli hamma ranglar so'nadi. Bu — hozir yoriladi degani.

Linzaga qalinligi λ/4n bo'lgan parda qoplansa, qaytgan nurlar bir-birini so'ndiradi va deyarli hamma yorug'lik ichkariga o'tadi: bu **yoritilgan optika**.

### Hayotiy misol
Ko'zoynak va telefon kamerasidagi binafsha yoki yashil tovlanish aynan shu qoplama. Yo'ldagi ko'lmakda suzgan yonilg'i dog'i ham shu sababdan kamalakdek ko'rinadi.`,
      formulas: [
        { latex: '\\Delta = 2 d n \\cos \\beta + \\frac{\\lambda}{2}', label: "Pufakda yo'l farqi" },
        { latex: '\\Delta = m \\lambda', label: 'Eng yorqin qaytish' },
        { latex: 'd = \\frac{\\lambda}{4 n}', label: 'Nurni qaytarmaydigan qoplama' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\Delta = 2 d n \\cos \\beta + \\frac{\\lambda}{2}',
        paramA: { key: 'd', label: 'Parda qalinligi d', unit: 'nm', min: 20, max: 1000, step: 5, value: 350 },
        paramB: { key: 'n', label: "Pardaning sindirish ko'rsatkichi n", unit: '', min: 1.2, max: 2, step: 0.01, value: 1.33 },
      },
    },
  ],
};
