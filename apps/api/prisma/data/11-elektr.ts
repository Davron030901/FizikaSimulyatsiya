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
    {
      code: '11.23',
      slug: 'potensial-relyefi',
      order: 23,
      titleUz: 'Nuqtaviy zaryadlar potensiali',
      titleEn: 'Potential of Point Charges',
      difficulty: 'ORTA',
      summary:
        "Elektr potensiali relyef ko'rinishida: musbat zaryad tog', manfiy zaryad chuqur hosil qiladi, sinov zaryadi esa shu yerda shardek dumalaydi.",
      keywords: [
        'potensial',
        'ekvipotensial chiziq',
        'nuqtaviy zaryad',
        'maydon ishi',
        'superpozitsiya',
        'electric potential',
      ],
      theory: `Potensial birlik musbat zaryadning maydondagi potensial energiyasini bildiradi. Nuqtaviy zaryad potensiali masofaga **teskari mutanosib** kamayadi, bir nechta zaryadning potensiallari esa oddiy sonlardek **qo'shiladi**: kuchlardan farqli ravishda bu yerda yo'nalish haqida o'ylash shart emas.

Potensialni relyef sifatida tasavvur qilish qulay. Musbat zaryad ustida tog', manfiy zaryad ustida chuqur hosil bo'ladi. Musbat sinov zaryadi xuddi shardek tepadan pastga «dumalaydi»; qiyalik qancha tik bo'lsa, unga ta'sir qiladigan kuch shuncha katta. Bir xil balandlikdagi nuqtalar **ekvipotensial chiziq** hosil qiladi, kuch chiziqlari ularga doim tik.

Maydonning ishi yo'l shakliga bog'liq emas, faqat boshlang'ich va oxirgi nuqtalar potensiallari farqiga bog'liq: tog'dan qaysi so'qmoq bilan tushmang, balandlik farqi bir xil. Potensial nol bo'lgan joyda maydon nol bo'lishi shart emas, maydon nol bo'lgan joyda ham potensial nol bo'lishi shart emas.

### Hayotiy misol
Elektrokardiogramma yurak hosil qilgan potensiallar farqining yozuvi: badanning turli nuqtalaridagi «balandliklar» farqi o'lchanadi. Qush bitta simga qo'nsa, oyoqlari orasida potensiallar farqi deyarli nol, shuning uchun u shikastlanmaydi.`,
      formulas: [
        { latex: '\\varphi = k \\frac{q}{r}', label: 'Nuqtaviy zaryad potensiali' },
        { latex: '\\varphi = \\varphi_1 + \\varphi_2', label: 'Superpozitsiya prinsipi' },
        { latex: 'A = q_0 (\\varphi_1 - \\varphi_2)', label: 'Maydonning ishi' },
        { latex: 'E = -\\frac{\\Delta \\varphi}{\\Delta r}', label: 'Kuchlanganlik va potensial' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varphi = k \\left( \\frac{q_1}{r_1} + \\frac{q_2}{r_2} \\right)',
        paramA: {
          key: 'q1',
          label: 'Birinchi zaryad q₁',
          unit: 'nC',
          min: -10,
          max: 10,
          step: 0.5,
          value: 8,
        },
        paramB: {
          key: 'q2',
          label: 'Ikkinchi zaryad q₂',
          unit: 'nC',
          min: -10,
          max: 10,
          step: 0.5,
          value: -5,
        },
      },
    },
    {
      code: '11.24',
      slug: 'elektron-nuri',
      order: 24,
      titleUz: 'Elektronning elektr maydonidagi harakati',
      titleEn: 'Electron Beam in an Electric Field',
      difficulty: 'QIYIN',
      summary:
        "Elektron-nurli trubka ichida: tezlatilgan elektronlar plastinalar orasida og'adi va ekranda yorug' nuqta hosil qiladi.",
      keywords: [
        'elektron nuri',
        'elektron-nurli trubka',
        'ossillograf',
        "og'diruvchi plastinalar",
        'tezlatuvchi kuchlanish',
        'cathode ray tube',
      ],
      theory: `Qizdirilgan katoddan uchib chiqqan elektronlar anod tomon tezlashadi. Maydonning ishi kinetik energiyaga aylanadi: eU₀ = mv₀²/2. Atigi 400 V kuchlanish elektronga sekundiga qariyb **12 ming kilometr** tezlik beradi.

So'ng elektron ikki plastina orasiga kiradi. U yerda maydon tik yo'nalgan: gorizontal tezlik o'zgarmaydi, tik yo'nalishda esa elektron tekis tezlanuvchan harakatlanadi. Bu gorizontal otilgan toshning harakatiga o'xshaydi va trayektoriya **parabola** bo'ladi. Elektron manfiy zaryadlangani uchun musbat plastina tomonga og'adi.

Plastinalardan chiqqach, elektron to'g'ri chiziq bo'ylab uchib, ekranga tegadi. Ekrandagi siljish og'diruvchi kuchlanishga **to'g'ri**, tezlatuvchi kuchlanishga **teskari mutanosib**. Zarraning massasi va zaryadi oxirgi formuladan qisqarib ketadi: shu kuchlanishlarda tezlatilgan istalgan zaryadli zarra xuddi shuncha og'gan bo'lardi.

### Hayotiy misol
Ossillograf ekranida kuchlanish grafigi shunday chiziladi: bir juft plastina nurni yon tomonga bir tekis suradi, ikkinchisi esa o'lchanayotgan kuchlanishga mos ravishda yuqoriga va pastga og'diradi. Eski televizorlar ham ekranga elektron nuri bilan rasm chizgan.`,
      formulas: [
        { latex: 'v_0 = \\sqrt{\\frac{2 e U_0}{m}}', label: 'Tezlatilgan elektronning tezligi' },
        { latex: 'E = \\frac{U}{d}', label: 'Plastinalar orasidagi maydon' },
        { latex: 'y = \\frac{U L^2}{4 U_0 d}', label: "Plastinalar orasidagi og'ish" },
        { latex: 'Y = \\frac{U L}{2 U_0 d} \\left( \\frac{L}{2} + l \\right)', label: 'Ekrandagi siljish' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'Y = \\frac{U L}{2 U_0 d} \\left( \\frac{L}{2} + l \\right)',
        paramA: {
          key: 'U',
          label: "Og'diruvchi kuchlanish U",
          unit: 'V',
          min: -150,
          max: 150,
          step: 1,
          value: 60,
        },
        paramB: {
          key: 'U0',
          label: 'Tezlatuvchi kuchlanish U₀',
          unit: 'V',
          min: 100,
          max: 2000,
          step: 10,
          value: 400,
        },
      },
    },
    {
      code: '11.25',
      slug: 'yassi-kondensator',
      order: 25,
      titleUz: 'Yassi kondensator',
      titleEn: 'Parallel-Plate Capacitor',
      difficulty: 'ORTA',
      summary:
        "Plastinalarni suring: sig'im, zaryad, kuchlanish va energiya qanday o'zgaradi? Manba ulangan va uzilgan holatda natija boshqacha.",
      keywords: ['yassi kondensator', "sig'im", 'plastina', 'zaryad', 'elektr energiyasi', 'capacitor'],
      theory: `Bir-biriga parallel ikki metall plastina yassi kondensator hosil qiladi. Uning sig'imi plastinalar yuziga to'g'ri, ular orasidagi masofaga teskari mutanosib. Masofa kichik bo'lsa, qarama-qarshi zaryadlar bir-birini kuchliroq tortadi va o'sha kuchlanishning o'zida plastinalarga ko'proq zaryad sig'adi.

Endi plastinalarni uzoqlashtiramiz. **Manba ulangan** bo'lsa, kuchlanish o'zgarmaydi: sig'im kamayadi, ortiqcha zaryad batareyaga qaytadi, energiya ham kamayadi. **Manba uzilgan** bo'lsa, zaryadning ketadigan joyi yo'q: u o'zgarmaydi, kuchlanish va energiya esa ortadi. Qo'shimcha energiyani siz berasiz: bir-birini tortayotgan plastinalarni ajratish uchun ish bajarasiz.

Haqiqiy sig'imlar kichik: yuzi 200 cm² bo'lgan plastinalar 2 mm oraliqda atigi 89 pF beradi. Shuning uchun kondensatorlarda katta yuzali yupqa folga rulon qilib o'raladi va orasiga dielektrik qo'yiladi.

### Hayotiy misol
Telefonning sensorli ekrani barmoq yaqinlashganda sig'im o'zgarishini sezadi. Kondensatorli mikrofon va telefondagi akselerometrda plastinalardan biri qimirlaydi: sig'im o'zgarishi tovush yoki harakatni elektr signaliga aylantiradi.`,
      formulas: [
        { latex: 'C = \\frac{\\varepsilon_0 S}{d}', label: "Yassi kondensator sig'imi" },
        { latex: 'q = C U', label: 'Plastinadagi zaryad' },
        { latex: 'W = \\frac{C U^2}{2} = \\frac{q^2}{2 C}', label: 'Maydon energiyasi' },
        { latex: 'E = \\frac{U}{d}', label: 'Plastinalar orasidagi maydon' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'C = \\frac{\\varepsilon_0 S}{d}',
        paramA: { key: 'S', label: 'Plastina yuzi S', unit: 'cm²', min: 50, max: 400, step: 10, value: 200 },
        paramB: {
          key: 'd',
          label: "Plastinalar oralig'i d",
          unit: 'mm',
          min: 0.5,
          max: 6,
          step: 0.1,
          value: 2,
        },
      },
    },
    {
      code: '11.26',
      slug: 'dielektriklar',
      order: 26,
      titleUz: 'Dielektriklarning qutblanishi',
      titleEn: 'Polarization of Dielectrics',
      difficulty: 'ORTA',
      summary:
        "Elektr maydonga shisha yoki suv qo'ying: molekulalar maydon bo'ylab buriladi va ichkarida maydon bir necha marta susayadi.",
      keywords: [
        'dielektrik',
        'qutblanish',
        'dipol',
        'dielektrik singdiruvchanlik',
        "bog'langan zaryad",
        'polarization',
      ],
      theory: `Dielektrikda erkin zaryadlar yo'q, lekin uning har bir molekulasida musbat va manfiy zaryadlar bor. Tashqi maydonda ular bir-biridan biroz siljiydi yoki tayyor dipol molekulalar maydon bo'ylab buriladi. Bu hodisa **qutblanish** deyiladi.

Dielektrikning ichida qo'shni dipollarning ishoralari bir-birini yo'qotadi, sirtida esa **bog'langan zaryadlar** ochilib qoladi: bir tomonda musbat, ikkinchi tomonda manfiy. Ularning maydoni tashqi maydonga qarshi yo'nalgan, shuning uchun ichkarida maydon ε marta zaiflashadi. Metallda zaryadlar erkin va ular ichkaridagi maydonni butunlay yo'qotadi.

Qutbsiz moddalarda (parafin, polietilen) ε kichik, taxminan 2. Suv molekulasi esa tayyor dipol, shu sabab suvda ε = 81: suvda zaryadlar havodagidan 81 marta kuchsiz ta'sirlashadi.

### Hayotiy misol
Osh tuzi suvda aynan shuning uchun yaxshi eriydi: natriy va xlor ionlari orasidagi tortishish suvda juda susayib ketadi. Mikroto'lqinli pechda esa o'zgaruvchan maydon suv dipollarini sekundiga milliardlab marta buradi va ovqat isiydi.`,
      formulas: [
        { latex: 'E = \\frac{E_0}{\\varepsilon}', label: 'Dielektrik ichidagi maydon' },
        { latex: 'P = \\varepsilon_0 (\\varepsilon - 1) E', label: 'Qutblanganlik' },
        { latex: "\\sigma' = P", label: "Bog'langan zaryadlar zichligi" },
        { latex: 'F = \\frac{k q_1 q_2}{\\varepsilon r^2}', label: 'Muhitdagi Kulon kuchi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'E = \\frac{E_0}{\\varepsilon}',
        paramA: { key: 'E0', label: 'Tashqi maydon E₀', unit: 'kV/m', min: 0, max: 300, step: 5, value: 120 },
        paramB: {
          key: 'eps',
          label: 'Dielektrik singdiruvchanlik ε',
          unit: '',
          min: 1,
          max: 81,
          step: 0.1,
          value: 6,
        },
      },
    },
    {
      code: '11.27',
      slug: 'kondensatorlarni-ulash',
      order: 27,
      titleUz: 'Kondensatorlarni ulash',
      titleEn: 'Connecting Capacitors',
      difficulty: 'ORTA',
      summary:
        "Ikki kondensatorni parallel yoki ketma-ket ulang, zaryadlang va lampani yoqing: qaysi birida yorug'lik uzoqroq yonadi?",
      keywords: [
        'kondensatorlarni ulash',
        'parallel ulash',
        'ketma-ket ulash',
        "umumiy sig'im",
        'razryad',
        'capacitors in series',
      ],
      theory: `Parallel ulanganda kondensatorlarning plastinalari go'yo bitta katta plastinaga birlashadi: kuchlanish ikkalasida bir xil, zaryadlar esa qo'shiladi. Shuning uchun umumiy sig'im **sig'imlar yig'indisiga** teng.

Ketma-ket ulanganda ikkala kondensatorda zaryad bir xil, kuchlanish esa bo'linadi: sig'imi kichigiga **kattaroq** kuchlanish tushadi. Umumiy sig'im eng kichigidan ham kichik chiqadi. E'tibor bering: qoidalar rezistorlarnikiga teskari.

Zaryadlangan kondensatorlar lampaga ulansa, elektr energiyasi yorug'lik va issiqlikka aylanadi, kuchlanish esa eksponensial kamayadi. Sig'im qancha katta bo'lsa, lampa shuncha uzoq yonadi: τ = RC vaqtda kuchlanish taxminan 2,7 marta pasayadi.

### Hayotiy misol
Katta kuchlanishga chidash uchun kondensatorlar ketma-ket, ko'p energiya to'plash uchun esa parallel ulanadi. Ayrim shaharlardagi elektr avtobuslarda superkondensatorlar bekatda bir necha o'n soniyada zaryadlanib, keyingi bekatgacha yetadigan energiyani beradi.`,
      formulas: [
        { latex: 'C = C_1 + C_2', label: 'Parallel ulash' },
        { latex: '\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2}', label: 'Ketma-ket ulash' },
        { latex: 'W = \\frac{C U^2}{2}', label: "To'plangan energiya" },
        { latex: '\\tau = R C', label: 'Razryad vaqti' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'C = C_1 + C_2',
        paramA: {
          key: 'C1',
          label: "Birinchi sig'im C₁",
          unit: 'μF',
          min: 500,
          max: 5000,
          step: 100,
          value: 1000,
        },
        paramB: {
          key: 'C2',
          label: "Ikkinchi sig'im C₂",
          unit: 'μF',
          min: 500,
          max: 5000,
          step: 100,
          value: 2000,
        },
      },
    },
    {
      code: '11.28',
      slug: 'eyuk-va-ichki-qarshilik',
      order: 28,
      titleUz: 'EYuK va ichki qarshilik',
      titleEn: 'EMF and Internal Resistance',
      difficulty: 'ORTA',
      summary:
        'Yuk ulanganda batareya kuchlanishi nega pasayadi, qisqa tutashuvda tok nechaga yetadi va eng katta quvvat qachon olinadi.',
      keywords: [
        'EYuK',
        'ichki qarshilik',
        "to'liq zanjir",
        'qisqa tutashuv',
        'batareya',
        'foydali quvvat',
        'internal resistance',
      ],
      theory: `Batareya ichida kimyoviy kuchlar zaryadlarni ajratadi. Ularning birlik zaryadni ko'chirishda bajargan ishi **elektr yurituvchi kuch** (EYuK) deyiladi. Batareyaning o'zi ham o'tkazgich: tok uning ichidan ham o'tadi va **ichki qarshilikka** duch keladi.

Zanjir ochiq bo'lsa, voltmetr EYuKni ko'rsatadi. Tok oqa boshlasa, kuchlanishning bir qismi batareya ichida «yo'qoladi»: U = ε − Ir. Tok qancha katta bo'lsa, qisqichlardagi kuchlanish shuncha past. Tashqi qarshilik nol bo'lsa, **qisqa tutashuv** yuz beradi: tokni faqat ichki qarshilik cheklaydi va butun quvvat batareyani qizdiradi.

Foydali quvvat R = r bo'lganda eng katta bo'ladi, lekin o'sha paytda energiyaning roppa-rosa yarmi batareya ichida isrof bo'ladi (FIK 50 %). Shuning uchun elektr stansiyalarda yuklama qarshiligi manba qarshiligidan ancha katta qilib olinadi.

### Hayotiy misol
Sovuqda avtomobil akkumulyatorining ichki qarshiligi ortadi: starter yoqilganda kuchlanish keskin tushib, chiroqlar xiralashadi. Eskirgan telefon batareyasining ham ichki qarshiligi katta, shuning uchun u foizi bor bo'lsa-da to'satdan o'chib qoladi.`,
      formulas: [
        { latex: 'I = \\frac{\\varepsilon}{R + r}', label: "To'liq zanjir uchun Om qonuni" },
        { latex: 'U = \\varepsilon - I r', label: 'Batareya qisqichlaridagi kuchlanish' },
        { latex: 'P_0 = \\frac{\\varepsilon^2}{4 r}', label: 'Eng katta foydali quvvat (R = r)' },
        { latex: '\\eta = \\frac{R}{R + r}', label: 'Foydali ish koeffitsiyenti' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I = \\frac{\\varepsilon}{R + r}',
        paramA: { key: 'R', label: 'Tashqi qarshilik R', unit: 'Ω', min: 0, max: 20, step: 0.1, value: 6 },
        paramB: { key: 'r', label: 'Ichki qarshilik r', unit: 'Ω', min: 0.1, max: 5, step: 0.1, value: 2 },
      },
    },
    {
      code: '11.29',
      slug: 'lampochka-qarshiligi',
      order: 29,
      titleUz: "Cho'g'lanma lampochka qarshiligi",
      titleEn: 'Resistance of an Incandescent Bulb',
      difficulty: 'ORTA',
      summary:
        "Sovuq tolaning qarshiligi yonganidagidan 14 marta kichik, shuning uchun lampochka grafigi to'g'ri chiziq bo'lmaydi.",
      keywords: [
        'lampochka',
        'volfram tola',
        'qarshilik va temperatura',
        'volt-amper xarakteristika',
        'nochiziqli element',
        'light bulb',
      ],
      theory: `Metall qiziganda uning ionlari kuchliroq tebranadi va elektronlarga ko'proq xalaqit beradi, shuning uchun qarshilik ortadi. Volfram tola xona temperaturasidan 2700 K gacha qizisa, uning qarshiligi taxminan **14 marta** oshadi.

Shu sabab lampochkaning volt-amper xarakteristikasi to'g'ri chiziq emas: kuchlanish ikki marta oshsa, tok ikki martadan ancha kam ortadi. Har bir nuqtada I = U/R o'rinli, faqat R ning o'zi temperaturaga bog'liq. Bunday o'tkazgich **nochiziqli element** deyiladi.

Yoqilgan zahoti tola hali sovuq va qarshiligi kichik. Shuning uchun birinchi lahzada tok odatdagidan o'n martadan ko'proq katta bo'ladi. Keyin tola qiziydi, qarshiligi ortadi va tok o'z-o'zidan kamayadi: berilgan quvvat nurlanib ketayotgan quvvatga tenglashadi.

### Hayotiy misol
Lampochkalar ko'pincha aynan yoqilgan paytda kuyadi: ingichkalashib qolgan joyga sovuq holatdagi katta tok zarba beradi. Qarshilikning temperaturaga bog'liqligidan foydali asbob ham yasalgan: platina simli termometr −200 dan 850 °C gacha juda aniq o'lchaydi.`,
      formulas: [
        { latex: 'R = R_0 \\left( \\frac{T}{T_0} \\right)^{1{,}2}', label: 'Volfram tolaning qarshiligi' },
        { latex: 'R = R_0 (1 + \\alpha \\Delta T)', label: 'Kichik oraliq uchun chiziqli qonun' },
        { latex: 'I = \\frac{U}{R}', label: 'Tok kuchi' },
        { latex: 'P = \\frac{U^2}{R}', label: 'Quvvat' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'R = R_0 \\left( \\frac{T}{T_0} \\right)^{1{,}2}',
        paramA: { key: 'U', label: 'Kuchlanish U', unit: 'V', min: 0, max: 250, step: 1, value: 110 },
        paramB: {
          key: 'Pn',
          label: 'Lampaning nominal quvvati',
          unit: 'W',
          min: 15,
          max: 100,
          step: 5,
          value: 60,
        },
      },
    },
    {
      code: '11.30',
      slug: 'uitston-koprigi',
      order: 30,
      titleUz: "Uitston ko'prigi",
      titleEn: 'Wheatstone Bridge',
      difficulty: 'ORTA',
      summary:
        "Noma'lum qarshilikni tarozidagidek o'lchang: galvanometr nolni ko'rsatganda javob tayyor bo'ladi.",
      keywords: [
        "Uitston ko'prigi",
        'reoxord',
        'galvanometr',
        'solishtirma qarshilik',
        'muvozanat',
        'Wheatstone bridge',
      ],
      theory: `Uitston ko'prigi qarshilikni ampermetr va voltmetrga qaraganda ancha aniq o'lchaydi. Noma'lum sim Rₓ bilan ma'lum qarshilik R₀ ketma-ket, ularga parallel ravishda bir jinsli uzun sim — **reoxord** ulanadi. Ikki tarmoqning o'rtasini sezgir galvanometr tutashtiradi.

Reoxord bo'ylab surgichni sursangiz, shunday nuqta topiladiki, galvanometrdan tok o'tmaydi. Bu **muvozanat**: galvanometrning ikkala uchida potensial teng, qarshiliklar nisbati esa reoxord bo'laklari uzunliklari nisbatiga teng. Batareya kuchlanishi va galvanometr qarshiligi natijaga ta'sir qilmaydi, chunki biz tokning kattaligini emas, uning **yo'qligini** kuzatamiz.

Eng aniq natija surgich simning o'rtasiga yaqin turganda chiqadi: chetda uzunlikdagi 1 mm xato nisbatni ancha ko'p o'zgartiradi. Shuning uchun R₀ ni Rₓ ga yaqin qilib tanlash kerak. Topilgan qarshilikdan simning **solishtirma qarshiligi**, undan esa uning qaysi metall ekani aniqlanadi.

### Hayotiy misol
Elektron tarozilar va ko'prik mustahkamligini kuzatadigan datchiklar shu sxemada ishlaydi: yuk ta'sirida cho'zilgan yupqa simning qarshiligi atigi mingdan bir ulushga o'zgaradi, lekin ko'prik buni darhol sezadi.`,
      formulas: [
        { latex: 'R_x = R_0 \\frac{l_1}{l_2}', label: "Ko'prik muvozanati sharti" },
        { latex: '\\rho = \\frac{\\pi d^2 R_x}{4 l}', label: 'Simning solishtirma qarshiligi' },
        { latex: 'R = \\rho \\frac{l}{S}', label: "O'tkazgich qarshiligi" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'R_x = R_0 \\frac{l_1}{l_2}',
        paramA: {
          key: 'l1',
          label: "Surgichning o'rni l₁",
          unit: 'cm',
          min: 1,
          max: 99,
          step: 0.1,
          value: 30,
        },
        paramB: {
          key: 'R0',
          label: 'Qarshiliklar magazini R₀',
          unit: 'Ω',
          min: 1,
          max: 200,
          step: 1,
          value: 50,
        },
      },
    },
    {
      code: '11.31',
      slug: 'termopara',
      order: 31,
      titleUz: 'Termopara',
      titleEn: 'Thermocouple',
      difficulty: 'ORTA',
      summary:
        "Ikki xil metall simning kavsharlangan uchini qizdiring: batareyasiz elektr kuchlanishi paydo bo'ladi.",
      keywords: ['termopara', 'termo-EYuK', 'Zeyebek effekti', 'konstantan', 'darajalash', 'thermocouple'],
      theory: `Har xil metallarda erkin elektronlarning zichligi va energiyasi har xil. Ikki xil simning uchlari kavsharlanib, kavsharlar **turli temperaturada** ushlab turilsa, zanjirda elektr yurituvchi kuch hosil bo'ladi. Bu hodisani 1821-yilda Tomas Zeyebek kashf etgan va u **termoelektrik effekt** deb ataladi.

Termo-EYuK juda kichik: mis–konstantan juftligi har gradusga taxminan 43 mikrovolt beradi. U faqat metallar turiga va uchlar temperaturasiga bog'liq, simlarning uzunligi va qalinligi ahamiyatsiz. Ikkala uch bir xil temperaturada bo'lsa, ular qanchalik issiq bo'lmasin, EYuK nolga teng.

Bir uchini 0 °C li muzli suvda ushlab, ikkinchisini o'lchanayotgan joyga tegizsangiz, millivoltmetr ko'rsatishidan temperatura topiladi. Katta oraliqda bog'lanish biroz egri chiziq bo'ladi, shuning uchun aniq o'lchashda **darajalash jadvali** ishlatiladi.

### Hayotiy misol
Gaz plitasi va suv isitgichda termopara alanga bor-yo'qligini kuzatadi: olov o'chsa, kuchlanish yo'qoladi va klapan gazni yopadi. Uzoqqa uchgan kosmik apparatlarda esa yuzlab termoparalar plutoniy issiqligini o'nlab yillar davomida elektrga aylantiradi.`,
      formulas: [
        { latex: '\\varepsilon = \\alpha (t_1 - t_2)', label: 'Termo-EYuK' },
        { latex: '\\alpha = \\frac{\\Delta \\varepsilon}{\\Delta t}', label: 'Sezgirlik' },
        { latex: 't_1 = t_2 + \\frac{\\varepsilon}{\\alpha}', label: 'Termopara termometr sifatida' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varepsilon = \\alpha (t_1 - t_2)',
        paramA: { key: 't1', label: 'Issiq uchi t₁', unit: '°C', min: 0, max: 400, step: 1, value: 200 },
        paramB: { key: 't2', label: 'Sovuq uchi t₂', unit: '°C', min: 0, max: 100, step: 1, value: 20 },
      },
    },
    {
      code: '11.32',
      slug: 'parallel-toklar',
      order: 32,
      titleUz: "Parallel toklarning o'zaro ta'siri",
      titleEn: 'Force Between Parallel Currents',
      difficulty: 'ORTA',
      summary:
        "Yonma-yon ikki simdan tok o'tkazing: toklar bir tomonga oqsa simlar tortishadi, qarama-qarshi oqsa itarishadi.",
      keywords: [
        'parallel toklar',
        'Amper kuchi',
        "amper ta'rifi",
        'magnit maydon',
        'tortishish',
        'parallel currents',
      ],
      theory: `Har bir tokli sim o'z atrofida magnit maydon hosil qiladi, ikkinchi sim esa shu maydonda turibdi va unga **Amper kuchi** ta'sir qiladi. Toklar bir tomonga oqsa, simlar tortishadi, qarama-qarshi tomonga oqsa, itarishadi. Bu zaryadlardagi qoidaning teskarisi: «bir xil» toklar bir-biriga intiladi.

Kuch ikkala tokka to'g'ri, masofaga teskari mutanosib. Uydagi simlarda u sezilmaydi: oralig'i 1 cm bo'lgan va 10 A tok o'tayotgan simlarning har metriga atigi 2 mN kuch ta'sir qiladi. Lekin tok 1000 marta ortsa, kuch million marta ortadi: 10 kA da u har metrga **2000 N** bo'ladi.

2019-yilgacha **amper** ning ta'rifi shu hodisaga asoslangan edi: bir-biridan 1 m masofadagi ikki simning har metriga 2·10⁻⁷ N kuch ta'sir qilsa, tok 1 A deb olingan. Simlar orasida bir tomonga oqayotgan toklarning maydonlari bir-birini susaytiradi, qarama-qarshi toklarniki esa kuchaytiradi.

### Hayotiy misol
Podstansiyalarda qisqa tutashuv paytida yo'g'on shinalar bir-biriga shunday kuch bilan ta'sir qiladiki, ular mustahkam izolatorlarga mahkamlanadi. Plazma ichidagi toklar ham bir-birini tortib, plazmani ingichka ipga siqadi: bu «pinch-effekt» termoyadro tajribalarida qo'llanadi.`,
      formulas: [
        {
          latex: '\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2 \\pi d}',
          label: "Har bir metr simga ta'sir kuchi",
        },
        { latex: 'B = \\frac{\\mu_0 I}{2 \\pi d}', label: "To'g'ri tokning magnit maydoni" },
        { latex: 'F = B I l', label: 'Amper kuchi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2 \\pi d}',
        paramA: {
          key: 'I1',
          label: 'Birinchi simdagi tok I₁',
          unit: 'A',
          min: -100,
          max: 100,
          step: 1,
          value: 50,
        },
        paramB: {
          key: 'I2',
          label: 'Ikkinchi simdagi tok I₂',
          unit: 'A',
          min: -100,
          max: 100,
          step: 1,
          value: 50,
        },
      },
    },
    {
      code: '11.33',
      slug: 'tangens-galvanometr',
      order: 33,
      titleUz: 'Tangens galvanometr',
      titleEn: 'Tangent Galvanometer',
      difficulty: 'ORTA',
      summary:
        "G'altak ichidagi kompas Yer va tok maydonlarini qo'shadi: strelka burchagidan Yer magnit maydoni topiladi.",
      keywords: [
        'tangens galvanometr',
        'Yer magnit maydoni',
        'kompas',
        "g'altak maydoni",
        'tangent galvanometer',
      ],
      theory: `Kompas strelkasi Yer magnit maydonining gorizontal qismi bo'ylab turadi. Uni tik turgan g'altakning markaziga qo'yib, g'altak tekisligini strelka bo'ylab to'g'rilaymiz. Tok yoqilsa, g'altak Yer maydoniga **tik** maydon hosil qiladi va strelka ikkala maydonning vektor yig'indisi bo'ylab buriladi.

Burilish burchagining tangensi ikki maydonning nisbatiga teng. G'altak maydonini o'ramlar soni, radius va tokdan hisoblab topish mumkin, demak, bitta burchakni o'lchab, Yer maydonini aniqlaymiz. Toshkentda uning gorizontal qismi taxminan **25 μT**, to'liq maydon esa ikki baravardan ko'proq, chunki u yerga tik kirib boradi.

Burchak 45° ga yaqin bo'lganda o'lchash eng aniq: 0° va 90° yaqinida bir gradusli xato natijani juda ko'p o'zgartiradi. Ekvatorga yaqin joylarda gorizontal maydon 40 μT gacha yetadi, magnit qutblarda esa deyarli nolga tushadi va kompas ishlamay qo'yadi.

### Hayotiy misol
XIX asrda tangens galvanometr tokni o'lchashning asosiy asbobi bo'lgan, telegraf liniyalari shu asbob bilan sinalgan. Bugun telefondagi magnit datchik ham Yer maydonini o'lchab, xaritada qaysi tomonga qarab turganingizni ko'rsatadi.`,
      formulas: [
        { latex: '\\tan \\alpha = \\frac{\\mu_0 N I}{2 r B_0}', label: 'Strelkaning burilish burchagi' },
        { latex: 'B = \\frac{\\mu_0 N I}{2 r}', label: "G'altak markazidagi maydon" },
        { latex: 'B_0 = \\frac{\\mu_0 N I}{2 r \\tan \\alpha}', label: 'Yer maydonining gorizontal qismi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\tan \\alpha = \\frac{\\mu_0 N I}{2 r B_0}',
        paramA: { key: 'I', label: "G'altakdagi tok I", unit: 'A', min: 0, max: 2, step: 0.01, value: 0.3 },
        paramB: {
          key: 'N',
          label: "G'altakdagi o'ramlar soni N",
          unit: '',
          min: 5,
          max: 50,
          step: 5,
          value: 10,
        },
      },
    },
    {
      code: '11.34',
      slug: 'magnit-va-galtak',
      order: 34,
      titleUz: "Magnit va g'altak: Faradey tajribasi",
      titleEn: "Magnet and Coil: Faraday's Experiment",
      difficulty: 'ORTA',
      summary:
        "Magnitni g'altakka kiriting va chiqaring: tok faqat magnit oqim o'zgarganda paydo bo'ladi va doim shu o'zgarishga qarshilik qiladi.",
      keywords: [
        'Faradey tajribasi',
        'elektromagnit induksiya',
        'Lens qoidasi',
        'magnit oqim',
        "g'altak",
        "Faraday's law",
      ],
      theory: `1831-yilda Maykl Faradey g'altakka magnit kiritganda galvanometr strelkasi qimirlashini ko'rdi. Magnit qo'zg'almay tursa, u qancha kuchli bo'lmasin, tok yo'q. Tok faqat g'altak orqali o'tayotgan **magnit oqim o'zgarganda** paydo bo'ladi.

EYuK oqimning o'zgarish tezligiga teng: magnit qancha tez harakatlansa, o'ramlar qancha ko'p va magnit qancha kuchli bo'lsa, kuchlanish shuncha katta. Magnit g'altak markazidan o'tayotganda oqim eng katta, lekin shu lahzada u o'zgarmaydi va EYuK **nolga** teng bo'ladi. Shuning uchun har bir o'tishda ishorasi qarama-qarshi ikkita impuls hosil bo'ladi.

Tokning yo'nalishini **Lens qoidasi** aytadi: g'altakdagi tok o'z maydoni bilan o'zgarishga qarshilik qiladi. Magnit yaqinlashsa, g'altak uni itaradi, uzoqlashsa, tortadi. Aks holda energiya yo'qdan paydo bo'lar edi: magnitni surayotgan qo'lning ishi elektr energiyasiga aylanadi.

### Hayotiy misol
Silkitib zaryadlanadigan fonarda magnit g'altak ichida u yoqdan-bu yoqqa sirpanadi. Elektrogitarada po'lat tor magnitli g'altak ustida tebranib, unda tok hosil qiladi. Elektr stansiyalardagi generatorlar ham shu tajribaning ulkan ko'rinishidir.`,
      formulas: [
        {
          latex: '\\varepsilon = -\\frac{\\Delta \\Psi}{\\Delta t}',
          label: 'Elektromagnit induksiya qonuni',
        },
        { latex: '\\Psi = N \\Phi', label: "N o'ramli g'altakdagi to'liq oqim" },
        { latex: '\\Phi = B S \\cos \\alpha', label: "Bitta o'ramdan o'tgan magnit oqim" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varepsilon = -\\frac{\\Delta \\Psi}{\\Delta t}',
        paramA: {
          key: 'nu',
          label: 'Magnitning tebranish chastotasi ν',
          unit: 'Hz',
          min: 0.1,
          max: 1.5,
          step: 0.05,
          value: 0.3,
        },
        paramB: {
          key: 'N',
          label: "G'altak o'ramlari soni N",
          unit: '',
          min: 50,
          max: 800,
          step: 50,
          value: 400,
        },
      },
    },
    {
      code: '11.35',
      slug: 'ozinduksiya',
      order: 35,
      titleUz: "O'zinduksiya",
      titleEn: 'Self-Induction',
      difficulty: 'ORTA',
      summary:
        "G'altakka ulangan lampa nega kechikib yonadi va kalit uzilganda ikkala lampa nega birdan o'chmaydi?",
      keywords: [
        "o'zinduksiya",
        'induktivlik',
        "g'altak",
        'vaqt doimiysi',
        'magnit energiya',
        'self-induction',
      ],
      theory: `G'altakdagi tok o'zgarsa, uning o'z magnit maydoni ham o'zgaradi va shu g'altakning o'zida EYuK hosil qiladi. Bu **o'zinduksiya**. Lens qoidasiga ko'ra u tokning o'zgarishiga qarshilik qiladi: tok ortayotganda uni ushlab turadi, kamayayotganda esa davom ettirishga harakat qiladi.

Shuning uchun kalit ulanganda reostatli lampa darhol, g'altakli lampa esa **asta-sekin** yonadi. Tok τ = L/R vaqtda oxirgi qiymatining 63 % iga, 5τ da esa deyarli to'liq qiymatiga yetadi. Induktivlik mexanikadagi massaga o'xshaydi: u tokning «inertligi»ni bildiradi.

Kalit uzilganda g'altak to'plagan **magnit energiya** bir zumda yo'qola olmaydi. Tok ikkala lampa orqali aylanib o'tadi, birinchi lampada uning yo'nalishi teskarisiga o'zgaradi va lampalar birga so'nadi. Tokka boshqa yo'l qolmasa, kuchlanish keskin ko'tariladi va kalitda uchqun chiqadi.

### Hayotiy misol
Avtomobilning o't oldirish g'altagi shu uchqundan foydalanadi: 12 V li zanjir uzilganda 20–30 ming volt hosil bo'lib, benzinni yondiradi. Rele va motor kalitlari kuymasligi uchun esa g'altakka parallel himoya diodi qo'yiladi.`,
      formulas: [
        { latex: '\\varepsilon = -L \\frac{\\Delta I}{\\Delta t}', label: "O'zinduksiya EYuK" },
        { latex: 'I = I_0 \\left( 1 - e^{-t/\\tau} \\right)', label: 'Kalit ulangandan keyingi tok' },
        { latex: '\\tau = \\frac{L}{R}', label: 'Vaqt doimiysi' },
        { latex: 'W = \\frac{L I^2}{2}', label: 'Magnit maydon energiyasi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I = I_0 \\left( 1 - e^{-t/\\tau} \\right)',
        paramA: {
          key: 'L',
          label: "G'altak induktivligi L",
          unit: 'H',
          min: 0.5,
          max: 20,
          step: 0.5,
          value: 10,
        },
        paramB: {
          key: 'R',
          label: 'Har bir tarmoqning qarshiligi R',
          unit: 'Ω',
          min: 5,
          max: 40,
          step: 1,
          value: 10,
        },
      },
    },
    {
      code: '11.36',
      slug: 'zaryadning-saqlanish-qonuni',
      order: 36,
      titleUz: 'Elektr zaryadining saqlanish qonuni',
      titleEn: 'Conservation of Electric Charge',
      difficulty: 'OSON',
      summary: "Zaryadlangan sharni ikkinchisiga tekkizing: zaryad ular orasida qayta bo'linadi, lekin yig'indisi bir elektronga ham o'zgarmaydi.",
      keywords: ['zaryad saqlanishi', 'elektr zaryad', 'elektron', 'metall shar', 'yopiq sistema', 'conservation of electric charge'],
      theory: `Elektr zaryadi yo'qdan paydo bo'lmaydi va yo'qolib ketmaydi. Jismni ishqalaganda ham, tekkizganda ham elektronlar faqat **bir jismdan ikkinchisiga o'tadi**. Shuning uchun yopiq sistemadagi zaryadlarning algebraik yig'indisi o'zgarmaydi. Bu tabiatning eng aniq bajariladigan qonunlaridan biri.

Ikkita **bir xil** metall shar tekkanda umumiy zaryad teng bo'linadi: +12 nC va −4 nC bo'lsa, har birida +4 nC qoladi. Manfiy zaryad musbat zaryadning bir qismini «so'ndiradi», lekin yig'indi baribir +8 nC.

Sharlar har xil bo'lsa, zaryad radiuslarga proporsional taqsimlanadi, chunki tekkanda ularning potensiali tenglashadi.

### Hayotiy misol
Avtomobildan tushib eshikka qo'l tekkizganda chertki yegandek bo'lasiz: o'rindiqqa ishqalanib yig'ilgan zaryad qo'lingizdan kuzovga o'tadi. Yonilg'i quyish shoxobchasida sisternani oldin yerga ulashlari ham shundan.`,
      formulas: [
        { latex: 'q_1 + q_2 + ... + q_n = const', label: 'Yopiq sistemada zaryad saqlanadi' },
        { latex: "q_1' = q_2' = \\frac{q_1 + q_2}{2}", label: 'Bir xil sharlar tekkanda' },
        { latex: 'q = N e', label: 'Zaryad elementar zaryadga karrali' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'q_1 + q_2 + ... + q_n = const',
        paramA: { key: 'q1', label: 'Chap shar zaryadi q₁', unit: 'nC', min: -20, max: 20, step: 1, value: 12 },
        paramB: { key: 'q2', label: "O'ng shar zaryadi q₂", unit: 'nC', min: -20, max: 20, step: 1, value: -4 },
      },
    },
    {
      code: '11.37',
      slug: 'tok-zichligi',
      order: 37,
      titleUz: 'Tok zichligi',
      titleEn: 'Current Density',
      difficulty: 'ORTA',
      summary: 'Sim ichiga kiring: xuddi shu tok ingichka simda elektronlarni tezroq haydaydi va simni qizdiradi.',
      keywords: ['tok zichligi', 'kesim yuzasi', 'erkin elektron', 'dreyf tezligi', 'mis sim', 'current density'],
      theory: `**Tok zichligi** — simning bir birlik kesim yuzasidan o'tayotgan tok. Tok kuchi butun simga, tok zichligi esa simning har bir nuqtasiga tegishli kattalik. U vektor bo'lib, musbat zaryadlar harakati tomonga yo'nalgan.

Metallda erkin elektronlar juda ko'p, shuning uchun ular hayratlanarli darajada **sekin** siljiydi: maishiy simda sekundiga millimetrning o'ndan bir qismicha. Lampochka esa darhol yonadi, chunki maydon simda deyarli yorug'lik tezligida tarqaladi va hamma elektronlar birdaniga qo'zg'aladi.

Bir xil tokda sim kesimi ikki marta kichik bo'lsa, tok zichligi va elektronlar tezligi ikki marta ortadi, sim ham kuchliroq qiziydi.

### Hayotiy misol
Elektrik xonadonda simni aynan shu bo'yicha tanlaydi: mis uchun 6–10 A/mm² dan oshirmaydi. Konditsionerga ingichka sim tortilsa, devor ichida qizib, yong'inga olib kelishi mumkin.`,
      formulas: [
        { latex: 'j = \\frac{I}{S}', label: 'Tok zichligi' },
        { latex: 'j = e n v', label: 'Elektronlar tezligi orqali' },
        { latex: '\\vec{j} = \\sigma \\vec{E}', label: 'Om qonunining differensial shakli' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'j = \\frac{I}{S}',
        paramA: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0, max: 20, step: 0.5, value: 5 },
        paramB: { key: 'S', label: 'Kesim yuzasi S', unit: 'mm²', min: 0.5, max: 10, step: 0.5, value: 2.5 },
      },
    },
    {
      code: '11.38',
      slug: 'solishtirma-qarshilik',
      order: 38,
      titleUz: 'Solishtirma qarshilik',
      titleEn: 'Resistivity',
      difficulty: 'OSON',
      summary: "Kontaktni sim bo'ylab suring: sim uzaysa, qarshilik ortadi va lampochka xiralashadi. Mis simda esa buni deyarli sezmaysiz.",
      keywords: ['solishtirma qarshilik', 'sim qarshiligi', 'uzunlik', 'kesim', 'nixrom', 'mis', 'reostat', 'resistivity'],
      theory: `Simning qarshiligi uch narsaga bog'liq: uzunligiga, kesimiga va **nimadan yasalganiga**. Uzun simda elektron ko'proq to'qnashadi, yo'g'on simda esa bir vaqtning o'zida ko'proq elektron o'tadi.

**Solishtirma qarshilik** ρ — uzunligi 1 m, kesimi 1 mm² bo'lgan simning qarshiligi. Misniki 0,017 Ω·mm²/m, temirniki 0,1, nixromniki 1,1. Demak, bir xil o'lchamda nixrom sim misdan 64 marta ko'p qarshilik ko'rsatadi.

Shu sababli elektr simlari misdan, isitgich spirallari esa nixromdan yasaladi: birinchisida issiqlik kerak emas, ikkinchisida aynan shu kerak.

### Hayotiy misol
Uzun uzaytirgich orqali ulangan dazmol yaxshi qizimasa, aybdor — uzun va ingichka simning qarshiligi. Uni g'altakka o'ralgan holda ishlatsangiz, sim qizib ham ketadi.`,
      formulas: [
        { latex: 'R = \\rho \\frac{l}{S}', label: 'Sim qarshiligi' },
        { latex: '\\rho = \\frac{R S}{l}', label: 'Solishtirma qarshilik' },
        { latex: 'I = \\frac{U}{R}', label: 'Zanjirdagi tok' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'R = \\rho \\frac{l}{S}',
        paramA: { key: 'l', label: 'Sim uzunligi l', unit: 'm', min: 0.5, max: 10, step: 0.1, value: 4 },
        paramB: { key: 'n', label: 'Sim: 1 — mis, 2 — alyuminiy, 3 — temir, 4 — nixrom, 5 — grafit', unit: '', min: 1, max: 5, step: 1, value: 4 },
      },
    },
    {
      code: '11.39',
      slug: 'aralash-ulash',
      order: 39,
      titleUz: 'Aralash ulash',
      titleEn: 'Series-Parallel Circuit',
      difficulty: 'ORTA',
      summary: "Bitta lampochka ketma-ket, ikkitasi parallel. Birining qarshiligini o'zgartirsangiz, uchalasining yorug'ligi ham o'zgaradi.",
      keywords: ['aralash ulash', 'ketma-ket', 'parallel', 'umumiy qarshilik', 'elektr zanjir', 'lampochka', 'series-parallel circuit'],
      theory: `Haqiqiy sxemalarda ketma-ket va parallel ulanishlar deyarli doim birga uchraydi. Bunday **aralash ulash** qismlarga bo'lib hisoblanadi: avval parallel guruhning qarshiligi topiladi, so'ng u ketma-ket qarshilikka qo'shiladi.

Tarmoqlanmagan qismda to'liq tok oqadi, tugunda esa u ikkiga bo'linadi. Tok **qarshiligi kichik** tarmoqni ko'proq tanlaydi. Parallel tarmoqlarda kuchlanish bir xil.

R₂ ni kamaytirsangiz, umumiy qarshilik kamayadi va umumiy tok ortadi. R₁ da kuchlanish ko'payadi, parallel guruhga esa kamroq qoladi: shuning uchun birinchi lampochka yorqinlashadi, uchinchisi xiralashadi.

### Hayotiy misol
Uyda ham shunday: kuchli isitgich yoqilganda chiroq biroz xiralashadi. Tarmoq simlari R₁ rolini o'ynaydi va qo'shimcha tok ularda kuchlanishning bir qismini «yeb qo'yadi».`,
      formulas: [
        { latex: 'R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}', label: 'Umumiy qarshilik' },
        { latex: 'I_1 = I_2 + I_3', label: "Tok tugunda bo'linadi" },
        { latex: 'U = U_1 + U_{23}', label: "Kuchlanishlar yig'indisi" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}',
        paramA: { key: 'R2', label: 'Qarshilik R₂', unit: 'Ω', min: 1, max: 30, step: 1, value: 6 },
        paramB: { key: 'R3', label: 'Qarshilik R₃', unit: 'Ω', min: 1, max: 30, step: 1, value: 30 },
      },
    },
    {
      code: '11.40',
      slug: 'qisqa-tutashuv',
      order: 40,
      titleUz: 'Qisqa tutashuv',
      titleEn: 'Short Circuit',
      difficulty: 'OSON',
      summary: 'Metall kalitni ikki simga tashlang: tok yuzlab amperga sakraydi va saqlagich bir zumda kuyib, uyni qutqaradi.',
      keywords: ['qisqa tutashuv', 'saqlagich', 'avtomat', 'ortiqcha yuklama', 'elektr xavfsizligi', 'rozetka', 'short circuit'],
      theory: `Ikki sim yuksiz, to'g'ridan-to'g'ri ulansa, **qisqa tutashuv** bo'ladi. Zanjirda faqat simlarning kichik qarshiligi qoladi, shuning uchun tok o'nlab va yuzlab marta ortadi. Simda ajraladigan issiqlik tokning kvadratiga proporsional: sim bir necha soniyada qizib yonadi.

Bundan **saqlagich** himoya qiladi. Eski saqlagichda ingichka simcha erib uziladi, zamonaviy avtomatda esa elektromagnit yoki bimetall plastina zanjirni uzadi.

Tok tutashuvsiz ham ortib ketishi mumkin. Har biri 1 kW li beshta asbob 23 A tok oladi, 16 A li avtomat esa bunga chidamaydi: bu **ortiqcha yuklama**.

### Hayotiy misol
Avtomat tez-tez uzilsa, uni kuchliroq bilan almashtirmang va «simcha» tiqmang: u simlarni himoya qilyapti. Ko'p yong'inlar aynan shunday «ta'mirlangan» uylarda chiqadi.`,
      formulas: [
        { latex: 'I_q = \\frac{\\varepsilon}{r}', label: 'Qisqa tutashuv toki' },
        { latex: 'I = \\frac{P}{U}', label: 'Asboblar talab qiladigan tok' },
        { latex: 'Q = I^2 r t', label: 'Simda ajraladigan issiqlik' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'I_q = \\frac{\\varepsilon}{r}',
        paramA: { key: 'n', label: 'Yoqilgan asboblar n', unit: '', min: 0, max: 6, step: 1, value: 2 },
        paramB: { key: 's', label: 'Holat: 0 — sozlik, 1 — tutashuv', unit: '', min: 0, max: 1, step: 1, value: 0 },
      },
    },
    {
      code: '11.41',
      slug: 'metallar-qarshiligi-otaotkazuvchanlik',
      order: 41,
      titleUz: "Metallar qarshiligi. O'ta o'tkazuvchanlik",
      titleEn: 'Resistance of Metals and Superconductivity',
      difficulty: 'ORTA',
      summary: "Metallni suyuq geliygacha soviting: qo'rg'oshinning qarshiligi birdan nolga tushadi va magnit uning ustida muallaq qoladi.",
      keywords: ["o'ta o'tkazuvchanlik", 'metall qarshiligi', 'kritik temperatura', 'meysner effekti', 'suyuq geliy', 'levitatsiya', 'resistance of metals and superconductivity'],
      theory: `Metallda tokni erkin elektronlar tashiydi, qarshilikni esa panjara ionlarining tebranishi yaratadi. Metall qizisa, ionlar kuchliroq tebranadi, elektron ko'proq to'qnashadi va **qarshilik ortadi**: har 1 °C da taxminan 0,4 %. Sovitilsa, aksincha, kamayadi.

1911-yilda gollandiyalik Kamerling-Onnes simobni 4,2 K gacha sovitib, kutilmagan hodisani ko'rdi: qarshilik kamaymadi, balki **butunlay yo'qoldi**. Bu **o'ta o'tkazuvchanlik**. Uning boshlanish temperaturasi kritik temperatura deyiladi: qo'rg'oshinda 7,2 K, niobiyda 9,25 K. Misda esa u kuzatilmagan.

O'ta o'tkazgich magnit maydonini o'z ichidan siqib chiqaradi (**Meysner effekti**), shuning uchun magnit uning ustida suzib turadi.

### Hayotiy misol
Kasalxonadagi MRT apparatining ichida aynan shunday g'altak bor: suyuq geliyda sovitilgan simda tok yillab manbasiz aylanib yuradi. Yaponiyaning maglev poyezdi ham shunday g'altaklar yordamida yo'l ustida ko'tarilib uchadi.`,
      formulas: [
        { latex: 'R = R_0 (1 + \\alpha t)', label: "Qarshilikning temperaturaga bog'liqligi" },
        { latex: '\\rho = \\rho_0 (1 + \\alpha t)', label: 'Solishtirma qarshilik uchun' },
        { latex: 'T < T_k: R = 0', label: "O'ta o'tkazuvchan holat" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'R = R_0 (1 + \\alpha t)',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 2, max: 600, step: 0.1, value: 293 },
        paramB: { key: 'n', label: "Metall: 1 — mis, 2 — qo'rg'oshin, 3 — simob, 4 — niobiy", unit: '', min: 1, max: 4, step: 1, value: 2 },
      },
    },
    {
      code: '11.42',
      slug: 'gazlarda-tok-razryad',
      order: 42,
      titleUz: 'Gazlarda elektr toki. Razryad',
      titleEn: 'Current in Gases: Discharge',
      difficulty: 'QIYIN',
      summary: "Naydagi havoni so'rib oling: uchqun o'rniga butun nay binafsha rangda yorishadi. Bosimni qaytarsangiz, chaqmoq chaqnaydi.",
      keywords: ['gaz razryadi', 'ionlanish', 'uchqun', 'chaqmoq', 'miltillama razryad', 'neon lampa', 'plazma', 'current in gases: discharge'],
      theory: `Oddiy havo tokni o'tkazmaydi: unda erkin zaryadlar deyarli yo'q. Kuchli maydonda esa tasodifiy elektron tezlashib, molekulaga uriladi va undan yangi elektron urib chiqaradi. Bu **zarba bilan ionlash**. Elektronlar qor ko'chkisidek ko'payadi va gaz birdan o'tkazgichga aylanadi: **razryad** boshlanadi.

Buning uchun elektron ikki to'qnashuv orasida yetarli energiya olishi kerak. Zich gazda yo'li qisqa, shuning uchun yuqori kuchlanish kerak: 1 cm havoga taxminan 30 kV. Bosim kamaysa, teshilish oson bo'ladi, lekin juda siyrak gazda to'qnashadigan molekula ham qolmaydi.

Siyrak gazda **miltillama razryad** hosil bo'ladi va butun nay nurlanadi, atmosfera bosimida esa **uchqun** sakraydi. Payvandlashda ishlatiladigan yoy razryadi ham shu oiladan.

### Hayotiy misol
Momaqaldiroq paytidagi chaqmoq — kilometrli uchqun: undagi havo 30 000 °C gacha qizib kengayadi va gumburlagan tovushni eshitamiz. Do'kon peshtoqidagi neon yozuv esa siyrak gazning sokin nuri.`,
      formulas: [
        { latex: 'U_t = f(p d)', label: 'Pashen qonuni' },
        { latex: 'E = \\frac{U}{d}', label: 'Elektrodlar orasidagi maydon' },
        { latex: 'e E \\lambda \\ge W_i', label: 'Zarba bilan ionlash sharti' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'U_t = f(p d)',
        paramA: { key: 'U', label: 'Kuchlanish U', unit: 'kV', min: 0, max: 30, step: 0.5, value: 5 },
        paramB: { key: 'x', label: 'Gaz bosimi 10^x Pa', unit: '', min: 0, max: 5, step: 0.1, value: 5 },
      },
    },
    {
      code: '11.43',
      slug: 'termoelektron-emissiya',
      order: 43,
      titleUz: 'Termoelektron emissiya',
      titleEn: 'Thermionic Emission',
      difficulty: 'QIYIN',
      summary: "Volfram tolani qizdiring: elektronlar undan «bug'lanib» chiqadi. Anodga kuchlanish bersangiz, vakuum orqali tok oqadi.",
      keywords: ['termoelektron emissiya', 'vakuumli diod', 'katod', 'anod', 'chiqish ishi', "to'yinish toki", 'elektron lampa', 'thermionic emission'],
      theory: `Metalldagi erkin elektronlar uni osonlikcha tark eta olmaydi: buning uchun **chiqish ishi**ni bajarish kerak. Metall qizdirilganda ayrim elektronlar yetarli energiya oladi va sirtdan uchib chiqadi. Bu hodisa **termoelektron emissiya**, u suyuqlikning bug'lanishiga juda o'xshaydi.

Vakuumli diodda qizigan katod atrofida elektronlar buluti hosil bo'ladi. Anodga musbat kuchlanish berilsa, ular anodga uchadi. Kuchlanish oshgani sari tok ortadi va oxiri **to'yinadi**: katod chiqargan hamma elektron anodga yetib boradi. Endi tokni faqat katodni qizdirib oshirish mumkin.

To'yinish toki temperaturaga juda sezgir: 2000 K dan 2500 K ga o'tganda u 200 martadan ko'proq ortadi.

### Hayotiy misol
Rentgen trubkasida ham, eski televizor kineskopida ham elektronlar manbai — aynan shunday qizigan tola. Tish suratini oldirganingizda ham uning ishini ko'rasiz.`,
      formulas: [
        { latex: 'j = A T^2 e^{-W/kT}', label: "Richardson qonuni: to'yinish toki" },
        { latex: 'I \\sim U^{3/2}', label: 'Kichik kuchlanishda («uch ikkidan» qonuni)' },
        { latex: '\\frac{m v^2}{2} = e U', label: 'Elektronning anoddagi energiyasi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'j = A T^2 e^{-W/kT}',
        paramA: { key: 'T', label: 'Katod temperaturasi T', unit: 'K', min: 1200, max: 2800, step: 10, value: 2000 },
        paramB: { key: 'U', label: 'Anod kuchlanishi U', unit: 'V', min: 0, max: 200, step: 1, value: 60 },
      },
    },
    {
      code: '11.44',
      slug: 'magnit-oqim',
      order: 44,
      titleUz: 'Magnit oqim',
      titleEn: 'Magnetic Flux',
      difficulty: 'OSON',
      summary: "Ramkani maydonda aylantiring va undan nechta chiziq o'tayotganini sanang: magnit oqim aynan shuni o'lchaydi.",
      keywords: ['magnit oqim', 'veber', 'ramka', 'normal', 'magnit induksiya', 'kuch chiziqlari', 'magnetic flux'],
      theory: `**Magnit oqim** yuzadan qancha maydon chizig'i o'tayotganini ko'rsatadi. U uch narsaga bog'liq: maydon induksiyasi B, ramka yuzasi S va ramkaning burilishi. Birligi — veber: 1 Wb = 1 T·m².

Burchak ramkaning o'zidan emas, unga tik chiziqdan — **normaldan** o'lchanadi. Maydon ramkaga tik kirsa, α = 0 va oqim eng katta: BS. Ramka maydonga parallel bo'lsa, α = 90° va birorta chiziq uni kesib o'tmaydi: oqim nol. 90° dan keyin chiziqlar teskari tomondan kiradi va oqim manfiy bo'ladi.

Oqimning o'zi tok hosil qilmaydi, uning **o'zgarishi** hosil qiladi. Generatorda ramka aylanganda burchak uzluksiz o'zgaradi va shu tufayli kuchlanish paydo bo'ladi.

### Hayotiy misol
Telefonni simsiz quvvatlagichga noto'g'ri qo'ysangiz, sekin quvvatlanadi: g'altagidan o'tayotgan oqim kamaygan bo'ladi. Quyosh paneliga nur qiyshiq tushganda ham hisob xuddi shu kosinus bilan yuradi.`,
      formulas: [
        { latex: '\\Phi = B S \\cos \\alpha', label: 'Magnit oqim' },
        { latex: '\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}', label: "Oqim o'zgarsa, EYuK paydo bo'ladi" },
        { latex: '\\Phi_{max} = B S', label: "Ramka maydonga tik bo'lganda" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\Phi = B S \\cos \\alpha',
        paramA: { key: 'a', label: 'Normal va maydon orasidagi burchak α', unit: '°', min: 0, max: 180, step: 1, value: 60 },
        paramB: { key: 'B', label: 'Magnit induksiya B', unit: 'T', min: 0, max: 2, step: 0.05, value: 1 },
      },
    },
    {
      code: '11.45',
      slug: 'dia-para-ferromagnitlar',
      order: 45,
      titleUz: 'Dia-, para- va ferromagnitlar',
      titleEn: 'Dia-, Para- and Ferromagnets',
      difficulty: 'QIYIN',
      summary: "Vismut magnitdan qochadi, alyuminiy zo'rg'a tortiladi, temir esa yopishib qoladi. Temirni 770 °C ga qizdiring va u ham magnitni «unutadi».",
      keywords: ['diamagnetik', 'paramagnetik', 'ferromagnetik', 'domen', 'kyuri nuqtasi', 'magnit singdiruvchanlik', 'temir', 'dia-, para- and ferromagnets'],
      theory: `Har qanday modda magnit maydoniga javob beradi, faqat har biri o'zicha. **Diamagnetiklar** (vismut, mis, suv) maydonni biroz susaytiradi va undan itariladi: μ birdan ozgina kichik. **Paramagnetiklar** (alyuminiy, kislorod) uni sal kuchaytiradi va kuchsiz tortiladi.

**Ferromagnetiklar** — temir, nikel, kobalt — maydonni yuzlab va minglab marta kuchaytiradi. Ularning ichida **domenlar** bor: atomlarning magnit momentlari bir tomonga qaragan mayda sohalar. Maydon domenlarni buradi va birlashtiradi, hammasi buralib bo'lgach, modda to'yinadi.

Issiqlik harakati bu tartibni buzadi. **Kyuri nuqtasida** (temir uchun 770 °C) domenlar yo'qoladi va ferromagnetik oddiy paramagnetikka aylanadi.

### Hayotiy misol
Elektr guruch qozonining o'zi o'chishi shu hodisaga asoslangan: suv bug'lanib tugagach, qozon tagi 100 °C dan oshadi, kichik ferrit magnit o'z Kyuri nuqtasidan o'tib, tortishni to'xtatadi va kalit uziladi.`,
      formulas: [
        { latex: 'B = \\mu \\mu_0 H', label: 'Modda ichidagi maydon' },
        { latex: '\\mu = 1 + \\chi', label: 'Magnit singdiruvchanlik' },
        { latex: 'T > T_K: \\mu \\approx 1', label: 'Kyuri nuqtasidan yuqorida' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'B = \\mu \\mu_0 H',
        paramA: { key: 'H', label: 'Magnit maydon kuchlanganligi H', unit: 'kA/m', min: 0, max: 50, step: 1, value: 20 },
        paramB: { key: 'n', label: 'Modda: 1 — vismut, 2 — mis, 3 — alyuminiy, 4 — temir', unit: '', min: 1, max: 4, step: 1, value: 3 },
      },
    },
    {
      code: '11.46',
      slug: 'lens-qoidasi',
      order: 46,
      titleUz: 'Lens qoidasi',
      titleEn: "Lenz's Law",
      difficulty: 'ORTA',
      summary: 'Magnitni mis nayga tashlang: u devorga tegmasa ham sekin suzib tushadi. Uyurma toklar har harakatga qarshi chiqadi.',
      keywords: ['lens qoidasi', 'uyurma toklar', 'mis nay', 'induksiya toki', 'tormozlanish', 'magnit', "lenz's law"],
      theory: `**Lens qoidasi**: induksiya toki doim shunday yo'naladiki, uning magnit maydoni o'zini paydo qilgan sababga **qarshilik ko'rsatadi**. Magnit yaqinlashsa, tok uni itaradi, uzoqlashsa, orqasidan tortadi.

Mis nayga tushayotgan magnit ostida oqim ortadi, ustida esa kamayadi. Devorda ikki halqa **uyurma tok** hosil bo'ladi: pastkisi magnitni itaradi, yuqorigisi tortib turadi. Tezlik qancha katta bo'lsa, toklar shuncha kuchli. Tez orada ularning kuchi og'irlikka tenglashadi va magnit o'zgarmas tezlikda tushadi.

Bu energiyaning saqlanish qonunidan kelib chiqadi. Tok harakatga yordam berganda edi, magnit o'zi tezlashib, yo'qdan energiya olardi. Aslida potensial energiya nayda **issiqlikka** aylanadi. Plastikda tok bo'lmaydi va magnit erkin tushadi.

### Hayotiy misol
Tez poyezdlar va attraksionlarda aynan shunday tormoz ishlaydi: hech narsa ishqalanmaydi va yeyilmaydi.`,
      formulas: [
        { latex: '\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}', label: 'Minus ishorasi — Lens qoidasi' },
        { latex: 'm g = k v', label: "Tushish tezligi o'zgarmay qolganda" },
        { latex: 'm g h = \\frac{m v^2}{2} + Q', label: 'Energiya issiqlikka aylanadi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}',
        paramA: { key: 'w', label: 'Nay devori qalinligi w', unit: 'mm', min: 0.5, max: 5, step: 0.5, value: 1 },
        paramB: { key: 'n', label: 'Nay: 1 — plastik, 2 — alyuminiy, 3 — mis', unit: '', min: 1, max: 3, step: 1, value: 3 },
      },
    },
    {
      code: '11.47',
      slug: 'induktivlik',
      order: 47,
      titleUz: 'Induktivlik va magnit maydon energiyasi',
      titleEn: 'Inductance and Magnetic Energy',
      difficulty: 'ORTA',
      summary: "G'altakka po'lat o'zak suring: o'ramlar ham, tok ham o'sha, lekin induktivlik va maydon energiyasi 200 marta ortadi.",
      keywords: ['induktivlik', 'genri', "g'altak", "o'zak", 'magnit maydon energiyasi', 'solenoid', 'inductance and magnetic energy'],
      theory: `G'altakdan tok o'tganda uning ichida magnit maydon paydo bo'ladi. Shu maydonning oqimi tokka proporsional: Φ = LI. Proporsionallik koeffitsiyenti **induktivlik** deyiladi va genrida o'lchanadi. U tokka emas, g'altakning tuzilishiga bog'liq: o'ramlar sonining **kvadratiga**, kesimiga, uzunligiga va o'zagiga.

Po'lat o'zak maydonni yuzlab marta kuchaytiradi, shuning uchun induktivlik ham shuncha ortadi.

Tokni oshirish uchun batareya maydonni «qurib» chiqishi kerak. Sarflangan ish yo'qolmaydi, u **magnit maydon energiyasi** bo'lib saqlanadi: W = LI²/2. Formula kinetik energiyaga juda o'xshaydi, induktivlik bu yerda massa rolini o'ynaydi.

### Hayotiy misol
Zanjir uzilganda bu energiya bir zumda qaytadi. Avtomobilning o't oldirish g'altagi aynan shunday ishlaydi: 12 V li akkumulyator tufayli minglab voltli uchqun paydo bo'lib, benzinni yondiradi.`,
      formulas: [
        { latex: 'W = \\frac{L I^2}{2}', label: 'Magnit maydon energiyasi' },
        { latex: 'L = \\mu \\mu_0 \\frac{N^2 S}{l}', label: 'Solenoid induktivligi' },
        { latex: '\\Phi = L I', label: 'Oqim tokka proporsional' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'W = \\frac{L I^2}{2}',
        paramA: { key: 'N', label: "O'ramlar soni N", unit: '', min: 50, max: 1000, step: 10, value: 300 },
        paramB: { key: 'I', label: 'Tok kuchi I', unit: 'A', min: 0, max: 5, step: 0.1, value: 2 },
      },
    },
    {
      code: '11.48',
      slug: 'aktiv-induktiv-sigim-qarshilik',
      order: 48,
      titleUz: "Aktiv, induktiv va sig'im qarshilik",
      titleEn: 'Resistance and Reactance',
      difficulty: 'ORTA',
      summary: "Uch lampochka bitta generatorda. Chastotani oshirsangiz, g'altakli lampochka o'chadi, kondensatorlisi yonadi, rezistorlisi esa parvo qilmaydi.",
      keywords: ['aktiv qarshilik', 'induktiv qarshilik', "sig'im qarshiligi", "o'zgaruvchan tok", 'chastota', 'faza', 'resistance and reactance'],
      theory: `O'zgaruvchan tokka uch xil element uch xil qarshilik ko'rsatadi. **Aktiv qarshilik** R energiyani issiqlikka aylantiradi va chastotaga bog'liq emas. Undagi tok kuchlanish bilan bir fazada.

G'altakda o'zgarayotgan tok o'ziga qarshi EYuK hosil qiladi. Chastota ortgani sari bu qarshilik kuchayadi: X_L = 2πνL. Tok kuchlanishdan **chorak davr orqada** qoladi.

Kondensator orqali zaryad o'tmaydi, lekin u uzluksiz zaryadlanib-razryadlanib turadi. Chastota ortsa, u tez-tez qayta zaryadlanadi va tok ko'payadi: X_C kamayadi. Bu yerda tok kuchlanishdan **chorak davr oldinda**. G'altak ham, kondensator ham o'rtacha energiya yutmaydi: olganini qaytarib beradi.

### Hayotiy misol
Akustik kolonkada baland tovushlar karnayi kondensator orqali, past tovushlarniki esa g'altak orqali ulanadi: har biri «o'z» chastotasini oladi.`,
      formulas: [
        { latex: 'X_L = 2 \\pi \\nu L', label: 'Induktiv qarshilik' },
        { latex: 'X_C = \\frac{1}{2 \\pi \\nu C}', label: "Sig'im qarshiligi" },
        { latex: 'I = \\frac{U}{X}', label: 'Tarmoqdagi tok' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'X_L = 2 \\pi \\nu L',
        paramA: { key: 'f', label: 'Chastota ν', unit: 'Hz', min: 10, max: 500, step: 5, value: 50 },
        paramB: { key: 'C', label: "Sig'im C", unit: 'μF', min: 1, max: 100, step: 1, value: 10 },
      },
    },
    {
      code: '11.49',
      slug: 'tola-qarshilik-impedans',
      order: 49,
      titleUz: "To'la qarshilik (impedans)",
      titleEn: 'Impedance',
      difficulty: 'QIYIN',
      summary: "Uch strelkani o'zingiz torting: R yon tomonga, X_L yuqoriga, X_C pastga. Ular birga to'la qarshilikni chizadi.",
      keywords: ['impedans', "to'la qarshilik", 'vektor diagramma', 'faza siljishi', 'rezonans', "o'zgaruvchan tok", 'impedance'],
      theory: `Rezistor, g'altak va kondensator ketma-ket ulansa, ulardan bir xil tok o'tadi, lekin kuchlanishlar eng katta qiymatiga **turli paytda** yetadi. Shuning uchun qarshiliklarni oddiy qo'shib bo'lmaydi: 40 + 80 emas.

Ularni **vektorlardek** qo'shamiz. R gorizontal, X_L yuqoriga, X_C pastga yo'naladi. X_L va X_C bir-birini qisman yo'q qiladi, qolgani R bilan to'g'ri burchak hosil qiladi. Gipotenuza — **to'la qarshilik** Z. Uning og'ish burchagi φ tok kuchlanishdan qancha orqada qolishini ko'rsatadi.

X_L = X_C bo'lsa, ular bir-birini to'liq yo'qotadi, Z = R bo'lib qoladi va tok eng katta bo'ladi. Bu **kuchlanishlar rezonansi**.

### Hayotiy misol
Zavod motorlarida φ katta bo'ladi: tok oqadi-yu, foydali ish kam. Elektrchilar kondensator ulab, cos φ ni birga yaqinlashtiradi va elektr uchun kamroq to'laydi. Quloqchinda yozilgan 32 Ω ham aynan impedansdir.`,
      formulas: [
        { latex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}', label: "To'la qarshilik" },
        { latex: '\\tan \\varphi = \\frac{X_L - X_C}{R}', label: 'Faza siljishi' },
        { latex: 'P = I U \\cos \\varphi', label: 'Aktiv quvvat' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}',
        paramA: { key: 'R', label: 'Aktiv qarshilik R', unit: 'Ω', min: 5, max: 100, step: 1, value: 40 },
        paramB: { key: 'XL', label: 'Induktiv qarshilik X_L', unit: 'Ω', min: 0, max: 100, step: 1, value: 80 },
      },
    },
    {
      code: '11.50',
      slug: 'elektr-energiyasini-uzatish',
      order: 50,
      titleUz: 'Elektr energiyasini uzatish',
      titleEn: 'Power Transmission',
      difficulty: 'ORTA',
      summary: "Shaharga 100 MW yuboring. 35 kV da simlar cho'g'lanadi va chiroqlar o'chadi, 220 kV da esa deyarli hammasi yetib boradi.",
      keywords: ['elektr uzatish liniyasi', 'yuqori kuchlanish', "energiya yo'qotilishi", 'transformator', 'elektr stansiya', 'power transmission'],
      theory: `Elektr stansiya odatda shahardan yuzlab kilometr uzoqda. Simlarning qarshiligi kichik bo'lsa ham, shuncha masofada sezilarli bo'ladi va energiyaning bir qismi havoni isitishga ketadi.

Yo'qotilgan quvvat **tokning kvadratiga** proporsional: ΔP = I²R. Bir xil quvvatni kichik tok bilan yuborish uchun esa kuchlanishni oshirish kerak: P = UI. Kuchlanish 10 marta oshirilsa, tok 10 marta, yo'qotish esa **100 marta** kamayadi.

Shuning uchun stansiyada kuchlanish transformator bilan 110–500 kV gacha ko'tariladi, shahar yaqinida esa bosqichma-bosqich 220 V gacha tushiriladi. Transformator o'zgaruvchan tokda ishlaydi va dunyo o'zgaruvchan tokni tanlaganining asosiy sababi ham shu.

### Hayotiy misol
Yo'l bo'yidagi ustunlardagi shisha yoki chinni «likopchalar» — izolyatorlar. Ularni sanasangiz, kuchlanishni taxmin qila olasiz: bittasi taxminan 10–15 kV ga to'g'ri keladi.`,
      formulas: [
        { latex: '\\frac{\\Delta P}{P} = \\frac{P R}{U^2}', label: "Yo'qotishlar ulushi" },
        { latex: '\\Delta P = I^2 R', label: "Simlarda yo'qotilgan quvvat" },
        { latex: 'I = \\frac{P}{U}', label: 'Liniyadagi tok' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\frac{\\Delta P}{P} = \\frac{P R}{U^2}',
        paramA: { key: 'U', label: 'Uzatish kuchlanishi U', unit: 'kV', min: 10, max: 500, step: 5, value: 60 },
        paramB: { key: 'P', label: 'Stansiya quvvati P', unit: 'MW', min: 5, max: 300, step: 5, value: 60 },
      },
    },
    {
      code: '11.51',
      slug: 'tebranish-konturi',
      order: 51,
      titleUz: 'Tebranish konturi',
      titleEn: 'LC Circuit',
      difficulty: 'ORTA',
      summary: "Energiya kondensatordan g'altakka, g'altakdan kondensatorga sakrab yuradi. Yonidagi prujinali mayatnik xuddi shu raqsni takrorlaydi.",
      keywords: ['tebranish konturi', 'tomson formulasi', 'kondensator', "g'altak", 'elektromagnit tebranish', 'davr', 'chastota', 'lc circuit'],
      theory: `Zaryadlangan kondensatorni g'altakka ulasak, u darhol bo'shab qolmaydi. G'altak tokni asta oshirtiradi, kondensator bo'shaganda esa tokni to'xtatmay davom ettiradi va kondensator **teskari ishorada** qayta zaryadlanadi. Keyin hammasi orqaga takrorlanadi: bu **elektromagnit tebranish**.

Energiya ikki xil ko'rinishda bo'ladi: kondensatordagi elektr maydon va g'altakdagi magnit maydon. Biri kamaysa, ikkinchisi ortadi, yig'indisi esa o'zgarmaydi.

Bu prujinali mayatnikning aynan o'zi: zaryad — siljish, tok — tezlik, induktivlik — massa, 1/C esa bikrlik. Davr **Tomson formulasi** bilan topiladi: T = 2π√(LC).

### Hayotiy misol
Radio dastagini buraganingizda konturning sig'imi o'zgaradi va u faqat bitta stansiya chastotasiga «jo'r» bo'ladi. Metrodagi kontaktsiz karta ham ichidagi konturi bilan o'quvchi qurilmaga javob beradi.`,
      formulas: [
        { latex: 'T = 2 \\pi \\sqrt{L C}', label: 'Tomson formulasi' },
        { latex: '\\frac{q^2}{2C} + \\frac{L I^2}{2} = const', label: 'Energiya saqlanadi' },
        { latex: 'I_0 = q_0 \\omega', label: 'Eng katta tok' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'T = 2 \\pi \\sqrt{L C}',
        paramA: { key: 'L', label: 'Induktivlik L', unit: 'mH', min: 1, max: 250, step: 1, value: 40 },
        paramB: { key: 'C', label: "Sig'im C", unit: 'μF', min: 1, max: 100, step: 1, value: 10 },
      },
    },
    {
      code: '11.52',
      slug: 'sonuvchi-majburiy-elektromagnit-tebranish',
      order: 52,
      titleUz: "So'nuvchi va majburiy elektromagnit tebranishlar",
      titleEn: 'Damped and Driven Electromagnetic Oscillations',
      difficulty: 'QIYIN',
      summary: "Qarshilik konturning tebranishini so'ndiradi. Generator ulab, aniq chastotasini topsangiz, lampochka yarq etib yonadi.",
      keywords: ["so'nuvchi tebranish", 'majburiy tebranish', 'rezonans', 'asllik', 'kontur', 'generator', 'ossillograf', 'damped and driven electromagnetic oscillations'],
      theory: `Haqiqiy konturda doim qarshilik bor va u har tebranishda energiyaning bir qismini issiqlikka aylantiradi. Tebranish amplitudasi eksponenta bo'yicha kamayadi: bu **so'nuvchi tebranish**. Qarshilik qancha katta bo'lsa, u shuncha tez so'nadi.

Tebranishni davom ettirish uchun energiya berib turish kerak. Konturga generator ulansa, u **majburan** generator chastotasida tebranadi, o'z chastotasida emas.

Generator chastotasi konturning xususiy chastotasiga yaqinlashganda tok keskin ortadi: bu **rezonans**. Qarshilik kichik bo'lsa, rezonans cho'qqisi baland va ingichka bo'ladi. Buni **asllik** Q bilan baholaydilar: u energiya necha tebranishda sezilarli kamayishini ko'rsatadi.

### Hayotiy misol
Radio qabul qilgich aynan ingichka cho'qqi tufayli yonma-yon stansiyalarni ajratadi. Metall qidirgichda ham kontur ishlaydi: yaqin turgan tanga uning chastotasini siljitadi va asbob chiyillaydi.`,
      formulas: [
        { latex: 'u = U_0 e^{-\\frac{R t}{2L}} \\cos \\omega t', label: "So'nuvchi tebranish" },
        { latex: 'I_0 = \\frac{U_0}{\\sqrt{R^2 + (\\omega L - \\frac{1}{\\omega C})^2}}', label: 'Majburiy tok amplitudasi' },
        { latex: 'Q = \\frac{1}{R} \\sqrt{\\frac{L}{C}}', label: 'Konturning aslligi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'u = U_0 e^{-\\frac{R t}{2L}} \\cos \\omega t',
        paramA: { key: 'R', label: 'Kontur qarshiligi R', unit: 'Ω', min: 1, max: 200, step: 1, value: 20 },
        paramB: { key: 'f', label: 'Generator chastotasi ν', unit: 'Hz', min: 50, max: 600, step: 2, value: 200 },
      },
    },
    {
      code: '11.53',
      slug: 'elektromagnit-tolqinlar-shkalasi',
      order: 53,
      titleUz: "Elektromagnit to'lqinlar shkalasi",
      titleEn: 'Electromagnetic Spectrum',
      difficulty: 'OSON',
      summary: "Gamma nurdan radioto'lqingacha bitta ko'rsatkich bilan yuring. Ko'zimiz bu ulkan shkaladan bor-yo'g'i bir tilimchani ko'radi.",
      keywords: ["elektromagnit to'lqinlar shkalasi", "radioto'lqin", 'infraqizil', 'ultrabinafsha', 'rentgen', 'gamma', "ko'rinadigan yorug'lik", 'electromagnetic spectrum'],
      theory: `Radioto'lqin, issiqlik nuri, yorug'lik, rentgen va gamma nurlar — bularning hammasi **bitta hodisa**: vakuumda bir xil tezlikda, 300 000 km/s bilan tarqaladigan elektromagnit to'lqin. Farqi faqat **to'lqin uzunligida**.

Uzunlik kamaygan sari chastota va foton energiyasi ortadi. Radio fotoni juda zaif, u tanamizdan sezilmay o'tadi. Ultrabinafsha foton teridagi molekulani buza oladi, rentgen va gamma esa atomni ionlaydi, shuning uchun ulardan himoyalanish kerak.

Har qanday jism o'zi ham nurlanadi. **Vin qonuni**: jism qancha issiq bo'lsa, nurlanishining cho'qqisi shuncha qisqa to'lqinga siljiydi. Quyosh (5800 K) eng kuchli yashil atrofida, odam tanasi (310 K) esa 9 μm da, ya'ni infraqizil sohada nurlanadi.

### Hayotiy misol
Kundalik hayotda shkalani to'liq ishlatamiz: Wi-Fi va mikroto'lqinli pech — 12 cm, teplovizor — infraqizil, qalbaki pulni tekshirgich — ultrabinafsha, suyak surati — rentgen.`,
      formulas: [
        { latex: '\\nu = \\frac{c}{\\lambda}', label: "Chastota va to'lqin uzunligi" },
        { latex: 'E = h \\nu', label: 'Foton energiyasi' },
        { latex: '\\lambda_m = \\frac{b}{T}', label: 'Vin qonuni' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\nu = \\frac{c}{\\lambda}',
        paramA: { key: 'x', label: "To'lqin uzunligi 10^x m", unit: '', min: -14, max: 4, step: 0.05, value: 0 },
        paramB: { key: 'y', label: 'Jism temperaturasi 10^y K', unit: '', min: 0, max: 7, step: 0.05, value: 2.5 },
      },
    },
    {
      code: '11.54',
      slug: 'radioaloqa',
      order: 54,
      titleUz: 'Radioaloqa',
      titleEn: 'Radio Communication',
      difficulty: 'ORTA',
      summary: "Radio dastagini burang va stansiyani toping. Ovoz yuqori chastotali to'lqin «yelkasida» keladi, qabul qilgich uni ajratib oladi.",
      keywords: ['radioaloqa', 'modulyatsiya', 'antenna', 'qabul qilgich', 'radiostansiya', 'eltuvchi chastota', 'popov', 'radio communication'],
      theory: `Tovush chastotasidagi tok antennadan deyarli nurlanmaydi: to'lqin yaxshi tarqalishi uchun chastota **yuqori** bo'lishi kerak. Shuning uchun uzatkich yuqori chastotali **eltuvchi** to'lqin yaratadi va uning amplitudasini ovozga mos o'zgartiradi. Bu **modulyatsiya**.

Antenna atrofida bir vaqtda o'nlab stansiyalarning to'lqini bor. Qabul qilgich tebranish konturini kerakli chastotaga sozlaydi: rezonans tufayli faqat shu stansiya kuchayadi. Keyin detektor eltuvchini kesib tashlaydi va ovozning o'zi karnayga boradi (**demodulyatsiya**).

1895-yilda Aleksandr Popov o'zining radioqabul qilgichini ko'rsatdi, bir necha yildan keyin Markoni signalni okean orqali yubordi.

### Hayotiy misol
Bugun ham g'oya o'sha: telefon, Wi-Fi, Bluetooth va sun'iy yo'ldosh aloqasi ma'lumotni to'lqinning amplitudasi, chastotasi yoki fazasiga yozadi. Samolyotda «parvoz rejimi»ni yoqish so'ralishi ham bu to'lqinlar bortdagi aloqaga xalaqit bermasligi uchun.`,
      formulas: [
        { latex: '\\nu = \\frac{1}{2 \\pi \\sqrt{L C}}', label: 'Qabul konturini sozlash' },
        { latex: '\\lambda = \\frac{c}{\\nu}', label: "To'lqin uzunligi" },
        { latex: 'u = U_0 (1 + m \\sin \\Omega t) \\sin \\omega t', label: 'Amplituda modulyatsiyasi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\nu = \\frac{1}{2 \\pi \\sqrt{L C}}',
        paramA: { key: 'f', label: 'Qabul chastotasi ν', unit: 'kHz', min: 500, max: 1500, step: 5, value: 750 },
        paramB: { key: 'D', label: 'Stansiyagacha masofa D', unit: 'km', min: 1, max: 200, step: 1, value: 20 },
      },
    },
  ],
};
