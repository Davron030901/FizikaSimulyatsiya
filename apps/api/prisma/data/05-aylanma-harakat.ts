import type { SectionSeed } from './types';

const ACCENT = '#06B6D4';

export const aylanmaHarakat: SectionSeed = {
  code: '5',
  slug: 'aylanma-harakat',
  order: 5,
  titleUz: 'Aylanma harakat',
  titleEn: 'Rotational motion',
  description:
    "Markazga intiluvchi kuch, inersiya momenti, aylanma energiya va impuls momenti saqlanishi.",
  icon: 'refresh-cw',
  color: ACCENT,
  topics: [
    {
      code: '5.1',
      slug: 'markazga-intiluvchi-kuch',
      order: 1,
      titleUz: 'Markazga intiluvchi kuch',
      titleEn: 'Centripetal force',
      difficulty: 'ORTA',
      summary: "Aylana bo'ylab harakatni saqlab turuvchi, markazga yo'nalgan kuch.",
      keywords: ['markazga intiluvchi', 'centripetal', 'aylana', 'burilish', 'ip taranglik'],
      theory: `Jism aylana bo'ylab harakatlanishi uchun unga markazga yo'nalgan kuch ta'sir qilishi shart. Bu kuch tezlik modulini o'zgartirmaydi, faqat uning yo'nalishini uzluksiz burib turadi.

Markazga intiluvchi kuch alohida tabiatga ega kuch emas — u har doim mavjud kuchlardan biri yoki ularning natijasi bo'ladi. Ipga bog'langan sharda bu ipning taranglik kuchi, burilishdagi avtomobilda ishqalanish kuchi, sun'iy yo'ldoshda esa tortishish kuchi.

Kuch tezlik kvadratiga proporsional: tezlik ikki barobar ortsa, kerakli kuch to'rt barobar ortadi. Radius kattalashsa esa kuch kamayadi. Aynan shu sabab keskin burilishlarni sekin bosib o'tish kerak.

Kerakli kuch yetishmasa, jism aylana bo'ylab qola olmaydi va urinma bo'ylab uchib chiqadi.

### Hayotiy misol
Muzli yo'lda burilishda ishqalanish yetishmasa avtomobil to'g'riga sirg'alib ketadi — bu markazga intiluvchi kuchning yetishmasligi.`,
      formulas: [
        { latex: 'F_c = \\frac{m v^2}{r}', label: 'Markazga intiluvchi kuch' },
        { latex: 'F_c = m \\omega^2 r', label: 'Burchak tezligi orqali' },
        { latex: 'a_c = \\frac{v^2}{r}', label: 'Markazga intiluvchi tezlanish' },
        { latex: 'v = \\sqrt{\\mu g r}', label: 'Burilishdagi maksimal tezlik' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'F_c = \\frac{m v^2}{r}',
        paramA: { key: 'v', label: 'Tezlik v', unit: 'm/s', min: 1, max: 30, step: 0.5, value: 10 },
        paramB: { key: 'r', label: 'Radius r', unit: 'm', min: 0.5, max: 50, step: 0.5, value: 5 },
      },
    },
    {
      code: '5.2',
      slug: 'markazdan-qochuvchi-kuch',
      order: 2,
      titleUz: 'Markazdan qochuvchi kuch',
      titleEn: 'Centrifugal force',
      difficulty: 'ORTA',
      summary: "Aylanuvchi sanoq sistemasida paydo bo'ladigan soxta (inersiya) kuchi.",
      keywords: ['markazdan qochuvchi', 'centrifugal', 'soxta kuch', 'noinertial sistema'],
      theory: `Markazdan qochuvchi kuch faqat aylanuvchi sanoq sistemasida kuzatiladi va soxta yoki inersiya kuchi deb ataladi. Uni hosil qiluvchi biror jism yo'q, shuning uchun unga aks ta'sir kuchi ham mavjud emas.

Tashqi kuzatuvchi uchun manzara boshqacha: u faqat markazga intiluvchi kuchni ko'radi va yo'lovchining tanasi inersiya tufayli to'g'ri chiziq bo'ylab harakatlanishga urinayotganini tushuntiradi. Ikkala tavsif ham to'g'ri, shunchaki turli sanoq sistemalarida.

Bu kuch kattaligi bo'yicha markazga intiluvchi kuchga teng, lekin markazdan tashqariga yo'nalgan.

Yer aylanishi tufayli yuzaga keladigan Koriolis effekti ham xuddi shunday soxta kuch bo'lib, siklonlarning aylanish yo'nalishini belgilaydi.

### Hayotiy misol
Markazdan qochuvchi kuch tibbiyot laboratoriyalarida qon tarkibini ajratuvchi sentrifugalarda va kir yuvish mashinasining suv siqish rejimida ishlatiladi.`,
      formulas: [
        { latex: 'F_{cf} = m \\omega^2 r', label: 'Markazdan qochuvchi kuch' },
        { latex: 'F_{cf} = \\frac{m v^2}{r}', label: 'Tezlik orqali' },
        { latex: '\\vec{F}_{cf} = -\\vec{F}_c', label: 'Markazga intiluvchi bilan' },
        { latex: 'F_{Cor} = 2 m v \\omega', label: 'Koriolis kuchi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'F_{cf} = m \\omega^2 r',
        paramA: {
          key: 'omega',
          label: 'Burchak tezligi ω',
          unit: 'rad/s',
          min: 0,
          max: 30,
          step: 0.5,
          value: 8,
        },
        paramB: { key: 'r', label: 'Radius r', unit: 'm', min: 0.05, max: 3, step: 0.05, value: 0.3 },
      },
    },
    {
      code: '5.3',
      slug: 'inersiya-momenti',
      order: 3,
      titleUz: 'Inersiya momenti',
      titleEn: 'Moment of inertia',
      difficulty: 'QIYIN',
      summary: "Aylanma harakatdagi inersiya o'lchovi va massa taqsimotiga bog'liqligi.",
      keywords: ['inersiya momenti', 'moment of inertia', 'massa taqsimoti', 'Shteyner teoremasi'],
      theory: `Inersiya momenti aylanma harakatda massaning o'ynagan rolini bajaradi: u jismning aylanish holatini o'zgartirishga qarshiligini ko'rsatadi. Lekin oddiy massadan farqli o'laroq, u massaning aylanish o'qiga nisbatan qanday taqsimlanganiga ham bog'liq.

Har bir zarrachaning hissasi uning massasi va o'qgacha bo'lgan masofa kvadratining ko'paytmasiga teng. Masofa kvadratga ko'tarilgani uchun o'qdan uzoqdagi massa juda katta ta'sir ko'rsatadi.

Shu sababli bir xil massali disk va halqa turlicha inersiya momentiga ega: halqada butun massa chetda joylashgani uchun uning momenti ikki barobar katta.

Shteyner teoremasi o'q massa markazidan siljiganda inersiya momentini hisoblash imkonini beradi.

### Hayotiy misol
Bir xil massali to'liq va ichi bo'sh silindr qiyalikdan pastga dumalatilsa, to'liq silindr har doim oldinroq yetib keladi.`,
      formulas: [
        { latex: 'I = \\sum m_i r_i^2', label: 'Nuqtaviy massalar uchun' },
        { latex: 'I = \\frac{m R^2}{2}', label: 'Bir jinsli disk' },
        { latex: 'I = m R^2', label: 'Yupqa halqa' },
        { latex: 'I = I_c + m d^2', label: 'Shteyner teoremasi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'I = \\sum m_i r_i^2',
        paramA: { key: 'm', label: 'Massa m', unit: 'kg', min: 0.5, max: 50, step: 0.5, value: 5 },
        paramB: { key: 'r', label: 'Radius r', unit: 'm', min: 0.1, max: 3, step: 0.05, value: 0.5 },
      },
    },
    {
      code: '5.4',
      slug: 'aylanma-kinetik-energiya',
      order: 4,
      titleUz: 'Aylanma kinetik energiya',
      titleEn: 'Rotational kinetic energy',
      difficulty: 'ORTA',
      summary: "Aylanayotgan jismning energiyasi va dumalash harakatidagi to'liq energiya.",
      keywords: ['aylanma energiya', 'dumalash', 'flywheel', 'rotational energy'],
      theory: `Aylanayotgan jism harakat energiyasiga ega bo'ladi, garchi uning massa markazi joyidan qimirlamasa ham. Bu energiya inersiya momenti va burchak tezligi kvadrati orqali ifodalanadi va to'g'ri chiziqli harakat formulasi bilan to'liq o'xshash tuzilishga ega.

Jism ham siljib, ham aylanayotgan bo'lsa — masalan, dumalayotgan sharda — to'liq kinetik energiya ikki qismdan iborat bo'ladi: massa markazining ilgarilanma harakat energiyasi va massa markazi atrofidagi aylanish energiyasi.

Aynan shu sabab qiyalikdan dumalab tushayotgan jismlar sirg'anib tushayotganlarga qaraganda sekinroq harakatlanadi: potensial energiyaning bir qismi aylanishga sarflanadi.

Inersiya momenti kichik bo'lgan jismlar tezroq dumalaydi.

### Hayotiy misol
Zamonaviy energiya saqlagichlarda katta massali maxovik juda tez aylantiriladi va shu tarzda energiya to'planadi.`,
      formulas: [
        { latex: 'E_k = \\frac{I \\omega^2}{2}', label: 'Aylanma energiya' },
        {
          latex: 'E = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}',
          label: "To'liq energiya (dumalash)",
        },
        { latex: 'v = \\omega R', label: 'Sirg\u2018anmasdan dumalash sharti' },
        { latex: 'E_k = \\frac{L^2}{2 I}', label: 'Impuls momenti orqali' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'E_k = \\frac{I \\omega^2}{2}',
        paramA: {
          key: 'I',
          label: 'Inersiya momenti I',
          unit: 'kg·m²',
          min: 0.1,
          max: 20,
          step: 0.1,
          value: 2,
        },
        paramB: {
          key: 'omega',
          label: 'Burchak tezligi ω',
          unit: 'rad/s',
          min: 0,
          max: 50,
          step: 0.5,
          value: 10,
        },
      },
    },
    {
      code: '5.5',
      slug: 'impuls-momenti',
      order: 5,
      titleUz: 'Impuls momenti',
      titleEn: 'Angular momentum',
      difficulty: 'QIYIN',
      summary: "Aylanma harakatning impulsi va uning vektor yo'nalishi.",
      keywords: ['impuls momenti', 'angular momentum', "o'ng qo'l qoidasi", 'vektor ko\u2018paytma'],
      theory: `Impuls momenti aylanma harakat uchun impulsning analogi hisoblanadi. Qattiq jism uchun u inersiya momenti va burchak tezligining ko'paytmasiga teng.

Nuqtaviy massa uchun impuls momenti radius-vektor va impulsning vektor ko'paytmasi sifatida aniqlanadi. Bu shuni anglatadiki, to'g'ri chiziq bo'ylab harakatlanayotgan jism ham tanlangan nuqtaga nisbatan nolga teng bo'lmagan impuls momentiga ega bo'lishi mumkin.

Impuls momenti vektor kattalik bo'lib, uning yo'nalishi o'ng qo'l qoidasi bilan aniqlanadi: barmoqlar aylanish yo'nalishi bo'ylab bukilsa, bosh barmoq vektor yo'nalishini ko'rsatadi. Bu vektor aylanish o'qi bo'ylab yotadi.

Tashqi kuch momenti impuls momentini o'zgartiradi — bu Nyutonning ikkinchi qonunining aylanma analogidir.

### Hayotiy misol
Velosipedning aylanayotgan g'ildiraklari impuls momentiga ega va aynan shu narsa velosipedni tik holatda ushlab turishga yordam beradi.`,
      formulas: [
        { latex: '\\vec{L} = I \\vec{\\omega}', label: 'Qattiq jism uchun' },
        { latex: '\\vec{L} = \\vec{r} \\times \\vec{p}', label: 'Nuqtaviy massa uchun' },
        { latex: 'L = m v r \\sin\\theta', label: 'Skalyar ko\u2018rinish' },
        { latex: '\\vec{M} = \\frac{d\\vec{L}}{dt}', label: 'Kuch momenti bilan' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\vec{L} = I \\vec{\\omega}',
        paramA: {
          key: 'I',
          label: 'Inersiya momenti I',
          unit: 'kg·m²',
          min: 0.1,
          max: 20,
          step: 0.1,
          value: 3,
        },
        paramB: {
          key: 'omega',
          label: 'Burchak tezligi ω',
          unit: 'rad/s',
          min: 0,
          max: 40,
          step: 0.5,
          value: 6,
        },
      },
    },
    {
      code: '5.6',
      slug: 'impuls-momenti-saqlanishi',
      order: 6,
      titleUz: 'Impuls momenti saqlanishi',
      titleEn: 'Conservation of angular momentum',
      difficulty: 'ORTA',
      summary: "Tashqi moment bo'lmaganda impuls momentining o'zgarmasligi.",
      keywords: ['saqlanish', 'figurali uchish', 'skater', 'pulsar', 'angular momentum'],
      theory: `Sistemaga tashqi kuch momenti ta'sir qilmasa, uning impuls momenti o'zgarmas bo'lib qoladi. Bu esa juda qiziq oqibatga olib keladi: inersiya momenti kamaysa, burchak tezligi shunga mos ravishda ortishi kerak.

Eng mashhur namoyish — figurali uchuvchi sportchi. U qo'llarini yozib aylana boshlaydi, so'ng qo'llarini tanasiga yig'adi. Massa o'qqa yaqinlashgani uchun inersiya momenti keskin kamayadi va aylanish sezilarli tezlashadi.

Qiziq jihat: kinetik energiya bu jarayonda saqlanmaydi, u ortadi. Chunki sportchi qo'llarini yig'ish uchun mushak ishini bajaradi va shu ish energiyaga aylanadi.

Qonun kosmik masshtabda ham ishlaydi.

### Hayotiy misol
Yulduz o'z og'irligi ostida siqilganda aylanishi millionlab marta tezlashadi — natijada sekundiga o'nlab marta aylanadigan pulsarlar hosil bo'ladi.`,
      formulas: [
        { latex: 'L = I \\omega = \\text{const}', label: 'Saqlanish qonuni' },
        { latex: 'I_1 \\omega_1 = I_2 \\omega_2', label: 'Ikki holat uchun' },
        { latex: '\\omega_2 = \\omega_1 \\frac{I_1}{I_2}', label: 'Yangi burchak tezligi' },
        { latex: '\\sum \\vec{M} = 0', label: 'Saqlanish sharti' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'I_1 \\omega_1 = I_2 \\omega_2',
        paramA: {
          key: 'I1',
          label: "Boshlang'ich I1",
          unit: 'kg·m²',
          min: 0.5,
          max: 20,
          step: 0.1,
          value: 6,
        },
        paramB: {
          key: 'I2',
          label: 'Yangi I2',
          unit: 'kg·m²',
          min: 0.1,
          max: 20,
          step: 0.1,
          value: 2,
        },
      },
    },
    {
      code: '5.7',
      slug: 'giroskop-effekti',
      order: 7,
      titleUz: 'Giroskop effekti',
      titleEn: 'Gyroscopic effect',
      difficulty: 'QIYIN',
      summary: "Tez aylanuvchi jismning barqarorligi va pretsessiya harakati.",
      keywords: ['giroskop', 'pretsessiya', 'barqarorlik', 'navigatsiya', 'gyroscope'],
      theory: `Tez aylanayotgan jism o'z aylanish o'qining yo'nalishini saqlashga intiladi. Bu xossa giroskop effekti deb ataladi va impuls momentining vektor tabiatidan kelib chiqadi.

Bunday jismga tashqi kuch momenti ta'sir qilsa, u kutilganidek yiqilmaydi. Buning o'rniga aylanish o'qi kuch momentiga perpendikulyar yo'nalishda asta-sekin buriladi. Bu harakat pretsessiya deb ataladi.

Pretsessiya tezligi kuch momentiga to'g'ri, impuls momentiga esa teskari proporsional. Ya'ni jism qanchalik tez aylansa, uning o'qi shunchalik sekin buriladi va barqarorlik shunchalik yuqori bo'ladi.

Giroskop tashqi orientirlarsiz yo'nalishni aniqlash imkonini bergani uchun navigatsiyada keng qo'llaniladi.

### Hayotiy misol
Aylanayotgan pirildoq (volchok) tik holatda qoladi va o'qi sekin doira chizadi. Xuddi shu prinsip samolyot avtopiloti va smartfondagi giroskop sensorida ishlatiladi.`,
      formulas: [
        { latex: '\\Omega = \\frac{M}{I \\omega}', label: 'Pretsessiya tezligi' },
        { latex: 'M = m g d', label: 'Kuch momenti' },
        { latex: '\\vec{M} = \\frac{d\\vec{L}}{dt}', label: 'Asosiy tenglama' },
        { latex: 'L = I \\omega', label: 'Impuls momenti' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\Omega = \\frac{M}{I \\omega}',
        paramA: {
          key: 'omega',
          label: 'Aylanish tezligi ω',
          unit: 'rad/s',
          min: 1,
          max: 200,
          step: 1,
          value: 50,
        },
        paramB: {
          key: 'M',
          label: 'Kuch momenti M',
          unit: 'N·m',
          min: 0,
          max: 20,
          step: 0.1,
          value: 2,
        },
      },
    },
    {
      code: '5.8',
      slug: 'qiyalikdan-dumalash',
      order: 8,
      titleUz: 'Qiyalikdan dumalash',
      titleEn: 'Rolling down an incline',
      difficulty: 'ORTA',
      summary:
        'Dumalovchi jism sirpanuvchidan sekinroq tushadi: energiyaning bir qismi aylanishga ketadi.',
      keywords: ['dumalash', 'inersiya momenti', 'aylanish energiyasi', 'qiyalik', 'rolling'],
      theory: `Jism qiyalikdan sirpanmasdan dumalaganda uning potensial energiyasi ikki xil harakatga taqsimlanadi: ilgarilanma va aylanma. Aylanishga ketgan ulush qancha katta bo'lsa, jism shuncha sekin tushadi.

Ulush massaga ham, radiusga ham bog'liq emas, faqat **shaklga** bog'liq. Uni shakl koeffitsiyenti ifodalaydi: shar uchun 0,4, disk uchun 0,5, halqa uchun 1. Shuning uchun poygada shar diskni, disk esa halqani doim ortda qoldiradi. Ishqalanishsiz sirpanuvchi jism hammasidan tez.

Dumalashni ishqalanish kuchi ta'minlaydi, ammo sirpanish bo'lmagani uchun u energiyani issiqlikka aylantirmaydi. Qiyalik juda tik bo'lib, ishqalanish yetmasa, jism dumalash o'rniga qisman sirpana boshlaydi.

### Hayotiy misol
Bir xil ikki bankadan biriga suyuq sho'rva, ikkinchisiga quyuq pyure solib qiyalikdan dumalating. Suyuqlik banka bilan birga aylanmaydi, shuning uchun sho'rvali banka oldinroq yetib keladi.`,
      formulas: [
        { latex: 'a = \\frac{g \\sin\\theta}{1 + \\beta}', label: 'Dumalashdagi tezlanish' },
        { latex: 'I = \\beta m r^2', label: 'Inersiya momenti' },
        { latex: 'm g h = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}', label: 'Energiya saqlanishi' },
        { latex: '\\mu \\ge \\frac{\\beta}{1 + \\beta} \\tan\\theta', label: 'Sirpanmaslik sharti' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'a = \\frac{g \\sin\\theta}{1 + \\beta}',
        paramA: { key: 'theta', label: 'Qiyalik burchagi θ', unit: '°', min: 2, max: 45, step: 1, value: 20 },
        paramB: { key: 'beta', label: 'Shakl koeffitsiyenti β', unit: '', min: 0, max: 1, step: 0.05, value: 0.5 },
      },
    },
    {
      code: '5.9',
      slug: 'maksvell-mayatnigi',
      order: 9,
      titleUz: 'Maksvell mayatnigi',
      titleEn: "Maxwell's wheel",
      difficulty: 'QIYIN',
      summary: "Ipga o'ralgan disk juda sekin tushib, yana ko'tariladi: energiya aylanishga o'tadi.",
      keywords: ['Maksvell mayatnigi', 'yo-yo', 'aylanma energiya', 'ip tarangligi', 'Maxwell wheel'],
      theory: `Maksvell mayatnigi — ingichka o'qqa kiydirilgan og'ir disk. O'qqa ip o'raladi va disk qo'yib yuboriladi: u ipdan yozilib tushadi, pastga yetgach esa inersiya bilan ipni qayta o'rab, yuqoriga ko'tariladi.

Disk erkin tushgan jismga qaraganda o'nlab marta sekin harakatlanadi. Sababi shuki, o'q ingichka bo'lgani uchun kichik ilgarilanma tezlikka juda katta burchak tezlik mos keladi va potensial energiyaning deyarli hammasi **aylanma harakatga** o'tadi.

Tezlanish disk radiusining o'q radiusiga nisbatiga bog'liq. Nisbat qancha katta bo'lsa, tushish shuncha sekin. Ip tarangligi og'irlik kuchidan ozgina kichik va tushishda ham, ko'tarilishda ham bir xil: ikkala holda tezlanish pastga yo'nalgan.

### Hayotiy misol
Yo-yo o'yinchog'i aynan Maksvell mayatnigidir. O'yinchi har safar ipni ozgina tortib, havo qarshiligi va ishqalanishga ketgan energiyani qaytaradi, shuning uchun u to'xtamaydi.`,
      formulas: [
        { latex: 'a = \\frac{g}{1 + \\frac{I}{m r^2}}', label: 'Tushish tezlanishi' },
        { latex: 'I = \\frac{m R^2}{2}', label: 'Disk inersiya momenti' },
        { latex: 'T = m (g - a)', label: 'Ip tarangligi' },
        { latex: 'm g h = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}', label: 'Energiya saqlanishi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'a = \\frac{g}{1 + \\frac{I}{m r^2}}',
        paramA: { key: 'r', label: "O'q radiusi r", unit: 'mm', min: 2, max: 20, step: 0.5, value: 5 },
        paramB: { key: 'R', label: 'Disk radiusi R', unit: 'cm', min: 3, max: 15, step: 0.5, value: 6 },
      },
    },
    {
      code: '5.10',
      slug: 'oberbek-mayatnigi',
      order: 10,
      titleUz: 'Oberbek mayatnigi',
      titleEn: 'Oberbeck Pendulum',
      difficulty: 'ORTA',
      summary:
        "Yukchalar o'qdan uzoqlashsa, krestovina og'irlashmasa ham sekinroq aylanadi: aylanma harakatning asosiy qonuni tajribada.",
      keywords: [
        'Oberbek mayatnigi',
        'inersiya momenti',
        'kuch momenti',
        'krestovina',
        'burchak tezlanish',
        'Oberbeck pendulum',
      ],
      theory: `Oberbek mayatnigi aylanma harakat qonunlarini tekshiradigan asbob. Gorizontal o'qqa shkiv va xochsimon to'rt sterjen (krestovina) mahkamlangan, sterjenlarda esa to'rtta bir xil yukcha suriladi. Shkivga o'ralgan ip uchiga yuk osiladi: u pastga tushib, krestovinani aylantiradi.

Aylanma harakatda massaning o'rnini **inersiya momenti** egallaydi. Yukchalar o'qdan uzoqlashsa, ularning massasi o'zgarmasa ham inersiya momenti masofa kvadratiga mutanosib ortadi va krestovina sekinroq tezlashadi. Kuchning o'rnini **kuch momenti** egallaydi: shkiv radiusi katta bo'lsa, o'sha yukning o'zi kuchliroq buradi.

Yuk tezlanish bilan tushgani uchun ipning tarangligi uning og'irligidan biroz kichik. Tajribada tushish balandligi h va vaqti t o'lchanadi, tezlanish a = 2h/t² dan topiladi, so'ng burchak tezlanish ε = a/r va inersiya momenti hisoblanadi.

### Hayotiy misol
Figurali uchuvchi qo'llarini yig'sa tez, yoysa sekin aylanadi: massa o'qqa yaqinlashganda inersiya momenti kamayadi. Muhandislar maxovik, avtomobil g'ildiragi va dron parragining inersiya momentini ham shu usulga o'xshab, tushayotgan yuk yordamida o'lchaydi.`,
      formulas: [
        { latex: 'M = I \\varepsilon', label: 'Aylanma harakatning asosiy tenglamasi' },
        { latex: 'I = I_0 + 4 m_0 R^2', label: 'Krestovinaning inersiya momenti' },
        { latex: 'T = m (g - a)', label: 'Ip tarangligi' },
        { latex: 'a = \\frac{2 h}{t^2}', label: 'Tushish vaqtidan topilgan tezlanish' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'I = I_0 + 4 m_0 R^2',
        paramA: { key: 'm', label: 'Yuk massasi m', unit: 'kg', min: 0.1, max: 2, step: 0.05, value: 0.5 },
        paramB: {
          key: 'R',
          label: "Yukchalarning o'qdan masofasi R",
          unit: 'cm',
          min: 5,
          max: 25,
          step: 0.5,
          value: 16,
        },
      },
    },
  ],
};
