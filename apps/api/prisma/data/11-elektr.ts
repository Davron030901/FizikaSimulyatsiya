import type { SectionSeed } from './types';

const ACCENT = '#DB2777';

export const elektr: SectionSeed = {
  code: '11',
  slug: 'elektr-va-magnetizm',
  order: 11,
  titleUz: 'Elektr va magnetizm',
  titleEn: 'Electricity and magnetism',
  description:
    "Zaryadlar, elektr maydoni, tok qonunlari, magnit maydoni va elektromagnit induksiya.",
  icon: 'plug-zap',
  color: ACCENT,
  topics: [
    {
      code: '11.1',
      slug: 'kulon-qonuni',
      order: 1,
      titleUz: 'Elektr zaryadi va Kulon qonuni',
      titleEn: "Electric charge and Coulomb's law",
      difficulty: 'ORTA',
      summary: "Ikki nuqtaviy zaryad orasidagi o'zaro ta'sir kuchi.",
      keywords: ['zaryad', 'Kulon', 'kulon qonuni', 'elektrlanish', 'dielektrik'],
      theory: `Elektr zaryadi moddaning elektromagnit ta'sirlashuvdagi xossasi. U ikki xil bo'ladi: musbat va manfiy. Bir xil zaryadlar itariladi, turli xillari tortiladi.

Kulon qonuni ikki nuqtaviy zaryad orasidagi kuchni beradi. Tuzilishi Nyutonning tortishish qonuniga juda o'xshash: kuch zaryadlar ko'paytmasiga to'g'ri, masofa kvadratiga teskari proporsional.

Lekin ikki muhim farq bor. Birinchidan, elektr kuchi tortish ham, itarish ham bo'lishi mumkin. Ikkinchidan, u tortishish kuchidan beqiyos kuchli — ikki proton orasida elektr itarish gravitatsion tortishishdan 10³⁶ barobar katta.

Zaryadlar dielektrik muhitda joylashsa, kuch muhitning dielektrik singdiruvchanligi hisobiga kamayadi.

### Hayotiy misol
Sochni taroq bilan tarasangiz zaryadlanadi va tolalar bir-biridan qochadi — bir xil ishorali zaryadlar itariladi.`,
      formulas: [
        { latex: 'F = k \\frac{|q_1 q_2|}{r^2}', label: 'Kulon qonuni' },
        { latex: 'k = 9 \\times 10^9\\ \\text{N·m}^2/\\text{C}^2', label: 'Kulon doimiysi' },
        { latex: 'F = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0\\varepsilon r^2}', label: 'Muhitda' },
        { latex: 'q = n e', label: 'Zaryad diskretligi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'F = k \\frac{|q_1 q_2|}{r^2}',
        paramA: { key: 'q', label: 'Zaryad q', unit: 'nC', min: 1, max: 50, step: 1, value: 10 },
        paramB: { key: 'r', label: 'Masofa r', unit: 'cm', min: 1, max: 50, step: 1, value: 10 },
      },
    },
    {
      code: '11.2',
      slug: 'elektr-maydoni',
      order: 2,
      titleUz: 'Elektr maydoni',
      titleEn: 'Electric field',
      difficulty: 'ORTA',
      summary: "Maydon kuchlanganligi, maydon chiziqlari va superpozitsiya.",
      keywords: ['elektr maydoni', 'kuchlanganlik', 'maydon chiziqlari', 'superpozitsiya'],
      theory: `Zaryad atrofidagi fazo o'zgaradi: unga kiritilgan boshqa zaryadga kuch ta'sir qila boshlaydi. Bu fazoning holati elektr maydoni deb ataladi.

Maydonning kuch xarakteristikasi kuchlanganlik bo'lib, birlik musbat zaryadga ta'sir qiluvchi kuchga teng. U vektor kattalik: musbat zaryad atrofida undan tashqariga, manfiy zaryad atrofida esa unga tomon yo'nalgan.

Maydon chiziqlari maydonni ko'rsatishning qulay usuli. Ular hech qachon kesishmaydi, musbat zaryaddan boshlanib manfiyda tugaydi. Chiziqlar qanchalik zich bo'lsa, maydon shunchalik kuchli.

Bir necha zaryad bo'lsa, ularning maydonlari vektor sifatida qo'shiladi — bu superpozitsiya prinsipi.

### Hayotiy misol
Momaqaldiroq paytida bulut va yer orasida juda kuchli maydon paydo bo'ladi; havo teshilib, chaqmoq uriladi.`,
      formulas: [
        { latex: '\\vec{E} = \\frac{\\vec{F}}{q}', label: 'Kuchlanganlik ta\u2019rifi' },
        { latex: 'E = k \\frac{|q|}{r^2}', label: 'Nuqtaviy zaryad maydoni' },
        { latex: '\\vec{E} = \\sum \\vec{E}_i', label: 'Superpozitsiya' },
        { latex: 'F = qE', label: 'Maydondagi kuch' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'E = k \\frac{|q|}{r^2}',
        paramA: { key: 'q', label: 'Zaryad q', unit: 'nC', min: 1, max: 40, step: 1, value: 12 },
        paramB: { key: 'd', label: 'Zaryadlar orasi', unit: 'cm', min: 2, max: 30, step: 1, value: 12 },
      },
    },
    {
      code: '11.3',
      slug: 'elektr-potensiali',
      order: 3,
      titleUz: 'Potensial va kuchlanish',
      titleEn: 'Electric potential and voltage',
      difficulty: 'ORTA',
      summary: "Maydonning energetik xarakteristikasi va ikki nuqta orasidagi kuchlanish.",
      keywords: ['potensial', 'kuchlanish', 'volt', 'ekvipotensial', 'maydon ishi'],
      theory: `Kuchlanganlik maydonni kuch orqali tavsiflaydi, potensial esa energiya orqali. Nuqtadagi potensial birlik musbat zaryadning shu nuqtadagi potensial energiyasiga teng.

Ikki nuqta orasidagi potensiallar farqi kuchlanish deb ataladi va voltda o'lchanadi. Aynan kuchlanish amalda ishlatiladi, chunki potensialning mutlaq qiymati tanlangan nol sathga bog'liq.

Elektr maydonining ishi faqat boshlang'ich va oxirgi nuqtalarga bog'liq, yo'lning shakliga esa bog'liq emas. Ya'ni elektrostatik maydon ham konservativ.

Ekvipotensial sirtlar — potensiali bir xil nuqtalar to'plami. Ular har doim maydon chiziqlariga perpendikulyar bo'ladi va bunday sirt bo'ylab ko'chirishda ish bajarilmaydi.

### Hayotiy misol
Rozetkadagi 220 volt — bu ikki teshik orasidagi potensiallar farqi, alohida bitta simning "o'z" potensiali emas.`,
      formulas: [
        { latex: '\\varphi = \\frac{W_p}{q}', label: 'Potensial' },
        { latex: 'U = \\varphi_1 - \\varphi_2', label: 'Kuchlanish' },
        { latex: 'A = qU', label: 'Maydon ishi' },
        { latex: 'E = \\frac{U}{d}', label: 'Bir jinsli maydonda' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'E = \\frac{U}{d}',
        paramA: { key: 'U', label: 'Kuchlanish U', unit: 'V', min: 1, max: 500, step: 1, value: 100 },
        paramB: { key: 'd', label: 'Masofa d', unit: 'cm', min: 1, max: 30, step: 0.5, value: 5 },
      },
    },
    {
      code: '11.4',
      slug: 'kondensatorlar',
      order: 4,
      titleUz: 'Kondensatorlar',
      titleEn: 'Capacitors',
      difficulty: 'ORTA',
      summary: "Sig'im, yassi kondensator va to'plangan energiya.",
      keywords: ['kondensator', 'sigim', 'farad', 'dielektrik', 'zaryad toplash'],
      theory: `Kondensator zaryad va energiya to'plash uchun mo'ljallangan qurilma. Eng sodda ko'rinishi — dielektrik bilan ajratilgan ikki o'tkazuvchi plastina.

Sig'im to'plangan zaryadning plastinalar orasidagi kuchlanishga nisbatiga teng va faradda o'lchanadi. Farad juda katta birlik, shuning uchun amalda mikro- va pikofaradlar ishlatiladi.

Yassi kondensator sig'imi plastinalar yuzasiga to'g'ri, ular orasidagi masofaga teskari proporsional. Orasiga dielektrik qo'yilsa, sig'im uning singdiruvchanligi barobar ortadi.

Kondensatordagi energiya maydon ichida saqlanadi va zaryadni juda tez chiqarish mumkin — batareya bunday qila olmaydi.

### Hayotiy misol
Fotoapparat chaqnog'i kondensatorda energiya to'playdi va uni bir necha millisekundda chiqaradi.`,
      formulas: [
        { latex: 'C = \\frac{q}{U}', label: 'Sig\u2018im' },
        { latex: 'C = \\frac{\\varepsilon\\varepsilon_0 S}{d}', label: 'Yassi kondensator' },
        { latex: 'W = \\frac{C U^2}{2}', label: 'To\u2018plangan energiya' },
        { latex: 'W = \\frac{q^2}{2C}', label: 'Zaryad orqali' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'W = \\frac{C U^2}{2}',
        paramA: { key: 'C', label: 'Sig\u2018im C', unit: 'μF', min: 1, max: 1000, step: 1, value: 100 },
        paramB: { key: 'U', label: 'Kuchlanish U', unit: 'V', min: 1, max: 400, step: 1, value: 12 },
      },
    },
    {
      code: '11.5',
      slug: 'elektr-toki',
      order: 5,
      titleUz: 'Elektr toki va tok kuchi',
      titleEn: 'Electric current',
      difficulty: 'OSON',
      summary: "Zaryadlarning tartibli harakati va uni o'lchash.",
      keywords: ['tok', 'tok kuchi', 'amper', 'zaryad', 'otkazgich'],
      theory: `Elektr toki — erkin zaryadlangan zarrachalarning tartibli harakati. Metallarda bu erkin elektronlar, elektrolitlarda esa ionlar.

Tok kuchi ko'ndalang kesim orqali vaqt birligida o'tgan zaryadga teng va amperda o'lchanadi. Bir amper — sekundiga bir kulon.

Qiziq jihat: elektronlarning o'rtacha siljish tezligi juda kichik, soatiga bir necha metr. Lekin chiroq kalit bosilishi bilan yonadi, chunki elektr maydoni butun sim bo'ylab deyarli yorug'lik tezligida tarqaladi va hamma joydagi elektronlar bir vaqtda qo'zg'aladi.

Tarixiy sabab bilan tok yo'nalishi musbat zaryadlar harakati tomoni deb qabul qilingan, garchi metalda elektronlar teskari tomonga harakatlansa ham.

### Hayotiy misol
Suv quvuridagi oqimga o'xshatish qulay: tok kuchi — sekundiga o'tayotgan suv miqdori.`,
      formulas: [
        { latex: 'I = \\frac{q}{t}', label: 'Tok kuchi' },
        { latex: 'q = I t', label: "O'tgan zaryad" },
        { latex: 'I = q n S v', label: 'Mikroskopik ko\u2018rinish' },
        { latex: '1\\ \\text{A} = 1\\ \\text{C/s}', label: 'Birlik' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I = \\frac{q}{t}',
        paramA: { key: 'q', label: 'Zaryad q', unit: 'C', min: 0.1, max: 50, step: 0.1, value: 5 },
        paramB: { key: 't', label: 'Vaqt t', unit: 's', min: 0.1, max: 60, step: 0.1, value: 5 },
      },
    },
    {
      code: '11.6',
      slug: 'om-qonuni',
      order: 6,
      titleUz: 'Om qonuni',
      titleEn: "Ohm's law",
      difficulty: 'OSON',
      summary: "Tok kuchi, kuchlanish va qarshilik orasidagi asosiy bog'lanish.",
      keywords: ['Om qonuni', 'qarshilik', 'om', 'kuchlanish', 'volt-amper'],
      theory: `Om qonuniga ko'ra, o'tkazgich uchastkasidagi tok kuchi kuchlanishga to'g'ri, qarshilikka teskari proporsional.

Qarshilik o'tkazgichning tokka qarshilik ko'rsatish xossasi bo'lib, omda o'lchanadi. U o'tkazgich uzunligiga to'g'ri, ko'ndalang kesim yuzasiga teskari proporsional. Materialning o'zi solishtirma qarshilik bilan tavsiflanadi.

Metallarda qarshilik temperatura ortishi bilan ortadi: iliq atomlar kuchliroq tebranib, elektronlar yo'lini ko'proq to'sadi.

Om qonuni barcha moddalar uchun emas, faqat metall va elektrolitlar kabi chiziqli elementlar uchun o'rinli. Yarimo'tkazgich diodda volt-amper tavsifi umuman chiziqli emas.

### Hayotiy misol
Uzun uzaytirgichda chiroq biroz xira yonadi: simning qarshiligi uzunlik bilan ortadi va kuchlanishning bir qismi unda yo'qoladi.`,
      formulas: [
        { latex: 'I = \\frac{U}{R}', label: 'Om qonuni' },
        { latex: 'R = \\frac{\\rho l}{S}', label: "O'tkazgich qarshiligi" },
        { latex: 'R = R_0 (1 + \\alpha \\Delta T)', label: 'Temperatura bog\u2018liqligi' },
        { latex: 'I = \\frac{\\varepsilon}{R + r}', label: 'To\u2018liq zanjir uchun' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I = \\frac{U}{R}',
        paramA: { key: 'U', label: 'Kuchlanish U', unit: 'V', min: 1, max: 240, step: 1, value: 12 },
        paramB: { key: 'R', label: 'Qarshilik R', unit: 'Ω', min: 1, max: 500, step: 1, value: 10 },
      },
    },
    {
      code: '11.7',
      slug: 'ketma-ket-va-parallel-ulanish',
      order: 7,
      titleUz: 'Ketma-ket va parallel ulanish',
      titleEn: 'Series and parallel circuits',
      difficulty: 'ORTA',
      summary: "Qarshiliklarni ulash usullari va umumiy qarshilik.",
      keywords: ['ketma-ket', 'parallel', 'umumiy qarshilik', 'zanjir', 'tok taqsimoti'],
      theory: `Ketma-ket ulanishda elementlar bittadan keyin ikkinchisi joylashadi va tok ular orqali bir xil o'tadi. Kuchlanish esa qarshiliklarga proporsional taqsimlanadi, umumiy qarshilik oddiy yig'indiga teng.

Parallel ulanishda barcha elementlar bir xil kuchlanish ostida bo'ladi, tok esa ular orasida taqsimlanadi. Umumiy qarshilikning teskari qiymati alohida qarshiliklarning teskari qiymatlari yig'indisiga teng.

Muhim natija: parallel ulaganda umumiy qarshilik eng kichik qarshilikdan ham kichik bo'ladi, chunki tokka qo'shimcha yo'l ochiladi.

Aynan shu sabab uydagi rozetkalar parallel ulanadi: har bir qurilma bir xil 220 volt oladi va biri o'chsa boshqalari ishlayveradi.

### Hayotiy misol
Eski archa girlandalarida lampalar ketma-ket ulangan edi — bittasi kuysa, butun gulchambar o'chardi.`,
      formulas: [
        { latex: 'R = R_1 + R_2 + \\ldots', label: 'Ketma-ket' },
        { latex: '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}', label: 'Parallel' },
        { latex: 'I = I_1 = I_2', label: 'Ketma-ketda tok' },
        { latex: 'U = U_1 = U_2', label: 'Parallelda kuchlanish' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}',
        paramA: { key: 'R1', label: 'Qarshilik R₁', unit: 'Ω', min: 1, max: 200, step: 1, value: 20 },
        paramB: { key: 'R2', label: 'Qarshilik R₂', unit: 'Ω', min: 1, max: 200, step: 1, value: 30 },
      },
    },
    {
      code: '11.8',
      slug: 'tok-ishi-va-quvvati',
      order: 8,
      titleUz: 'Tok ishi va quvvati',
      titleEn: 'Electric power and Joule heating',
      difficulty: 'OSON',
      summary: "Elektr energiyasining ishga aylanishi va Joul-Lens qonuni.",
      keywords: ['tok quvvati', 'Joul-Lens', 'elektr energiya', 'kilovatt-soat'],
      theory: `Elektr toki ish bajaradi: chiroqni yoritadi, dvigatelni aylantiradi, isitgichni qizdiradi. Bajarilgan ish kuchlanish, tok kuchi va vaqt ko'paytmasiga teng.

Quvvat ish bajarish tezligini ko'rsatadi va kuchlanish bilan tok kuchining ko'paytmasiga teng. Om qonunidan foydalanib uni faqat tok yoki faqat kuchlanish orqali ham yozish mumkin.

Joul-Lens qonuniga ko'ra, o'tkazgichda ajralgan issiqlik tok kuchi kvadratiga proporsional. Aynan shu sabab yuqori kuchlanishli elektr uzatish liniyalari ishlatiladi: bir xil quvvatda kuchlanish qanchalik yuqori bo'lsa, tok shunchalik kichik va yo'qotish shuncha kam bo'ladi.

Kommunal hisob-kitobda kilovatt-soat ishlatiladi — bu quvvat emas, energiya birligi.

### Hayotiy misol
2000 vattli choynak 6 daqiqada taxminan 0,2 kVt·soat energiya sarflaydi.`,
      formulas: [
        { latex: 'A = U I t', label: 'Tok ishi' },
        { latex: 'P = U I', label: 'Quvvat' },
        { latex: 'P = I^2 R = \\frac{U^2}{R}', label: 'Muqobil ko\u2018rinishlar' },
        { latex: 'Q = I^2 R t', label: 'Joul-Lens qonuni' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'P = U I',
        paramA: { key: 'U', label: 'Kuchlanish U', unit: 'V', min: 1, max: 240, step: 1, value: 220 },
        paramB: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0.1, max: 20, step: 0.1, value: 5 },
      },
    },
    {
      code: '11.9',
      slug: 'magnit-maydoni',
      order: 9,
      titleUz: 'Magnit maydoni',
      titleEn: 'Magnetic field',
      difficulty: 'ORTA',
      summary: "Tok atrofidagi magnit maydoni va induksiya vektori.",
      keywords: ['magnit maydoni', 'induksiya', 'tesla', 'burgichoq qoidasi', 'solenoid'],
      theory: `Magnit maydoni harakatlanuvchi zaryadlar, ya'ni tok atrofida hosil bo'ladi. Tinch turgan zaryad faqat elektr maydoni beradi, harakatlangani esa magnit maydonini ham.

Maydonning kuch xarakteristikasi magnit induksiyasi bo'lib, teslada o'lchanadi. U vektor kattalik.

Maydon yo'nalishini parma yoki o'ng qo'l qoidasi bilan aniqlash mumkin: o'ng qo'l bosh barmog'i tok yo'nalishini ko'rsatsa, qolgan barmoqlar maydon chiziqlari yo'nalishini beradi.

Muhim farq: magnit maydon chiziqlari yopiq, ularning boshi ham, oxiri ham yo'q. Elektr maydonidan farqli o'laroq alohida magnit qutbi mavjud emas — magnitni bo'lsangiz, ikkita to'liq magnit hosil bo'ladi.

Solenoid ichida maydon deyarli bir jinsli bo'ladi.

### Hayotiy misol
Kompas strelkasi Yerning magnit maydoni bo'ylab yo'naladi. Yer aslida ulkan magnit.`,
      formulas: [
        { latex: 'B = \\frac{\\mu_0 I}{2\\pi r}', label: 'To\u2018g\u2018ri tok maydoni' },
        { latex: 'B = \\mu_0 n I', label: 'Solenoid ichida' },
        { latex: '\\mu_0 = 4\\pi \\times 10^{-7}', label: 'Magnit doimiysi' },
        { latex: '\\Phi = B S \\cos\\alpha', label: 'Magnit oqimi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'B = \\frac{\\mu_0 I}{2\\pi r}',
        paramA: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0.1, max: 50, step: 0.1, value: 10 },
        paramB: { key: 'r', label: 'Masofa r', unit: 'cm', min: 1, max: 50, step: 1, value: 5 },
      },
    },
    {
      code: '11.10',
      slug: 'amper-kuchi',
      order: 10,
      titleUz: 'Amper kuchi',
      titleEn: 'Ampere force',
      difficulty: 'ORTA',
      summary: "Magnit maydonidagi tokli o'tkazgichga ta'sir qiluvchi kuch.",
      keywords: ['Amper kuchi', 'chap qol qoidasi', 'elektr dvigatel', 'ramka'],
      theory: `Magnit maydoniga joylashtirilgan tokli o'tkazgichga kuch ta'sir qiladi. U Amper kuchi deb ataladi va tok kuchi, o'tkazgich uzunligi, magnit induksiyasi hamda ular orasidagi burchak sinusiga bog'liq.

Kuch yo'nalishi chap qo'l qoidasi bilan aniqlanadi: maydon chiziqlari kaftga kirsa, to'rt barmoq tok yo'nalishini ko'rsatsa, katta barmoq kuch yo'nalishini beradi.

Muhim jihat: kuch har doim o'tkazgichga ham, maydonga ham perpendikulyar. O'tkazgich maydon bo'ylab joylashsa, kuch nolga aylanadi.

Magnit maydonidagi tokli ramkaga juft kuch ta'sir qiladi va uni aylantiradi. Aynan shu elektr dvigatelining asosi.

### Hayotiy misol
Har qanday elektr dvigatel — mikserdan tortib elektromobilgacha — Amper kuchi hisobiga aylanadi.`,
      formulas: [
        { latex: 'F = B I l \\sin\\alpha', label: 'Amper kuchi' },
        { latex: 'F = B I l', label: 'Perpendikulyar holatda' },
        { latex: 'M = B I S \\sin\\alpha', label: 'Ramkaga moment' },
        { latex: 'F = 0', label: 'Tok maydon bo\u2018ylab bo\u2018lsa' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'F = B I l \\sin\\alpha',
        paramA: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0.1, max: 30, step: 0.1, value: 5 },
        paramB: { key: 'alpha', label: 'Burchak α', unit: '°', min: 0, max: 90, step: 1, value: 90 },
      },
    },
    {
      code: '11.11',
      slug: 'lorens-kuchi',
      order: 11,
      titleUz: 'Lorens kuchi',
      titleEn: 'Lorentz force',
      difficulty: 'QIYIN',
      summary: "Magnit maydonida harakatlanayotgan zaryadga ta'sir qiluvchi kuch.",
      keywords: ['Lorens kuchi', 'zaryad harakati', 'siklotron', 'aylana traektoriya'],
      theory: `Magnit maydonida harakatlanayotgan alohida zaryadga Lorens kuchi ta'sir qiladi. U zaryad, tezlik, magnit induksiyasi va ular orasidagi burchak sinusiga proporsional.

Eng muhim xossa: Lorens kuchi har doim tezlikka perpendikulyar. Demak u hech qachon ish bajarmaydi va zaryad tezligini o'zgartira olmaydi — faqat yo'nalishini buradi.

Natijada zaryad maydonga perpendikulyar kirsa, aylana bo'ylab harakatlanadi. Aylana radiusi zaryad impulsiga to'g'ri, maydon induksiyasiga teskari proporsional.

Agar tezlik maydon bilan burchak hosil qilsa, traektoriya spiral shaklida bo'ladi.

### Hayotiy misol
Quyoshdan kelgan zaryadlangan zarrachalar Yerning magnit maydoni bilan buriladi va qutblarga yo'naladi — shimoliy shafaq shundan.`,
      formulas: [
        { latex: 'F = |q| v B \\sin\\alpha', label: 'Lorens kuchi' },
        { latex: 'r = \\frac{m v}{|q| B}', label: 'Aylana radiusi' },
        { latex: 'T = \\frac{2\\pi m}{|q| B}', label: 'Aylanish davri' },
        { latex: 'A = 0', label: 'Ish bajarmaydi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'r = \\frac{m v}{|q| B}',
        paramA: { key: 'v', label: 'Tezlik v', unit: '×10⁶ m/s', min: 0.1, max: 20, step: 0.1, value: 5 },
        paramB: { key: 'B', label: 'Induksiya B', unit: 'mT', min: 1, max: 500, step: 1, value: 50 },
      },
    },
    {
      code: '11.12',
      slug: 'elektromagnit-induksiya',
      order: 12,
      titleUz: 'Elektromagnit induksiya',
      titleEn: 'Electromagnetic induction',
      difficulty: 'QIYIN',
      summary: "O'zgaruvchan magnit oqimidan tok hosil bo'lishi va Lens qoidasi.",
      keywords: ['induksiya', 'Faradey', 'Lens qoidasi', 'magnit oqimi', 'generator'],
      theory: `Faradey kashf qildiki, kontur orqali o'tayotgan magnit oqimi o'zgarsa, unda elektr yurituvchi kuch paydo bo'ladi. Bu elektromagnit induksiya hodisasi.

Muhim shart — aynan o'zgarish. Qo'zg'almas magnit yonidagi qo'zg'almas g'altakda hech qanday tok bo'lmaydi, magnitni qimirlatish bilanoq tok paydo bo'ladi.

Induksiya EYK magnit oqimining o'zgarish tezligiga teng. Formuladagi minus ishorasi Lens qoidasini ifodalaydi: induksion tok o'zini vujudga keltirgan sababga qarshilik ko'rsatadigan tomonga yo'naladi.

Lens qoidasi aslida energiya saqlanish qonunining ko'rinishi. Aks holda magnitni surish o'z-o'zidan tezlashib, energiya yo'qdan paydo bo'lardi.

### Hayotiy misol
Barcha elektr stansiyalarida generator shu prinsipda ishlaydi: magnit maydonida g'altak aylanadi va tok hosil bo'ladi.`,
      formulas: [
        { latex: '\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t}', label: 'Faradey qonuni' },
        { latex: '\\Phi = B S \\cos\\alpha', label: 'Magnit oqimi' },
        { latex: '\\varepsilon = B l v', label: 'Harakatlanuvchi o\u2018tkazgichda' },
        { latex: '\\varepsilon = -N \\frac{\\Delta\\Phi}{\\Delta t}', label: 'N o\u2018ramli g\u2018altakda' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varepsilon = B l v',
        paramA: { key: 'B', label: 'Induksiya B', unit: 'mT', min: 1, max: 500, step: 1, value: 100 },
        paramB: { key: 'v', label: 'Tezlik v', unit: 'm/s', min: 0.1, max: 20, step: 0.1, value: 2 },
      },
    },
    {
      code: '11.13',
      slug: 'elektrostatik-induksiya',
      order: 13,
      titleUz: 'Elektrostatik induksiya',
      titleEn: 'Electrostatic induction',
      difficulty: 'ORTA',
      summary: 'Zaryadlangan tayoqcha tegmasdan metall shardagi elektronlarni bir tomonga siljitadi.',
      keywords: ['elektrostatik induksiya', "o'tkazgich", 'zaryad ajralishi', 'yerga ulash', 'electrostatic induction'],
      theory: `Metallda erkin elektronlar ko'p. Unga zaryadlangan jismni **tegizmasdan** yaqinlashtirsangiz, elektronlar siljiydi: musbat zaryadga tomon yig'iladi yoki manfiydan qochadi. Shar umuman neytral qoladi, lekin uning bir tomoni manfiy, ikkinchi tomoni musbat bo'lib qoladi.

Siljish o'tkazgich ichidagi elektr maydoni nolga aylanguncha davom etadi. Bu juda tez, sekundning milliarddan bir ulushidan ham kam vaqtda sodir bo'ladi.

Qarama-qarshi ishorali zaryadlar tashqi zaryadga yaqinroq, shuning uchun ularning tortilishi uzoqdagilarning itarilishidan kuchliroq. Natijada neytral jism zaryadlangan jismga **har doim tortiladi**, zaryad ishorasi qanday bo'lishidan qat'i nazar.

Shu holatda shar bir lahzaga yerga ulansa, bir xil ishorali zaryad ketadi va shar zaryadlanib qoladi.

### Hayotiy misol
Sochga ishqalangan taroq mayda qog'oz bo'laklarini tortadi, garchi ular zaryadlanmagan bo'lsa ham. Zaryadlangan bulut ostida yer sirtida qarama-qarshi zaryad to'planadi va chaqmoq uradi.`,
      formulas: [
        { latex: 'E_{ichki} = 0', label: "O'tkazgich ichidagi maydon" },
        { latex: 'q_+ + q_- = 0', label: 'Shar neytral qoladi' },
        { latex: 'F = k Q^2 a \\left( \\frac{D}{(D^2 - a^2)^2} - \\frac{1}{D^3} \\right)', label: 'Neytral sharning tortilishi' },
        { latex: '\\varphi = \\frac{k Q}{D}', label: 'Shar potensiali' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'F = k Q^2 a \\left( \\frac{D}{(D^2 - a^2)^2} - \\frac{1}{D^3} \\right)',
        paramA: { key: 'Q', label: 'Tayoqcha zaryadi Q', unit: 'nC', min: -100, max: 100, step: 1, value: 40 },
        paramB: { key: 'd', label: 'Sirtgacha masofa d', unit: 'cm', min: 2, max: 30, step: 0.5, value: 5 },
      },
    },
    {
      code: '11.14',
      slug: 'kirxgof-qoidalari',
      order: 14,
      titleUz: 'Kirxgof qoidalari',
      titleEn: "Kirchhoff's rules",
      difficulty: 'QIYIN',
      summary: 'Tarmoqlangan zanjirda toklar va kuchlanishlarni hisoblash qoidalari.',
      keywords: ['Kirxgof', 'tugun', 'kontur', 'tarmoqlangan zanjir', 'Kirchhoff'],
      theory: `Zanjirda bir nechta manba va tarmoq bo'lsa, uni oddiy ketma-ket yoki parallel ulanishga keltirib bo'lmaydi. Bunday zanjirlar uchun Gustav Kirxgof 1845-yilda ikkita qoida bergan.

**Birinchi qoida** — tugunga kirgan toklar yig'indisi undan chiqqan toklar yig'indisiga teng. Bu zaryad saqlanish qonunidir: zaryad tugunda to'planib qolmaydi.

**Ikkinchi qoida** — yopiq konturda EYuKlar yig'indisi kuchlanish tushishlari yig'indisiga teng. Bu energiya saqlanish qonuni: zaryad konturni to'liq aylanib, boshlang'ich potensialga qaytadi.

Tok yo'nalishi oldindan ixtiyoriy tanlanadi. Hisobda tok manfiy chiqsa, u aslida teskari oqayotgan bo'ladi. Masalan, kuchliroq batareya kuchsizini **zaryadlashi** mumkin.

### Hayotiy misol
Avtomobil yurganda generator bir vaqtda chiroqlarni ta'minlaydi va akkumulyatorni zaryadlaydi. Dvigatel o'chganda tok teskari yo'naladi: endi chiroqlarni akkumulyator ta'minlaydi.`,
      formulas: [
        { latex: 'I_1 + I_2 = I_3', label: 'Birinchi qoida (tugun)' },
        { latex: '\\sum \\varepsilon = \\sum I R', label: 'Ikkinchi qoida (kontur)' },
        { latex: 'U = \\frac{\\varepsilon_1 / R_1 + \\varepsilon_2 / R_2}{1/R_1 + 1/R_2 + 1/R_3}', label: 'Tugunlar orasidagi kuchlanish' },
        { latex: 'I_1 = \\frac{\\varepsilon_1 - U}{R_1}', label: 'Tarmoqdagi tok' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I_1 + I_2 = I_3',
        paramA: { key: 'e1', label: 'Birinchi EYuK ε1', unit: 'V', min: 0, max: 24, step: 0.5, value: 12 },
        paramB: { key: 'e2', label: 'Ikkinchi EYuK ε2', unit: 'V', min: 0, max: 24, step: 0.5, value: 6 },
      },
    },
    {
      code: '11.15',
      slug: 'rc-zanjir',
      order: 15,
      titleUz: 'RC zanjir',
      titleEn: 'RC circuit',
      difficulty: 'ORTA',
      summary: 'Kondensator rezistor orqali eksponensial zaryadlanadi va razryadlanadi.',
      keywords: ['RC zanjir', 'vaqt doimiysi', 'zaryadlanish', 'razryad', 'RC circuit'],
      theory: `Kondensator batareyaga rezistor orqali ulansa, u bir zumda zaryadlanmaydi. Dastlab u bo'sh, tok eng katta. Zaryad to'plangan sari kondensator kuchlanishi ortib, tokka qarshilik ko'rsatadi va tok kamayadi. Shuning uchun kuchlanish avval tez, keyin tobora sekin o'sadi.

Jarayon tezligini **vaqt doimiysi** belgilaydi: u qarshilik va sig'im ko'paytmasiga teng. Bir vaqt doimiysida kondensator 63 foizga, uchtasida 95 foizga, beshtasida 99 foizdan ko'proqqa zaryadlanadi.

Razryadlanish ham shu qonun bilan boradi: har bir vaqt doimiysida kuchlanish 2,72 marta kamayadi.

Batareya bergan energiyaning yarmi kondensatorda saqlanadi, yarmi rezistorda issiqlikka aylanadi. Ajablanarlisi, bu nisbat qarshilik qiymatiga **bog'liq emas**.

### Hayotiy misol
Fotoapparat chaqnog'i kondensatorni bir necha sekund zaryadlaydi va energiyani sekundning mingdan bir ulushida chiqaradi. Defibrillyator va avtomobil oyna tozalagichining pauzasi ham RC zanjirga asoslangan.`,
      formulas: [
        { latex: '\\tau = R C', label: 'Vaqt doimiysi' },
        { latex: 'U = U_0 (1 - e^{-t/\\tau})', label: 'Zaryadlanish' },
        { latex: 'U = U_0 e^{-t/\\tau}', label: 'Razryadlanish' },
        { latex: 'I = \\frac{U_0}{R} e^{-t/\\tau}', label: 'Zaryadlash toki' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\tau = R C',
        paramA: { key: 'R', label: 'Qarshilik R', unit: 'kΩ', min: 1, max: 100, step: 1, value: 10 },
        paramB: { key: 'C', label: "Sig'im C", unit: 'μF', min: 10, max: 1000, step: 10, value: 100 },
      },
    },
    {
      code: '11.16',
      slug: 'ozgaruvchan-tok',
      order: 16,
      titleUz: "O'zgaruvchan tok",
      titleEn: 'Alternating current',
      difficulty: 'ORTA',
      summary: "Kuchlanish sinus qonuni bilan o'zgaradi: amplituda va ta'sir etuvchi qiymat.",
      keywords: ["o'zgaruvchan tok", "ta'sir etuvchi qiymat", 'chastota', 'faza', 'alternating current'],
      theory: `O'zgaruvchan tokda kuchlanish ham, tok ham vaqt o'tishi bilan garmonik qonun bo'yicha o'zgaradi va yo'nalishini almashtirib turadi. O'zbekiston elektr tarmog'ida chastota 50 Hz: tok sekundiga 100 marta yo'nalishini o'zgartiradi.

Kuchlanish doim o'zgarib tursa, «220 volt» nimani bildiradi? Bu **ta'sir etuvchi qiymat**: rezistorda xuddi shunday quvvat ajratadigan o'zgarmas kuchlanish. Sinusoidal kuchlanishning amplitudasi undan 1,41 marta katta, ya'ni taxminan 311 V.

Rezistorda ajraladigan quvvat ham tebranadi, lekin hech qachon manfiy bo'lmaydi. Uning chastotasi tok chastotasidan ikki marta katta. Shuning uchun lampa sekundiga 100 marta miltillaydi, ko'z esa buni sezmaydi.

Sinusni aylanayotgan vektorning soyasi deb tasavvur qilish qulay.

### Hayotiy misol
Uydagi rozetka, muzlatgich va kir yuvish mashinasi o'zgaruvchan tokda ishlaydi. Telefon zaryadlagichi esa uni o'zgarmas tokka aylantiradi.`,
      formulas: [
        { latex: 'u = U_m \\sin(2\\pi \\nu t)', label: 'Oniy kuchlanish' },
        { latex: 'U = \\frac{U_m}{\\sqrt{2}}', label: "Ta'sir etuvchi kuchlanish" },
        { latex: 'T = \\frac{1}{\\nu}', label: 'Davr' },
        { latex: 'P = \\frac{U^2}{R}', label: "O'rtacha quvvat" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'u = U_m \\sin(2\\pi \\nu t)',
        paramA: { key: 'Um', label: 'Kuchlanish amplitudasi Um', unit: 'V', min: 1, max: 400, step: 1, value: 311 },
        paramB: { key: 'f', label: 'Chastota ν', unit: 'Hz', min: 1, max: 100, step: 1, value: 50 },
      },
    },
    {
      code: '11.17',
      slug: 'rlc-rezonansi',
      order: 17,
      titleUz: 'RLC rezonansi',
      titleEn: 'RLC resonance',
      difficulty: 'QIYIN',
      summary: "Chastota xususiy chastotaga teng bo'lganda zanjirdagi tok maksimal bo'ladi.",
      keywords: ['rezonans', 'induktiv qarshilik', "sig'im qarshiligi", 'impedans', 'RLC resonance'],
      theory: `Ketma-ket ulangan rezistor, g'altak va kondensatorga o'zgaruvchan kuchlanish berilgan. G'altakning qarshiligi chastota bilan ortadi, kondensatorniki esa kamayadi. Ustiga-ustak ulardagi kuchlanishlar qarama-qarshi fazada bo'lib, bir-birini susaytiradi.

Bir chastotada bu ikki qarshilik tenglashadi va butunlay qoplanadi. Zanjir xuddi faqat rezistordan iboratdek bo'lib qoladi, tok esa eng katta qiymatga chiqadi. Bu **rezonans**.

Rezonansda g'altak va kondensatordagi kuchlanish manba kuchlanishidan bir necha marta katta bo'lishi mumkin. Shuning uchun rezonans foydali ham, xavfli ham.

Rezistor qarshiligi kichik bo'lsa, rezonans cho'qqisi baland va tor bo'ladi: zanjir faqat bitta chastotani tanlaydi. Katta qarshilikda cho'qqi past va keng.

### Hayotiy misol
Radioni sozlaganingizda siz kondensator sig'imini o'zgartirib, zanjirning xususiy chastotasini kerakli stansiya chastotasiga tenglaysiz. Metall detektor va simsiz zaryadlagich ham rezonansdan foydalanadi.`,
      formulas: [
        { latex: 'Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}', label: "To'liq qarshilik" },
        { latex: 'I = \\frac{U}{Z}', label: 'Tok kuchi' },
        { latex: '\\nu_0 = \\frac{1}{2\\pi \\sqrt{L C}}', label: 'Rezonans chastotasi (Tomson)' },
        { latex: '\\tan\\varphi = \\frac{\\omega L - \\frac{1}{\\omega C}}{R}', label: 'Fazalar siljishi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'I = \\frac{U}{Z}',
        paramA: { key: 'f', label: 'Chastota ν', unit: 'Hz', min: 20, max: 500, step: 1, value: 120 },
        paramB: { key: 'R', label: 'Qarshilik R', unit: 'Ω', min: 5, max: 200, step: 1, value: 30 },
      },
    },
    {
      code: '11.18',
      slug: 'transformator',
      order: 18,
      titleUz: 'Transformator',
      titleEn: 'Transformer',
      difficulty: 'ORTA',
      summary: "O'zgaruvchan kuchlanishni o'ramlar soni nisbatida oshiradi yoki kamaytiradi.",
      keywords: ['transformator', "o'ramlar soni", 'magnit oqimi', 'kuchlanish', 'transformer'],
      theory: `Transformator umumiy temir o'zakka o'ralgan ikki g'altakdan iborat. Birlamchi g'altakdagi o'zgaruvchan tok o'zakda o'zgaruvchan magnit oqimi hosil qiladi. Shu oqim ikkilamchi g'altakni ham kesib o'tib, unda EYuK induksiyalaydi. G'altaklar bir-biriga elektr jihatdan **ulanmagan**, energiya magnit maydon orqali uzatiladi.

Har bir o'ramda bir xil EYuK hosil bo'ladi, shuning uchun kuchlanishlar nisbati o'ramlar soni nisbatiga teng. Kuchlanish necha marta ortsa, tok deyarli shuncha marta kamayadi: energiya yo'qdan paydo bo'lmaydi.

Transformator o'zgarmas tokda ishlamaydi, chunki oqim o'zgarmasa, induksiya ham bo'lmaydi.

Katta transformatorlarning foydali ish koeffitsiyenti 98–99 foizga yetadi.

### Hayotiy misol
Elektr stansiyasidan chiqqan kuchlanish yuzlab kilovoltgacha oshiriladi: tok kamayadi va simlardagi isrof yuzlab marta kichrayadi. Shahar yonida u bosqichma-bosqich 220 voltgacha tushiriladi.`,
      formulas: [
        { latex: '\\frac{U_1}{U_2} = \\frac{N_1}{N_2}', label: 'Transformatsiya koeffitsiyenti' },
        { latex: 'U_1 I_1 = U_2 I_2', label: 'Ideal transformator quvvati' },
        { latex: '\\varepsilon = -N \\frac{\\Delta\\Phi}{\\Delta t}', label: 'Induksiya EYuK' },
        { latex: 'P_{isrof} = I^2 R', label: 'Simlardagi isrof' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\frac{U_1}{U_2} = \\frac{N_1}{N_2}',
        paramA: { key: 'n2', label: "Ikkilamchi o'ramlar N2", unit: '', min: 10, max: 2000, step: 10, value: 250 },
        paramB: { key: 'U1', label: 'Birlamchi kuchlanish U1', unit: 'V', min: 10, max: 400, step: 5, value: 220 },
      },
    },
    {
      code: '11.19',
      slug: 'generator-va-elektr-dvigatel',
      order: 19,
      titleUz: 'Generator va elektr dvigatel',
      titleEn: 'Generator and electric motor',
      difficulty: 'ORTA',
      summary: 'Bitta qurilma, ikki vazifa: aylanishdan tok va tokdan aylanish.',
      keywords: ['generator', 'elektr dvigatel', 'induksiya', 'ramka', 'electric motor'],
      theory: `Magnit maydonda aylanayotgan ramka ichidan o'tuvchi magnit oqimi doim o'zgarib turadi. Faradey qonuniga ko'ra ramkada o'zgaruvchan EYuK hosil bo'ladi: bu **generator**, u mexanik energiyani elektr energiyasiga aylantiradi.

Endi teskarisini qiling: ramkadan tok o'tkazing. Amper kuchi uning ikki tomonini qarama-qarshi yo'nalishda itaradi va ramka aylanadi. Bu **elektr dvigatel**. Kollektor har yarim aylanishda tok yo'nalishini almashtiradi, aks holda ramka tebranib to'xtab qolardi.

Tuzilishi bir xil bo'lgani uchun bitta mashina ham generator, ham dvigatel bo'la oladi. EYuK amplitudasi o'ramlar soniga, maydonga, ramka yuzasiga va aylanish tezligiga proporsional.

### Hayotiy misol
Elektromobil tezlanganda motor dvigatel bo'lib ishlaydi, tormozlanganda esa generatorga aylanib, batareyani zaryadlaydi. GES, IES va shamol elektr stansiyalarining hammasida generatorni turbina aylantiradi.`,
      formulas: [
        { latex: '\\varepsilon = N B S \\omega \\sin\\omega t', label: 'Generator EYuK' },
        { latex: '\\varepsilon_m = 2\\pi \\nu N B S', label: 'EYuK amplitudasi' },
        { latex: 'M = N B I S \\sin\\alpha', label: 'Dvigatel momenti' },
        { latex: '\\Phi = B S \\cos\\omega t', label: "Ramkadan o'tuvchi oqim" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varepsilon = N B S \\omega \\sin\\omega t',
        paramA: { key: 'B', label: 'Magnit induksiya B', unit: 'T', min: 0.01, max: 1, step: 0.01, value: 0.2 },
        paramB: { key: 'f', label: 'Aylanish chastotasi ν', unit: 'Hz', min: 0.5, max: 50, step: 0.5, value: 10 },
      },
    },
    {
      code: '11.20',
      slug: 'elektromagnit-tolqinlar',
      order: 20,
      titleUz: "Elektromagnit to'lqinlar",
      titleEn: 'Electromagnetic waves',
      difficulty: 'ORTA',
      summary: "Elektr va magnit maydonlari bir-birini hosil qilib, yorug'lik tezligida tarqaladi.",
      keywords: ["elektromagnit to'lqin", 'Maksvell', 'Gers', "radioto'lqin", 'electromagnetic wave'],
      theory: `O'zgaruvchan magnit maydon elektr maydonni, o'zgaruvchan elektr maydon esa magnit maydonni hosil qiladi. Jeyms Maksvell 1865-yilda bu zanjir bo'shliqda ham davom etishini va to'lqin bo'lib tarqalishini ko'rsatgan. Hisoblangan tezlik yorug'lik tezligiga teng chiqqan: demak, yorug'lik ham elektromagnit to'lqin.

Elektr maydon, magnit maydon va tarqalish yo'nalishi o'zaro **perpendikulyar**. Ikkala maydon bir vaqtda maksimumga chiqadi va bir vaqtda nolga aylanadi. To'lqin ko'ndalang bo'lib, unga hech qanday muhit kerak emas.

Radioto'lqin, mikroto'lqin, infraqizil nur, ko'rinadigan yorug'lik, ultrabinafsha, rentgen va gamma-nurlar bir-biridan faqat chastotasi bilan farq qiladi. Bo'shliqda ularning tezligi bir xil.

### Hayotiy misol
Genrix Gers 1888-yilda bu to'lqinlarni birinchi marta laboratoriyada hosil qilgan. Bugun FM radio 100 MHz, Wi-Fi 2,4 yoki 5 GHz, mikroto'lqinli pech 2,45 GHz chastotada ishlaydi.`,
      formulas: [
        { latex: 'c = \\lambda \\nu', label: "To'lqin tezligi" },
        { latex: 'c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}', label: "Bo'shliqdagi tezlik" },
        { latex: 'B = \\frac{E}{c}', label: 'Maydonlar nisbati' },
        { latex: 'I = \\frac{c \\varepsilon_0 E_0^2}{2}', label: "O'rtacha intensivlik" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'c = \\lambda \\nu',
        paramA: { key: 'f', label: 'Chastota ν', unit: 'MHz', min: 1, max: 3000, step: 1, value: 100 },
        paramB: { key: 'E0', label: 'Elektr maydon amplitudasi E0', unit: 'V/m', min: 1, max: 1000, step: 1, value: 100 },
      },
    },
    {
      code: '11.21',
      slug: 'diod-va-tranzistor',
      order: 21,
      titleUz: 'Diod va tranzistor',
      titleEn: 'Diode and transistor',
      difficulty: 'QIYIN',
      summary:
        "p-n o'tish tokni bir tomonga o'tkazadi, tranzistor esa kichik tok bilan kattasini boshqaradi.",
      keywords: ["yarimo'tkazgich", "p-n o'tish", 'diod', 'tranzistor', 'semiconductor'],
      theory: `Kremniyga ozgina aralashma qo'shib, unda erkin elektronlari ko'p (n-tur) yoki kovaklari ko'p (p-tur) soha hosil qilinadi. Ular tutashgan joyda **p-n o'tish** paydo bo'ladi: chegarada elektron va kovaklar qo'shilib, zaryad tashuvchisiz to'siq qatlam qoladi.

To'g'ri ulanganda kuchlanish bu qatlamni yupqalashtiradi va taxminan 0,6–0,7 V da tok keskin o'sadi. Teskari ulanganda qatlam kengayadi va tok deyarli o'tmaydi. Bu **diod** — tok uchun bir tomonlama eshik.

**Tranzistor** uch qatlamdan iborat: emitter, baza va kollektor. Bazaga berilgan kichik tok emitterdan kollektorga o'tayotgan ancha katta tokni boshqaradi. Kuchaytirish koeffitsiyenti odatda 50–300. Tranzistor kuchaytirgich ham, tez ochilib-yopiladigan kalit ham bo'la oladi.

### Hayotiy misol
Zaryadlagichdagi diodlar o'zgaruvchan tokni to'g'rilaydi, svetodiod esa tokni yorug'likka aylantiradi. Smartfon protsessorida o'n milliarddan ortiq tranzistor bor.`,
      formulas: [
        { latex: 'I = I_s \\left(e^{\\frac{e U}{k T}} - 1\\right)', label: 'Diodning volt-amper xarakteristikasi' },
        { latex: 'I_K = \\beta I_B', label: 'Kollektor toki' },
        { latex: 'I_E = I_B + I_K', label: 'Emitter toki' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I = I_s \\left(e^{\\frac{e U}{k T}} - 1\\right)',
        paramA: { key: 'U', label: 'Dioddagi kuchlanish U', unit: 'V', min: -2, max: 0.75, step: 0.01, value: 0.65 },
        paramB: { key: 'Ib', label: 'Baza toki Ib', unit: 'μA', min: 0, max: 100, step: 1, value: 40 },
      },
    },
    {
      code: '11.22',
      slug: 'elektroliz',
      order: 22,
      titleUz: 'Elektroliz',
      titleEn: 'Electrolysis',
      difficulty: 'ORTA',
      summary: "Eritmadan o'tgan zaryad qancha ko'p bo'lsa, elektrodda shuncha ko'p modda ajraladi.",
      keywords: ['elektroliz', 'Faradey qonuni', 'ionlar', 'katod', 'electrolysis'],
      theory: `Mis kuporosi eritmasida mis ionlari musbat, sulfat ionlari manfiy zaryadlangan. Eritmaga ikki elektrod tushirib, kuchlanish berilsa, ionlar harakatga keladi: musbatlari katodga, manfiylari anodga boradi. Metalldan farqli ravishda bu yerda tokni elektronlar emas, **ionlar** tashiydi.

Katodga yetgan mis ioni ikki elektron olib, neytral atomga aylanadi va elektrodga o'tirib qoladi. Anod misdan bo'lsa, u asta-sekin erib, eritmani ionlar bilan to'ldirib turadi.

Maykl Faradey 1833-yilda ajralgan massa faqat o'tgan **zaryadga** bog'liq ekanini topgan: tok ikki marta katta bo'lsa yoki vaqt ikki marta uzoq bo'lsa, massa ham ikki marta ortadi. Bu elektr zaryadi alohida ulushlardan iborat ekaniga birinchi ishoralardan edi.

### Hayotiy misol
Buyumlarni xrom, nikel yoki oltin bilan qoplash, toza mis va alyuminiy olish elektrolizga asoslangan. Suvni elektroliz qilib, «yashil» vodorod yoqilg'isi olinadi.`,
      formulas: [
        { latex: 'm = k I t', label: 'Faradeyning birinchi qonuni' },
        { latex: 'k = \\frac{M}{F n}', label: 'Elektrokimyoviy ekvivalent' },
        { latex: 'F = e N_A = 96485\\ \\text{C/mol}', label: 'Faradey doimiysi' },
        { latex: 'q = I t', label: "O'tgan zaryad" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'm = k I t',
        paramA: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0.1, max: 10, step: 0.1, value: 2 },
        paramB: { key: 't', label: 'Elektroliz vaqti', unit: 'min', min: 1, max: 120, step: 1, value: 30 },
      },
    },
  ],
};
