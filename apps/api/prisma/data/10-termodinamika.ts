import type { SectionSeed } from './types';

const ACCENT = '#F97316';

export const termodinamika: SectionSeed = {
  code: '10',
  slug: 'termodinamika',
  order: 10,
  titleUz: 'Termodinamika',
  titleEn: 'Thermodynamics',
  description:
    "Temperatura, ideal gaz, izojarayonlar, ichki energiya va termodinamika qonunlari.",
  icon: 'thermometer',
  color: ACCENT,
  topics: [
    {
      code: '10.1',
      slug: 'temperatura-va-issiqlik',
      order: 1,
      titleUz: 'Temperatura va issiqlik miqdori',
      titleEn: 'Temperature and heat',
      difficulty: 'OSON',
      summary: "Temperatura molekulalar harakati o'lchovi, issiqlik esa uzatilayotgan energiya.",
      keywords: ['temperatura', 'issiqlik', 'Kelvin', 'Selsiy', 'issiqlik sigimi'],
      theory: `Temperatura moddadagi molekulalarning tartibsiz harakati qanchalik jadal ekanini ko'rsatadi. U issiqlikning o'zi emas — issiqlik bu bir jismdan ikkinchisiga uzatilayotgan energiya.

Farqni tushunish muhim. Bir stakan qaynoq suv va bir vanna iliq suvni olaylik: stakandagi temperatura yuqoriroq, lekin vannadagi umumiy issiqlik energiyasi ancha ko'p, chunki modda miqdori katta.

Fizikada Kelvin shkalasi ishlatiladi. Uning noli — mutlaq nol, ya'ni molekulalar harakati to'xtaydigan nazariy chegara. Selsiy shkalasi bilan bog'lanish oddiy: qiymatga 273,15 qo'shiladi.

Jismni isitish uchun kerak bo'ladigan issiqlik massa, solishtirma issiqlik sig'imi va temperatura o'zgarishiga bog'liq.

### Hayotiy misol
Suvning solishtirma issiqlik sig'imi juda katta — shu sabab dengiz bo'yidagi shaharlarda harorat keskin o'zgarmaydi.`,
      formulas: [
        { latex: 'T_K = t_C + 273{,}15', label: 'Kelvin va Selsiy' },
        { latex: 'Q = c m \\Delta T', label: 'Issiqlik miqdori' },
        { latex: 'c = \\frac{Q}{m \\Delta T}', label: 'Solishtirma issiqlik sig\u2018imi' },
        { latex: 'T = 0\\ \\text{K} = -273{,}15\\ ^\\circ\\text{C}', label: 'Mutlaq nol' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = c m \\Delta T',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 50, max: 900, step: 10, value: 300 },
        paramB: { key: 'm', label: 'Modda miqdori', unit: 'mol', min: 0.1, max: 5, step: 0.1, value: 1 },
      },
    },
    {
      code: '10.2',
      slug: 'ideal-gaz-holat-tenglamasi',
      order: 2,
      titleUz: 'Ideal gaz holat tenglamasi',
      titleEn: 'Ideal gas law',
      difficulty: 'ORTA',
      summary: "Bosim, hajm, temperatura va modda miqdorini bog'lovchi asosiy tenglama.",
      keywords: ['ideal gaz', 'Mendeleyev-Klapeyron', 'bosim', 'hajm', 'universal gaz doimiysi'],
      theory: `Ideal gaz — molekulalari o'lchamsiz deb qaraladigan va bir-biri bilan faqat to'qnashuv orqali ta'sirlashadigan model. Real gazlar past bosim va yuqori temperaturada shu modelga juda yaqin bo'ladi.

Mendeleyev-Klapeyron tenglamasi gazning to'rt kattaligini bir formulada bog'laydi: bosim, hajm, modda miqdori va temperatura. Undagi universal gaz doimiysi barcha gazlar uchun bir xil.

Tenglamadan muhim xulosalar chiqadi. Temperatura o'zgarmasa, bosim va hajm ko'paytmasi doimiy qoladi. Hajm o'zgarmasa, bosim temperaturaga to'g'ri proporsional bo'ladi.

Temperatura albatta Kelvinda olinishi kerak — Selsiy bilan hisoblash butunlay noto'g'ri natija beradi.

### Hayotiy misol
Yozda avtomobil g'ildiragidagi bosim ortadi: havo qiziydi, hajm esa deyarli o'zgarmaydi.`,
      formulas: [
        { latex: 'pV = \\nu R T', label: 'Holat tenglamasi' },
        { latex: 'R = 8{,}31\\ \\text{J/(mol·K)}', label: 'Universal gaz doimiysi' },
        { latex: '\\nu = \\frac{m}{M}', label: 'Modda miqdori' },
        { latex: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}', label: 'Birlashgan gaz qonuni' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'pV = \\nu R T',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 100, max: 800, step: 10, value: 300 },
        paramB: { key: 'V', label: 'Hajm V', unit: 'l', min: 1, max: 50, step: 1, value: 22 },
      },
    },
    {
      code: '10.3',
      slug: 'izojarayonlar',
      order: 3,
      titleUz: 'Izojarayonlar',
      titleEn: 'Isoprocesses',
      difficulty: 'ORTA',
      summary: "Bitta parametr o'zgarmas qoladigan uch xil gaz jarayoni.",
      keywords: ['izotermik', 'izobarik', 'izoxorik', 'Boyl-Mariott', 'Sharl', 'Gey-Lyussak'],
      theory: `Gaz jarayonlarini o'rganishda bitta parametrni qotirib qo'yish qulay. Shunday uchta klassik jarayon bor.

Izotermik jarayonda temperatura o'zgarmaydi. Boyl-Mariott qonuniga ko'ra bosim va hajm ko'paytmasi doimiy: hajmni ikki barobar kamaytirsak, bosim ikki barobar ortadi. Grafikda bu giperbola.

Izobarik jarayonda bosim o'zgarmaydi va hajm temperaturaga to'g'ri proporsional bo'ladi. Bu Gey-Lyussak qonuni.

Izoxorik jarayonda hajm qotirilgan, bosim esa temperaturaga proporsional o'sadi — Sharl qonuni. Bunda gaz ish bajarmaydi, chunki hajm o'zgarmaydi.

### Hayotiy misol
Shprits teshigini barmoq bilan berkitib porshenni bossangiz, izotermik siqilishni his qilasiz: hajm kamayadi, qarshilik ortadi.`,
      formulas: [
        { latex: 'pV = \\text{const}', label: 'Izotermik (T = const)' },
        { latex: '\\frac{V}{T} = \\text{const}', label: 'Izobarik (p = const)' },
        { latex: '\\frac{p}{T} = \\text{const}', label: 'Izoxorik (V = const)' },
        { latex: 'A = p \\Delta V', label: 'Izobarik jarayonda ish' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'pV = \\text{const}',
        paramA: { key: 'V', label: 'Hajm V', unit: 'l', min: 2, max: 40, step: 1, value: 20 },
        paramB: { key: 'T', label: 'Temperatura T', unit: 'K', min: 150, max: 700, step: 10, value: 300 },
      },
    },
    {
      code: '10.4',
      slug: 'molekulyar-kinetik-nazariya',
      order: 4,
      titleUz: 'Molekulyar-kinetik nazariya',
      titleEn: 'Kinetic theory of gases',
      difficulty: 'QIYIN',
      summary: "Bosim va temperaturani molekulalar harakati orqali tushuntirish.",
      keywords: ['MKN', 'ortacha kinetik energiya', 'Bolsman doimiysi', 'molekula tezligi'],
      theory: `Molekulyar-kinetik nazariya makroskopik kattaliklarni — bosim va temperaturani — molekulalar harakati orqali tushuntiradi.

Gaz bosimi molekulalarning idish devoriga urilishidan hosil bo'ladi. Har bir urilish kichik impuls beradi, milliardlab urilish esa doimiy bosim taassurotini yaratadi. Shuning uchun bosim molekulalar konsentratsiyasiga va ularning o'rtacha kinetik energiyasiga bog'liq.

Eng chuqur xulosa: temperatura aynan molekulalarning o'rtacha kinetik energiyasi o'lchovi. Bu bog'lanishdagi koeffitsiyent Bolsman doimiysi deb ataladi.

Bundan molekulalarning o'rtacha tezligini hisoblash mumkin. Xona temperaturasida havo molekulalari sekundiga taxminan 500 metr tezlik bilan harakatlanadi.

### Hayotiy misol
Atir hidi xonaga darhol tarqalmaydi, garchi molekulalar juda tez harakatlansa ham — ular boshqa molekulalar bilan doimiy to'qnashib, zigzag yo'l bosadi.`,
      formulas: [
        { latex: 'p = \\frac{1}{3} n m_0 \\overline{v^2}', label: 'MKN asosiy tenglamasi' },
        { latex: '\\overline{E_k} = \\frac{3}{2} k T', label: "O'rtacha kinetik energiya" },
        { latex: 'k = 1{,}38 \\times 10^{-23}\\ \\text{J/K}', label: 'Bolsman doimiysi' },
        { latex: 'v_{kv} = \\sqrt{\\frac{3kT}{m_0}}', label: 'O\u2018rtacha kvadratik tezlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\overline{E_k} = \\frac{3}{2} k T',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 50, max: 1000, step: 10, value: 300 },
        paramB: { key: 'n', label: 'Konsentratsiya', unit: '×10²⁵ m⁻³', min: 0.5, max: 10, step: 0.5, value: 2.5 },
      },
    },
    {
      code: '10.5',
      slug: 'ichki-energiya',
      order: 5,
      titleUz: 'Ichki energiya',
      titleEn: 'Internal energy',
      difficulty: 'ORTA',
      summary: "Jism molekulalarining to'liq energiyasi va uni o'zgartirish yo'llari.",
      keywords: ['ichki energiya', 'ish', 'issiqlik uzatish', 'ideal gaz'],
      theory: `Ichki energiya — jismdagi barcha molekulalarning kinetik energiyasi va ularning o'zaro ta'sir potensial energiyasi yig'indisi. Jismning butun holda harakati yoki balandligi bunga kirmaydi.

Ideal gazda molekulalar o'zaro ta'sirlashmaydi deb qaralgani uchun potensial qism yo'qoladi. Natijada ichki energiya faqat temperaturaga va modda miqdoriga bog'liq bo'lib qoladi — hajm yoki bosimga emas.

Ichki energiyani ikki yo'l bilan o'zgartirish mumkin: issiqlik uzatish orqali yoki ish bajarish orqali. Ikkalasi ham bir xil natijaga olib keladi.

Aynan shu ikkinchi yo'l qiziq: gazni tez siqsangiz, unga issiqlik bermasangiz ham u qiziydi.

### Hayotiy misol
Velosiped nasosining pastki qismi ishlatgandan keyin qiziydi — siqilayotgan havoning ichki energiyasi bajarilgan ish hisobiga ortadi.`,
      formulas: [
        { latex: 'U = \\frac{3}{2} \\nu R T', label: 'Bir atomli ideal gaz' },
        { latex: '\\Delta U = Q + A_{tashqi}', label: "O'zgarish yo'llari" },
        { latex: 'U \\ne f(V)', label: 'Ideal gazda hajmga bog\u2018liq emas' },
        { latex: '\\Delta U = \\frac{3}{2} \\nu R \\Delta T', label: "Temperatura o'zgarishida" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'U = \\frac{3}{2} \\nu R T',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 100, max: 900, step: 10, value: 300 },
        paramB: { key: 'nu', label: 'Modda miqdori', unit: 'mol', min: 0.1, max: 5, step: 0.1, value: 1 },
      },
    },
    {
      code: '10.6',
      slug: 'termodinamika-birinchi-qonuni',
      order: 6,
      titleUz: 'Termodinamikaning birinchi qonuni',
      titleEn: 'First law of thermodynamics',
      difficulty: 'ORTA',
      summary: "Issiqlik, ish va ichki energiya o'rtasidagi energiya saqlanish qonuni.",
      keywords: ['birinchi qonun', 'issiqlik', 'ish', 'adiabatik', 'energiya saqlanish'],
      theory: `Termodinamikaning birinchi qonuni — energiya saqlanish qonunining issiqlik hodisalari uchun ifodasi. Gazga berilgan issiqlik ikki narsaga sarflanadi: ichki energiyani oshirishga va tashqi jismlar ustida ish bajarishga.

Ishoralar muhim. Gaz kengaysa, u ish bajaradi va bu ish musbat. Gaz siqilsa, ish uning ustida bajariladi va ishora manfiy bo'ladi.

Har bir izojarayonda qonun soddalashadi. Izoxorik jarayonda hajm o'zgarmagani uchun ish nolga teng — butun issiqlik ichki energiyaga ketadi. Izotermik jarayonda ichki energiya o'zgarmaydi, ya'ni butun issiqlik ishga aylanadi.

Adiabatik jarayonda issiqlik almashinuvi yo'q va ish faqat ichki energiya hisobiga bajariladi.

### Hayotiy misol
Birinchi qonun birinchi tur abadiy dvigatel imkonsizligini isbotlaydi: energiyani yo'qdan yaratib bo'lmaydi.`,
      formulas: [
        { latex: 'Q = \\Delta U + A', label: 'Birinchi qonun' },
        { latex: 'A = p \\Delta V', label: 'Gazning ishi' },
        { latex: 'Q = \\Delta U', label: 'Izoxorik (A = 0)' },
        { latex: 'Q = A', label: 'Izotermik (ΔU = 0)' },
        { latex: '\\Delta U = -A', label: 'Adiabatik (Q = 0)' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = \\Delta U + A',
        paramA: { key: 'Q', label: 'Berilgan issiqlik Q', unit: 'J', min: 0, max: 5000, step: 50, value: 1000 },
        paramB: { key: 'dV', label: 'Hajm o\u2018zgarishi', unit: 'l', min: -10, max: 10, step: 0.5, value: 2 },
      },
    },
    {
      code: '10.7',
      slug: 'agregat-holat-ozgarishi',
      order: 7,
      titleUz: "Agregat holat o'zgarishi",
      titleEn: 'Phase transitions',
      difficulty: 'ORTA',
      summary: "Erish, qotish, bug'lanish va kondensatsiya hamda solishtirma issiqliklar.",
      keywords: ['erish', 'buglanish', 'solishtirma issiqlik', 'faza', 'qaynash'],
      theory: `Modda qattiq, suyuq va gaz holatlarida bo'lishi mumkin. Bir holatdan ikkinchisiga o'tish uchun energiya kerak, lekin qiziq jihati shundaki, o'tish paytida temperatura o'zgarmaydi.

Sabab oddiy: berilayotgan energiya molekulalar tezligini oshirishga emas, ular orasidagi bog'lanishlarni uzishga sarflanadi. Muz nolda erishni boshlaydi va butun muz erib bo'lgunicha temperatura nolda qoladi.

Erish uchun kerak bo'ladigan energiya solishtirma erish issiqligi bilan, bug'lanish uchun kerak bo'ladigani esa solishtirma bug'lanish issiqligi bilan hisoblanadi.

Suvning bug'lanish issiqligi juda katta — erish issiqligidan qariyb yetti barobar ko'p.

### Hayotiy misol
Terlash tanani sovutadi, chunki bug'lanayotgan suv teridan katta miqdorda energiya olib ketadi.`,
      formulas: [
        { latex: 'Q = \\lambda m', label: 'Erish issiqligi' },
        { latex: 'Q = L m', label: "Bug'lanish issiqligi" },
        { latex: 'Q = c m \\Delta T', label: 'Isitish issiqligi' },
        { latex: '\\lambda_{muz} = 3{,}3 \\times 10^5\\ \\text{J/kg}', label: 'Muz uchun' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = \\lambda m',
        paramA: { key: 'm', label: 'Massa m', unit: 'kg', min: 0.1, max: 10, step: 0.1, value: 1 },
        paramB: { key: 'T', label: 'Temperatura T', unit: '°C', min: -50, max: 150, step: 1, value: 20 },
      },
    },
    {
      code: '10.8',
      slug: 'issiqlik-uzatish-turlari',
      order: 8,
      titleUz: 'Issiqlik uzatish turlari',
      titleEn: 'Heat transfer',
      difficulty: 'OSON',
      summary: "Issiqlik o'tkazuvchanlik, konveksiya va nurlanish.",
      keywords: ['otkazuvchanlik', 'konveksiya', 'nurlanish', 'termos', 'izolyatsiya'],
      theory: `Issiqlik uch xil yo'l bilan uzatiladi va odatda uchalasi bir vaqtda ishlaydi.

Issiqlik o'tkazuvchanlikda energiya molekuladan molekulaga to'qnashuv orqali beriladi, moddaning o'zi ko'chmaydi. Metallar bunda juda yaxshi, gazlar esa juda yomon. Aynan shu sabab jun kiyim iliq: uning tolalari orasidagi havo issiqlikni deyarli o'tkazmaydi.

Konveksiyada isigan suyuqlik yoki gaz yengillashib ko'tariladi, sovuqi esa pastga tushadi. Shu tarzda oqim hosil bo'ladi va issiqlik modda bilan birga ko'chadi.

Nurlanish esa muhitni umuman talab qilmaydi — Quyosh issiqligi bizga bo'shliq orqali yetib keladi.

### Hayotiy misol
Termos uchala yo'lni ham to'sadi: qo'sh devor orasidagi vakuum o'tkazuvchanlik va konveksiyani, kumushrang qoplama esa nurlanishni to'xtatadi.`,
      formulas: [
        { latex: 'Q = \\frac{\\lambda S \\Delta T \\, t}{d}', label: 'Issiqlik o\u2018tkazuvchanlik' },
        { latex: 'P = \\sigma \\varepsilon S T^4', label: 'Stefan-Bolsman qonuni' },
        { latex: '\\sigma = 5{,}67 \\times 10^{-8}', label: 'Stefan-Bolsman doimiysi' },
        { latex: 'Q = c m \\Delta T', label: 'Yutilgan issiqlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'P = \\sigma \\varepsilon S T^4',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 200, max: 1500, step: 10, value: 300 },
        paramB: { key: 'S', label: 'Yuza S', unit: 'm²', min: 0.01, max: 5, step: 0.01, value: 1 },
      },
    },
    {
      code: '10.9',
      slug: 'issiqlik-dvigateli',
      order: 9,
      titleUz: 'Issiqlik dvigateli va FIK',
      titleEn: 'Heat engines and efficiency',
      difficulty: 'ORTA',
      summary: "Issiqlikni ishga aylantiruvchi mashinalar va ularning samaradorligi.",
      keywords: ['issiqlik dvigateli', 'FIK', 'isitgich', 'sovutgich', 'ish jismi'],
      theory: `Issiqlik dvigateli issiqlik energiyasini mexanik ishga aylantiradi. Har qanday bunday mashinada uch qism bo'ladi: isitgich, ish jismi va sovutgich.

Ish jismi isitgichdan issiqlik oladi, uning bir qismini ishga aylantiradi, qolganini esa sovutgichga beradi. Sovutgichsiz dvigatel ishlay olmaydi — bu shunchaki texnik kamchilik emas, balki tabiat qonuni.

Foydali ish koeffitsiyenti bajarilgan ishning isitgichdan olingan issiqlikka nisbatiga teng. U hech qachon birga yetmaydi, chunki issiqlikning bir qismi majburan sovutgichga ketadi.

Real dvigatellarda FIK yanada past: ishqalanish va issiqlik yo'qotishlari qo'shiladi.

### Hayotiy misol
Zamonaviy benzinli dvigatelning FIK'i taxminan 25-30 foiz — yoqilg'i energiyasining qolgan qismi issiqlik sifatida tarqaladi.`,
      formulas: [
        { latex: '\\eta = \\frac{A}{Q_1}', label: 'Foydali ish koeffitsiyenti' },
        { latex: 'A = Q_1 - Q_2', label: 'Bajarilgan ish' },
        { latex: '\\eta = \\frac{Q_1 - Q_2}{Q_1}', label: 'Kengaytirilgan ko\u2018rinish' },
        { latex: '\\eta < 1', label: 'Har doim birdan kichik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\eta = \\frac{Q_1 - Q_2}{Q_1}',
        paramA: { key: 'Q1', label: 'Isitgich issiqligi', unit: 'J', min: 100, max: 10000, step: 100, value: 3000 },
        paramB: { key: 'Q2', label: 'Sovutgichga', unit: 'J', min: 0, max: 9000, step: 100, value: 2000 },
      },
    },
    {
      code: '10.10',
      slug: 'karno-sikli',
      order: 10,
      titleUz: 'Karno sikli',
      titleEn: 'Carnot cycle',
      difficulty: 'QIYIN',
      summary: "Nazariy jihatdan eng samarali issiqlik sikli va uning FIK chegarasi.",
      keywords: ['Karno', 'ideal sikl', 'maksimal FIK', 'adiabatik', 'izotermik'],
      theory: `Karno sikli to'rt bosqichdan iborat ideal jarayon: izotermik kengayish, adiabatik kengayish, izotermik siqilish va adiabatik siqilish.

Uning ahamiyati amaliy emas, balki nazariy. Karno isbotladiki, berilgan ikki temperatura orasida ishlaydigan hech qanday dvigatel Karno siklidan samaraliroq bo'la olmaydi.

Maksimal FIK faqat isitgich va sovutgich temperaturalariga bog'liq — ish jismining turi, mashinaning tuzilishi umuman ahamiyatsiz.

Formuladan muhim xulosa chiqadi: FIK'ni oshirish uchun isitgich temperaturasini ko'tarish yoki sovutgichnikini pasaytirish kerak. Sovutgich temperaturasi atrof-muhit bilan chegaralangani uchun amalda birinchi yo'l tanlanadi.

### Hayotiy misol
Issiqlik elektr stansiyalarida bug' temperaturasi 550 darajagacha ko'tariladi — aynan shu Karno chegarasini yuqoriga surish uchun.`,
      formulas: [
        { latex: '\\eta_{max} = \\frac{T_1 - T_2}{T_1}', label: 'Karno FIK' },
        { latex: '\\eta_{max} = 1 - \\frac{T_2}{T_1}', label: 'Muqobil ko\u2018rinish' },
        { latex: '\\eta \\le \\eta_{max}', label: 'Karno teoremasi' },
        { latex: '\\frac{Q_1}{T_1} = \\frac{Q_2}{T_2}', label: 'Ideal siklda' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\eta_{max} = 1 - \\frac{T_2}{T_1}',
        paramA: { key: 'T1', label: 'Isitgich T₁', unit: 'K', min: 300, max: 1200, step: 10, value: 800 },
        paramB: { key: 'T2', label: 'Sovutgich T₂', unit: 'K', min: 200, max: 600, step: 10, value: 300 },
      },
    },
    {
      code: '10.11',
      slug: 'termodinamika-ikkinchi-qonuni',
      order: 11,
      titleUz: 'Termodinamikaning ikkinchi qonuni',
      titleEn: 'Second law of thermodynamics',
      difficulty: 'QIYIN',
      summary: "Jarayonlarning yo'nalishi va entropiya tushunchasi.",
      keywords: ['ikkinchi qonun', 'entropiya', 'qaytmas jarayon', 'tartibsizlik'],
      theory: `Birinchi qonun energiya saqlanishini aytadi, lekin jarayon qaysi tomonga borishini aytmaydi. Ikkinchi qonun aynan shu bo'shliqni to'ldiradi.

Klauzius ta'rifiga ko'ra, issiqlik o'z-o'zidan sovuq jismdan issiq jismga o'tmaydi. Sovutgich buni qila oladi, lekin faqat tashqaridan energiya sarflab.

Kelvin ta'rifi boshqacha: butun issiqlikni qoldiqsiz ishga aylantiradigan davriy mashina yaratib bo'lmaydi. Ya'ni ikkinchi tur abadiy dvigatel ham imkonsiz.

Entropiya tizim tartibsizligini o'lchaydi. Yopiq tizimda u kamaymaydi — jarayonlar tartibsizlik ortadigan tomonga boradi. Aynan shu vaqtning yo'nalishini belgilaydi.

### Hayotiy misol
Choy o'z-o'zidan sovuydi, lekin sovigan choy o'z-o'zidan qaytadan qizimaydi. Energiya saqlangan bo'lardi, lekin entropiya kamayardi.`,
      formulas: [
        { latex: '\\Delta S \\ge 0', label: 'Yopiq tizimda entropiya' },
        { latex: '\\Delta S = \\frac{Q}{T}', label: 'Entropiya o\u2018zgarishi' },
        { latex: 'S = k \\ln W', label: 'Bolsman formulasi' },
        { latex: '\\eta < 1', label: 'Kelvin ta\u2019rifi natijasi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\Delta S = \\frac{Q}{T}',
        paramA: { key: 'Q', label: 'Issiqlik Q', unit: 'J', min: 0, max: 5000, step: 50, value: 1000 },
        paramB: { key: 'T', label: 'Temperatura T', unit: 'K', min: 100, max: 900, step: 10, value: 300 },
      },
    },
    {
      code: '10.12',
      slug: 'namlik-va-buglanish',
      order: 12,
      titleUz: "Havo namligi va bug'lanish",
      titleEn: 'Humidity and evaporation',
      difficulty: 'ORTA',
      summary: "Mutlaq va nisbiy namlik, shudring nuqtasi.",
      keywords: ['namlik', 'shudring nuqtasi', 'toyingan bug', 'psixrometr'],
      theory: `Havodagi suv bug'i miqdori namlik bilan tavsiflanadi. Mutlaq namlik bir kub metr havodagi bug' massasini ko'rsatadi, lekin amalda nisbiy namlik ancha foydali.

Nisbiy namlik havodagi bug' bosimining shu temperaturadagi to'yingan bug' bosimiga nisbati. U foizda ifodalanadi va odamning issiqni qanday his qilishini bevosita belgilaydi.

Muhim jihat: to'yingan bug' bosimi temperaturaga kuchli bog'liq. Havo sovisa, to'yinish chegarasi pasayadi va bir paytda nisbiy namlik yuz foizga yetadi. Shu temperatura shudring nuqtasi deb ataladi — undan pastda bug' suyuqlikka aylana boshlaydi.

### Hayotiy misol
Sovuq shishaning tashqi yuzasida tomchi paydo bo'ladi: shisha yonidagi havo shudring nuqtasidan pastga soviydi.`,
      formulas: [
        { latex: '\\varphi = \\frac{\\rho}{\\rho_0} \\times 100\\%', label: 'Nisbiy namlik' },
        { latex: '\\varphi = \\frac{p}{p_0} \\times 100\\%', label: 'Bosim orqali' },
        { latex: '\\rho = \\frac{m}{V}', label: 'Mutlaq namlik' },
        { latex: '\\varphi = 100\\%', label: 'Shudring nuqtasi sharti' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\varphi = \\frac{p}{p_0} \\times 100\\%',
        paramA: { key: 'T', label: 'Temperatura T', unit: '°C', min: -10, max: 45, step: 1, value: 20 },
        paramB: { key: 'phi', label: 'Nisbiy namlik', unit: '%', min: 0, max: 100, step: 1, value: 50 },
      },
    },
    {
      code: '10.13',
      slug: 'broun-harakati',
      order: 13,
      titleUz: 'Broun harakati',
      titleEn: 'Brownian motion',
      difficulty: 'ORTA',
      summary: "Ko'rinmas molekulalar zarbasi mayda zarrachani tartibsiz siltaydi.",
      keywords: ['Broun harakati', 'Eynshteyn', 'molekulalar', 'diffuziya koeffitsiyenti', 'Brownian motion'],
      theory: `1827-yilda botanik Robert Broun mikroskopda suvdagi gul changi zarrachalari tinimsiz va tartibsiz harakatlanishini ko'rgan. Zarrachalar tirik emas: ularni suv molekulalari har tomondan to'xtovsiz urib turadi.

Katta jismda zarbalar bir-birini qoplaydi. Mikrondan kichik zarrachada esa har lahzada bir tomondagi zarbalar sal ko'proq bo'ladi va zarracha o'sha tomonga siljiydi. Yo'nalish tasodifiy o'zgaradi.

Eynshteyn 1905-yilda bu harakatning qonunini topgan: zarrachaning o'rtacha siljishi vaqtga emas, vaqtning **kvadrat ildiziga** proporsional. To'rt marta uzoqroq kuzatsangiz, zarracha faqat ikki marta uzoqqa ketadi. Jan Perren shu qonunni tajribada tekshirib, atomlar haqiqatan borligini isbotlagan va Avogadro sonini aniqlagan.

### Hayotiy misol
Quyosh nuri tushgan xonada changlarning o'ynashi asosan havo oqimidan bo'ladi. Haqiqiy Broun harakatini ko'rish uchun mikroskopda suyultirilgan sut tomchisiga qarang: yog' zarrachalari titrab turadi.`,
      formulas: [
        { latex: 'D = \\frac{k T}{6 \\pi \\eta r}', label: 'Diffuziya koeffitsiyenti (Eynshteyn–Stoks)' },
        { latex: 'r_{kv} = \\sqrt{6 D t}', label: "O'rtacha kvadratik siljish (fazoda)" },
        { latex: 'E = \\frac{3}{2} k T', label: "Zarrachaning o'rtacha kinetik energiyasi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'E = \\frac{3}{2} k T',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 275, max: 370, step: 1, value: 300 },
        paramB: { key: 'r', label: 'Zarracha radiusi r', unit: 'μm', min: 0.05, max: 2, step: 0.05, value: 0.5 },
      },
    },
    {
      code: '10.14',
      slug: 'diffuziya',
      order: 14,
      titleUz: 'Diffuziya',
      titleEn: 'Diffusion',
      difficulty: 'ORTA',
      summary: "Zarrachalar konsentratsiyasi katta joydan kichik joyga o'z-o'zidan tarqaladi.",
      keywords: ['diffuziya', 'konsentratsiya', 'Fik qonuni', 'aralashish', 'diffusion'],
      theory: `Idish to'siq bilan ikkiga bo'lingan, chapda bir gaz, o'ngda boshqasi. To'siq olinsa, hech kim aralashtirmasa ham, gazlar bir-biriga kirib boradi va oxirida tekis aralashadi. Bu diffuziya.

Hech bir molekula «kam joyga» intilmaydi. Har biri tasodifiy harakatlanadi. Ammo ko'p joydan chiqib ketuvchilar kam joydan kelayotganlardan ko'p, shuning uchun umumiy oqim konsentratsiya kamayadigan tomonga yo'naladi.

Diffuziya vaqti masofaning **kvadratiga** proporsional. Shuning uchun u hujayra ichida millisekundlarda, xona bo'ylab esa soatlab davom etadi. Gazlarda diffuziya tez, suyuqliklarda taxminan o'n ming marta sekin, qattiq jismlarda deyarli sezilmaydi. Temperatura ortsa, u tezlashadi.

### Hayotiy misol
Atir hidi xonaga avval havo oqimi, keyin diffuziya bilan tarqaladi. O'pka pufakchalarida kislorod qonga, karbonat angidrid esa havoga diffuziya yo'li bilan o'tadi. Po'lat sirtini uglerodga to'yintirib mustahkamlash ham shunga asoslangan.`,
      formulas: [
        { latex: 'J = -D \\frac{\\Delta n}{\\Delta x}', label: 'Fik qonuni' },
        { latex: '\\tau = \\frac{L^2}{\\pi^2 D}', label: 'Aralashish vaqti' },
        { latex: '\\overline{x^2} = 2 D t', label: "Bir o'q bo'yicha siljish" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\tau = \\frac{L^2}{\\pi^2 D}',
        paramA: { key: 'D', label: 'Diffuziya koeffitsiyenti D', unit: 'cm²/s', min: 0.05, max: 1, step: 0.01, value: 0.2 },
        paramB: { key: 'L', label: 'Idish uzunligi L', unit: 'cm', min: 10, max: 100, step: 1, value: 40 },
      },
    },
    {
      code: '10.15',
      slug: 'maksvell-taqsimoti',
      order: 15,
      titleUz: 'Maksvell taqsimoti',
      titleEn: 'Maxwell distribution',
      difficulty: 'QIYIN',
      summary: 'Bir xil temperaturada ham molekulalarning tezligi har xil: ularning taqsimlanishi.',
      keywords: ['Maksvell taqsimoti', 'ehtimoliy tezlik', 'molekulalar tezligi', "o'rtacha tezlik", 'Maxwell distribution'],
      theory: `Gazdagi molekulalar bir-biri bilan sekundiga milliardlab marta to'qnashadi va tezliklari doim o'zgarib turadi. Bitta molekula tezligini aytib bo'lmaydi, lekin ularning qancha ulushi qaysi tezlikda ekanini aniq aytish mumkin. Buni Jeyms Maksvell 1860-yilda topgan.

Taqsimot egri chizig'i nosimmetrik: juda sekin molekulalar kam, eng ko'pi o'rtacha tezliklar atrofida, juda tezlarining «dumi» esa uzoqqa cho'ziladi.

Uchta xarakterli tezlik bor: eng ehtimoliy, o'rtacha va o'rtacha kvadratik. Ular bir-biriga yaqin, lekin teng emas.

Temperatura ortsa, egri chiziq o'ngga suriladi va yassilashadi, ostidagi yuza esa o'zgarmaydi — u barcha molekulalarni bildiradi. Yengil gaz molekulalari bir xil temperaturada og'irlaridan tezroq.

### Hayotiy misol
Suv 100 °C dan pastda ham bug'lanadi, chunki eng tez molekulalar sirtdan uzilib chiqa oladi. Vodorod va geliy tez bo'lgani uchun Yer atmosferasidan asta-sekin kosmosga uchib ketgan, azot va kislorod esa qolgan.`,
      formulas: [
        { latex: 'f(v) = 4\\pi \\left(\\frac{M}{2\\pi R T}\\right)^{3/2} v^2 e^{-\\frac{M v^2}{2RT}}', label: 'Taqsimot funksiyasi' },
        { latex: 'v_e = \\sqrt{\\frac{2RT}{M}}', label: 'Eng ehtimoliy tezlik' },
        { latex: '\\overline{v} = \\sqrt{\\frac{8RT}{\\pi M}}', label: "O'rtacha tezlik" },
        { latex: 'v_{kv} = \\sqrt{\\frac{3RT}{M}}', label: "O'rtacha kvadratik tezlik" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'v_e = \\sqrt{\\frac{2RT}{M}}',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 100, max: 2000, step: 10, value: 300 },
        paramB: { key: 'M', label: 'Molyar massa M', unit: 'g/mol', min: 2, max: 132, step: 1, value: 28 },
      },
    },
    {
      code: '10.16',
      slug: 'adiabatik-jarayon',
      order: 16,
      titleUz: 'Adiabatik jarayon',
      titleEn: 'Adiabatic process',
      difficulty: 'ORTA',
      summary: 'Issiqlik almashmasdan siqilgan gaz qiziydi, kengaygan gaz soviydi.',
      keywords: ['adiabata', 'Puasson tenglamasi', 'siqish', 'dizel', 'adiabatic'],
      theory: `Adiabatik jarayonda gaz atrof bilan issiqlik almashmaydi. Bunga yaxshi izolyatsiya yoki jarayonning juda tez borishi bilan erishiladi: issiqlik chiqib ulgurmaydi.

Termodinamikaning birinchi qonuniga ko'ra bu holda ish faqat **ichki energiya** hisobiga bajariladi. Gaz kengaysa, o'zi ish bajaradi va soviydi. Siqilsa, tashqi kuch ish bajaradi va gaz qiziydi — hech qanday isitgich bo'lmasa ham.

Hajm kichrayganda bosim ikki sababdan ortadi: molekulalar zichlashadi va tezlashadi. Shuning uchun adiabata grafigi izotermadan **tikroq** bo'ladi. Qanchalik tik bo'lishini adiabata ko'rsatkichi belgilaydi: bir atomli gazda 1,67, havoda 1,4.

### Hayotiy misol
Dizel dvigatelida havo taxminan 15–20 marta siqilib, 500 °C dan oshadi va purkalgan yoqilg'i uchqunsiz alanganadi. Velosiped nasosi qizishi ham shundan. Ko'tarilayotgan havo esa kengayib soviydi va bulut hosil qiladi.`,
      formulas: [
        { latex: 'p V^\\gamma = \\text{const}', label: 'Puasson tenglamasi' },
        { latex: 'T_2 = T_1 \\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}', label: 'Oxirgi temperatura' },
        { latex: 'A = \\nu C_v (T_1 - T_2)', label: 'Gaz bajargan ish' },
        { latex: '\\gamma = \\frac{C_p}{C_v}', label: "Adiabata ko'rsatkichi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'T_2 = T_1 \\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}',
        paramA: { key: 'x', label: 'Hajmlar nisbati V2/V1', unit: '', min: 0.05, max: 4, step: 0.05, value: 0.2 },
        paramB: { key: 'gamma', label: "Adiabata ko'rsatkichi γ", unit: '', min: 1.1, max: 1.67, step: 0.01, value: 1.4 },
      },
    },
    {
      code: '10.17',
      slug: 'real-gaz',
      order: 17,
      titleUz: 'Real gaz',
      titleEn: 'Real gas',
      difficulty: 'QIYIN',
      summary: 'Van-der-Vaals tenglamasi: molekulalar hajmi va tortishishi hisobga olinadi.',
      keywords: ['real gaz', 'Van-der-Vaals', 'kritik temperatura', 'suyuqlanish', 'real gas'],
      theory: `Ideal gaz modelida molekulalar nuqta deb olinadi va bir-birini tortmaydi. Siyrak gazda bu yaxshi ishlaydi, siqilgan yoki sovitilgan gazda esa yo'q.

Yoxannes Van-der-Vaals ikkita tuzatma kiritgan. Molekulalar joy egallaydi, shuning uchun harakatga qolgan hajm kichikroq. Molekulalar bir-birini tortadi, shuning uchun idish devoriga bosim ideal gaznikidan kichikroq bo'ladi. Juda zich gazda esa birinchi ta'sir g'olib chiqadi va bosim, aksincha, kattalashadi.

Model gazning suyuqlikka aylanishini ham bashorat qiladi. **Kritik temperatura**dan yuqorida gazni hech qanday bosim bilan suyuqlantirib bo'lmaydi. Undan pastda izotermada to'lqinsimon qism paydo bo'ladi: bu yerda bir jinsli gaz beqaror va u suyuqlik bilan bug'ga ajraladi.

### Hayotiy misol
Karbonat angidridning kritik temperaturasi 31 °C, shuning uchun u o't o'chirgich ballonida suyuq holda saqlanadi. Azotniki −147 °C, uni suyuqlantirish uchun avval qattiq sovitish kerak.`,
      formulas: [
        { latex: '\\left(p + \\frac{a}{V^2}\\right)(V - b) = RT', label: 'Van-der-Vaals tenglamasi (1 mol)' },
        { latex: 'p = \\frac{RT}{V - b} - \\frac{a}{V^2}', label: 'Bosim' },
        { latex: 'T_k = \\frac{8a}{27Rb}', label: 'Kritik temperatura' },
        { latex: 'Z = \\frac{pV}{RT}', label: 'Siqiluvchanlik koeffitsiyenti' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = \\frac{RT}{V - b} - \\frac{a}{V^2}',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 250, max: 500, step: 1, value: 320 },
        paramB: { key: 'V', label: 'Molyar hajm V', unit: 'l/mol', min: 0.07, max: 1, step: 0.01, value: 0.3 },
      },
    },
    {
      code: '10.18',
      slug: 'issiqlikdan-kengayish',
      order: 18,
      titleUz: 'Issiqlikdan kengayish',
      titleEn: 'Thermal expansion',
      difficulty: 'OSON',
      summary: "Qizigan jism uzayadi: relslar, ko'priklar va bimetall plastina.",
      keywords: ['issiqlikdan kengayish', 'chiziqli kengayish', 'bimetall', 'rels', 'thermal expansion'],
      theory: `Qattiq jism qiziganda atomlari kuchliroq tebranadi va ular orasidagi o'rtacha masofa ortadi. Natijada jism hamma yo'nalishda kengayadi.

Uzayish boshlang'ich uzunlikka va temperatura o'zgarishiga proporsional. Proporsionallik koeffitsiyenti moddaga bog'liq: po'lat uchun 12·10⁻⁶, alyuminiy uchun 23·10⁻⁶ K⁻¹. Son juda kichik ko'rinadi, lekin yuzlab metrli inshootda bu santimetrlarga aylanadi.

Agar jismga kengayishga yo'l qo'yilmasa, ichida juda katta **mexanik kuchlanish** paydo bo'ladi. Mahkam qisilgan po'lat 100 °C ga qizisa, kuchlanish 240 MPa ga yetadi — bu ko'plab po'lat navlarini egib yuborishga yetarli.

Ikki xil metalldan yopishtirilgan **bimetall** plastina qiziganda egiladi, chunki qatlamlardan biri ko'proq uzayadi.

### Hayotiy misol
Ko'priklarda kengayish choklari qoldiriladi, elektr simlari yozda osilib, qishda tortilib turadi. Dazmol va choynak termostatida bimetall plastina egilib, tokni uzadi.`,
      formulas: [
        { latex: '\\Delta l = \\alpha l_0 \\Delta T', label: 'Uzayish' },
        { latex: 'l = l_0 (1 + \\alpha \\Delta T)', label: 'Yangi uzunlik' },
        { latex: '\\sigma = E \\alpha \\Delta T', label: 'Qisilgan jismdagi kuchlanish' },
        { latex: '\\Delta V = 3 \\alpha V_0 \\Delta T', label: 'Hajmiy kengayish' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\Delta l = \\alpha l_0 \\Delta T',
        paramA: { key: 'dT', label: "Temperatura o'zgarishi ΔT", unit: '°C', min: -60, max: 300, step: 5, value: 60 },
        paramB: { key: 'alpha', label: 'Kengayish koeffitsiyenti α', unit: '10⁻⁶ K⁻¹', min: 1, max: 30, step: 0.5, value: 12 },
      },
    },
    {
      code: '10.19',
      slug: 'barometrik-formula',
      order: 19,
      titleUz: 'Barometrik formula',
      titleEn: 'Barometric Formula',
      difficulty: 'ORTA',
      summary:
        "Balandlikka chiqqan sari havo bosimi avval tez, keyin sekin kamayadi. Bu gazning massasiga, temperaturaga va sayyoraga qanday bog'liq?",
      keywords: [
        'barometrik formula',
        'atmosfera bosimi',
        'balandlik',
        'Bolsman taqsimoti',
        'barometr',
        'barometric formula',
      ],
      theory: `Havoning har bir qatlami o'zidan yuqoridagi havoning og'irligini ko'tarib turadi. Yuqoriga chiqqan sari tepada qolgan havo kamayadi, shuning uchun bosim ham pasayadi. Havo siqiluvchan bo'lgani uchun bu pasayish bir tekis emas: pastda havo zich va bosim tez kamayadi, yuqorida esa siyrak va sekin kamayadi. Natijada **eksponensial qonun** hosil bo'ladi.

Qonunning qulay o'lchovi — bosim ikki marta kamayadigan balandlik. Yer havosi uchun 290 K da u taxminan **5,9 km**. Demak, 5,9 km da bosimning yarmi, 11,8 km da choragi qoladi.

Issiq atmosfera «shishadi» va bosim sekinroq kamayadi. Gaz molekulalari og'irroq bo'lsa yoki sayyora kuchliroq tortsa, atmosfera sirtga bosilib qoladi. Buni **Bolsman taqsimoti** tushuntiradi: molekulaning potensial energiyasi issiqlik energiyasi kT ga nisbatan qancha katta bo'lsa, u yerda molekulalar shuncha kam.

### Hayotiy misol
Samolyotdagi balandlik o'lchagich aslida barometr: u bosimni o'lchab, balandlikni shu formula asosida ko'rsatadi. Everest cho'qqisida havo bosimi dengiz sathidagidan qariyb uch marta kichik, shu sabab alpinistlar kislorod balloni olib yuradi.`,
      formulas: [
        { latex: 'p = p_0 e^{-\\frac{M g h}{R T}}', label: 'Barometrik formula' },
        { latex: 'h_{1/2} = \\frac{R T \\ln 2}{M g}', label: 'Bosim ikki marta kamayadigan balandlik' },
        { latex: '\\rho = \\frac{p M}{R T}', label: 'Gaz zichligi' },
        { latex: 'n = n_0 e^{-\\frac{m_0 g h}{k T}}', label: 'Bolsman taqsimoti' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = p_0 e^{-\\frac{M g h}{R T}}',
        paramA: { key: 'h', label: 'Balandlik h', unit: 'km', min: 0, max: 24, step: 0.05, value: 3 },
        paramB: {
          key: 'T',
          label: 'Atmosfera temperaturasi T',
          unit: 'K',
          min: 150,
          max: 500,
          step: 5,
          value: 290,
        },
      },
    },
    {
      code: '10.20',
      slug: 'ichki-yonuv-dvigateli',
      order: 20,
      titleUz: 'Ichki yonuv dvigateli',
      titleEn: 'Internal Combustion Engine',
      difficulty: 'ORTA',
      summary:
        "To'rt taktli benzinli dvigatelning ichiga qarang: siqish darajasi va yonish issiqligi FIK bilan quvvatni qanday belgilaydi.",
      keywords: [
        'ichki yonuv dvigateli',
        'Otto sikli',
        'siqish darajasi',
        'porshen',
        'takt',
        'detonatsiya',
        'internal combustion engine',
      ],
      theory: `Ichki yonuv dvigatelida yoqilg'i silindrning o'zida yonadi va qizigan gaz porshenni itaradi. Ish to'rt **taktda** bajariladi: so'rish (havo va benzin aralashmasi kiradi), siqish, ish yo'li (uchqun aralashmani yondiradi va gaz kengayadi) hamda chiqarish. Foydali ishni faqat uchinchi takt beradi, qolgan paytda valni maxovik aylantirib turadi.

Ideal holda bu jarayon **Otto sikli** deyiladi: ikki adiabata va ikki izoxora. Uning FIK faqat **siqish darajasiga** bog'liq, ya'ni silindrdagi hajm necha marta kichrayishiga. ε = 8 da nazariy FIK 56 %, ε = 12 da 63 %. Haqiqiy motorlarda ishqalanish va devorlarga ketgan issiqlik sabab 25–40 % qoladi.

Siqish darajasini cheksiz oshirib bo'lmaydi: aralashma siqilganda qiziydi va uchqunsiz o'zi yonib ketishi mumkin. Bu hodisa **detonatsiya** deyiladi, u porshenga zarba beradi. Dizel dvigateli esa aynan shundan foydalanadi: unda sof havo 15–20 marta siqiladi va purkalgan yoqilg'i o'zi alanga oladi.

### Hayotiy misol
Benzinning oktan soni uning detonatsiyaga chidamliligini bildiradi: siqish darajasi yuqori motorga AI-95 yoki AI-98 kerak. Shuning uchun past oktanli benzin quyilgan mashina tog' yo'lida «taqillaydi».`,
      formulas: [
        { latex: '\\eta = 1 - \\varepsilon^{1 - \\gamma}', label: 'Otto siklining FIK' },
        { latex: '\\varepsilon = \\frac{V_1}{V_2}', label: 'Siqish darajasi' },
        { latex: 'T_2 = T_1 \\varepsilon^{\\gamma - 1}', label: 'Siqish oxiridagi temperatura' },
        { latex: 'p_3 = p_1 \\varepsilon \\frac{T_3}{T_1}', label: 'Yonishdagi eng katta bosim' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\eta = 1 - \\varepsilon^{1 - \\gamma}',
        paramA: { key: 'eps', label: 'Siqish darajasi ε', unit: '', min: 4, max: 14, step: 0.5, value: 8 },
        paramB: {
          key: 'dT',
          label: 'Yonishdagi qizish ΔT',
          unit: 'K',
          min: 800,
          max: 2200,
          step: 50,
          value: 1600,
        },
      },
    },
    {
      code: '10.21',
      slug: 'avgust-psixrometri',
      order: 21,
      titleUz: 'Avgust psixrometri',
      titleEn: 'August Psychrometer',
      difficulty: 'OSON',
      summary: "Biri quruq, biri ho'l termometr: ularning farqidan xonadagi havo namligi qanday topiladi.",
      keywords: ['psixrometr', 'namlik', "ho'l termometr", "bug'lanish", 'mutlaq namlik', 'psychrometer'],
      theory: `Psixrometr ikkita bir xil termometrdan iborat. Birining uchi quruq, ikkinchisiniki esa ho'l doka bilan o'ralgan. Dokadagi suv bug'lanadi va bunga issiqlik sarflaydi, shuning uchun ho'l termometr **pastroq** temperaturani ko'rsatadi.

Havo qancha quruq bo'lsa, bug'lanish shuncha tez boradi va termometrlar farqi katta bo'ladi. Havo bug'ga to'yingan bo'lsa (namlik 100 %), suv miqdori o'zgarmaydi va ikkala termometr bir xil ko'rsatadi. Farqni o'lchab, **psixrometrik jadvaldan** nisbiy namlik topiladi.

Avgust psixrometrida havo tinch turadi. Shamol bo'lsa bug'lanish tezlashadi va tinch havo uchun tuzilgan jadval xato beradi: bu farqni psixrometr doimiysi A hisobga oladi. Assman psixrometrida kichik ventilyator havoni doim bir xil tezlikda haydaydi, shuning uchun u aniqroq.

### Hayotiy misol
Odam uchun 40–60 % namlik qulay. Quruq Toshkent yozida 40 °C issiqqa terlash yordam beradi, dengiz bo'yidagi nam shaharda esa ter bug'lanmaydi va 32 °C ham og'ir tuyuladi. Muzey, issiqxona va inkubatorlarda namlik shunday asboblar bilan kuzatib boriladi.`,
      formulas: [
        { latex: '\\varphi = \\frac{e}{E_1} \\cdot 100\\%', label: 'Nisbiy namlik' },
        { latex: 'e = E_2 - A (t_1 - t_2) H', label: 'Psixrometrik formula' },
        { latex: 'a = \\frac{e M}{R T}', label: 'Mutlaq namlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'e = E_2 - A (t_1 - t_2) H',
        paramA: {
          key: 't1',
          label: 'Quruq termometr t₁',
          unit: '°C',
          min: 10,
          max: 45,
          step: 0.5,
          value: 25,
        },
        paramB: {
          key: 'phi',
          label: 'Havoning nisbiy namligi φ',
          unit: '%',
          min: 10,
          max: 100,
          step: 1,
          value: 50,
        },
      },
    },
    {
      code: '10.22',
      slug: 'moddaning-tuzilishi',
      order: 22,
      titleUz: 'Moddaning tuzilishi',
      titleEn: 'Structure of Matter',
      difficulty: 'OSON',
      summary: "Stakandagi suvni 10 million marta kattalashtiring: muz, suv va bug' bir xil molekulalardan iborat, faqat ular boshqacha joylashgan.",
      keywords: ['modda tuzilishi', 'molekula', 'atom', 'agregat holat', 'muz', "bug'", 'structure of matter'],
      theory: `**Molekulyar-kinetik nazariya** uchta tajriba dalilga tayanadi: modda zarralardan iborat, zarralar to'xtovsiz va tartibsiz harakatlanadi, ular bir-biri bilan o'zaro ta'sirlashadi. Qattiq, suyuq va gaz holatlari shu uch dalil bilan tushuntiriladi.

Muzda molekulalar panjara tugunlarida tebranadi. Suvda ular deyarli shuncha zich turadi, lekin joyini almashtirib yuradi, shuning uchun suyuqlik oqadi. Bug'da masofa o'n barobar ortadi va molekula to'qnashuvgacha erkin uchadi.

Suv molekulasining o'lchami taxminan 0,3 nm. Bir tomchida ularning soni 10²¹ dan ortiq. Bitta tomchi olma o'lchamiga kattalashtirilganda ham molekulalar ko'rinmaydi: buning uchun **10 million marta** kattalashtirish kerak.

### Hayotiy misol
Muz suvdan yengil, chunki uning panjarasida bo'sh joylar bor. Shu sababli ko'l tepadan muzlaydi va baliqlar muz ostida qishlab chiqadi.`,
      formulas: [
        { latex: 'l \\approx \\sqrt[3]{\\frac{M}{\\rho N_A}}', label: "Molekulalar orasidagi o'rtacha masofa" },
        { latex: 'n = \\frac{\\rho N_A}{M}', label: 'Hajm birligidagi molekulalar soni' },
        { latex: 'v = \\sqrt{\\frac{3 R T}{M}}', label: "O'rtacha kvadratik tezlik" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'l \\approx \\sqrt[3]{\\frac{M}{\\rho N_A}}',
        paramA: { key: 't', label: 'Temperatura t', unit: '°C', min: -50, max: 150, step: 1, value: 20 },
        paramB: { key: 'z', label: 'Kattalashtirish 10^z', unit: '', min: 0, max: 7.5, step: 0.5, value: 2 },
      },
    },
    {
      code: '10.23',
      slug: 'nisbiy-molekulyar-massa',
      order: 23,
      titleUz: 'Nisbiy molekulyar massa',
      titleEn: 'Relative Molecular Mass',
      difficulty: 'OSON',
      summary: "Atomlardan o'zingiz molekula yig'ing: suv, metan, spirt. Tarozi uning massasini atom birliklarida ko'rsatadi.",
      keywords: ['molekulyar massa', 'molyar massa', 'atom massasi', 'kimyoviy formula', 'uglerod birligi', 'relative molecular mass'],
      theory: `Atomlarning massasi juda kichik: vodorodniki 1,7·10⁻²⁷ kg. Bunday sonlar bilan ishlash noqulay, shuning uchun massani **uglerod-12 atomi massasining 1/12 qismi** bilan solishtiriladi. Bu birlik massaning atom birligi deyiladi.

**Nisbiy molekulyar massa** molekula shu birlikdan necha marta og'irligini ko'rsatadi va birligi yo'q. Uni topish uchun formuladagi atomlarning nisbiy massalari qo'shiladi: H₂O uchun 2·1 + 16 = 18.

Molyar massa g/mol da ifodalansa, son jihatdan M_r ga teng: 18 g suvda roppa-rosa bir mol molekula bor. Shu tufayli laborant tarozida gramm o'lchab, aslida molekulalarni sanaydi.

### Hayotiy misol
Shifokor sizdan nafas testini olganda mass-spektrometr molekulalarni aynan massasiga qarab ajratadi: masalan, spirtning M_r qiymati 46.`,
      formulas: [
        { latex: 'M_r = \\sum_i N_i A_{r,i}', label: "Molekula tarkibidagi atomlar massalari yig'indisi" },
        { latex: 'M_r = \\frac{m_0}{\\frac{1}{12} m_C}', label: "Nisbiy massa ta'rifi" },
        { latex: 'm_0 = \\frac{M}{N_A}', label: 'Bitta molekula massasi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'M_r = \\sum_i N_i A_{r,i}',
        paramA: { key: 'C', label: 'Uglerod atomlari C', unit: '', min: 0, max: 3, step: 1, value: 0 },
        paramB: { key: 'H', label: 'Vodorod atomlari H', unit: '', min: 0, max: 8, step: 1, value: 2 },
      },
    },
    {
      code: '10.24',
      slug: 'modda-miqdori-avogadro',
      order: 24,
      titleUz: 'Modda miqdori. Avogadro soni',
      titleEn: "Amount of Substance and Avogadro's Number",
      difficulty: 'ORTA',
      summary: "Tarozida gramm o'lchang va atomlarni sanang: bir mol suv atigi 18 g, bir mol oltin esa 197 g.",
      keywords: ['modda miqdori', 'mol', 'avogadro soni', 'molyar massa', 'zarralar soni', "amount of substance and avogadro's number"],
      theory: `**Modda miqdori** jismda nechta zarra borligini ko'rsatadi va mol bilan o'lchanadi. Tuxumni o'ntalab sanaganimizdek, zarralarni mollab sanaymiz. **Bir mol** — aniq 6,02214076·10²³ ta zarra.

Bu son **Avogadro doimiysi** deyiladi. Turli moddalarning bir moli turlicha massaga ega, chunki ularning zarralari turlicha og'irlikda: 18 g suv, 27 g alyuminiy va 197 g oltinda zarralar soni bir xil.

Masalalarda uchta kattalik bog'lanadi: massa m, molyar massa M va miqdor ν = m/M. Zarralar sonini topish uchun ν ni N_A ga ko'paytirish kifoya.

### Hayotiy misol
Avogadro soni tasavvurga sig'maydi: bir mol guruch donasi butun O'zbekiston hududini bir necha kilometr qalinlikda qoplagan bo'lardi. Bir mol suv esa bitta ho'plamdan ham kam.`,
      formulas: [
        { latex: '\\nu = \\frac{m}{M}', label: 'Modda miqdori' },
        { latex: 'N = \\nu N_A', label: 'Zarralar soni' },
        { latex: 'N_A = 6.022 \\cdot 10^{23}', label: 'Avogadro doimiysi, 1/mol' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\nu = \\frac{m}{M}',
        paramA: { key: 'm', label: 'Namuna massasi m', unit: 'g', min: 1, max: 500, step: 1, value: 90 },
        paramB: { key: 'sub', label: 'Modda: 1 — suv, 2 — alyuminiy, 3 — mis, 4 — osh tuzi, 5 — oltin', unit: '', min: 1, max: 5, step: 1, value: 1 },
      },
    },
    {
      code: '10.25',
      slug: 'temperatura-shkalalari',
      order: 25,
      titleUz: 'Temperatura shkalalari',
      titleEn: 'Temperature Scales',
      difficulty: 'OSON',
      summary: "Uch termometr bitta idishga tushirilgan, lekin uch xil son ko'rsatadi. Isitganda ham ularning qadami boshqacha.",
      keywords: ['temperatura', 'selsiy', 'kelvin', 'farengeyt', 'absolyut nol', 'termometr', 'temperature scales'],
      theory: `**Temperatura** jism qanchalik isiganini, ya'ni molekulalar qanchalik jadal harakatlanayotganini ko'rsatadi. Uni o'lchash uchun shkala kerak: ikkita tayanch nuqta tanlanadi va oralig'i teng bo'laklarga bo'linadi.

**Selsiy** shkalasida muzning erishi 0, suvning qaynashi 100. **Farengeyt** shkalasida shu nuqtalar 32 va 212, ya'ni oradagi 100 gradus o'rniga 180 bo'lak bor. Shuning uchun 1 °C lik o'zgarish 1,8 °F ga teng.

**Kelvin** shkalasi absolyut noldan boshlanadi: −273,15 °C dan past temperatura bo'lmaydi. Uning qadami Selsiynikiga teng, shuning uchun ΔT va Δt bir xil son. Gaz qonunlarida faqat kelvin ishlatiladi.

### Hayotiy misol
Amerikalik do'stingiz tanam 100 gradus desa, cho'chimang: 100 °F bu 37,8 °C, ya'ni yengil isitma. −40 da esa bahslashishga hojat yo'q: ikkala shkala bir xil son ko'rsatadi.`,
      formulas: [
        { latex: 'T = t + 273.15', label: "Selsiydan Kelvinga o'tish" },
        { latex: 't_F = 1.8 t + 32', label: "Selsiydan Farengeytga o'tish" },
        { latex: '\\Delta T = \\Delta t', label: 'Bir kelvin va bir gradus teng qadam' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'T = t + 273.15',
        paramA: { key: 't', label: "Boshlang'ich temperatura t", unit: '°C', min: -200, max: 150, step: 0.1, value: 20 },
        paramB: { key: 'd', label: "O'zgarish Δt", unit: '°C', min: 0, max: 50, step: 1, value: 0 },
      },
    },
    {
      code: '10.26',
      slug: 'izobarik-jarayon',
      order: 26,
      titleUz: 'Izobarik jarayon',
      titleEn: 'Isobaric Process',
      difficulty: 'ORTA',
      summary: "Gazni isiting: porshen tosh bilan birga ko'tariladi, lekin bosim o'zgarmaydi. V/T nisbati joyidan qimirlamaydi.",
      keywords: ['izobarik jarayon', 'gey-lyussak qonuni', 'hajm', "bosim o'zgarmas", 'porshen', 'isobaric process'],
      theory: `**Izobarik jarayon** o'zgarmas bosimda kechadi. Porshen erkin siljisa, gaz bosimi tashqi bosim va yuk bosimining yig'indisiga teng bo'lib qolaveradi: isitganimiz bilan u ortmaydi, faqat hajm o'sadi.

**Gey-Lyussak qonuni**: massasi o'zgarmas gazning hajmi absolyut temperaturaga to'g'ri proporsional. Temperatura 300 K dan 600 K ga chiqsa, hajm ikki marta ortadi. Bu yerda gradus emas, aynan kelvin kerak.

Kengayayotgan gaz porshenni itarib ish bajaradi: A = pΔV. Shu sababli bosim o'zgarmaganda gazni isitish uchun hajm o'zgarmagandagidan ko'proq issiqlik ketadi. V(T) grafigi — davomi nol kelvindan o'tadigan to'g'ri chiziq (**izobara**).

### Hayotiy misol
Havo sharining gorelkasi aynan shunday ishlaydi: qobiq ichidagi havo isib kengayadi, ortiqchasi pastdan chiqib ketadi va shar yengillashadi.`,
      formulas: [
        { latex: '\\frac{V}{T} = const', label: 'Gey-Lyussak qonuni' },
        { latex: 'V_2 = V_1 \\frac{T_2}{T_1}', label: 'Isitgandan keyingi hajm' },
        { latex: 'A = p (V_2 - V_1)', label: 'Gaz bajargan ish' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\frac{V}{T} = const',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 150, max: 900, step: 5, value: 300 },
        paramB: { key: 'm', label: 'Porshendagi yuk m', unit: 'kg', min: 0, max: 30, step: 1, value: 5 },
      },
    },
    {
      code: '10.27',
      slug: 'izoxorik-jarayon',
      order: 27,
      titleUz: 'Izoxorik jarayon',
      titleEn: 'Isochoric Process',
      difficulty: 'ORTA',
      summary: "Berk ballonni qizdiring: gazning ketadigan joyi yo'q, bosim temperaturaga ergashib o'sadi. 400 kPa da klapan ochiladi.",
      keywords: ['izoxorik jarayon', 'sharl qonuni', 'bosim', "hajm o'zgarmas", 'ballon', 'klapan', 'isochoric process'],
      theory: `**Izoxorik jarayon** o'zgarmas hajmda kechadi. Berk idishda molekulalar isiganda tezroq uchadi, devorga tez-tez va kuchliroq uriladi, natijada bosim ortadi.

**Sharl qonuni**: o'zgarmas hajmda gaz bosimi absolyut temperaturaga to'g'ri proporsional. p(T) grafigi — to'g'ri chiziq (**izoxora**), uning davomi nol kelvinga boradi: bosim nolga aylanadigan temperatura absolyut noldir.

Porshen siljimagani uchun gaz ish bajarmaydi va berilgan issiqlikning hammasi ichki energiyaga aylanadi. Shu sababli berk idishdagi gaz ochiq idishdagidan tezroq isiydi.

### Hayotiy misol
Aerozol ballonidagi «quyoshda qoldirmang, olovga tashlamang» yozuvi shu qonun haqida: 300 K dan 600 K ga qizdirilgan ballonda bosim ikki barobar ortadi va u portlashi mumkin. Avtomobil shinasi ham yozda ko'proq shishadi.`,
      formulas: [
        { latex: '\\frac{p}{T} = const', label: 'Sharl qonuni' },
        { latex: 'p_2 = p_1 \\frac{T_2}{T_1}', label: 'Isitgandan keyingi bosim' },
        { latex: 'A = 0,\\quad Q = \\Delta U', label: "Hajm o'zgarmasa, ish bajarilmaydi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\frac{p}{T} = const',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 100, max: 900, step: 5, value: 300 },
        paramB: { key: 'p1', label: '300 K dagi bosim p₁', unit: 'kPa', min: 50, max: 300, step: 5, value: 100 },
      },
    },
    {
      code: '10.28',
      slug: 'izotermik-jarayon',
      order: 28,
      titleUz: 'Izotermik jarayon',
      titleEn: 'Isothermal Process',
      difficulty: 'ORTA',
      summary: "Shprits uchini yoping va porshenni bosing: hajm ikki marta kamaysa, bosim ikki marta ortadi. Buni barmog'ingiz ham sezadi.",
      keywords: ['izotermik jarayon', 'boyl-mariott qonuni', 'izoterma', 'shprits', 'bosim', 'hajm', 'isothermal process'],
      theory: `**Izotermik jarayon** o'zgarmas temperaturada kechadi. Buning uchun gaz atrofdagi suv yoki havo bilan issiqlik almashib turishi, porshen esa sekin siljishi kerak.

**Boyl–Mariott qonuni**: temperatura o'zgarmasa, gaz bosimi va hajmining ko'paytmasi o'zgarmaydi. Hajm ikki marta kamaysa, molekulalar devorga ikki marta tez-tez uriladi va bosim ikki marta ortadi.

p(V) grafigi — giperbola, u **izoterma** deyiladi. Temperatura qancha baland bo'lsa, izoterma shuncha yuqorida yotadi. Ideal gazning ichki energiyasi bu jarayonda o'zgarmaydi: berilgan issiqlik to'liq ishga aylanadi.

### Hayotiy misol
Nafas olish shu qonunga tayanadi: diafragma pastga tushib o'pka hajmini oshiradi, bosim biroz pasayadi va havo o'zi kirib keladi. Suv ostidan ko'tarilayotgan g'avvosning nafasini ushlab turmasligi ham shundan: 10 m chuqurlikdan chiqishda havo hajmi ikki barobar kengayadi.`,
      formulas: [
        { latex: 'p V = const', label: 'Boyl–Mariott qonuni' },
        { latex: 'p_2 = p_1 \\frac{V_1}{V_2}', label: 'Siqilgandan keyingi bosim' },
        { latex: 'A = p_1 V_1 \\ln \\frac{V_2}{V_1}', label: 'Izotermik kengayish ishi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p V = const',
        paramA: { key: 'V', label: 'Hajm V', unit: 'ml', min: 10, max: 120, step: 1, value: 60 },
        paramB: { key: 'T', label: 'Suv temperaturasi T', unit: 'K', min: 275, max: 370, step: 5, value: 300 },
      },
    },
    {
      code: '10.29',
      slug: 'dalton-qonuni',
      order: 29,
      titleUz: 'Dalton qonuni',
      titleEn: "Dalton's Law",
      difficulty: 'ORTA',
      summary: "Uch xil gazni bitta idishga qo'shing: har biri go'yo yolg'iz turgandek bosim beradi, manometr esa yig'indini ko'rsatadi.",
      keywords: ['dalton qonuni', 'parsial bosim', 'gazlar aralashmasi', 'azot', 'kislorod', 'havo', "dalton's law"],
      theory: `Bitta idishga bir necha gaz solinsa, ularning molekulalari bir-biriga deyarli xalaqit bermaydi: orasi juda uzoq. Har bir gaz idish devoriga xuddi **yolg'iz o'zi turgandek** bosim beradi. Bu uning **parsial bosimi** deyiladi.

**Dalton qonuni**: kimyoviy ta'sirlashmaydigan gazlar aralashmasining bosimi parsial bosimlar yig'indisiga teng. Bosim faqat molekulalar soniga bog'liq, ularning turiga emas: bir mol yengil azot ham, bir mol og'ir karbonat angidrid ham bir xil bosim beradi.

Dengiz sathidagi havoda 101 kPa bosimning taxminan 79 kPa qismi azotga, 21 kPa qismi kislorodga to'g'ri keladi.

### Hayotiy misol
Organizm uchun aynan kislorodning parsial bosimi muhim. Everest cho'qqisida havo tarkibi o'zgarmaydi, lekin kislorod bosimi uch marta kam, shuning uchun alpinist ballon oladi. Chuqurga sho'ng'uvchi g'avvos esa kislorodi kamaytirilgan aralashma bilan nafas oladi.`,
      formulas: [
        { latex: 'p = p_1 + p_2 + p_3', label: 'Aralashma bosimi' },
        { latex: 'p_i = \\frac{\\nu_i R T}{V}', label: 'Parsial bosim' },
        { latex: '\\frac{p_i}{p} = \\frac{\\nu_i}{\\nu}', label: 'Bosim ulushi mol ulushiga teng' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = p_1 + p_2 + p_3',
        paramA: { key: 'n1', label: 'Azot miqdori ν₁', unit: 'mol', min: 0, max: 0.8, step: 0.01, value: 0.3 },
        paramB: { key: 'n2', label: 'Kislorod miqdori ν₂', unit: 'mol', min: 0, max: 0.8, step: 0.01, value: 0.1 },
      },
    },
    {
      code: '10.30',
      slug: 'solishtirma-issiqlik-sigimi',
      order: 30,
      titleUz: "Solishtirma issiqlik sig'imi",
      titleEn: 'Specific Heat Capacity',
      difficulty: 'ORTA',
      summary: "Ikkita bir xil isitgich, teng massalar: mis bir zumda qizib ketadi, suv esa hali iliq. Nega dengiz bo'yida qish yumshoq?",
      keywords: ["solishtirma issiqlik sig'imi", 'issiqlik miqdori', 'isitish', 'suv', 'metall', 'specific heat capacity'],
      theory: `**Solishtirma issiqlik sig'imi** 1 kg moddani 1 °C ga isitish uchun qancha issiqlik kerakligini ko'rsatadi. U moddaning o'z xossasi: suvniki 4200 J/(kg·K), temirniki 460, misniki 380.

Issiqlik miqdori uch narsaga bog'liq: massa, temperatura o'zgarishi va modda turi. Bir xil isitgich ustida teng massali suv va mis tursa, mis taxminan **11 marta tez** isiydi.

Suvning issiqlik sig'imi deyarli barcha tanish moddalardan katta. Shuning uchun u issiqlikni ko'p yig'adi va sekin beradi. Avtomobil motorini ham, xonadagi isitish batareyasini ham suv bilan to'ldirishadi.

### Hayotiy misol
Dengiz yozda issiqlikni yutib, qishda qaytaradi, shu sababli qirg'oqda qish yumshoq. Toshkent atrofi esa dengizdan uzoq: yer tez isib, tez soviydi, kecha va kunduz farqi katta bo'ladi.`,
      formulas: [
        { latex: 'Q = c m \\Delta t', label: 'Isitish uchun kerakli issiqlik' },
        { latex: 'c = \\frac{Q}{m \\Delta t}', label: "Solishtirma issiqlik sig'imi" },
        { latex: 'Q = P t', label: 'Isitgich bergan issiqlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = c m \\Delta t',
        paramA: { key: 'm', label: 'Massa m', unit: 'kg', min: 0.1, max: 3, step: 0.1, value: 0.5 },
        paramB: { key: 'sub', label: "Modda: 1 — suv, 2 — yog', 3 — alyuminiy, 4 — temir, 5 — mis", unit: '', min: 1, max: 5, step: 1, value: 3 },
      },
    },
    {
      code: '10.31',
      slug: 'issiqlik-balansi',
      order: 31,
      titleUz: 'Issiqlik balansi',
      titleEn: 'Heat Balance',
      difficulty: 'ORTA',
      summary: "Issiq suvni sovug'iga quying va natijani oldindan ayting. Issiq suv yo'qotgan issiqlik sovuq suv olganiga teng.",
      keywords: ['issiqlik balansi', 'issiqlik almashinish', 'kalorimetr', 'aralashtirish', 'muvozanat', 'heat balance'],
      theory: `Turli temperaturadagi jismlar tegib tursa, issiqlik doim issig'idan sovug'iga o'tadi va temperaturalar tenglashguncha davom etadi. Bu holat **issiqlik muvozanati** deyiladi.

Agar tashqariga issiqlik chiqmasa, issiq jism bergan issiqlik sovuq jism olganiga teng. Bu **issiqlik balansi tenglamasi** — energiyaning saqlanish qonunining bir ko'rinishi.

Suvga suv quyilganda natija massalarga qarab o'rtacha qiymat bo'ladi: teng massali 80 °C va 10 °C li suv 45 °C beradi. Issiq suv uch marta ko'p bo'lsa, javob 80 °C ga yaqinlashadi. Hech qachon 80 dan oshmaydi va 10 dan pasaymaydi.

### Hayotiy misol
Tajribani **kalorimetrda** o'tkazishadi: ikki devorli idish issiqlikni saqlab qoladi. Chaqaloqni cho'miltirish uchun 37 °C li suv tayyorlayotgan ona ham aslida shu tenglamani yechadi.`,
      formulas: [
        { latex: 'c_1 m_1 (t_1 - t) = c_2 m_2 (t - t_2)', label: 'Issiqlik balansi tenglamasi' },
        { latex: 't = \\frac{m_1 t_1 + m_2 t_2}{m_1 + m_2}', label: 'Suv aralashmasining temperaturasi' },
        { latex: 'Q_1 + Q_2 = 0', label: 'Yopiq sistemada energiya saqlanadi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'c_1 m_1 (t_1 - t) = c_2 m_2 (t - t_2)',
        paramA: { key: 'm1', label: 'Issiq suv massasi m₁', unit: 'kg', min: 0.1, max: 3, step: 0.1, value: 1 },
        paramB: { key: 't1', label: 'Issiq suv temperaturasi t₁', unit: '°C', min: 50, max: 100, step: 1, value: 80 },
      },
    },
    {
      code: '10.32',
      slug: 'birinchi-qonun-izojarayonlarda',
      order: 32,
      titleUz: 'Birinchi qonun izojarayonlarda',
      titleEn: 'First Law in Isoprocesses',
      difficulty: 'QIYIN',
      summary: "Bir xil issiqlik to'rt xil jarayonda to'rt xil taqsimlanadi: goh gazni isitadi, goh porshenni ko'taradi, goh ikkalasini.",
      keywords: ['termodinamika birinchi qonuni', 'izojarayon', 'ichki energiya', 'ish', 'adiabatik', 'izotermik', 'first law in isoprocesses'],
      theory: `Termodinamikaning birinchi qonuni energiya hisob-kitobidir: gazga berilgan issiqlik uning **ichki energiyasini oshirishga** va **ish bajarishga** sarflanadi. Har bir izojarayonda bu bo'linish o'zgacha.

**Izoxorik**: porshen mahkamlangan, ish yo'q, hamma issiqlik gazni isitadi. **Izotermik**: temperatura o'zgarmaydi, hamma issiqlik ishga aylanadi. **Izobarik**: bir atomli gazda issiqlikning 60 foizi isitishga, 40 foizi ishga ketadi.

**Adiabatik** jarayonda issiqlik umuman berilmaydi. Gaz kengayib ish bajaradi, energiyani o'z zaxirasidan oladi va soviydi. Siqilganda esa aksincha, qiziydi.

### Hayotiy misol
Velosiped nasosi tez bosilganda isib ketadi: bu deyarli adiabatik siqilish. Gaz ballonidan otilib chiqqan havo esa soviydi va jo'mrakda qirov paydo bo'ladi.`,
      formulas: [
        { latex: 'Q = \\Delta U + A', label: 'Termodinamikaning birinchi qonuni' },
        { latex: '\\Delta U = \\frac{3}{2} \\nu R \\Delta T', label: "Ichki energiya o'zgarishi" },
        { latex: 'A = \\nu R T \\ln \\frac{V_2}{V_1}', label: 'Izotermik ish' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = \\Delta U + A',
        paramA: { key: 'Q', label: 'Issiqlik yoki ish Q', unit: 'J', min: 0, max: 2500, step: 50, value: 1000 },
        paramB: { key: 'n', label: 'Jarayon: 1 — izobarik, 2 — izoxorik, 3 — izotermik, 4 — adiabatik', unit: '', min: 1, max: 4, step: 1, value: 1 },
      },
    },
    {
      code: '10.33',
      slug: 'qaynash',
      order: 33,
      titleUz: 'Qaynash',
      titleEn: 'Boiling',
      difficulty: 'ORTA',
      summary: "Nasos bilan havoni so'rib oling: suv qo'l kuydirmaydigan darajada iliq bo'lsa ham qaynay boshlaydi.",
      keywords: ['qaynash', "bug' bosimi", 'qaynash temperaturasi', 'vakuum', 'bosimli qozon', 'balandlik', 'boiling'],
      theory: `Suv istalgan temperaturada sirtidan bug'lanadi. **Qaynash** esa boshqacha: bug' butun hajmda, pufakchalar ichida hosil bo'ladi. Buning uchun **to'yingan bug' bosimi tashqi bosimga tenglashishi** kerak, aks holda pufakcha ezilib ketadi.

Shundan muhim xulosa chiqadi: qaynash temperaturasi bosimga bog'liq. 101 kPa da u 100 °C, Everestda (33 kPa) taxminan 71 °C, vakuumda esa suv xona temperaturasida ham qaynaydi.

Qaynayotgan suv olov kuchaytirilgani bilan qizimaydi: qo'shimcha issiqlik bug'lanishga ketadi. Demak, ovqat qaynab turganda olovni balandlatish faqat gazni isrof qiladi.

### Hayotiy misol
Bosimli qozonda bosim 200 kPa ga yetadi, suv 120 °C da qaynaydi va go'sht uch barobar tez pishadi. Tog'da esa, aksincha, tuxum qattiq bo'lib pishmay qiynaydi.`,
      formulas: [
        { latex: 'p_b(t_q) = p', label: 'Qaynash sharti' },
        { latex: 'Q = L m', label: "Bug'lanishga ketadigan issiqlik" },
        { latex: 'h = 44330\\left(1 - \\left(\\frac{p}{p_0}\\right)^{0.19}\\right)', label: 'Shu bosimga mos balandlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p_b(t_q) = p',
        paramA: { key: 'p', label: 'Idishdagi bosim p', unit: 'kPa', min: 2, max: 200, step: 1, value: 101 },
        paramB: { key: 't', label: 'Isitish darajasi', unit: '°C', min: 20, max: 140, step: 1, value: 60 },
      },
    },
    {
      code: '10.34',
      slug: 'toyingan-bug',
      order: 34,
      titleUz: "To'yingan bug'",
      titleEn: 'Saturated Vapour',
      difficulty: 'QIYIN',
      summary: "Porshenni bosing: bosim ortadi, ortadi va birdan to'xtaydi. Shu lahzada devorda birinchi tomchilar paydo bo'ladi.",
      keywords: ["to'yingan bug'", 'kondensatsiya', "bug'lanish", 'shudring nuqtasi', 'namlik', "bug' bosimi", 'saturated vapour'],
      theory: `Berk idishdagi suv ustida ikki jarayon baravar ketadi: molekulalar suyuqlikdan uchib chiqadi (**bug'lanish**) va qaytib tushadi (**kondensatsiya**). Ikkalasi tenglashganda bug' **to'yingan** deyiladi: endi undan ortiq sig'maydi.

To'yinmagan bug'ni siqsak, u oddiy gazdek tutadi va bosimi ortadi. To'yinish nuqtasiga yetgach esa bosim ortishdan to'xtaydi: hajm kamaygan sari ortiqcha bug' suvga aylanadi. Demak, **to'yingan bug' bosimi hajmga bog'liq emas**, faqat temperaturaga bog'liq.

Bu bog'lanish keskin: 20 °C da 2,3 kPa, 40 °C da 7,4 kPa, 100 °C da 101 kPa. Oxirgi qiymat atmosfera bosimiga teng, shuning uchun suv aynan shunda qaynaydi.

### Hayotiy misol
Tongda havo sovib, undagi bug' to'yinadi va o'tda shudring paydo bo'ladi. Sovuq oynaning terlashi ham, qozon qopqog'idagi tomchilar ham shu hodisa.`,
      formulas: [
        { latex: 'p_t = f(T)', label: "To'yingan bug' bosimi faqat temperaturaga bog'liq" },
        { latex: '\\varphi = \\frac{p}{p_t} \\cdot 100\\%', label: 'Nisbiy namlik' },
        { latex: 'p V = \\frac{m}{M} R T', label: "To'yinmagan bug' uchun" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p_t = f(T)',
        paramA: { key: 'V', label: 'Hajm V', unit: 'l', min: 2, max: 60, step: 0.5, value: 40 },
        paramB: { key: 't', label: 'Temperatura t', unit: '°C', min: 5, max: 60, step: 1, value: 20 },
      },
    },
    {
      code: '10.35',
      slug: 'kristall-va-amorf-jismlar',
      order: 35,
      titleUz: 'Kristall va amorf jismlar',
      titleEn: 'Crystalline and Amorphous Solids',
      difficulty: 'ORTA',
      summary: "Ikkalasini baravar qizdiring: kristall 80 °C da to'xtab turib eriydi, mum esa asta yumshab, aniq chegarasiz oqib ketadi.",
      keywords: ['kristall', 'amorf jism', 'kristall panjara', 'erish temperaturasi', 'shisha', 'mum', 'crystalline and amorphous solids'],
      theory: `**Kristall jismda** zarralar qat'iy tartibda, takrorlanuvchi **kristall panjara** hosil qilib joylashgan. Tuz, muz, metallar va olmos shunday. **Amorf jismda** esa uzoq tartib yo'q: zarralar suyuqlikdagidek tarqoq, faqat joyida qotib qolgan. Shisha, mum, smola, qatron amorf jismlardir.

Farq qizdirganda ko'rinadi. Kristallning barcha bog'lari bir xil, shuning uchun ular **bitta temperaturada** uziladi: panjara to'liq buzilmaguncha temperatura o'zgarmaydi. Amorf jismda bog'lar har xil, u asta-sekin yumshaydi.

Kristallning xossalari yo'nalishga bog'liq bo'lishi mumkin (**anizotropiya**): slyuda bir yo'nalishda oson qatlamlanadi. Amorf jism esa hamma tomonga bir xil.

### Hayotiy misol
Shishasozning ishi amorflikka tayanadi: qizigan shisha birdan erib ketmay, plastilindek yumshaydi va uni puflab shakl berish mumkin. Muzdan bunday qilib ko'za puflab bo'lmaydi.`,
      formulas: [
        { latex: 't_e = const', label: 'Kristall aniq temperaturada eriydi' },
        { latex: 'Q = \\lambda m', label: 'Erish issiqligi' },
        { latex: 'Q = c m \\Delta t', label: 'Erishgacha va undan keyin' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 't_e = const',
        paramA: { key: 'P', label: 'Isitgich quvvati P', unit: 'W', min: 20, max: 200, step: 10, value: 40 },
        paramB: { key: 'n', label: "Ko'rinish: 1 — namuna, 2 — zarralar", unit: '', min: 1, max: 2, step: 1, value: 1 },
      },
    },
    {
      code: '10.36',
      slug: 'yoqilgining-yonish-issiqligi',
      order: 36,
      titleUz: "Yoqilg'ining yonish issiqligi",
      titleEn: 'Heat of Combustion',
      difficulty: 'OSON',
      summary: "Qozonni qaynatish uchun qancha o'tin kerak? Ko'mir, benzin va vodorod bilan solishtiring va pechning FIK ini oshiring.",
      keywords: ["yoqilg'i", 'yonish issiqligi', "o'tin", "ko'mir", 'benzin', 'vodorod', 'pech', 'heat of combustion'],
      theory: `Yonish — yoqilg'i atomlarining kislorod bilan birikishi. Bunda yangi molekulalar hosil bo'ladi va energiya ajraladi. **Solishtirma yonish issiqligi** q 1 kg yoqilg'i to'liq yonganda qancha issiqlik chiqishini ko'rsatadi: quruq o'tin 10 MJ/kg, ko'mir 29, benzin 46, vodorod 120.

Ajralgan issiqlikning hammasi foydali ishga ketmaydi: ko'p qismi tutun bilan chiqib ketadi va atrofni isitadi. Pechning **FIK** suvga yetgan ulushni ko'rsatadi. Ochiq gulxanda u 10–15 %, yaxshi pechda 80 % gacha.

Shuning uchun bir xil qozonni qaynatishga gulxanda pechdagidan bir necha barobar ko'p o'tin ketadi.

### Hayotiy misol
Vodorod eng «kuchli» yoqilg'i va yonganda faqat suv hosil qiladi, shuning uchun raketalarda ishlatiladi. Ammo u juda yengil: 1 kg vodorodni oddiy sharoitda saqlash uchun 11 kub metr hajm kerak.`,
      formulas: [
        { latex: 'Q = q m', label: 'Yonishda ajralgan issiqlik' },
        { latex: '\\eta = \\frac{Q_f}{Q}', label: 'Pechning FIK' },
        { latex: 'Q_f = c M (t_2 - t_1)', label: 'Suvga yetgan issiqlik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = q m',
        paramA: { key: 'm', label: "Yoqilg'i massasi m", unit: 'kg', min: 0.05, max: 5, step: 0.05, value: 0.5 },
        paramB: { key: 'f', label: "Yoqilg'i: 1 — o'tin, 2 — ko'mir, 3 — spirt, 4 — benzin, 5 — gaz, 6 — vodorod", unit: '', min: 1, max: 6, step: 1, value: 1 },
      },
    },
  ],
};
