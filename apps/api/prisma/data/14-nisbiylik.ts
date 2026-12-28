import type { SectionSeed } from './types';

const ACCENT = '#C026D3';

export const nisbiylik: SectionSeed = {
  code: '14',
  slug: 'nisbiylik-va-kosmologiya',
  order: 14,
  titleUz: 'Nisbiylik va kosmologiya',
  titleEn: 'Relativity and cosmology',
  description:
    "Vaqt sekinlashishi, uzunlik qisqarishi, massa va energiya, qora tuynuklar, koinot kengayishi.",
  icon: 'rocket',
  color: ACCENT,
  topics: [
    {
      code: '14.1',
      slug: 'vaqt-sekinlashishi',
      order: 1,
      titleUz: 'Vaqt sekinlashishi',
      titleEn: 'Time dilation',
      difficulty: 'QIYIN',
      summary: "Harakatlanayotgan soat sekinroq yuradi: yorug'lik soati bilan tushuntirish.",
      keywords: ['maxsus nisbiylik', 'Lorens koeffitsiyenti', "yorug'lik soati", 'egizaklar', 'time dilation'],
      theory: `Maxsus nisbiylik nazariyasi bitta hayratli faktga tayanadi: yorug'lik tezligi barcha inersial kuzatuvchilar uchun bir xil. Bundan vaqt hamma uchun bir xil o'tmasligi kelib chiqadi.

Ikki ko'zgu orasida foton yuradigan **yorug'lik soatini** tasavvur qiling. Soat bilan birga harakatlanayotgan odam fotonning tik yuqoriga va pastga yurishini ko'radi. Chetdan qaragan kuzatuvchi uchun esa foton qiya, ya'ni **uzunroq** yo'l bosadi. Yorug'lik tezligi bir xil bo'lgani uchun u bir «chiq» ga ko'proq vaqt sarflaydi. Demak, harakatdagi soat sekin yuradi.

Bu soatning buzilishi emas: undagi barcha jarayonlar, jumladan yurak urishi ham bir xil sekinlashadi. Effekt o'zaro: ikkinchi kuzatuvchi ham birinchisining soatini sekin deb topadi.

### Hayotiy misol
GPS yo'ldoshlarining soatlari tezlik tufayli sutkasiga 7 mikrosekund ortda qoladi, kuchsizroq gravitatsiya tufayli esa 45 mikrosekund oldinga ketadi. Tuzatma kiritilmasa, xato bir sutkada 10 kilometrdan oshardi.`,
      formulas: [
        { latex: 't = \\frac{t_0}{\\sqrt{1 - v^2/c^2}}', label: 'Vaqt sekinlashishi' },
        { latex: '\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}', label: 'Lorens koeffitsiyenti' },
        { latex: '(ct)^2 = (ct_0)^2 + (vt)^2', label: "Yorug'lik soatidagi uchburchak" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 't = \\frac{t_0}{\\sqrt{1 - v^2/c^2}}',
        paramA: { key: 'b', label: 'Tezlik v/c', unit: 'c', min: 0, max: 0.99, step: 0.01, value: 0.8 },
        paramB: { key: 't0', label: 'Kemadagi vaqt t0', unit: 'yil', min: 1, max: 20, step: 0.5, value: 5 },
      },
    },
    {
      code: '14.2',
      slug: 'uzunlik-qisqarishi',
      order: 2,
      titleUz: 'Uzunlik qisqarishi',
      titleEn: 'Length contraction',
      difficulty: 'QIYIN',
      summary: "Harakatlanayotgan jismning uzunligi harakat yo'nalishida qisqaradi.",
      keywords: ['uzunlik qisqarishi', 'Lorens', 'xususiy uzunlik', 'relyativistik', 'length contraction'],
      theory: `Yorug'lik tezligiga yaqin uchayotgan raketaning uzunligini yerdagi kuzatuvchi o'lchasa, u tinch turgandagidan kaltaroq chiqadi. Jism o'zi bilan birga harakatlanayotgan sistemada o'lchangan eng katta uzunlik **xususiy uzunlik** deyiladi.

Qisqarish faqat **harakat yo'nalishida** bo'ladi. Raketaning balandligi va eni o'zgarmaydi.

Raketadagi odam hech qanday siqilishni sezmaydi: uning uchun raketa tinch turibdi, aksincha, tashqi dunyo qisqargan. Ziddiyat yo'q, chunki uzunlikni o'lchash uchun ikki uchning o'rnini **bir vaqtda** belgilash kerak, bir vaqtlilik esa turli kuzatuvchilar uchun har xil.

Kundalik tezliklarda effekt juda kichik: reaktiv samolyot atom o'lchamidan ham kamroq qisqaradi.

### Hayotiy misol
Kosmik nurlar havoning yuqori qatlamida hosil qilgan myuonlar 2 mikrosekundcha yashaydi va oddiy hisobda atigi 600–700 metr uchishi kerak. Ammo ularning ko'pi yergacha yetib keladi: myuon uchun atmosfera qalinligi o'nlab marta qisqargan.`,
      formulas: [
        { latex: 'l = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}', label: 'Uzunlik qisqarishi' },
        { latex: 'l = \\frac{l_0}{\\gamma}', label: 'Lorens koeffitsiyenti orqali' },
        { latex: 'h = h_0', label: "Ko'ndalang o'lcham o'zgarmaydi" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'l = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}',
        paramA: { key: 'b', label: 'Tezlik v/c', unit: 'c', min: 0, max: 0.99, step: 0.01, value: 0.8 },
        paramB: { key: 'L0', label: 'Xususiy uzunlik l0', unit: 'm', min: 1, max: 200, step: 1, value: 100 },
      },
    },
    {
      code: '14.3',
      slug: 'massa-va-energiya-boglanishi',
      order: 3,
      titleUz: "Massa va energiya bog'lanishi",
      titleEn: 'Mass–energy equivalence',
      difficulty: 'ORTA',
      summary: 'E = mc²: tinch turgan jismda ham ulkan energiya bor.',
      keywords: ['tinchlikdagi energiya', 'Eynshteyn', 'E=mc2', 'massa defekti', 'mass-energy'],
      theory: `Eynshteyn 1905-yilda massa va energiya bir narsaning ikki ko'rinishi ekanini ko'rsatdi. Tinch turgan jismning ham energiyasi bor — bu **tinchlikdagi energiya**. Yorug'lik tezligining kvadrati juda katta son bo'lgani uchun bir gramm moddaga 90 trillion joul to'g'ri keladi.

Jism harakatlanganda uning to'liq energiyasi ortadi, farq esa kinetik energiyadir. Kichik tezliklarda u maktabdagi formulaga aynan mos keladi. Tezlik yorug'likka yaqinlashganda esa energiya **cheksiz** o'sadi. Shuning uchun massaga ega jismni yorug'lik tezligigacha tezlatib bo'lmaydi: bunga cheksiz energiya kerak.

Amalda moddaning butun massasini energiyaga aylantirish juda qiyin. Yadro bo'linishida massaning 0,1 foizi, sintezda 0,4–0,7 foizi, faqat antimodda bilan uchrashganda 100 foizi energiyaga aylanadi.

### Hayotiy misol
Quyosh har sekundda 4 million tonna massasini nurga aylantiradi. Atom elektr stansiyasi yil davomida ishlatadigan energiya atigi bir kilogrammcha massaga to'g'ri keladi.`,
      formulas: [
        { latex: 'E_0 = m c^2', label: 'Tinchlikdagi energiya' },
        { latex: 'E = \\frac{m c^2}{\\sqrt{1 - v^2/c^2}}', label: "To'liq energiya" },
        { latex: 'E_k = (\\gamma - 1) m c^2', label: 'Kinetik energiya' },
        { latex: 'E^2 = (pc)^2 + (mc^2)^2', label: "Energiya va impuls bog'lanishi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'E_0 = m c^2',
        paramA: { key: 'm', label: 'Massa m', unit: 'g', min: 0.1, max: 10, step: 0.1, value: 1 },
        paramB: { key: 'b', label: 'Tezlik v/c', unit: 'c', min: 0, max: 0.99, step: 0.01, value: 0.6 },
      },
    },
    {
      code: '14.4',
      slug: 'qora-tuynuk',
      order: 4,
      titleUz: 'Qora tuynuk',
      titleEn: 'Black hole',
      difficulty: 'QIYIN',
      summary: "Tortishishi shunchalik kuchliki, hodisalar gorizontidan yorug'lik ham chiqa olmaydi.",
      keywords: ['qora tuynuk', 'Shvarsshild radiusi', 'hodisalar gorizonti', 'akkretsiya diski', 'black hole'],
      theory: `Jism yetarlicha kichik hajmga siqilsa, undan chiqib ketish uchun kerakli tezlik yorug'lik tezligidan oshib ketadi. Bunday jism **qora tuynuk** deyiladi. Uning chegarasi — hodisalar gorizonti. Uning radiusini Karl Shvarsshild 1916-yilda hisoblagan. Radius massaga to'g'ri proporsional: Quyosh uchun 3 km, Yer uchun atigi 9 millimetr.

Gorizontga yaqin joyda **vaqt sekinlashadi**. Uzoqdan qaragan kuzatuvchi tushayotgan soatning tobora sekin yurishini, nuri qizarib xiralashishini ko'radi.

Qora tuynukning o'zi ko'rinmaydi, lekin atrofidagi gaz aylanib, millionlab darajagacha qiziydi va porlaydi: bu akkretsiya diski. Kuchli tortishish yorug'likni egadi, shuning uchun diskning orqa qismi ham tuynuk ustida yoy bo'lib ko'rinadi.

### Hayotiy misol
Galaktikamiz markazida massasi 4 million Quyoshga teng qora tuynuk bor. 2019-yilda M87 galaktikasidagi qora tuynuk soyasining birinchi surati e'lon qilingan.`,
      formulas: [
        { latex: 'r_s = \\frac{2 G M}{c^2}', label: 'Shvarsshild radiusi' },
        { latex: '\\frac{\\Delta\\tau}{\\Delta t} = \\sqrt{1 - \\frac{r_s}{r}}', label: 'Vaqtning gravitatsion sekinlashishi' },
        { latex: 'r_{min} = 3 r_s', label: 'Eng yaqin barqaror doiraviy orbita' },
        { latex: 'r_f = 1{,}5 r_s', label: 'Foton sferasi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'r_s = \\frac{2 G M}{c^2}',
        paramA: { key: 'M', label: 'Massa M', unit: 'M☉', min: 1, max: 100, step: 1, value: 10 },
        paramB: { key: 'x', label: 'Soatgacha masofa r/rs', unit: '', min: 1.05, max: 20, step: 0.05, value: 4 },
      },
    },
    {
      code: '14.5',
      slug: 'koinot-kengayishi',
      order: 5,
      titleUz: 'Koinot kengayishi',
      titleEn: 'Expansion of the universe',
      difficulty: 'ORTA',
      summary: "Galaktika qancha uzoq bo'lsa, shuncha tez uzoqlashadi: Habbl qonuni.",
      keywords: ['Habbl qonuni', 'qizilga siljish', 'Katta portlash', 'galaktika', 'Hubble'],
      theory: `Edvin Habbl 1929-yilda uzoq galaktikalarning nuri qizil tomonga siljiganini va siljish masofaga proporsional ekanini topdi. Ikki marta uzoqdagi galaktika ikki marta tez uzoqlashadi.

Bu biz koinot markazida turganimizni bildirmaydi. Galaktikalar bo'shliqda har tomonga uchayotgani yo'q, balki ular orasidagi **fazoning o'zi** kengaymoqda. Xamir ko'tarilganda undagi mayizlar bir-biridan uzoqlashgani kabi, istalgan galaktikadan qaralsa ham manzara bir xil bo'ladi.

Kengayishni orqaga qaytarsak, taxminan 13,8 milliard yil oldin hamma narsa nihoyatda zich va issiq bo'lgan: bu **Katta portlash**. Habbl doimiysiga teskari son koinot yoshini taxminan baholaydi.

Tortishish bog'lab turgan narsalar — atomlar, Quyosh sistemasi, galaktikalar kengaymaydi.

### Hayotiy misol
Eski analog televizordagi shovqinning bir foizcha qismi Katta portlashdan qolgan relikt nurlanishdir. U 1965-yilda kashf etilgan va hozirgi temperaturasi 2,7 K.`,
      formulas: [
        { latex: 'v = H_0 d', label: 'Habbl qonuni' },
        { latex: 't \\approx \\frac{1}{H_0}', label: 'Koinot yoshini baholash' },
        { latex: 'z = \\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}', label: 'Qizilga siljish (kichik v uchun)' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'v = H_0 d',
        paramA: { key: 'd', label: 'Galaktikagacha masofa d', unit: 'Mpk', min: 1, max: 1000, step: 1, value: 100 },
        paramB: { key: 'H', label: 'Habbl doimiysi H0', unit: 'km/s/Mpk', min: 50, max: 100, step: 1, value: 70 },
      },
    },
  ],
};
