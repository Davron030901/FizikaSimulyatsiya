import type { SectionSeed } from './types';

const ACCENT = '#65A30D';

export const atomFizikasi: SectionSeed = {
  code: '13',
  slug: 'atom-va-yadro-fizikasi',
  order: 13,
  titleUz: 'Atom va yadro fizikasi',
  titleEn: 'Atomic and nuclear physics',
  description:
    "Fotoeffekt, kvantlar, Bor modeli, radioaktivlik va yadro reaksiyalari.",
  icon: 'atom',
  color: ACCENT,
  topics: [
    {
      code: '13.1',
      slug: 'yoruglik-kvantlari',
      order: 1,
      titleUz: "Yorug'lik kvantlari",
      titleEn: 'Light quanta',
      difficulty: 'ORTA',
      summary: "Foton energiyasi, Plank doimiysi va yorug'likning ikkiyoqlama tabiati.",
      keywords: ['foton', 'kvant', 'Plank doimiysi', 'energiya', 'ikkiyoqlama tabiat'],
      theory: `Yorug'lik uzluksiz oqim emas — u alohida porsiyalar, kvantlar ko'rinishida uzatiladi. Har bir kvant foton deb ataladi.

Foton energiyasi chastotaga to'g'ri proporsional. Proporsionallik koeffitsiyenti Plank doimiysi bo'lib, u butun kvant fizikasining asosiy sonlaridan biri.

Demak, binafsha yorug'lik fotoni qizil yorug'lik fotonidan energetikroq. Bu oddiy tasdiq ko'plab hodisalarni tushuntiradi — nima uchun ultrabinafsha nur terini kuydiradi, oddiy qizil chiroq esa yo'q.

Foton massaga ega emas, lekin impulsi bor va har doim yorug'lik tezligi bilan harakatlanadi.

Yorug'lik ham to'lqin, ham zarracha xossalarini namoyon qiladi. Bu ziddiyat emas — shunchaki klassik tasavvurlarimiz mikrodunyoga to'liq mos kelmaydi.

### Hayotiy misol
Quyoshda qorayish ultrabinafsha fotonlar hisobiga: ularning har biri teri molekulasini o'zgartirishga yetarli energiyaga ega.`,
      formulas: [
        { latex: 'E = h\\nu', label: 'Foton energiyasi' },
        { latex: 'h = 6{,}63 \\times 10^{-34}\\ \\text{J·s}', label: 'Plank doimiysi' },
        { latex: 'E = \\frac{hc}{\\lambda}', label: "To'lqin uzunligi orqali" },
        { latex: 'p = \\frac{h}{\\lambda}', label: 'Foton impulsi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'E = \\frac{hc}{\\lambda}',
        paramA: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 100, max: 1000, step: 10, value: 500 },
        paramB: { key: 'N', label: 'Fotonlar oqimi', unit: '×10¹⁵ 1/s', min: 1, max: 100, step: 1, value: 20 },
      },
    },
    {
      code: '13.2',
      slug: 'fotoeffekt',
      order: 2,
      titleUz: 'Fotoeffekt',
      titleEn: 'Photoelectric effect',
      difficulty: 'QIYIN',
      summary: "Yorug'lik ta'sirida elektronlarning uchib chiqishi va Eynshteyn tenglamasi.",
      keywords: ['fotoeffekt', 'Eynshteyn', 'chiqish ishi', 'qizil chegara', 'fotoelement'],
      theory: `Metall sirtiga yorug'lik tushganda undan elektronlar uchib chiqadi. Bu hodisa klassik to'lqin nazariyasiga zid natijalar berdi.

Tajriba shuni ko'rsatdiki, elektronlarning maksimal kinetik energiyasi yorug'lik yorqinligiga umuman bog'liq emas — faqat chastotaga bog'liq. Yorqinlikni oshirsak, elektronlar soni ortadi, tezligi esa o'zgarmaydi.

Bundan ham g'alati narsa: chastota ma'lum chegaradan past bo'lsa, qanchalik yorqin nur tushirsangiz ham hech qanday elektron chiqmaydi.

Eynshteyn buni kvantlar bilan tushuntirdi. Har bir elektron bitta fotonni yutadi. Foton energiyasining bir qismi metalldan chiqish ishiga sarflanadi, qolgani kinetik energiyaga aylanadi. Foton energiyasi chiqish ishidan kam bo'lsa, elektron umuman chiqa olmaydi.

### Hayotiy misol
Quyosh batareyalari va avtomatik eshiklardagi fotoelementlar shu hodisaga asoslangan.`,
      formulas: [
        { latex: 'h\\nu = A_{chiqish} + \\frac{m v^2}{2}', label: 'Eynshteyn tenglamasi' },
        { latex: '\\nu_0 = \\frac{A_{chiqish}}{h}', label: 'Qizil chegara chastotasi' },
        { latex: '\\lambda_0 = \\frac{hc}{A_{chiqish}}', label: 'Qizil chegara' },
        { latex: 'E_{k,max} = h\\nu - A', label: 'Maksimal kinetik energiya' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'h\\nu = A + E_k',
        paramA: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 100, max: 800, step: 10, value: 400 },
        paramB: { key: 'A', label: 'Chiqish ishi A', unit: 'eV', min: 1, max: 6, step: 0.1, value: 2.3 },
      },
    },
    {
      code: '13.3',
      slug: 'bor-atom-modeli',
      order: 3,
      titleUz: 'Bor atom modeli',
      titleEn: 'Bohr model of the atom',
      difficulty: 'QIYIN',
      summary: "Statsionar orbitalar, energetik sathlar va kvant sakrashlar.",
      keywords: ['Bor', 'atom modeli', 'statsionar orbita', 'energetik sath', 'vodorod'],
      theory: `Klassik fizikaga ko'ra, yadro atrofida aylanayotgan elektron nurlanib energiya yo'qotishi va yadroga tushishi kerak edi. Lekin atomlar barqaror.

Bor ikki postulat kiritdi. Birinchisi: elektron faqat aniq orbitalarda harakatlana oladi va bu statsionar holatlarda umuman nurlanmaydi. Ikkinchisi: nurlanish faqat bir orbitadan boshqasiga sakraganda sodir bo'ladi.

Chiqarilgan foton energiyasi ikki sath energiyalari ayirmasiga teng. Aynan shu sabab atomlar uzluksiz emas, chiziqli spektr beradi.

Vodorod atomi uchun energetik sathlar formulasi juda sodda: energiya bosh kvant sonining kvadratiga teskari proporsional. Asosiy holat energiyasi manfiy 13,6 elektron-volt.

Model faqat vodorod uchun aniq ishlaydi, lekin kvant fizikasi tomon birinchi qadam bo'ldi.

### Hayotiy misol
Neon lampalarning rangi aynan shu sakrashlar bilan belgilanadi — har bir gaz o'z spektriga ega.`,
      formulas: [
        { latex: 'h\\nu = E_n - E_m', label: 'Bor ikkinchi postulati' },
        { latex: 'E_n = -\\frac{13{,}6}{n^2}\\ \\text{eV}', label: 'Vodorod sathlari' },
        { latex: 'm v r = n \\frac{h}{2\\pi}', label: 'Kvantlanish sharti' },
        { latex: 'n = 1, 2, 3 \\ldots', label: 'Bosh kvant soni' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'E_n = -\\frac{13{,}6}{n^2}',
        paramA: { key: 'n', label: 'Kvant soni n', unit: '', min: 1, max: 7, step: 1, value: 2 },
        paramB: { key: 'Z', label: 'Yadro zaryadi Z', unit: '', min: 1, max: 10, step: 1, value: 1 },
      },
    },
    {
      code: '13.4',
      slug: 'atom-spektrlari',
      order: 4,
      titleUz: 'Atom spektrlari',
      titleEn: 'Atomic spectra',
      difficulty: 'ORTA',
      summary: "Chiqarish va yutish spektrlari hamda spektral tahlil.",
      keywords: ['spektr', 'spektral tahlil', 'Balmer', 'yutish', 'chiqarish'],
      theory: `Har bir kimyoviy element o'ziga xos spektr beradi. Bu spektr elementning barmoq izi kabi — takrorlanmaydi.

Chiqarish spektri qizdirilgan gazdan olinadi: qorong'i fonda yorug' chiziqlar ko'rinadi. Yutish spektri esa aksincha — uzluksiz spektr gaz orqali o'tkazilsa, aynan o'sha joylarda qorong'i chiziqlar paydo bo'ladi.

Qiziq muvofiqlik: element qaysi chastotalarni chiqara olsa, aynan o'shalarni yutadi ham.

Vodorod uchun ko'rinuvchi sohadagi chiziqlar Balmer seriyasini tashkil qiladi.

Spektral tahlil astronomiyaning eng kuchli vositasi. Yulduzga borib namuna olib bo'lmaydi, lekin uning spektri tarkibini aniq aytib beradi. Geliy avval Quyosh spektrida topilib, keyin Yerdan izlab topilgan.

### Hayotiy misol
Ko'chalardagi natriy lampalari sariq nur beradi — bu natriyning xarakterli spektral chizig'i.`,
      formulas: [
        {
          latex: '\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)',
          label: 'Balmer-Ridberg formulasi',
        },
        { latex: 'R = 1{,}097 \\times 10^7\\ \\text{m}^{-1}', label: 'Ridberg doimiysi' },
        { latex: 'm = 2', label: 'Balmer seriyasi' },
        { latex: 'h\\nu = E_n - E_m', label: 'Chiziq energiyasi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\frac{1}{\\lambda} = R\\left(\\frac{1}{4} - \\frac{1}{n^2}\\right)',
        paramA: { key: 'n', label: 'Yuqori sath n', unit: '', min: 3, max: 10, step: 1, value: 3 },
        paramB: { key: 'm', label: 'Quyi sath m', unit: '', min: 1, max: 5, step: 1, value: 2 },
      },
    },
    {
      code: '13.5',
      slug: 'de-broyl-tolqinlari',
      order: 5,
      titleUz: "De-Broyl to'lqinlari",
      titleEn: 'De Broglie waves',
      difficulty: 'QIYIN',
      summary: "Zarrachalarning to'lqin xossalari va korpuskulyar-to'lqin dualizmi.",
      keywords: ['de-Broyl', 'dualizm', 'elektron difraksiyasi', 'tolqin uzunligi'],
      theory: `Agar yorug'lik zarracha xossalarini ko'rsata olsa, zarrachalar to'lqin xossalarini ko'rsata olmaydimi? De-Broyl aynan shu savolni berdi.

Uning gipotezasiga ko'ra, har qanday harakatlanuvchi zarracha bilan to'lqin bog'langan. To'lqin uzunligi Plank doimiysining zarracha impulsiga nisbatiga teng.

Gipoteza tez orada tasdiqlandi: elektronlar kristallda difraksiya bergani aniqlandi, xuddi rentgen nurlari kabi.

Nima uchun kundalik hayotda buni sezmaymiz? Formulaga tennis to'pini qo'ysak, to'lqin uzunligi atom o'lchamidan ham kichik chiqadi. Massa qanchalik katta bo'lsa, to'lqin xossalari shunchalik ko'rinmas bo'ladi.

Elektron uchun esa to'lqin uzunligi atom o'lchami tartibida — shuning uchun mikrodunyoda bu hal qiluvchi.

### Hayotiy misol
Elektron mikroskop shu prinsipda ishlaydi: elektronning to'lqin uzunligi yorug'likdan minglab marta kichik, shuning uchun ancha mayda detallarni ko'rsatadi.`,
      formulas: [
        { latex: '\\lambda = \\frac{h}{p}', label: 'De-Broyl to\u2018lqin uzunligi' },
        { latex: '\\lambda = \\frac{h}{m v}', label: 'Kengaytirilgan ko\u2018rinish' },
        { latex: '\\lambda = \\frac{h}{\\sqrt{2mE_k}}', label: 'Energiya orqali' },
        { latex: '\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}', label: 'Geyzenberg noaniqligi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\lambda = \\frac{h}{m v}',
        paramA: { key: 'v', label: 'Tezlik v', unit: '×10⁶ m/s', min: 0.1, max: 30, step: 0.1, value: 5 },
        paramB: { key: 'm', label: 'Massa (elektron)', unit: '×mₑ', min: 1, max: 2000, step: 1, value: 1 },
      },
    },
    {
      code: '13.6',
      slug: 'atom-yadrosi',
      order: 6,
      titleUz: 'Atom yadrosi tuzilishi',
      titleEn: 'Structure of the nucleus',
      difficulty: 'ORTA',
      summary: "Protonlar, neytronlar, izotoplar va yadro kuchlari.",
      keywords: ['yadro', 'proton', 'neytron', 'izotop', 'yadro kuchlari', 'nuklon'],
      theory: `Atom yadrosi protonlar va neytronlardan iborat. Ular umumiy nom bilan nuklonlar deb ataladi.

Protonlar soni elementni belgilaydi va tartib raqamiga teng. Nuklonlarning umumiy soni massa soni deb ataladi. Neytronlar soni esa ularning ayirmasiga teng.

Bir xil protonli, lekin har xil neytronli yadrolar izotoplar deyiladi. Ularning kimyoviy xossalari deyarli bir xil, yadro xossalari esa keskin farq qiladi. Vodorodning uch izotopi bor: oddiy vodorod, deyteriy va tritiy.

Yadro ichida protonlar bir-birini juda kuchli itaradi. Yadro parchalanib ketmasligi uchun undan ham kuchli tortishish kerak — bu yadro kuchlari. Ular tabiatdagi eng kuchli o'zaro ta'sir, lekin juda qisqa masofada ishlaydi.

### Hayotiy misol
Uglerod-14 izotopi arxeologiyada yosh aniqlash uchun ishlatiladi.`,
      formulas: [
        { latex: 'A = Z + N', label: 'Massa soni' },
        { latex: '^{A}_{Z}X', label: 'Yadro belgilanishi' },
        { latex: 'r = r_0 A^{1/3}', label: 'Yadro radiusi' },
        { latex: 'r_0 = 1{,}2 \\times 10^{-15}\\ \\text{m}', label: 'Doimiy' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'A = Z + N',
        paramA: { key: 'Z', label: 'Protonlar Z', unit: '', min: 1, max: 92, step: 1, value: 6 },
        paramB: { key: 'N', label: 'Neytronlar N', unit: '', min: 0, max: 146, step: 1, value: 6 },
      },
    },
    {
      code: '13.7',
      slug: 'boglanish-energiyasi',
      order: 7,
      titleUz: "Yadro bog'lanish energiyasi",
      titleEn: 'Nuclear binding energy',
      difficulty: 'QIYIN',
      summary: "Massa defekti va nuklonga to'g'ri keladigan bog'lanish energiyasi.",
      keywords: ['boglanish energiyasi', 'massa defekti', 'E=mc2', 'yadro barqarorligi'],
      theory: `Yadro massasi uni tashkil etuvchi nuklonlar massalari yig'indisidan kichik. Bu farq massa defekti deb ataladi.

Yo'qolgan massa energiyaga aylangan. Eynshteyn formulasi bo'yicha hisoblansa, bu juda katta energiya chiqadi — aynan u nuklonlarni yadroda ushlab turadi.

Nuklonga to'g'ri keladigan bog'lanish energiyasi yadro barqarorligini ko'rsatadi. Uning massa soniga bog'liqlik grafigi qiziq shaklga ega: avval tez ko'tariladi, temir atrofida maksimumga yetadi, keyin sekin pasayadi.

Shu grafik yadro energetikasining butun mantiqini beradi. Yengil yadrolar qo'shilsa (sintez) yoki og'ir yadrolar bo'linsa (bo'linish), ikkala holda ham temirga yaqinlashadi va energiya ajraladi.

### Hayotiy misol
Quyosh energiyasi vodorod yadrolarining geliyga qo'shilishidan chiqadi — sekundiga millionlab tonna massa energiyaga aylanadi.`,
      formulas: [
        { latex: '\\Delta m = Z m_p + N m_n - m_{yadro}', label: 'Massa defekti' },
        { latex: 'E_{bog} = \\Delta m \\cdot c^2', label: "Bog'lanish energiyasi" },
        { latex: '\\varepsilon = \\frac{E_{bog}}{A}', label: 'Nuklonga energiya' },
        { latex: '\\varepsilon_{max} \\approx 8{,}8\\ \\text{MeV}', label: 'Temir uchun maksimum' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'E = \\Delta m c^2',
        paramA: { key: 'A', label: 'Massa soni A', unit: '', min: 1, max: 238, step: 1, value: 56 },
        paramB: { key: 'dm', label: 'Massa defekti', unit: 'a.m.b.', min: 0.01, max: 2, step: 0.01, value: 0.5 },
      },
    },
    {
      code: '13.8',
      slug: 'radioaktivlik',
      order: 8,
      titleUz: 'Radioaktivlik',
      titleEn: 'Radioactivity',
      difficulty: 'ORTA',
      summary: "Alfa, beta va gamma nurlanish hamda siljish qoidalari.",
      keywords: ['radioaktivlik', 'alfa', 'beta', 'gamma', 'yemirilish', 'siljish qoidasi'],
      theory: `Ba'zi yadrolar beqaror bo'lib, o'z-o'zidan boshqa yadrolarga aylanadi va nurlanish chiqaradi. Bu radioaktivlik.

Uch xil nurlanish bor. Alfa zarracha — geliy yadrosi, ya'ni ikki proton va ikki neytron. U og'ir va zaryadli, shuning uchun havoda bir necha santimetr yurib to'xtaydi, oddiy qog'oz ham uni to'sadi.

Beta zarracha — elektron. U yadrodagi neytron protonga aylanganda tug'iladi. O'tuvchanligi ancha yuqori, alyuminiy varaq kerak bo'ladi.

Gamma nurlanish — juda qisqa to'lqinli elektromagnit nurlanish. Zaryadsiz, massasiz va eng o'tuvchan: uni to'sish uchun qalin qo'rg'oshin kerak.

Siljish qoidalari yangi element qaysi bo'lishini aytadi.

### Hayotiy misol
Tutun datchiklarida ameritsiy-241 ning alfa nurlanishi ishlatiladi — tutun kirsa, tok o'zgaradi va signal beriladi.`,
      formulas: [
        {
          latex: '^{A}_{Z}X \\to\\, ^{A-4}_{Z-2}Y + ^{4}_{2}He',
          label: 'Alfa yemirilish',
        },
        {
          latex: '^{A}_{Z}X \\to\\, ^{A}_{Z+1}Y + e^-',
          label: 'Beta yemirilish',
        },
        { latex: '\\gamma', label: 'Gamma: A va Z o\u2018zgarmaydi' },
        { latex: 'A = \\lambda N', label: 'Faollik' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'A = \\lambda N',
        paramA: { key: 'N', label: 'Yadrolar soni', unit: '×10¹⁸', min: 1, max: 100, step: 1, value: 20 },
        paramB: { key: 'lambda', label: 'Yemirilish doimiysi', unit: '×10⁻⁶ 1/s', min: 0.1, max: 20, step: 0.1, value: 5 },
      },
    },
    {
      code: '13.9',
      slug: 'yarim-yemirilish-davri',
      order: 9,
      titleUz: 'Yarim yemirilish davri',
      titleEn: 'Half-life',
      difficulty: 'ORTA',
      summary: "Radioaktiv yemirilish qonuni va yosh aniqlash.",
      keywords: ['yarim yemirilish', 'yemirilish qonuni', 'radiouglerod', 'eksponensial'],
      theory: `Yarim yemirilish davri — dastlabki yadrolarning yarmi yemirilishi uchun ketadigan vaqt. Bu har bir izotop uchun o'zgarmas kattalik.

Muhim jihat: bu vaqt temperatura, bosim yoki kimyoviy bog'lanishga umuman bog'liq emas. Radioaktiv yemirilishga tashqaridan ta'sir qilib bo'lmaydi.

Qolgan yadrolar soni eksponensial kamayadi. Bir davrdan keyin yarmi, ikki davrdan keyin choragi, uch davrdan keyin sakkizdan biri qoladi. Nazariy jihatdan u hech qachon aniq nolga yetmaydi.

Yarim yemirilish davrlari juda keng diapazonda: ba'zi izotoplar uchun mikrosekundlar, uran-238 uchun esa 4,5 milliard yil.

O'zgarmaslik xossasi vaqt o'lchash imkonini beradi.

### Hayotiy misol
Radiouglerod usuli: tirik organizmda uglerod-14 nisbati doimiy, o'lgandan keyin esa 5730 yillik davr bilan kamaya boradi. Qolgan miqdorga qarab yosh aniqlanadi.`,
      formulas: [
        { latex: 'N = N_0 \\cdot 2^{-t/T}', label: 'Yemirilish qonuni' },
        { latex: 'N = N_0 e^{-\\lambda t}', label: 'Eksponensial ko\u2018rinish' },
        { latex: 'T = \\frac{\\ln 2}{\\lambda}', label: 'Yarim yemirilish davri' },
        { latex: 'T_{\\text{C-14}} = 5730\\ \\text{yil}', label: 'Uglerod-14 uchun' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'N = N_0 \\cdot 2^{-t/T}',
        paramA: { key: 'T', label: 'Yarim yemirilish davri', unit: 'yil', min: 1, max: 10000, step: 10, value: 5730 },
        paramB: { key: 't', label: 'O\u2018tgan vaqt t', unit: 'yil', min: 0, max: 30000, step: 100, value: 5730 },
      },
    },
    {
      code: '13.10',
      slug: 'yadro-reaksiyalari',
      order: 10,
      titleUz: 'Yadro reaksiyalari',
      titleEn: 'Nuclear reactions',
      difficulty: 'QIYIN',
      summary: "Bo'linish, sintez va zanjir reaksiya.",
      keywords: ['yadro reaksiyasi', 'bolinish', 'sintez', 'zanjir reaksiya', 'reaktor'],
      theory: `Yadro reaksiyasida bir yadro boshqasiga aylanadi. Kimyoviy reaksiyadan farqli o'laroq, bu yerda elementning o'zi o'zgaradi va energiya millionlab marta ko'p ajraladi.

Har qanday reaksiyada ikki narsa saqlanadi: zaryad soni va massa soni. Shu ikki shart yordamida noma'lum zarrachani topish mumkin.

Og'ir yadrolarning bo'linishi neytron ta'sirida sodir bo'ladi. Uran-235 neytron yutib ikkiga bo'linadi va yana bir necha neytron chiqaradi. Ular yangi bo'linishlarni keltirib chiqarsa, zanjir reaksiya boshlanadi.

Reaktorda bu jarayon boshqariladi: ortiqcha neytronlar yutiladi va reaksiya barqaror ushlab turiladi.

Sintez esa yengil yadrolarning qo'shilishi. U ancha ko'p energiya beradi, lekin millionlab daraja temperatura talab qiladi.

### Hayotiy misol
Atom elektr stansiyalarida bo'linish ishlatiladi. Sintezni Yerda boshqarish hali hal etilmagan — ITER loyihasi shu ustida ishlamoqda.`,
      formulas: [
        { latex: '\\sum Z = \\text{const}', label: 'Zaryad saqlanishi' },
        { latex: '\\sum A = \\text{const}', label: 'Massa soni saqlanishi' },
        { latex: 'Q = \\Delta m \\cdot c^2', label: 'Reaksiya energiyasi' },
        {
          latex: '^{235}U + n \\to X + Y + 2{,}5n',
          label: "Uran bo'linishi",
        },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'Q = \\Delta m c^2',
        paramA: { key: 'k', label: 'Ko\u2018payish koeffitsiyenti', unit: '', min: 0.5, max: 2, step: 0.01, value: 1 },
        paramB: { key: 'N', label: 'Boshlang\u2018ich yadrolar', unit: '×10¹⁸', min: 1, max: 50, step: 1, value: 10 },
      },
    },
    {
      code: '13.11',
      slug: 'qora-jism-nurlanishi',
      order: 11,
      titleUz: 'Qora jism nurlanishi',
      titleEn: 'Black-body radiation',
      difficulty: 'QIYIN',
      summary: "Qizigan jismning rangi va nurlanish quvvati faqat temperaturaga bog'liq.",
      keywords: ['qora jism', 'Plank', 'Vin qonuni', 'Stefan-Bolsman', 'black body'],
      theory: `Har qanday jism temperaturasiga qarab elektromagnit to'lqin chiqaradi. **Absolyut qora jism** o'ziga tushgan nurni to'liq yutadi, uning nurlanishi esa materialga emas, faqat temperaturaga bog'liq. Kichik teshikli yopiq bo'shliq bunga yaxshi o'xshaydi.

Temperatura ortganda ikki narsa o'zgaradi. Nurlanish quvvati temperaturaning **to'rtinchi darajasiga** proporsional o'sadi: ikki marta qizigan jism o'n olti marta ko'p energiya sochadi. Spektr maksimumi esa qisqa to'lqinlar tomon siljiydi: jism avval qizil, keyin sariq, so'ng oq-ko'kish bo'lib yorishadi.

Klassik fizika qisqa to'lqinlarda cheksiz energiya bashorat qilardi. Maks Plank 1900-yilda energiya faqat ulushlar — **kvantlar** bilan chiqariladi deb olib, spektrni aniq tushuntirdi. Kvant fizikasi shundan boshlangan.

### Hayotiy misol
Quyosh sirti 5800 K, shuning uchun uning maksimumi ko'rinadigan sohada. Odam tanasi 310 K da infraqizil nur sochadi — teplovizor va masofaviy termometr aynan shuni o'lchaydi.`,
      formulas: [
        { latex: '\\lambda_{max} = \\frac{b}{T}', label: 'Vin siljish qonuni' },
        { latex: 'M = \\sigma T^4', label: 'Stefan–Bolsman qonuni' },
        { latex: 'E = h \\nu', label: 'Kvant energiyasi' },
        { latex: 'B_\\lambda = \\frac{2hc^2}{\\lambda^5} \\cdot \\frac{1}{e^{\\frac{hc}{\\lambda k T}} - 1}', label: 'Plank formulasi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'E = h \\nu',
        paramA: { key: 'T', label: 'Temperatura T', unit: 'K', min: 1000, max: 12000, step: 50, value: 5800 },
        paramB: { key: 'S', label: 'Nurlanuvchi yuza S', unit: 'cm²', min: 0.1, max: 10, step: 0.1, value: 1 },
      },
    },
    {
      code: '13.12',
      slug: 'kompton-effekti',
      order: 12,
      titleUz: 'Kompton effekti',
      titleEn: 'Compton effect',
      difficulty: 'QIYIN',
      summary:
        "Rentgen fotoni elektronga urilib, energiyasining bir qismini beradi va to'lqin uzunligi ortadi.",
      keywords: ['Kompton', 'foton impulsi', 'sochilish', 'rentgen', 'Compton scattering'],
      theory: `1923-yilda Artur Kompton rentgen nurlari grafitda sochilganda ularning bir qismi uzunroq to'lqinli bo'lib qolishini topdi. To'lqin nazariyasi buni tushuntira olmaydi: to'lqin elektronni o'z chastotasida tebratishi va shu chastotada qayta chiqarishi kerak edi.

Hammasi fotonni **zarra** deb qarasak joyiga tushadi. Foton elektronga bilyard shari kabi uriladi, unga energiya va impulsining bir qismini beradi. Energiyasi kamaygan fotonning chastotasi kichik, to'lqin uzunligi katta bo'ladi.

To'lqin uzunligining o'zgarishi faqat **sochilish burchagiga** bog'liq, boshlang'ich to'lqin uzunligiga ham, moddaga ham bog'liq emas. U eng ko'pi bilan 4,85 pikometr, shuning uchun ko'rinadigan yorug'likda sezilmaydi, rentgen va gamma-nurlarda esa muhim.

### Hayotiy misol
Nur terapiyasida gamma-kvantlar to'qimaga energiyani asosan Kompton sochilishi orqali beradi. Aeroport va bojxona skanerlari ham orqaga sochilgan rentgen nuridan foydalanadi.`,
      formulas: [
        { latex: '\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)', label: "To'lqin uzunligi o'zgarishi" },
        { latex: '\\lambda_C = \\frac{h}{m_e c} = 2{,}43\\ \\text{pm}', label: "Kompton to'lqin uzunligi" },
        { latex: 'p = \\frac{h}{\\lambda}', label: 'Foton impulsi' },
        { latex: "E_e = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda'}", label: 'Elektron olgan energiya' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)',
        paramA: { key: 'lambda', label: "Boshlang'ich to'lqin uzunligi λ", unit: 'pm', min: 1, max: 100, step: 0.5, value: 10 },
        paramB: { key: 'theta', label: 'Sochilish burchagi θ', unit: '°', min: 0, max: 180, step: 1, value: 90 },
      },
    },
    {
      code: '13.13',
      slug: 'tunnel-effekti',
      order: 13,
      titleUz: 'Tunnel effekti',
      titleEn: 'Quantum tunnelling',
      difficulty: 'QIYIN',
      summary: "Zarra energiyasi yetmasa ham, yupqa to'siqdan o'tib keta oladi.",
      keywords: ['tunnel effekti', "potensial to'siq", "to'lqin funksiyasi", 'ehtimollik', 'tunnelling'],
      theory: `Klassik shar tepalikdan oshish uchun yetarli energiyaga ega bo'lmasa, albatta orqaga qaytadi. Kvant zarrada boshqacha: uning to'lqin funksiyasi to'siq ichida birdan uzilmaydi, balki **eksponensial so'nadi**. To'siq yupqa bo'lsa, narigi tomonda funksiyaning bir qismi qoladi, demak zarrani u yerda topish ehtimoli noldan farqli.

Zarra to'siqdan o'tganda energiya yo'qotmaydi: to'siqning ikki tomonida to'lqin uzunligi bir xil, faqat amplituda kichrayadi.

O'tish ehtimoli to'siq kengligiga nihoyatda sezgir. Kenglik atigi 0,1 nanometrga ortsa, ehtimol taxminan o'n marta kamayadi. Energiya to'siqdan baland bo'lsa ham, zarraning bir qismi **qaytishi** mumkin — klassik fizikada bunday hodisa yo'q.

### Hayotiy misol
Tunnel mikroskopi shu sezgirlik tufayli alohida atomlarni ko'radi. Quyoshdagi termoyadro reaksiyasi va alfa-yemirilish ham tunnel effektisiz bo'lmasdi. Fleshka xotirasiga ma'lumot elektronlarni tunnellash orqali yoziladi.`,
      formulas: [
        { latex: 'T \\approx e^{-2 \\kappa a}', label: "O'tish ehtimoli (qalin to'siq)" },
        { latex: '\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}', label: "So'nish koeffitsiyenti" },
        { latex: 'T = \\left(1 + \\frac{U^2 \\text{sh}^2 \\kappa a}{4E(U - E)}\\right)^{-1}', label: 'Aniq formula (E < U)' },
        { latex: 'R + T = 1', label: "Qaytish va o'tish yig'indisi" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'T \\approx e^{-2 \\kappa a}',
        paramA: { key: 'E', label: 'Zarra energiyasi E', unit: 'eV', min: 0.2, max: 10, step: 0.1, value: 3 },
        paramB: { key: 'U', label: "To'siq balandligi U", unit: 'eV', min: 0.5, max: 10, step: 0.1, value: 5 },
      },
    },
    {
      code: '13.14',
      slug: 'noaniqlik-prinsipi',
      order: 14,
      titleUz: 'Noaniqlik prinsipi',
      titleEn: 'Uncertainty principle',
      difficulty: 'QIYIN',
      summary: "Zarraning o'rni qancha aniq bo'lsa, impulsi shuncha noaniq.",
      keywords: ['Geyzenberg', 'noaniqlik', "to'lqin paketi", 'impuls', 'uncertainty'],
      theory: `Verner Geyzenberg 1927-yilda zarraning koordinatasi va impulsini bir vaqtda istalgancha aniq bilib bo'lmasligini ko'rsatdi. Bu asboblarning kamchiligi emas, tabiatning o'z xossasi.

Sabab zarraning to'lqin xossasida. Aniq impuls bitta to'lqin uzunligini bildiradi, bunday to'lqin esa butun fazoga yoyilgan — zarra qayerda ekani noma'lum. Zarrani kichik sohaga «qamash» uchun ko'p xil uzunlikdagi to'lqinlarni qo'shib, qisqa **to'lqin paketi** yasash kerak, unda esa impuls keng tarqoq bo'ladi.

Noaniqliklar ko'paytmasi Plank doimiysining kichik ulushidan kam bo'la olmaydi. Plank doimiysi juda kichik, shuning uchun kundalik jismlarda bu chegara sezilmaydi, elektronda esa hal qiluvchi.

### Hayotiy misol
Elektron yadroga «yiqilib» tushmaydi: uni yadro o'lchamiga siqish impulsni va kinetik energiyani keskin oshirgan bo'lardi. Atomlarning o'lchami va moddaning siqilmasligi ham shu prinsip bilan bog'liq.`,
      formulas: [
        { latex: '\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}', label: 'Geyzenberg munosabati' },
        { latex: '\\Delta p_{min} = \\frac{\\hbar}{2 \\Delta x}', label: 'Impulsning eng kichik noaniqligi' },
        { latex: '\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}', label: 'Energiya va vaqt uchun' },
        { latex: '\\hbar = \\frac{h}{2\\pi}', label: 'Keltirilgan Plank doimiysi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\Delta p_{min} = \\frac{\\hbar}{2 \\Delta x}',
        paramA: { key: 'dx', label: 'Koordinata noaniqligi Δx', unit: 'nm', min: 0.05, max: 5, step: 0.05, value: 0.5 },
        paramB: { key: 'm', label: 'Zarra massasi (elektronnikiga nisbatan)', unit: 'mₑ', min: 1, max: 2000, step: 1, value: 1 },
      },
    },
    {
      code: '13.15',
      slug: 'rezerford-tajribasi',
      order: 15,
      titleUz: 'Rezerford tajribasi',
      titleEn: 'Rutherford scattering',
      difficulty: 'QIYIN',
      summary: "Alfa-zarralarning sochilishi atomda mitti va og'ir yadro borligini ko'rsatdi.",
      keywords: ['Rezerford', 'alfa-zarra', 'yadro', 'sochilish', 'oltin folga'],
      theory: `1909–1911-yillarda Ernest Rezerford rahbarligida Geyger va Marsden yupqa oltin folgaga alfa-zarralar yo'naltirdi. O'sha paytda atom musbat «bo'tqa» ichida elektronlar suzib yuradigan shar deb hisoblanardi, demak zarralar deyarli og'masdan o'tishi kerak edi.

Ko'pchiligi haqiqatan to'g'ri o'tdi. Ammo taxminan sakkiz mingdan bittasi keskin burilib, hatto **orqaga** qaytdi. Rezerford buni papiros qog'ozga otilgan snaryad qaytib kelganiga o'xshatgan.

Xulosa bitta: atomning musbat zaryadi va deyarli butun massasi juda kichik **yadroda** to'plangan, qolgan hajm deyarli bo'sh. Yadro yaqinidan o'tgan zarra kuchli itariladi va giperbola bo'ylab buriladi. Zarra yadroga qancha yaqin yo'nalsa, shuncha katta burchakka og'adi.

### Hayotiy misol
Agar atom stadion kattaligida bo'lsa, yadro uning markazidagi no'xatdek bo'lardi. Bugun ham ionlarning orqaga sochilishi yupqa qatlamlar tarkibini tekshirishda qo'llanadi.`,
      formulas: [
        { latex: '\\tan\\frac{\\theta}{2} = \\frac{k Z_1 Z_2 e^2}{2 E b}', label: 'Sochilish burchagi' },
        { latex: 'd = \\frac{k Z_1 Z_2 e^2}{E}', label: 'Eng yaqin masofa (markaziy zarba)' },
        { latex: '\\frac{\\Delta N}{N} \\propto \\frac{1}{\\sin^4 (\\theta / 2)}', label: 'Rezerford formulasi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\tan\\frac{\\theta}{2} = \\frac{k Z_1 Z_2 e^2}{2 E b}',
        paramA: { key: 'E', label: 'Alfa-zarra energiyasi E', unit: 'MeV', min: 1, max: 10, step: 0.1, value: 5 },
        paramB: { key: 'Z', label: 'Nishon yadro zaryadi Z', unit: '', min: 13, max: 92, step: 1, value: 79 },
      },
    },
    {
      code: '13.16',
      slug: 'lazer',
      order: 16,
      titleUz: 'Lazer',
      titleEn: 'Laser',
      difficulty: 'ORTA',
      summary: "Majburiy nurlanish fotonlarni nusxalaydi: bir xil rangli va bir yo'nalishli nur.",
      keywords: ['lazer', 'majburiy nurlanish', 'inversiya', 'rezonator', 'laser'],
      theory: `Uyg'ongan atom fotonni o'zicha, tasodifiy paytda va yo'nalishda chiqarishi mumkin. Lekin uning yonidan mos energiyali foton o'tsa, atom **majburiy** nurlanadi: xuddi shu chastotali, fazali va yo'nalishli ikkinchi foton chiqaradi. Bittadan ikkita, ikkitadan to'rtta foton hosil bo'ladi. Buni Eynshteyn 1916-yilda bashorat qilgan.

Oddiy moddada uyg'onmagan atomlar ko'p va ular fotonlarni yutib yuboradi. Kuchaytirish uchun uyg'ongan atomlar ko'proq bo'lishi kerak — bu **inversiya**. Uni tashqi manba, ya'ni damlash hosil qiladi.

Modda ikki ko'zgu orasiga joylanadi. Fotonlar ular orasida qayta-qayta yurib ko'payadi, bir qismi esa yarim shaffof ko'zgudan nur bo'lib chiqadi. Damlash chegaradan past bo'lsa, isrof kuchaytirishdan ustun keladi va lazer yonmaydi.

### Hayotiy misol
Lazer shtrix-kodni o'qiydi, optik tolada internet uzatadi, metallni kesadi va ko'z jarrohligida qo'llanadi. Kuchsiz lazer ko'rsatkichni ham ko'zga yo'naltirish mumkin emas.`,
      formulas: [
        { latex: 'h\\nu = E_2 - E_1', label: 'Foton energiyasi' },
        { latex: 'N_2 > N_1', label: 'Inversiya sharti' },
        { latex: 'P = \\eta (P_d - P_{ch})', label: 'Chiqish quvvati (chegaradan yuqorida)' },
        { latex: 'N = \\frac{P \\lambda}{h c}', label: 'Bir sekunddagi fotonlar soni' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'P = \\eta (P_d - P_{ch})',
        paramA: { key: 'pump', label: 'Damlash quvvati', unit: 'W', min: 0, max: 20, step: 0.5, value: 8 },
        paramB: { key: 'lambda', label: "To'lqin uzunligi λ", unit: 'nm', min: 400, max: 1100, step: 1, value: 633 },
      },
    },
    {
      code: '13.17',
      slug: 'rentgen-nurlari',
      order: 17,
      titleUz: 'Rentgen nurlari',
      titleEn: 'X-rays',
      difficulty: 'ORTA',
      summary: "Tez elektronlar metall anodga urilganda qisqa to'lqinli nurlanish hosil bo'ladi.",
      keywords: ['rentgen', 'tormozlanish nurlanishi', 'xarakteristik nurlanish', 'anod', 'X-rays'],
      theory: `Rentgen naychasida qizigan katoddan chiqqan elektronlar o'nlab kilovolt kuchlanishda tezlashib, metall anodga uriladi. Ular keskin sekinlashganda **tormozlanish nurlanishi** chiqadi. Uning spektri uzluksiz, lekin qisqa to'lqin tomonda aniq chegarasi bor: bitta foton elektronning butun energiyasidan ortiq energiya ola olmaydi.

Bundan tashqari elektron anod atomining ichki qobig'idan elektronni urib chiqarishi mumkin. Bo'sh joyga yuqori qobiqdan elektron tushadi va energiyasi aniq belgilangan foton chiqadi. Bu **xarakteristik nurlanish**: spektrdagi o'tkir cho'qqilar anod moddasining «barmoq izi»dir.

Elektronlar energiyasining 1 foizga yaqini nurga, qolgani issiqlikka aylanadi. Shuning uchun anod sovitiladi yoki aylantiriladi.

### Hayotiy misol
Suyak tarkibidagi kalsiy rentgen nurini yumshoq to'qimadan kuchliroq yutadi, shuning uchun suratda oq ko'rinadi. Vilgelm Rentgen 1895-yilda birinchi bo'lib rafiqasining qo'lini suratga olgan. Ortiqcha nurlanish zararli, shuning uchun tekshiruv faqat zarur bo'lganda qilinadi.`,
      formulas: [
        { latex: '\\lambda_{min} = \\frac{h c}{e U}', label: "Qisqa to'lqinli chegara" },
        { latex: 'E_{K\\alpha} \\approx 10{,}2 (Z - 1)^2\\ \\text{eV}', label: 'Mozli qonuni' },
        { latex: 'E_e = e U', label: 'Elektron energiyasi' },
        { latex: 'I = I_0 e^{-\\mu x}', label: 'Moddada yutilish' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\lambda_{min} = \\frac{h c}{e U}',
        paramA: { key: 'U', label: 'Anod kuchlanishi U', unit: 'kV', min: 10, max: 150, step: 1, value: 80 },
        paramB: { key: 'Z', label: 'Anod moddasi Z', unit: '', min: 24, max: 79, step: 1, value: 74 },
      },
    },
    {
      code: '13.18',
      slug: 'zanjir-reaksiya-va-reaktor',
      order: 18,
      titleUz: 'Zanjir reaksiya va reaktor',
      titleEn: 'Chain reaction and reactor',
      difficulty: 'QIYIN',
      summary: 'Boshqaruv sterjenlari neytronlarni yutib, reaktor quvvatini ushlab turadi.',
      keywords: ['yadro reaktori', 'kritik holat', 'boshqaruv sterjeni', 'sekinlatkich', 'nuclear reactor'],
      theory: `Uran-235 yadrosi neytron yutib bo'linganda o'rtacha 2–3 ta yangi neytron chiqadi. Ulardan kamida bittasi keyingi yadroni bo'lsa, reaksiya o'z-o'zini davom ettiradi. **Ko'payish koeffitsiyenti** bir avloddagi neytronlar soni oldingisidan necha marta ko'pligini bildiradi.

Koeffitsiyent 1 dan kichik bo'lsa, reaksiya so'nadi. Aynan 1 ga teng bo'lsa, quvvat o'zgarmaydi: bu **kritik** holat, reaktor shunday ishlaydi. 1 dan katta bo'lsa, quvvat o'sadi.

Reaktorda uch narsa muhim. Sekinlatkich (odatda suv) neytronlarni sekinlatadi, chunki sekin neytron uranni oson bo'ladi. Boshqaruv sterjenlari ortiqcha neytronlarni yutadi. Kechikkan neytronlar esa jarayonni sekinlashtirib, uni boshqarishga imkon beradi.

### Hayotiy misol
Bir kilogramm uran-235 to'liq bo'linganda taxminan 2,5–3 ming tonna ko'mircha energiya beradi. Atom elektr stansiyasida bu issiqlik suvni bug'ga aylantiradi, bug' esa turbinani aylantiradi.`,
      formulas: [
        { latex: 'k = \\frac{N_{i+1}}{N_i}', label: "Ko'payish koeffitsiyenti" },
        { latex: 'N = N_0 e^{\\frac{k - 1}{\\tau} t}', label: 'Neytronlar soni' },
        { latex: 'T_2 = \\frac{\\tau \\ln 2}{k - 1}', label: 'Ikkilanish vaqti' },
        { latex: '^{235}_{92}U + n \\to ^{141}_{56}Ba + ^{92}_{36}Kr + 3n', label: "Bo'linishga misol" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'k = \\frac{N_{i+1}}{N_i}',
        paramA: { key: 'x', label: 'Sterjenlar kiritilgan ulushi', unit: '%', min: 0, max: 100, step: 1, value: 50 },
        paramB: { key: 'e', label: "Yoqilg'i boyitilishi", unit: '%', min: 2, max: 5, step: 0.1, value: 3 },
      },
    },
    {
      code: '13.19',
      slug: 'termoyadro-sintezi',
      order: 19,
      titleUz: 'Termoyadro sintezi',
      titleEn: 'Nuclear fusion',
      difficulty: 'QIYIN',
      summary: 'Yengil yadrolar birlashganda ulkan energiya ajraladi: Quyosh va tokamak.',
      keywords: ['termoyadro', 'deyteriy', 'tritiy', 'plazma', 'tokamak', 'fusion'],
      theory: `Yengil yadrolar birlashib og'irroq yadro hosil qilganda massaning bir qismi energiyaga aylanadi. Eng oson boradigan reaksiya — vodorodning og'ir izotoplari **deyteriy va tritiy** sintezi. Unda geliy yadrosi, neytron va 17,6 MeV energiya hosil bo'ladi.

Yadrolar musbat zaryadlangan va bir-birini itaradi. Ular yaqinlashishi uchun modda yuz million darajadan yuqori qizdiriladi. Bunday temperaturada atomlar elektronlaridan ajralib, **plazma** hosil qiladi. Hech bir idish bunga chidamaydi, shuning uchun plazmani tokamakda magnit maydon ushlab turadi.

Sintez foyda berishi uchun uch narsa ko'paytmasi — zichlik, temperatura va energiyani saqlash vaqti — yetarlicha katta bo'lishi kerak. Bu **Louson sharti**.

### Hayotiy misol
Quyosh markazida har sekundda 600 million tonnacha vodorod geliyga aylanadi. Fransiyada qurilayotgan ITER tokamagi sarflangan issiqlikdan o'n marta ko'p energiya olishni maqsad qilgan.`,
      formulas: [
        { latex: '^2_1H + ^3_1H \\to ^4_2He + n + 17{,}6\\ \\text{MeV}', label: 'D–T reaksiyasi' },
        { latex: 'n T \\tau \\ge 3 \\cdot 10^{21}\\ \\text{keV·s/m}^3', label: 'Louson sharti' },
        { latex: 'P = \\frac{n^2}{4} \\overline{\\sigma v} E', label: 'Sintez quvvati (1 m³)' },
        { latex: 'E = \\Delta m c^2', label: 'Ajralgan energiya' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '^2_1H + ^3_1H \\to ^4_2He + n + 17{,}6\\ \\text{MeV}',
        paramA: { key: 'T', label: 'Plazma temperaturasi T', unit: 'mln K', min: 10, max: 500, step: 5, value: 150 },
        paramB: { key: 'n', label: 'Plazma zichligi n', unit: '10²⁰ m⁻³', min: 0.1, max: 5, step: 0.1, value: 1 },
      },
    },
    {
      code: '13.20',
      slug: 'siklotron',
      order: 20,
      titleUz: 'Siklotron',
      titleEn: 'Cyclotron',
      difficulty: 'ORTA',
      summary: 'Magnit maydon zarrani aylantiradi, elektr maydon esa har yarim aylanishda tezlatadi.',
      keywords: ['siklotron', 'tezlatkich', 'duant', 'magnit maydon', 'cyclotron'],
      theory: `Siklotron — zaryadli zarralarni tezlatuvchi ixcham qurilma. Uni 1930-yillar boshida Ernest Lourens yaratgan. U magnit qutblari orasiga joylangan ikki yarim doira shaklidagi ichi bo'sh elektroddan — **duantlardan** iborat.

Duant ichida elektr maydon yo'q, zarra magnit maydonda yarim aylana chizadi. Duantlar orasidagi tirqishda esa u kuchlanish ta'sirida tezlashadi. Tezlik ortgani uchun keyingi yarim aylana kattaroq bo'ladi va yo'l **spiral**ga aylanadi.

Eng muhimi — aylanish davri tezlikka ham, radiusga ham bog'liq emas: tez zarra uzunroq yo'lni xuddi shu vaqtda bosadi. Shuning uchun kuchlanish qutbini o'zgarmas chastota bilan almashtirish kifoya.

Tezlik yorug'likka yaqinlashganda bu qoida buziladi, davr ortadi va oddiy siklotron ishlamay qoladi.

### Hayotiy misol
Kasalxonalardagi siklotronlar pozitron-emission tomografiya (PET) uchun qisqa yashovchi radioaktiv izotoplar tayyorlaydi. Protonli nur terapiyasida o'smaga yo'naltiriladigan protonlar ham siklotronda tezlatiladi.`,
      formulas: [
        { latex: '\\nu = \\frac{q B}{2\\pi m}', label: 'Siklotron chastotasi' },
        { latex: 'r = \\frac{m v}{q B}', label: 'Orbita radiusi' },
        { latex: 'E_{max} = \\frac{(q B R)^2}{2 m}', label: 'Eng katta energiya' },
        { latex: 'n = \\frac{E_{max}}{2 q U}', label: "To'liq aylanishlar soni" },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'E_{max} = \\frac{(q B R)^2}{2 m}',
        paramA: { key: 'B', label: 'Magnit induksiya B', unit: 'T', min: 0.1, max: 2, step: 0.05, value: 1 },
        paramB: { key: 'U', label: 'Duantlar kuchlanishi U', unit: 'kV', min: 10, max: 200, step: 5, value: 100 },
      },
    },
    {
      code: '13.21',
      slug: 'qora-jism-modeli',
      order: 21,
      titleUz: 'Qora jism modeli: kovak',
      titleEn: 'Black Body Model: a Cavity',
      difficulty: 'ORTA',
      summary:
        "Devori oqish quti ham kichkina tuynugidan qop-qora ko'rinadi: nur ichkarida ko'p marta qaytib, deyarli butunlay yutiladi.",
      keywords: [
        'qora jism',
        'kovak',
        'yutish koeffitsiyenti',
        'Kirxgof qonuni',
        'issiqlik nurlanishi',
        'black body',
      ],
      theory: `Mutlaq qora jism o'ziga tushgan hamma nurni yutadi. Tabiatda bunday modda yo'q: hatto qurum ham nurning bir necha foizini qaytaradi. Lekin uni **kovak** yordamida juda yaxshi yasash mumkin: ichi bo'sh qutida kichkina tuynuk ochiladi.

Tuynukka kirgan nur devorga urilib, bir qismi yutiladi, qolgani qaytadi. Tuynuk kichik bo'lgani uchun nur tashqariga chiqquncha devorga ko'p marta uriladi va har safar energiyasining bir qismini yo'qotadi. Devor nurning 30 % ini yutsa, 10 marta qaytgandan keyin energiyaning atigi **3 %** i qoladi. Shuning uchun tuynuk devorning rangidan qat'i nazar qora ko'rinadi.

Kirxgof qonuniga ko'ra, yaxshi yutadigan jism yaxshi nurlaydi ham. Kovak qizdirilsa, tuynuk atrofidagi devordan **yorqinroq** yonadi va uning spektri faqat temperaturaga bog'liq bo'ladi. Fiziklar Plank formulasini aynan shunday kovaklarning nurlanishini o'lchab tekshirgan.

### Hayotiy misol
Kunduzi uylarning ochiq derazalari devori oq bo'lsa ham qora ko'rinadi. Ko'z qorachig'i ham shu sabab qora: yorug'lik ichkariga kirib, deyarli qaytib chiqmaydi. Temperaturani masofadan o'lchaydigan pirometrlar esa kovakli etalon pech bilan tekshiriladi.`,
      formulas: [
        { latex: 'a_k = \\frac{a}{a + (1 - a) s/S}', label: 'Tuynukning yutish koeffitsiyenti' },
        { latex: 'W_n = W_0 (1 - a)^n', label: 'n marta qaytgandan keyingi energiya' },
        { latex: 'R_e = \\sigma T^4', label: 'Stefan–Bolsman qonuni' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'a_k = \\frac{a}{a + (1 - a) s/S}',
        paramA: {
          key: 'a',
          label: 'Devorning yutish koeffitsiyenti a',
          unit: '%',
          min: 5,
          max: 95,
          step: 1,
          value: 30,
        },
        paramB: { key: 'D', label: 'Tuynuk diametri D', unit: 'cm', min: 0.5, max: 6, step: 0.1, value: 2 },
      },
    },
    {
      code: '13.22',
      slug: 'sayyora-harorati',
      order: 22,
      titleUz: 'Sayyora harorati',
      titleEn: 'Temperature of a Planet',
      difficulty: 'ORTA',
      summary:
        "Yulduzdan qancha uzoqda suv suyuq bo'la oladi? Sayyora yutgan va nurlagan energiya muvozanati.",
      keywords: [
        'sayyora harorati',
        'hayot zonasi',
        'albedo',
        'Quyosh doimiysi',
        'issiqxona effekti',
        'habitable zone',
      ],
      theory: `Sayyora yulduzdan energiya oladi va o'zi ham issiqlik nurlaydi. Temperatura yutilgan va nurlangan quvvat tenglashgunga qadar o'zgaradi, so'ng **muvozanat** o'rnatiladi. Nurni sayyoraning faqat yulduzga qaragan doirasi tutadi, issiqlikni esa butun shar nurlaydi: balansdagi 4 soni shundan.

Sayyora uzoqlashsa, nurning quvvati masofa kvadratiga teskari kamayadi, temperatura esa atigi **masofaning kvadrat ildiziga** teskari: to'rt marta uzoq sayyora ikki marta sovuqroq, xolos. **Albedo** qaytarilgan nurning ulushini bildiradi: oq bulut va muz sayyorani sovitadi, qoramtir okean isitadi.

Yer uchun formula 255 K, ya'ni −18 °C beradi. Haqiqatda esa o'rtacha temperatura +15 °C: 33 gradusni atmosferaning **issiqxona effekti** qo'shadi. Veneraning quyuq karbonat angidridli atmosferasi sirtini 460 °C gacha qizdirgan. Suv suyuq bo'la oladigan masofalar oralig'i **hayot zonasi** deyiladi.

### Hayotiy misol
Astronomlar boshqa yulduzlar atrofida minglab sayyora topgan va ularda hayot bo'lishi mumkinligini dastlab aynan shu formula bilan baholaydi. Yer iqlimida ham shu balans ishlaydi: muz erisa, albedo kamayadi va isish tezlashadi.`,
      formulas: [
        { latex: 'q (1 - A) = 4 \\sigma T^4', label: 'Yutilgan va nurlangan energiya balansi' },
        { latex: 'q = \\sigma T_*^4 \\left( \\frac{R}{r} \\right)^2', label: 'Yulduz nurining quvvati' },
        {
          latex: 'T = T_* \\sqrt{\\frac{R}{2 r}} \\sqrt[4]{1 - A}',
          label: 'Sayyoraning muvozanat temperaturasi',
        },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'T = T_* \\sqrt{\\frac{R}{2 r}} \\sqrt[4]{1 - A}',
        paramA: {
          key: 'r',
          label: 'Yulduzgacha masofa r',
          unit: 'a.b.',
          min: 0.05,
          max: 6,
          step: 0.01,
          value: 1,
        },
        paramB: { key: 'A', label: 'Sayyora albedosi A', unit: '', min: 0, max: 0.9, step: 0.01, value: 0.3 },
      },
    },
    {
      code: '13.23',
      slug: 'alfa-beta-gamma-nurlari',
      order: 23,
      titleUz: 'Alfa, beta va gamma nurlari',
      titleEn: 'Alpha, Beta and Gamma Rays',
      difficulty: 'ORTA',
      summary:
        "Magnit maydon uch xil nurni ajratadi, qog'oz, alyuminiy va qo'rg'oshin esa ularni navbat bilan to'xtatadi.",
      keywords: [
        'alfa nurlar',
        'beta nurlar',
        'gamma nurlar',
        'radioaktivlik',
        "o'tuvchanlik",
        'magnit maydon',
        'radiation',
      ],
      theory: `Radioaktiv yadrolar uch xil nur chiqaradi. **Alfa** geliy yadrosi: og'ir, zaryadi +2e. **Beta** tez elektron: yengil, zaryadi −e. **Gamma** esa zaryadsiz, energiyasi juda katta foton. Magnit maydonda alfa va beta qarama-qarshi tomonga buriladi, gamma to'g'ri ketaveradi. Rezerford va uning zamondoshlari ularni shunday ajratgan.

Alfa-zarra elektrondan yetti ming marta og'ir, shuning uchun uning izi deyarli to'g'ri: 40 mT maydonda 1 MeV energiyali elektron 12 cm radiusli aylana chizadi, 5 MeV energiyali alfa-zarraniki esa 8 metr.

O'tuvchanlik teskari tartibda. Alfani bir varaq **qog'oz** yoki terining ustki qatlami to'xtatadi: u yo'lidagi juda ko'p atomni ionlashtirib, energiyasini tez yo'qotadi. Betani bir necha millimetr **alyuminiy** ushlab qoladi. Gamma butunlay to'xtamaydi, faqat susayadi: uni ikki marta kamaytirish uchun 9 mm **qo'rg'oshin** kerak.

### Hayotiy misol
Tutun datchigida kuchsiz alfa manba havoni ionlashtiradi: tutun kirsa, tok kamayib, signal chalinadi. Beta nurlar bilan zavodda qog'oz va plyonka qalinligi tegmasdan o'lchanadi, gamma nurlar esa tibbiy asboblarni sterillaydi va o'smalarni davolashda ishlatiladi.`,
      formulas: [
        { latex: 'r = \\frac{m v}{|q| B}', label: 'Zarraning burilish radiusi' },
        { latex: 'I = I_0 e^{-\\mu d}', label: 'Gamma nurlarining susayishi' },
        { latex: 'd_{1/2} = \\frac{\\ln 2}{\\mu}', label: 'Yarim susaytirish qalinligi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'r = \\frac{m v}{|q| B}',
        paramA: { key: 'B', label: 'Magnit maydon B', unit: 'mT', min: -150, max: 150, step: 1, value: 40 },
        paramB: { key: 'd', label: "To'siq qalinligi d", unit: 'mm', min: 0.1, max: 50, step: 0.1, value: 3 },
      },
    },
    {
      code: '13.24',
      slug: 'yoruglik-bosimi',
      order: 24,
      titleUz: "Yorug'lik bosimi",
      titleEn: 'Radiation Pressure',
      difficulty: 'ORTA',
      summary: "Quyosh yelkanini yoying: yorug'lik zarralari unga urilib qaytadi va kemani yoqilg'isiz haydaydi. Ko'zgu qora matodan ikki marta kuchli itariladi.",
      keywords: ["yorug'lik bosimi", 'quyosh yelkani', 'foton impulsi', 'lebedev tajribasi', 'kosmik kema', 'radiation pressure'],
      theory: `Fotonning massasi yo'q, lekin **impulsi** bor. U sirtga tushganda impulsini beradi, ya'ni sirtni itaradi. Bu juda kichik kuch, lekin har sekundda milliard-milliard foton uriladi va **yorug'lik bosimi** yig'iladi.

Qora sirt fotonni yutadi va uning impulsini oladi. Ko'zgudan esa foton orqaga qaytadi: impuls ishorasini o'zgartiradi, shuning uchun ko'zguga **ikki marta** katta kuch ta'sir qiladi. Yer yonida bu bosim atigi 9 μPa: 1 m² ga chivin og'irligidan ham kam kuch.

1899-yilda Pyotr Lebedev nihoyatda nozik tajribada bu bosimni birinchi bo'lib o'lchadi. Kometa dumi doim Quyoshdan teskari tomonga qarashida ham yorug'lik bosimining hissasi bor.

### Hayotiy misol
Koinotda ishqalanish yo'q, shuning uchun kichik kuch ham oylab ta'sir etib, katta tezlik beradi. 2010-yilda Yaponiyaning IKAROS kemasi aynan shunday yelkanda Venera tomon uchdi.`,
      formulas: [
        { latex: 'p = \\frac{I}{c}(1 + \\rho)', label: "Yorug'lik bosimi" },
        { latex: 'p_f = \\frac{h}{\\lambda}', label: 'Foton impulsi' },
        { latex: 'F = p S', label: "Yelkanga ta'sir etuvchi kuch" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = \\frac{I}{c}(1 + \\rho)',
        paramA: { key: 'S', label: 'Yelkan yuzasi S', unit: 'm²', min: 100, max: 10000, step: 100, value: 1000 },
        paramB: { key: 'q', label: 'Qaytarish ulushi ρ', unit: '', min: 0, max: 1, step: 0.05, value: 0.9 },
      },
    },
    {
      code: '13.25',
      slug: 'izotoplar-mass-spektrometr',
      order: 25,
      titleUz: 'Izotoplar va mass-spektrometr',
      titleEn: 'Isotopes and the Mass Spectrometer',
      difficulty: 'ORTA',
      summary: "Bitta elementning atomlari har xil og'irlikda bo'lar ekan! Magnit maydon ularni yoylar bo'ylab ajratib, detektorga alohida-alohida tushiradi.",
      keywords: ['izotop', 'mass-spektrometr', 'uglerod', 'uran', 'neytron', 'atom massasi', 'magnit maydon', 'isotopes and the mass spectrometer'],
      theory: `Bir elementning hamma atomida protonlar soni bir xil, lekin **neytronlar soni** farq qilishi mumkin. Bunday atomlar **izotoplar** deyiladi. Kimyoviy jihatdan ular deyarli bir xil, massasi esa har xil.

Mass-spektrometrda atomlar ionlashtiriladi, kuchlanish bilan tezlashtiriladi va magnit maydonga kiritiladi. Lorens kuchi ularni aylana bo'ylab buradi. Og'ir ion **kattaroq radius** bilan aylanadi, shuning uchun izotoplar detektorning turli joyiga tushadi. Dog'ning yorqinligi izotop ulushini ko'rsatadi.

Tabiiy xlorning 76 % i xlor-35, 24 % i xlor-37. Davriy jadvaldagi 35,45 shu ikkisining o'rtachasidir.

### Hayotiy misol
Arxeologlar yog'och yoki suyakning yoshini uglerod-14 izotopi orqali aniqlaydi. Doping nazoratida, dori tekshirishda va atom stansiyasi uchun uran tayyorlashda ham izotoplarni ajratish kerak bo'ladi.`,
      formulas: [
        { latex: 'r = \\frac{1}{B} \\sqrt{\\frac{2 m U}{e}}', label: 'Ion trayektoriyasining radiusi' },
        { latex: 'e U = \\frac{m v^2}{2}', label: 'Ionning tezlashishi' },
        { latex: 'A = Z + N', label: 'Massa soni' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'r = \\frac{1}{B} \\sqrt{\\frac{2 m U}{e}}',
        paramA: { key: 'n', label: 'Element: 1 — uglerod, 2 — neon, 3 — xlor, 4 — uran', unit: '', min: 1, max: 4, step: 1, value: 2 },
        paramB: { key: 'U', label: 'Tezlatuvchi kuchlanish U', unit: 'kV', min: 0.5, max: 10, step: 0.1, value: 2 },
      },
    },
    {
      code: '13.26',
      slug: 'tort-fundamental-kuch',
      order: 26,
      titleUz: "To'rt fundamental kuch",
      titleEn: 'The Four Fundamental Forces',
      difficulty: 'ORTA',
      summary: "Ikki protonni bir-biriga yaqinlashtiring. Ular itarishadi, itarishadi... va 10⁻¹⁵ metrda birdan kuchli ta'sir ularni yelimdek yopishtiradi.",
      keywords: ['fundamental kuchlar', "kuchli ta'sir", "kuchsiz ta'sir", "elektromagnit ta'sir", 'gravitatsiya', 'yadro kuchi', 'the four fundamental forces'],
      theory: `Tabiatdagi hamma kuchlar — ishqalanish, taranglik, tortishish — aslida **to'rtta asosiy ta'sirning** ko'rinishlari. **Kuchli ta'sir** kvarklarni va yadroni ushlab turadi, lekin faqat 10⁻¹⁵ m atrofida ishlaydi.

**Elektromagnit ta'sir** zaryadlar orasida bo'ladi va cheksiz masofaga cho'ziladi. Kimyo, elektr, yorug'lik va hatto stulning sizni ushlab turishi — hammasi shu. **Kuchsiz ta'sir** 10⁻¹⁸ m da ishlaydi va beta yemirilishga sabab bo'ladi.

**Gravitatsiya** eng zaifi: ikki proton orasida u elektr kuchidan 10³⁶ marta kichik. Lekin u hech qachon itarmaydi va so'nmaydi, shuning uchun sayyora va galaktikalarni aynan u boshqaradi.

### Hayotiy misol
Kichkina muzlatgich magniti qog'oz qisqichni butun Yer sharining tortishiga qarshi ko'tarib turadi: elektromagnit kuch qanchalik kuchli ekanini shundan bilsa bo'ladi. Quyosh esa to'rttalasi birga ishlagani uchun porlaydi.`,
      formulas: [
        { latex: 'F = k \\frac{e^2}{r^2}', label: "Elektromagnit ta'sir" },
        { latex: 'F = G \\frac{m_1 m_2}{r^2}', label: 'Gravitatsiya' },
        { latex: 'r_0 = \\frac{\\hbar}{m c}', label: "Tashuvchi zarra massasi va ta'sir radiusi" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'F = k \\frac{e^2}{r^2}',
        paramA: { key: 'x', label: 'Masofa 10^x m', unit: '', min: -18, max: -9, step: 0.05, value: -10 },
        paramB: { key: 'n', label: 'Juftlik: 1 — p–p, 2 — p–n, 3 — e–e, 4 — e–p', unit: '', min: 1, max: 4, step: 1, value: 1 },
      },
    },
    {
      code: '13.27',
      slug: 'zarra-va-antizarra',
      order: 27,
      titleUz: 'Zarra va antizarra. Annigilyatsiya',
      titleEn: 'Particle and Antiparticle: Annihilation',
      difficulty: 'ORTA',
      summary: "Elektron va pozitronni uchrashtiring: ikkalasi ham yo'q bo'lib, o'rnida ikki foton uchib chiqadi. Butun massa energiyaga aylanadi.",
      keywords: ['antizarra', 'pozitron', 'annigilyatsiya', 'antimodda', 'foton', 'pet tomografiya', 'dirak', 'particle and antiparticle: annihilation'],
      theory: `Har bir zarraning «ko'zgudagi aksi» — **antizarrasi** bor. Massasi aynan bir xil, zaryadi esa teskari: elektronniki pozitron, protonniki antiproton. Ularni Pol Dirak 1928-yilda formuladan bashorat qildi, 1932-yilda esa Karl Anderson pozitronni kosmik nurlarda topdi.

Zarra antizarrasi bilan uchrashsa, ikkalasi **annigilyatsiya** qiladi: butun massasi energiyaga aylanadi. Impuls saqlanishi uchun kamida ikkita foton teskari tomonga uchadi. Tinch elektron juftida har bir foton 0,511 MeV oladi.

Teskarisi ham bo'ladi: yetarli energiyali foton yadro yonida zarra-antizarra juftini **tug'diradi**.

### Hayotiy misol
Shifoxonadagi PET tomografiya shu asosda ishlaydi: bemorga pozitron chiqaruvchi modda yuboriladi, apparat esa qarama-qarshi uchgan ikki fotonni tutib, o'simta joyini aniqlaydi. 1 mg antimodda bir xonadonni bir necha yil energiya bilan ta'minlardi, lekin uni yaratish hozircha nihoyatda qimmat.`,
      formulas: [
        { latex: 'e^- + e^+ \\to 2 \\gamma', label: 'Annigilyatsiya' },
        { latex: 'E = 2 m c^2', label: 'Ajralgan energiya' },
        { latex: '\\lambda = \\frac{h}{m c}', label: "Tinch juftlik fotonlarining to'lqini" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'e^- + e^+ \\to 2 \\gamma',
        paramA: { key: 'n', label: 'Juftlik: 1 — elektron, 2 — muon, 3 — proton', unit: '', min: 1, max: 3, step: 1, value: 1 },
        paramB: { key: 'k', label: 'Kinetik energiya / mc²', unit: '', min: 0, max: 3, step: 0.05, value: 0 },
      },
    },
    {
      code: '13.28',
      slug: 'kvarklar',
      order: 28,
      titleUz: 'Kvarklar',
      titleEn: 'Quarks',
      difficulty: 'ORTA',
      summary: "Uchta kvark tanlang va zarra yig'ing: u, u, d — proton, u, d, d — neytron. Ularni ajratib olishga urinib ko'ring: yangi juftlik tug'iladi!",
      keywords: ['kvark', 'proton', 'neytron', 'barion', 'glyuon', 'rang zaryadi', 'konfaynment', 'gell-man', 'quarks'],
      theory: `Proton va neytron bo'linmas zarra emas: ularning har biri uchta **kvarkdan** iborat. Kvarklarning zaryadi kasr: u kvarkniki +2/3, d kvarkniki −1/3. Shuning uchun uud yig'indisi +1 (proton), udd esa 0 (neytron).

Kvarklar uch xil **rang zaryadiga** ega. Bu oddiy rang emas, shunchaki nom. Glyuon almashib, ular rangini uzluksiz o'zgartiradi, lekin zarra doim «oq» bo'lib qoladi: qizil, yashil va ko'k birga.

Kvarkni ajratib olish mumkin emas. Uzoqlashtirgan sari glyuon tori rezinadek tortiladi, energiya yetganda esa u uziladi va uchlarida **yangi kvark va antikvark** paydo bo'ladi. Bu **konfaynment**.

### Hayotiy misol
Kvarklarning o'z massasi proton massasining atigi 1 % i. Demak, tarozida ko'radigan vazningizning 99 foizi — kvarklarni bog'lab turgan kuchli ta'sirning energiyasi!`,
      formulas: [
        { latex: 'p = u u d', label: 'Proton tarkibi' },
        { latex: 'n = u d d', label: 'Neytron tarkibi' },
        { latex: 'q_u = +\\frac{2}{3} e, q_d = -\\frac{1}{3} e', label: 'Kvarklar zaryadi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = u u d',
        paramA: { key: 'q1', label: 'Birinchi kvark: 1 — u, 2 — d, 3 — s, 4 — c', unit: '', min: 1, max: 4, step: 1, value: 1 },
        paramB: { key: 'q2', label: 'Ikkinchi kvark: 1 — u, 2 — d, 3 — s, 4 — c', unit: '', min: 1, max: 4, step: 1, value: 1 },
      },
    },
    {
      code: '13.29',
      slug: 'leptonlar',
      order: 29,
      titleUz: 'Leptonlar',
      titleEn: 'Leptons',
      difficulty: 'ORTA',
      summary: "15 kilometr balandda muon tug'ildi. Umri ikki mikrosekund, yergacha yetib bora oladimi? Tezligini oshirib ko'ring.",
      keywords: ['lepton', 'elektron', 'muon', 'taon', 'neytrino', 'kosmik nurlar', 'zarra umri', 'leptons'],
      theory: `**Leptonlar** — kuchli ta'sirni «sezmaydigan» yengil zarralar. Ular oltita: elektron, muon, taon va har birining o'z **neytrinosi**. Hozirgacha ularning ichida hech qanday tuzilma topilmagan.

Muon elektronning og'ir «akasi»: massasi 207 marta katta. Taon esa protondan ham og'ir. Og'ir leptonlar yashay olmaydi: muon 2,2 μs da, taon 0,3 ps da yemirilib, elektron va neytrinolarga aylanadi. Elektron esa eng yengili, shuning uchun u **barqaror**.

Kosmik nurlar atmosferaning yuqorisida muon hosil qiladi. Umri davomida u atigi 660 m uchishi kerak edi, lekin yergacha 15 km ni bosib o'tadi: tez uchgani uchun uning **vaqti sekinlashadi**.

### Hayotiy misol
Hozir ham kaftingizdan har sekundda bittacha muon o'tib ketyapti, neytrinolar esa milliardlab. Muonlar bilan Misrdagi Xeops ehromini «rentgen» qilib, ichidan yashirin bo'shliq topishgan.`,
      formulas: [
        { latex: '\\mu^- \\to e^- + \\nu + \\bar{\\nu}', label: 'Muon yemirilishi' },
        { latex: 's = \\gamma v \\tau_0', label: "Yemirilguncha yo'l" },
        { latex: '\\gamma = \\frac{E}{m c^2}', label: "Lorens ko'paytuvchisi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\mu^- \\to e^- + \\nu + \\bar{\\nu}',
        paramA: { key: 'n', label: 'Lepton: 1 — elektron, 2 — muon, 3 — taon', unit: '', min: 1, max: 3, step: 1, value: 2 },
        paramB: { key: 'g', label: "Lorens ko'paytuvchisi γ", unit: '', min: 1.05, max: 50, step: 0.05, value: 10 },
      },
    },
    {
      code: '13.30',
      slug: 'standart-model',
      order: 30,
      titleUz: 'Standart model',
      titleEn: 'The Standard Model',
      difficulty: 'ORTA',
      summary: "Butun olam 17 ta «g'ishtcha»dan yig'ilgan. Tezlatgich energiyasini oshiring va yangi zarralar birin-ketin yonishini ko'ring.",
      keywords: ['standart model', 'elementar zarralar', 'kvark', 'lepton', 'bozon', 'xiggs bozoni', 'katta adron kollayderi', 'the standard model'],
      theory: `**Standart model** — bizga ma'lum hamma elementar zarralarning «davriy jadvali». Unda 12 ta modda zarrasi bor: olti kvark va olti lepton. Ular uch **avlodga** bo'linadi: har keyingi avlod avvalgisining og'irroq nusxasi.

Atrofimizdagi hamma narsa faqat birinchi avloddan yasalgan: u va d kvarklar hamda elektron. Kuchlarni esa **bozonlar** tashiydi: foton — elektromagnit, glyuon — kuchli, W va Z — kuchsiz ta'sirni.

Og'ir zarrani tug'dirish uchun E = mc² bo'yicha katta energiya kerak. Shuning uchun tobora kuchliroq tezlatgichlar quriladi. 2012-yilda Katta adron kollayderida zarralarga massa beruvchi maydonning izi — **Xiggs bozoni** topildi va jadval to'ldi.

### Hayotiy misol
Modelga gravitatsiya hali sig'magan, qorong'i modda ham izohsiz. Aytgancha, internet sahifalari (WWW) ham aynan shu zarrachilar markazida, CERN da ixtiro qilingan.`,
      formulas: [
        { latex: 'E \\ge 2 m c^2', label: "Juft tug'ilish sharti" },
        { latex: '6 + 6 + 4 + 1 = 17', label: 'Kvark, lepton, bozon va Xiggs' },
        { latex: 'm_H \\approx 125', label: 'Xiggs bozoni massasi, GeV' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'E \\ge 2 m c^2',
        paramA: { key: 'n', label: 'Zarra raqami', unit: '', min: 1, max: 17, step: 1, value: 1 },
        paramB: { key: 'x', label: 'Tezlatgich energiyasi 10^x MeV', unit: '', min: -1, max: 7, step: 0.1, value: 2 },
      },
    },
    {
      code: '13.31',
      slug: 'siljish-qoidalari',
      order: 31,
      titleUz: 'Siljish qoidalari',
      titleEn: 'Displacement Rules',
      difficulty: 'ORTA',
      summary: "Uran yadrosidan alfa va beta zarralarni birma-bir chiqaring. Har safar u boshqa elementga aylanadi, oxiri esa barqaror qo'rg'oshin.",
      keywords: ['siljish qoidasi', 'alfa yemirilish', 'beta yemirilish', 'radioaktiv qator', 'uran', "qo'rg'oshin", 'soddi', 'displacement rules'],
      theory: `Radioaktiv yadro zarra chiqarganda boshqa elementga aylanadi. Natijani oldindan aytish oson: **massa soni** va **zaryad** saqlanadi. Bu qoidalarni 1913-yilda Soddi va Fayans topgan.

**Alfa yemirilishda** geliy yadrosi uchib chiqadi: massa soni 4 ga, tartib raqami 2 ga kamayadi. Element davriy jadvalda **ikki katak chapga** siljiydi.

**Beta yemirilishda** yadrodagi neytron protonga aylanadi va elektron chiqadi: massa soni o'zgarmaydi, tartib raqami 1 ga ortadi. Element **bir katak o'ngga** siljiydi. Shunday zanjir bo'ylab uran-238 sakkiz alfa va olti beta yemirilishdan keyin barqaror qo'rg'oshin-206 ga aylanadi.

### Hayotiy misol
Tog' jinsidagi uran va qo'rg'oshin nisbatini o'lchab, Yerning yoshini topishgan: 4,5 milliard yil. Yerto'lada to'planadigan radon gazi ham shu zanjirning bir bo'g'ini, shuning uchun yerto'lani shamollatib turish kerak.`,
      formulas: [
        { latex: '^{A}_{Z}X \\to ^{A-4}_{Z-2}Y + ^{4}_{2}He', label: 'Alfa yemirilish' },
        { latex: '^{A}_{Z}X \\to ^{A}_{Z+1}Y + e^-', label: 'Beta yemirilish' },
        { latex: 'A = A_0 - 4 n_{\\alpha}', label: 'Massa soni' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '^{A}_{Z}X \\to ^{A-4}_{Z-2}Y + ^{4}_{2}He',
        paramA: { key: 'a', label: 'Alfa yemirilishlar soni', unit: '', min: 0, max: 8, step: 1, value: 1 },
        paramB: { key: 'b', label: 'Beta yemirilishlar soni', unit: '', min: 0, max: 6, step: 1, value: 0 },
      },
    },
  ],
};
