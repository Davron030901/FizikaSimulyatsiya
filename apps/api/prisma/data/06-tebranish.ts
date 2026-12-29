import type { SectionSeed } from './types';

const ACCENT = '#10B981';

export const tebranish: SectionSeed = {
  code: '6',
  slug: 'tebranish-tolqinlar',
  order: 6,
  titleUz: "Tebranish va to'lqinlar",
  titleEn: 'Oscillations and waves',
  description:
    "Garmonik tebranishlar, mayatniklar, so'nish va rezonans hamda to'lqin hodisalari.",
  icon: 'audio-waveform',
  color: ACCENT,
  topics: [
    {
      code: '6.1',
      slug: 'matematik-mayatnik',
      order: 1,
      titleUz: 'Matematik mayatnik',
      titleEn: 'Simple pendulum',
      difficulty: 'OSON',
      summary: "Ipga osilgan nuqtaviy massa tebranishi va davrning uzunlikka bog'liqligi.",
      keywords: ['mayatnik', 'davr', 'tebranish', 'pendulum', 'garmonik'],
      theory: `Matematik mayatnik — cho'zilmaydigan yengil ipga osilgan nuqtaviy massadan iborat ideallashtirilgan model. Muvozanat holatidan chiqarilganda og'irlik kuchining urinma tashkil etuvchisi uni qaytarishga intiladi va tebranish vujudga keladi.

Kichik burchaklarda (taxminan 15 gradusgacha) tebranish garmonik hisoblanadi va davr juda sodda formula bilan ifodalanadi. Undagi eng hayratlanarli jihat — davr massaga umuman bog'liq emas. Og'ir va yengil yuk bir xil uzunlikdagi ipda bir xil davr bilan tebranadi.

Davr faqat ip uzunligi va erkin tushish tezlanishiga bog'liq. Uzunlik to'rt barobar oshsa, davr ikki barobar ortadi. Oyda esa xuddi shu mayatnik ancha sekin tebranadi.

Katta burchaklarda formula xatolik bera boshlaydi.

### Hayotiy misol
Mayatnikli devor soatlari aynan shu qonuniyatga asoslangan. Mayatnik uzunligini o'zgartirib, soatning yurishini sozlash mumkin.`,
      formulas: [
        { latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}', label: 'Tebranish davri' },
        { latex: '\\omega = \\sqrt{\\frac{g}{l}}', label: 'Siklik chastota' },
        { latex: 'f = \\frac{1}{T}', label: 'Chastota' },
        { latex: '\\theta = \\theta_0 \\cos(\\omega t)', label: 'Harakat tenglamasi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'T = 2\\pi \\sqrt{\\frac{l}{g}}',
        paramA: { key: 'l', label: 'Ip uzunligi l', unit: 'm', min: 0.1, max: 5, step: 0.05, value: 1 },
        paramB: {
          key: 'g',
          label: 'Tezlanish g',
          unit: 'm/s²',
          min: 1.6,
          max: 25,
          step: 0.1,
          value: 9.8,
        },
      },
    },
    {
      code: '6.2',
      slug: 'fizik-mayatnik',
      order: 2,
      titleUz: 'Fizik mayatnik',
      titleEn: 'Physical pendulum',
      difficulty: 'QIYIN',
      summary: "Real o'lchamli jismning osilgan nuqta atrofidagi tebranishi.",
      keywords: ['fizik mayatnik', 'inersiya momenti', 'keltirilgan uzunlik', 'compound pendulum'],
      theory: `Fizik mayatnik — massasi butun hajm bo'ylab taqsimlangan real jism bo'lib, u massa markazidan yuqoridagi nuqta atrofida tebranadi. Matematik mayatnikdan farqli o'laroq, bu yerda jismning inersiya momentini hisobga olish kerak.

Davr inersiya momenti, massa va osilgan nuqtadan massa markazigacha bo'lgan masofaga bog'liq bo'ladi. Formulani matematik mayatnik ko'rinishiga keltirish uchun keltirilgan uzunlik tushunchasi kiritiladi — bu shu davr bilan tebranadigan matematik mayatnikning uzunligi.

Qiziq xususiyat: osilgan nuqtani surganda davr avval kamayadi, so'ng ortadi. Massa markazida osilgan jism umuman tebranmaydi, chunki qaytaruvchi moment nolga aylanadi.

Har bir jism uchun davr minimal bo'ladigan optimal osish nuqtasi mavjud.

### Hayotiy misol
Beysbol tayoqchasi yoki mixga osilgan chizg'ich ham fizik mayatnik hisoblanadi. Sportda tayoqchaning tebranish xususiyati zarba kuchiga bevosita ta'sir qiladi.`,
      formulas: [
        { latex: 'T = 2\\pi \\sqrt{\\frac{I}{m g d}}', label: 'Tebranish davri' },
        { latex: 'l_{kelt} = \\frac{I}{m d}', label: 'Keltirilgan uzunlik' },
        { latex: 'I = I_c + m d^2', label: 'Shteyner teoremasi' },
        { latex: 'M = -m g d \\sin\\theta', label: 'Qaytaruvchi moment' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'T = 2\\pi \\sqrt{\\frac{I}{m g d}}',
        paramA: {
          key: 'I',
          label: 'Inersiya momenti I',
          unit: 'kg·m²',
          min: 0.05,
          max: 10,
          step: 0.05,
          value: 1,
        },
        paramB: {
          key: 'd',
          label: 'Markazgacha masofa d',
          unit: 'm',
          min: 0.05,
          max: 2,
          step: 0.05,
          value: 0.5,
        },
      },
    },
    {
      code: '6.3',
      slug: 'prujina-massa-gorizontal',
      order: 3,
      titleUz: 'Prujina-massa tizimi (gorizontal)',
      titleEn: 'Horizontal spring-mass system',
      difficulty: 'ORTA',
      summary: "Garmonik tebranishning eng sof modeli va uning tenglamalari.",
      keywords: ['prujina', 'garmonik tebranish', 'amplituda', 'faza', 'SHM'],
      theory: `Silliq gorizontal sirtda prujinaga ulangan yuk garmonik tebranishning eng sof modelini beradi. Qaytaruvchi kuch siljishga to'g'ri proporsional va unga qarama-qarshi yo'nalgan — bu esa aynan garmonik tebranish sharti.

Tebranish davri massa va bikrlikka bog'liq bo'lib, amplitudaga umuman bog'liq emas. Yukni ko'proq chetga tortsangiz, u uzoqroq masofani bosib o'tadi, lekin shu bilan birga tezroq harakatlanadi — natijada davr o'zgarmaydi.

Siljish vaqtga kosinus qonuni bo'yicha o'zgaradi. Amplituda maksimal siljishni, faza esa boshlang'ich holatni belgilaydi. Tezlik muvozanat nuqtasida maksimal, chekka nuqtalarda esa nolga teng. Tezlanish aksincha — chekka nuqtalarda maksimal bo'ladi.

### Hayotiy misol
Avtomobil podveskasi, mexanik tarozilar va ko'plab tebranish sensorlari shu model asosida hisoblanadi.`,
      formulas: [
        { latex: 'x = A \\cos(\\omega t + \\varphi)', label: 'Harakat tenglamasi' },
        { latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}', label: 'Tebranish davri' },
        { latex: '\\omega = \\sqrt{\\frac{k}{m}}', label: 'Siklik chastota' },
        { latex: 'v_{max} = A \\omega', label: 'Maksimal tezlik' },
        { latex: 'a = -\\omega^2 x', label: 'Tezlanish' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
        paramA: { key: 'm', label: 'Massa m', unit: 'kg', min: 0.1, max: 20, step: 0.1, value: 2 },
        paramB: {
          key: 'k',
          label: 'Bikrlik k',
          unit: 'N/m',
          min: 5,
          max: 500,
          step: 5,
          value: 100,
        },
      },
    },
    {
      code: '6.4',
      slug: 'prujina-massa-vertikal',
      order: 4,
      titleUz: 'Prujina-massa tizimi (vertikal)',
      titleEn: 'Vertical spring-mass system',
      difficulty: 'ORTA',
      summary: "Og'irlik kuchining muvozanat holatiga ta'siri va davrning o'zgarmasligi.",
      keywords: ['vertikal prujina', 'muvozanat holati', 'statik cho\u2018zilish', 'tebranish'],
      theory: `Prujinaga vertikal osilgan yuk og'irlik kuchi ta'sirida prujinani ma'lum miqdorga cho'zadi va yangi muvozanat holati vujudga keladi. Bu holatda elastik kuch og'irlik kuchini to'liq muvozanatlaydi.

Eng muhim natija shundaki, yuk shu yangi muvozanat holati atrofida tebranganda davr gorizontal holatdagi bilan bir xil bo'lib qoladi. Og'irlik kuchi faqat muvozanat markazini pastga suradi, lekin tebranish xarakterini o'zgartirmaydi.

Bu natija hisob-kitoblarni sezilarli soddalashtiradi: og'irlik kuchini butunlay hisobdan chiqarib, koordinatani yangi muvozanat holatidan boshlab o'lchash kifoya.

Statik cho'zilishni o'lchash orqali prujina bikrligini aniqlash ham mumkin.

### Hayotiy misol
Bungee-jumping, do'kondagi osma tarozi va lift trosslarining tebranishi — barchasi vertikal prujina modeli bilan tavsiflanadi.`,
      formulas: [
        { latex: 'x_0 = \\frac{m g}{k}', label: 'Statik cho\u2018zilish' },
        { latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}', label: "Davr (gorizontal bilan bir xil)" },
        { latex: 'T = 2\\pi \\sqrt{\\frac{x_0}{g}}', label: 'Cho\u2018zilish orqali' },
        { latex: 'k x_0 = m g', label: 'Muvozanat sharti' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'x_0 = \\frac{m g}{k}',
        paramA: { key: 'm', label: 'Massa m', unit: 'kg', min: 0.1, max: 20, step: 0.1, value: 1 },
        paramB: {
          key: 'k',
          label: 'Bikrlik k',
          unit: 'N/m',
          min: 5,
          max: 500,
          step: 5,
          value: 50,
        },
      },
    },
    {
      code: '6.5',
      slug: 'sonuvchi-tebranish',
      order: 5,
      titleUz: "So'nuvchi tebranish",
      titleEn: 'Damped oscillation',
      difficulty: 'QIYIN',
      summary: "Ishqalanish ta'sirida amplitudaning eksponensial kamayishi.",
      keywords: ['sonuvchi tebranish', 'damping', 'amplituda kamayishi', 'kritik sonish'],
      theory: `Real sharoitda tebranishga har doim qarshilik kuchlari ta'sir qiladi va amplituda asta-sekin kamayadi. Bunday tebranish so'nuvchi deb ataladi.

Qarshilik kuchi tezlikka proporsional bo'lganda amplituda eksponensial qonun bo'yicha kamayadi. So'nish koeffitsiyenti bu jarayonning tezligini belgilaydi.

So'nishning uch xil rejimi mavjud. Kuchsiz so'nishda jism amplitudasi kamayib boruvchi tebranishlarni davom ettiradi. Kuchli so'nishda tebranish umuman bo'lmaydi — jism muvozanat holatiga sekin qaytadi. Kritik so'nishda esa jism eng qisqa vaqtda tebranmasdan muvozanatga keladi.

Sifat faktori sistemaning qanchalik kam energiya yo'qotishini ko'rsatadi.

### Hayotiy misol
Avtomobil amortizatori aynan kritik so'nishga yaqin sozlanadi: g'ildirak chuqurdan o'tgach darhol muvozanatga qaytadi va ortiqcha tebranmaydi.`,
      formulas: [
        {
          latex: 'x = A e^{-\\gamma t} \\cos(\\omega t + \\varphi)',
          label: 'Harakat tenglamasi',
        },
        { latex: 'A(t) = A_0 e^{-\\gamma t}', label: 'Amplituda kamayishi' },
        { latex: '\\omega = \\sqrt{\\omega_0^2 - \\gamma^2}', label: 'So\u2018nuvchi chastota' },
        { latex: 'Q = \\frac{\\omega_0}{2\\gamma}', label: 'Sifat faktori' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'A(t) = A_0 e^{-\\gamma t}',
        paramA: {
          key: 'gamma',
          label: "So'nish koeffitsiyenti γ",
          unit: '1/s',
          min: 0,
          max: 3,
          step: 0.05,
          value: 0.3,
        },
        paramB: {
          key: 'omega0',
          label: 'Xususiy chastota ω0',
          unit: 'rad/s',
          min: 0.5,
          max: 20,
          step: 0.1,
          value: 5,
        },
      },
    },
    {
      code: '6.6',
      slug: 'majburiy-tebranish',
      order: 6,
      titleUz: 'Majburiy tebranish',
      titleEn: 'Forced oscillation',
      difficulty: 'QIYIN',
      summary: "Tashqi davriy kuch ta'siridagi tebranish va turg'un rejim.",
      keywords: ['majburiy tebranish', 'haydovchi chastota', 'steady state', 'faza kechikishi'],
      theory: `Tebranuvchi sistemaga tashqi davriy kuch ta'sir qilsa, majburiy tebranish vujudga keladi. Bunday tebranish ikki bosqichdan iborat bo'ladi.

Boshida o'tkinchi jarayon kuzatiladi: sistemaning xususiy tebranishlari tashqi kuch tebranishlari bilan qo'shilib, murakkab manzara hosil qiladi. Xususiy tebranishlar so'nib bo'lgach, turg'un rejim o'rnatiladi.

Turg'un rejimda sistema aniq tashqi kuch chastotasi bilan tebranadi — o'z xususiy chastotasi bilan emas. Lekin amplituda ikkala chastotaning nisbatiga bog'liq bo'ladi va ular bir-biriga yaqinlashganda keskin ortadi.

Sistema tebranishlari tashqi kuchdan faza bo'yicha kechikadi. Bu kechikish chastotaga qarab noldan 180 gradusgacha o'zgaradi.

### Hayotiy misol
Radiopriyomnikni sozlash aynan shu hodisaga asoslangan: kontur chastotasi kerakli stansiya chastotasiga moslashtiriladi.`,
      formulas: [
        { latex: 'F = F_0 \\cos(\\omega_e t)', label: 'Tashqi kuch' },
        {
          latex: 'A = \\frac{F_0 / m}{\\sqrt{(\\omega_0^2 - \\omega_e^2)^2 + 4\\gamma^2 \\omega_e^2}}',
          label: 'Turg\u2018un amplituda',
        },
        {
          latex: '\\tan\\varphi = \\frac{2 \\gamma \\omega_e}{\\omega_0^2 - \\omega_e^2}',
          label: 'Faza kechikishi',
        },
        { latex: 'x = A \\cos(\\omega_e t - \\varphi)', label: 'Turg\u2018un rejim' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\omega_e / \\omega_0',
        paramA: {
          key: 'omegaE',
          label: 'Tashqi kuch chastotasi ωe',
          unit: 'rad/s',
          min: 0.1,
          max: 20,
          step: 0.1,
          value: 4,
        },
        paramB: {
          key: 'omega0',
          label: 'Xususiy chastota ω0',
          unit: 'rad/s',
          min: 0.5,
          max: 20,
          step: 0.1,
          value: 5,
        },
      },
    },
    {
      code: '6.7',
      slug: 'rezonans',
      order: 7,
      titleUz: 'Rezonans hodisasi',
      titleEn: 'Resonance',
      difficulty: 'ORTA',
      summary: "Chastotalar mos kelganda amplitudaning keskin ortishi.",
      keywords: ['rezonans', 'rezonans egri chizigi', 'Takoma', 'sifat faktori'],
      theory: `Tashqi kuch chastotasi sistemaning xususiy chastotasiga yaqinlashganda tebranish amplitudasi keskin ortadi. Bu hodisa rezonans deb ataladi.

Rezonansning sababi oddiy: tashqi kuch har safar to'g'ri paytda, tebranish yo'nalishi bo'yicha ta'sir qiladi va sistemaga energiya uzatib boraveradi. Xuddi arg'imchoqni har turtishda to'g'ri paytda itargandek.

Amplitudaning qanchalik oshishi so'nishga bog'liq. So'nish kuchsiz bo'lsa (sifat faktori yuqori), rezonans cho'qqisi tor va juda baland bo'ladi. So'nish kuchli bo'lsa, cho'qqi keng va past bo'ladi.

Rezonans foydali bo'lishi ham, xavfli bo'lishi ham mumkin. Inshootlar loyihalanganda ularning xususiy chastotasi mumkin bo'lgan tashqi ta'sirlardan uzoqroq bo'lishi ta'minlanadi.

### Hayotiy misol
Askarlar ko'prikdan o'tganda qadam tashlashni to'xtatadi, chunki bir maromdagi qadam rezonans keltirib chiqarishi mumkin.`,
      formulas: [
        { latex: '\\omega_e \\approx \\omega_0', label: 'Rezonans sharti' },
        {
          latex: '\\omega_{rez} = \\sqrt{\\omega_0^2 - 2\\gamma^2}',
          label: 'Aniq rezonans chastotasi',
        },
        { latex: 'A_{max} = \\frac{F_0}{2 m \\gamma \\omega_0}', label: 'Maksimal amplituda' },
        { latex: 'Q = \\frac{\\omega_0}{\\Delta\\omega}', label: 'Sifat faktori' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\omega_e \\approx \\omega_0',
        paramA: {
          key: 'omegaE',
          label: 'Tashqi kuch chastotasi ωe',
          unit: 'rad/s',
          min: 0.1,
          max: 20,
          step: 0.1,
          value: 5,
        },
        paramB: { key: 'Q', label: 'Sifat faktori Q', unit: '', min: 1, max: 100, step: 1, value: 20 },
      },
    },
    {
      code: '6.8',
      slug: 'garmonik-tolqin',
      order: 8,
      titleUz: "Garmonik to'lqin",
      titleEn: 'Harmonic wave',
      difficulty: 'ORTA',
      summary: "To'lqin tenglamasi, to'lqin uzunligi va faza tezligi.",
      keywords: ['tolqin', 'tolqin uzunligi', 'faza tezligi', 'tolqin soni', 'harmonic wave'],
      theory: `To'lqin — tebranishning muhitda tarqalishi. Muhim jihat shundaki, to'lqin energiya uzatadi, lekin moddani ko'chirmaydi: muhit zarrachalari faqat o'z muvozanat holati atrofida tebranadi.

Garmonik to'lqin tenglamasi ikki o'zgaruvchiga bog'liq: koordinata va vaqt. Ma'lum bir nuqtani kuzatsak, u vaqt bo'yicha garmonik tebranadi. Ma'lum bir lahzani suratga olsak, fazoda sinusoida ko'ramiz.

To'lqin uzunligi bir davr ichida to'lqin bosib o'tadigan masofaga teng. Faza tezligi to'lqin uzunligi va chastota ko'paytmasi orqali topiladi.

Muhim eslatma: to'lqin tezligi muhitning xossalariga bog'liq, chastota esa manbaga bog'liq. Shuning uchun to'lqin bir muhitdan boshqasiga o'tganda chastota o'zgarmaydi, to'lqin uzunligi esa o'zgaradi.

### Hayotiy misol
Tovush havoda 340 m/s, suvda esa to'rt barobar tezroq tarqaladi — shuning uchun suv ostida ovoz boshqacha eshitiladi.`,
      formulas: [
        { latex: 'y = A \\sin(k x - \\omega t + \\varphi)', label: "To'lqin tenglamasi" },
        { latex: '\\lambda = \\frac{2\\pi}{k}', label: "To'lqin uzunligi" },
        { latex: 'v = \\frac{\\omega}{k} = \\lambda f', label: 'Faza tezligi' },
        { latex: 'k = \\frac{2\\pi}{\\lambda}', label: "To'lqin soni" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'v = \\lambda f',
        paramA: {
          key: 'lambda',
          label: "To'lqin uzunligi λ",
          unit: 'm',
          min: 0.1,
          max: 10,
          step: 0.1,
          value: 2,
        },
        paramB: { key: 'f', label: 'Chastota f', unit: 'Hz', min: 0.1, max: 20, step: 0.1, value: 2 },
      },
    },
    {
      code: '6.9',
      slug: 'tolqin-xususiyatlari',
      order: 9,
      titleUz: "To'lqin xususiyatlari",
      titleEn: 'Wave properties',
      difficulty: 'OSON',
      summary: "Ko'ndalang va bo'ylama to'lqinlar, asosiy parametrlar va energiya uzatish.",
      keywords: ['kondalang tolqin', 'boylama tolqin', 'transversal', 'longitudinal', 'energiya'],
      theory: `To'lqinlar zarrachalar tebranish yo'nalishiga qarab ikki turga bo'linadi. Ko'ndalang to'lqinda zarrachalar to'lqin tarqalish yo'nalishiga perpendikulyar tebranadi. Bo'ylama to'lqinda esa tebranish tarqalish yo'nalishi bo'ylab sodir bo'ladi va muhitda siqilish hamda siyraklashish sohalari hosil bo'ladi.

Muhim farq: bo'ylama to'lqinlar barcha muhitlarda tarqaladi, ko'ndalang to'lqinlar esa asosan qattiq jismlarda. Suyuqlik va gaz siljish deformatsiyasiga qarshilik ko'rsatmaydi.

To'lqinning asosiy parametrlari — amplituda, davr, chastota, to'lqin uzunligi va tezlik. To'lqin uzatadigan energiya amplituda kvadratiga proporsional: amplitudani ikki barobar oshirish energiyani to'rt barobar oshiradi.

### Hayotiy misol
Zilzila paytida avval tez bo'ylama to'lqinlar, keyin sekinroq ko'ndalang to'lqinlar yetib keladi. Ular orasidagi vaqt farqi orqali epimarkazgacha masofa aniqlanadi.`,
      formulas: [
        { latex: 'v = \\lambda f', label: 'Asosiy bog\u2018lanish' },
        { latex: 'T = \\frac{1}{f}', label: 'Davr va chastota' },
        { latex: 'E \\sim A^2', label: 'Energiya' },
        { latex: 'I = \\frac{P}{S}', label: 'Intensivlik' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'v = \\lambda f',
        paramA: { key: 'A', label: 'Amplituda A', unit: 'm', min: 0.1, max: 5, step: 0.1, value: 1 },
        paramB: { key: 'f', label: 'Chastota f', unit: 'Hz', min: 0.1, max: 20, step: 0.1, value: 3 },
      },
    },
    {
      code: '6.10',
      slug: 'tolqin-interferensiyasi',
      order: 10,
      titleUz: "To'lqin interferensiyasi",
      titleEn: 'Wave interference',
      difficulty: 'QIYIN',
      summary: "Ikki to'lqinning qo'shilishi, kuchayish va so'nish sohalari.",
      keywords: ['interferensiya', 'superpozitsiya', 'yol farqi', 'konstruktiv', 'destruktiv'],
      theory: `Bir nuqtaga bir vaqtda bir necha to'lqin yetib kelsa, natijaviy siljish ularning algebraik yig'indisiga teng bo'ladi. Bu superpozitsiya prinsipi deb ataladi.

Ikki to'lqin bir xil fazada uchrashsa, ular bir-birini kuchaytiradi va amplituda ortadi — bu konstruktiv interferensiya. Qarama-qarshi fazada uchrashsa, bir-birini so'ndiradi va amplituda kamayadi yoki butunlay nolga aylanadi — bu destruktiv interferensiya.

Qaysi holat yuz berishi yo'l farqiga bog'liq. Yo'l farqi to'lqin uzunligining butun soniga teng bo'lsa kuchayish, yarim to'lqin uzunligining toq soniga teng bo'lsa so'nish kuzatiladi.

Barqaror interferensiya manzarasi faqat kogerent, ya'ni bir xil chastotali va doimiy faza farqiga ega to'lqinlarda hosil bo'ladi.

### Hayotiy misol
Shovqinni bostiruvchi naushniklar tashqi shovqinga aynan qarama-qarshi fazadagi tovush to'lqinini qo'shib, uni so'ndiradi.`,
      formulas: [
        { latex: 'y = y_1 + y_2', label: 'Superpozitsiya prinsipi' },
        { latex: '\\delta = m \\lambda', label: 'Maksimum sharti' },
        {
          latex: '\\delta = \\left(m + \\tfrac{1}{2}\\right) \\lambda',
          label: 'Minimum sharti',
        },
        { latex: '\\Delta \\varphi = \\frac{2\\pi \\delta}{\\lambda}', label: 'Faza farqi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\delta = m \\lambda',
        paramA: {
          key: 'phase',
          label: 'Faza farqi',
          unit: '°',
          min: 0,
          max: 360,
          step: 5,
          value: 0,
        },
        paramB: {
          key: 'lambda',
          label: "To'lqin uzunligi λ",
          unit: 'm',
          min: 0.2,
          max: 5,
          step: 0.1,
          value: 1.5,
        },
      },
    },
    {
      code: '6.11',
      slug: 'turgun-tolqin',
      order: 11,
      titleUz: "Turg'un to'lqin",
      titleEn: 'Standing wave',
      difficulty: 'QIYIN',
      summary: "Qaytgan to'lqin interferensiyasi, tugunlar va bo'rtiqlar.",
      keywords: ['turgun tolqin', 'tugun', 'bortiq', 'garmonika', 'standing wave', 'tor'],
      theory: `Bir xil chastotali ikki to'lqin qarama-qarshi yo'nalishda tarqalganda turg'un to'lqin hosil bo'ladi. Odatda bu tushayotgan to'lqin va chegaradan qaytgan to'lqinning qo'shilishi natijasida yuzaga keladi.

Turg'un to'lqinda energiya uzatilmaydi. Uning o'rniga fazoda qo'zg'almas nuqtalar paydo bo'ladi. Tugunlarda amplituda doimo nolga teng, bo'rtiqlarda esa maksimal. Qo'shni tugunlar orasidagi masofa yarim to'lqin uzunligiga teng.

Ikki uchi mahkamlangan torda faqat aniq chastotalarga ega to'lqinlar mavjud bo'la oladi, chunki uchlarda albatta tugun bo'lishi kerak. Shu tarzda garmonik modlar to'plami hosil bo'ladi: asosiy ton va uning karrali chastotalari.

Tovushning tembri aynan shu garmonikalarning nisbati bilan belgilanadi.

### Hayotiy misol
Gitara torini bosib qisqartirganda uzunlik kamayadi va chastota ortadi — shu tarzda turli notalar olinadi.`,
      formulas: [
        { latex: 'y = 2A \\sin(k x) \\cos(\\omega t)', label: "Turg'un to'lqin tenglamasi" },
        { latex: 'x_{tugun} = \\frac{n \\lambda}{2}', label: 'Tugunlar' },
        { latex: 'x_{bortiq} = \\frac{(2n+1)\\lambda}{4}', label: 'Bo\u2018rtiqlar' },
        { latex: 'f_n = \\frac{n v}{2 L}', label: 'Garmonik chastotalar' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'f_n = \\frac{n v}{2 L}',
        paramA: { key: 'L', label: 'Tor uzunligi L', unit: 'm', min: 0.2, max: 3, step: 0.05, value: 1 },
        paramB: { key: 'n', label: 'Garmonika raqami n', unit: '', min: 1, max: 8, step: 1, value: 3 },
      },
    },
    {
      code: '6.12',
      slug: 'boglangan-mayatniklar',
      order: 12,
      titleUz: "Bog'langan mayatniklar",
      titleEn: 'Coupled pendulums',
      difficulty: 'QIYIN',
      summary:
        "Prujina bilan bog'langan ikki mayatnik energiyani navbatma-navbat bir-biriga uzatadi.",
      keywords: ["bog'langan tebranish", 'energiya uzatilishi', 'normal modalar', 'bienie', 'coupled oscillators'],
      theory: `Ikki bir xil mayatnik kuchsiz prujina bilan bog'langan. Birini og'dirib qo'yib yuborsangiz, u asta-sekin to'xtaydi, ikkinchisi esa tebranib ketadi. Keyin hammasi teskari takrorlanadi: energiya u tomondan bu tomonga ko'chib yuradi.

Sistemaning ikkita alohida, «sof» tebranish turi bor — ular **normal modalar** deyiladi. Birinchisida mayatniklar birga tebranadi, prujina cho'zilmaydi va chastota yakka mayatniknikiga teng. Ikkinchisida ular qarama-qarshi tebranadi, prujina yordam beradi va chastota yuqoriroq bo'ladi.

Bitta mayatnikni og'dirish ikkala modani teng qo'zg'atadi. Chastotalari ozgina farq qilgani uchun ularning yig'indisi navbatma-navbat kuchayib va susayib turadi. Prujina qattiqroq bo'lsa, energiya tezroq ko'chadi.

### Hayotiy misol
Molekuladagi atomlar ham prujina bilan bog'langandek tebranadi va energiyani bir-biriga uzatadi. Bitta ipga osilgan ikki arg'imchoqdan birini uchirsangiz, birozdan keyin ikkinchisi ham tebrana boshlaydi.`,
      formulas: [
        { latex: '\\omega_1 = \\sqrt{\\frac{g}{l}}', label: 'Birga tebranish (sinfaz moda)' },
        { latex: '\\omega_2 = \\sqrt{\\frac{g}{l} + \\frac{2k}{m}}', label: 'Qarama-qarshi tebranish' },
        { latex: 'x_1 = A \\cos\\frac{\\omega_2 - \\omega_1}{2}t \\cdot \\cos\\frac{\\omega_1 + \\omega_2}{2}t', label: 'Birinchi mayatnik' },
        { latex: '\\tau = \\frac{\\pi}{\\omega_2 - \\omega_1}', label: "Energiya to'liq ko'chadigan vaqt" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\omega_1 = \\sqrt{\\frac{g}{l}}',
        paramA: { key: 'l', label: 'Mayatnik uzunligi l', unit: 'm', min: 0.3, max: 3, step: 0.1, value: 1 },
        paramB: { key: 'k', label: 'Prujina bikrligi k', unit: 'N/m', min: 0.5, max: 10, step: 0.1, value: 2 },
      },
    },
    {
      code: '6.13',
      slug: 'qosh-mayatnik-va-xaos',
      order: 13,
      titleUz: "Qo'sh mayatnik va xaos",
      titleEn: 'Double pendulum and chaos',
      difficulty: 'QIYIN',
      summary:
        "Boshlang'ich burchakdagi 0,1° farq bir necha sekundda butunlay boshqa harakatga olib keladi.",
      keywords: ['xaos', "qo'sh mayatnik", "boshlang'ich shart", 'kapalak effekti', 'double pendulum'],
      theory: `Qo'sh mayatnik — bir mayatnik uchiga osilgan ikkinchi mayatnik. Tuzilishi juda sodda, harakat qonunlari ham aniq, lekin katta burchaklarda uning harakatini uzoq muddatga oldindan aytib bo'lmaydi.

Sahnada ikkita qo'sh mayatnik deyarli bir xil holatdan boshlaydi: farq bor-yo'g'i 0,1°. Dastlab ular birga harakatlanadi, keyin yo'llari keskin ajraladi. Bunday hodisa **deterministik xaos** deyiladi: tasodif yo'q, ammo kichik xato vaqt o'tishi bilan eksponensial o'sadi.

Kichik burchaklarda xaos yo'qoladi va harakat ikki oddiy tebranishning yig'indisiga aylanadi. Demak, xaos energiya yetarlicha katta bo'lgandagina paydo bo'ladi.

Harakat qanchalik chalkash ko'rinmasin, ishqalanish bo'lmasa, to'liq mexanik energiya saqlanadi.

### Hayotiy misol
Ob-havo ham xaotik sistema. Shuning uchun uch kunlik prognoz ishonchli, bir oylik aniq prognoz esa superkompyuterda ham imkonsiz: o'lchashdagi mayda xatolar juda tez kattalashadi.`,
      formulas: [
        { latex: '\\delta(t) \\approx \\delta_0 e^{\\lambda t}', label: "Farqning o'sishi (Lyapunov)" },
        { latex: 'E = E_k + E_p', label: "Saqlanadigan to'liq energiya" },
        { latex: 'E_p = m g l (3 - 2\\cos\\theta_1 - \\cos\\theta_2)', label: 'Potensial energiya (teng massa va uzunlik)' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'E_p = m g l (3 - 2\\cos\\theta_1 - \\cos\\theta_2)',
        paramA: { key: 'th1', label: 'Birinchi burchak θ1', unit: '°', min: 5, max: 175, step: 1, value: 120 },
        paramB: { key: 'th2', label: 'Ikkinchi burchak θ2', unit: '°', min: -175, max: 175, step: 1, value: 150 },
      },
    },
    {
      code: '6.14',
      slug: 'lissaju-shakllari',
      order: 14,
      titleUz: 'Lissaju shakllari',
      titleEn: 'Lissajous figures',
      difficulty: 'ORTA',
      summary: "Ikki o'zaro perpendikulyar tebranish qo'shilganda chiziladigan yopiq egri chiziqlar.",
      keywords: ['Lissaju', "tebranishlarni qo'shish", 'ossillograf', 'faza', 'Lissajous'],
      theory: `Nuqta bir vaqtda gorizontal va vertikal garmonik tebranishda qatnashsa, uning izi Lissaju shakli deb ataladigan egri chiziqni chizadi. Shakl ikki narsaga bog'liq: chastotalar nisbati va fazalar farqiga.

Chastotalar teng bo'lsa, faza farqiga qarab to'g'ri chiziq, ellips yoki aylana hosil bo'ladi. Nisbat 1:2 bo'lsa, sakkiz raqamiga o'xshash shakl, 2:3 yoki 3:4 da esa murakkab to'r chiqadi.

Nisbat butun sonlar nisbati bo'lsa, egri chiziq **yopiladi** va qayta-qayta takrorlanadi. Shaklning gorizontal va vertikal chetlarga tegish nuqtalarini sanab, chastotalar nisbatini darhol aniqlash mumkin.

Faza farqi asta o'zgarsa, shakl fazoda aylanayotgandek ko'rinadi, garchi u tekislikda yotsa ham.

### Hayotiy misol
Ossillografda noma'lum chastotani ma'lum generator bilan taqqoslash uchun Lissaju shaklidan foydalaniladi: shakl qotib turgan paytda chastotalar nisbati aniq butun sonlardan iborat bo'ladi. Lazerli shoularda ham shu shakllar chiziladi.`,
      formulas: [
        { latex: 'x = A \\sin(2\\pi a t + \\delta)', label: 'Gorizontal tebranish' },
        { latex: 'y = A \\sin(2\\pi b t)', label: 'Vertikal tebranish' },
        { latex: '\\frac{\\nu_x}{\\nu_y} = \\frac{a}{b}', label: 'Chastotalar nisbati' },
        { latex: 'x^2 + y^2 = A^2', label: 'Teng chastota, faza farqi 90° — aylana' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\frac{\\nu_x}{\\nu_y} = \\frac{a}{b}',
        paramA: { key: 'a', label: 'Gorizontal chastota a', unit: 'Hz', min: 1, max: 6, step: 1, value: 3 },
        paramB: { key: 'b', label: 'Vertikal chastota b', unit: 'Hz', min: 1, max: 6, step: 1, value: 2 },
      },
    },
    {
      code: '6.15',
      slug: 'tovush-tepkisi',
      order: 15,
      titleUz: 'Tovush tepkisi (aks sado)',
      titleEn: 'Echo',
      difficulty: 'OSON',
      summary: "To'siqdan qaytgan tovush: masofani qaytish vaqtidan topish.",
      keywords: ['aks sado', 'exo', 'tovush tezligi', 'exolot', 'echo'],
      theory: `Tovush to'lqini qoya yoki devorga urilib qaytadi va biz uni aks sado sifatida eshitamiz. Tovush to'siqqa borib kelgani uchun u ikki baravar masofani bosadi.

Quloq ikki tovushni ular orasida kamida 0,1 sekund o'tgandagina alohida eshitadi. Shuning uchun aks sado to'siq taxminan 17 metrdan uzoq bo'lganda seziladi. Yaqin devordan qaytgan tovush asosiy tovushga qo'shilib, uni faqat cho'zadi: bu hodisa **reverberatsiya** deyiladi.

Havodagi tovush tezligi temperaturaga bog'liq: 0 °C da 331 m/s, 20 °C da 343 m/s. Issiq havoda molekulalar tezroq harakatlanadi va siqilish to'lqini ham tezroq tarqaladi.

### Hayotiy misol
Ko'rshapalak ultratovush chiqarib, qaytgan sadodan hasharotning o'rnini topadi. Kema exoloti dengiz chuqurligini, ultratovush apparati esa ichki organlarning joylashuvini xuddi shu usulda aniqlaydi.`,
      formulas: [
        { latex: 't = \\frac{2d}{c}', label: 'Sadoning qaytish vaqti' },
        { latex: 'd = \\frac{c t}{2}', label: "To'siqqacha masofa" },
        { latex: 'c = 331{,}3 \\sqrt{1 + \\frac{T}{273{,}15}}', label: 'Havoda tovush tezligi (T — °C da)' },
        { latex: 'd_{min} = \\frac{c \\cdot 0{,}1\\ \\text{s}}{2} \\approx 17\\ \\text{m}', label: 'Alohida eshitish chegarasi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 't = \\frac{2d}{c}',
        paramA: { key: 'd', label: "To'siqqacha masofa d", unit: 'm', min: 5, max: 500, step: 5, value: 170 },
        paramB: { key: 'T', label: 'Havo temperaturasi', unit: '°C', min: -30, max: 50, step: 1, value: 20 },
      },
    },
    {
      code: '6.16',
      slug: 'tovush-balandligi-va-tembri',
      order: 16,
      titleUz: 'Tovush balandligi va tembri',
      titleEn: 'Pitch and timbre',
      difficulty: 'ORTA',
      summary: 'Chastota tovush balandligini, obertonlar tarkibi esa tembrni belgilaydi.',
      keywords: ['tovush balandligi', 'tembr', 'oberton', 'garmonika', 'timbre'],
      theory: `Musiqiy tovushning uchta asosiy belgisi bor. **Balandligi** asosiy chastotaga bog'liq: chastota katta bo'lsa, tovush ingichka. **Qattiqligi** tebranish amplitudasi bilan belgilanadi. **Tembri** esa ovozning «rangi» — skripka va nayni bir xil notada ham ajratib turadigan xususiyat.

Haqiqiy tor yoki havo ustuni faqat bitta chastotada tebranmaydi. Asosiy ton bilan birga undan 2, 3, 4 va hokazo marta katta chastotali **obertonlar** ham hosil bo'ladi. Ularning nisbiy kuchi har bir asbobda har xil.

Obertonlar qo'shilganda to'lqin shakli o'zgaradi, ammo davri o'zgarmaydi. Shuning uchun quloq bir xil balandlikni, lekin boshqa tembrni eshitadi. Obertonsiz toza sinus tovush kamertondagidek «quruq» eshitiladi.

### Hayotiy misol
Orkestr sozlanishda «lya» notasi — 440 Hz dan foydalanadi. Hamma asbob bir xil balandlikda chalsa ham, ularni ko'zni yumib farqlash mumkin. Sintezator esa obertonlarni qo'shib, istalgan asbob ovozini yasaydi.`,
      formulas: [
        { latex: 'T = \\frac{1}{\\nu}', label: 'Tebranish davri' },
        { latex: '\\lambda = \\frac{c}{\\nu}', label: "To'lqin uzunligi" },
        { latex: '\\nu_n = n \\nu_1', label: 'Obertonlar chastotasi' },
        { latex: 'y = \\sum A_n \\sin(2\\pi n \\nu_1 t)', label: 'Murakkab tovush' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'y = \\sum A_n \\sin(2\\pi n \\nu_1 t)',
        paramA: { key: 'f', label: 'Asosiy chastota ν', unit: 'Hz', min: 100, max: 2000, step: 10, value: 440 },
        paramB: { key: 'a2', label: 'Ikkinchi garmonika ulushi', unit: '', min: 0, max: 1, step: 0.05, value: 0.5 },
      },
    },
    {
      code: '6.17',
      slug: 'dopler-effekti',
      order: 17,
      titleUz: 'Dopler effekti',
      titleEn: 'Doppler effect',
      difficulty: 'ORTA',
      summary: "Manba yaqinlashganda tovush ingichkalashadi, uzoqlashganda yo'g'onlashadi.",
      keywords: ['Dopler', 'chastota siljishi', 'harakatlanuvchi manba', 'tovush', 'Doppler'],
      theory: `Tez yordam mashinasi yaqinlashayotganda sirenasi ingichkaroq, uzoqlashayotganda yo'g'onroq eshitiladi. Bu Dopler effekti: manba yoki kuzatuvchi harakatlanganda qabul qilinadigan chastota o'zgaradi.

Harakatlanayotgan manba har bir keyingi to'lqin frontini oldinroq nuqtadan chiqaradi. Uning oldida frontlar **zichlashadi** — to'lqin uzunligi qisqaradi va chastota ortadi. Orqasida esa frontlar siyraklashadi va chastota kamayadi.

Tovushning havodagi tezligi manba harakatidan o'zgarmaydi, o'zgaradigan narsa faqat to'lqin uzunligi. Manba tezligi tovush tezligiga yaqinlashganda oldingi frontlar bir joyga to'planib qoladi va formula o'z kuchini yo'qotadi.

### Hayotiy misol
Yo'l radari avtomobildan qaytgan to'lqin chastotasidan tezlikni aniqlaydi, shifokor esa ultratovushli Dopler bilan qon oqimini o'lchaydi. Astronomlar uzoq galaktikalar yorug'ligining qizilga siljishidan koinot kengayayotganini bilishgan.`,
      formulas: [
        { latex: '\\nu = \\nu_0 \\frac{c}{c - v}', label: 'Manba yaqinlashganda' },
        { latex: '\\nu = \\nu_0 \\frac{c}{c + v}', label: 'Manba uzoqlashganda' },
        { latex: '\\lambda = \\frac{c - v}{\\nu_0}', label: "Manba oldidagi to'lqin uzunligi" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\nu = \\nu_0 \\frac{c}{c - v}',
        paramA: { key: 'v', label: 'Manba tezligi v', unit: 'm/s', min: 0, max: 300, step: 1, value: 100 },
        paramB: { key: 'f0', label: 'Manba chastotasi ν0', unit: 'Hz', min: 100, max: 2000, step: 10, value: 440 },
      },
    },
    {
      code: '6.18',
      slug: 'zarba-tolqini',
      order: 18,
      titleUz: "Zarba to'lqini",
      titleEn: 'Shock wave',
      difficulty: 'QIYIN',
      summary: "Tovushdan tez uchgan jism orqasida konus shaklidagi zarba to'lqini hosil bo'ladi.",
      keywords: ["zarba to'lqini", 'Max soni', 'Max konusi', 'tovushdan tez', 'sonic boom'],
      theory: `Manba tovushdan tez harakatlansa, u o'zi chiqargan to'lqin frontlarini ortda qoldiradi. Barcha frontlarga urinma bo'lgan umumiy sirt — **Max konusi** hosil bo'ladi. Unda bosim, zichlik va temperatura keskin sakraydi: bu zarba to'lqini.

Jism tezligining tovush tezligiga nisbati **Max soni** deyiladi. Max soni 1 dan kichik bo'lsa konus yo'q, 1 dan katta bo'lsa konus paydo bo'ladi va tezlik ortgan sari torayadi.

Konus samolyot bilan birga harakatlanadi. Shuning uchun gumburlash samolyot tovush to'sig'ini kesib o'tgan bitta paytda emas, balki konus yetib borgan har bir joyda eshitiladi. Samolyot ustingizdan o'tib ketgandan keyingina tovush keladi.

### Hayotiy misol
Qamchi uchi tovushdan tez harakatlangani uchun qarsillaydi — bu kichik zarba to'lqini. Tez kema suvda qoldiradigan uchburchak iz ham shunga o'xshash tarzda hosil bo'ladi. Momaqaldiroq esa chaqmoq keskin qizdirgan havoning zarba to'lqinidir.`,
      formulas: [
        { latex: 'M = \\frac{v}{c}', label: 'Max soni' },
        { latex: '\\sin\\alpha = \\frac{c}{v} = \\frac{1}{M}', label: 'Max konusining yarim burchagi' },
        { latex: 'c = 331{,}3 \\sqrt{1 + \\frac{T}{273{,}15}}', label: 'Havoda tovush tezligi (T — °C da)' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\sin\\alpha = \\frac{c}{v} = \\frac{1}{M}',
        paramA: { key: 'v', label: 'Samolyot tezligi v', unit: 'm/s', min: 100, max: 1200, step: 10, value: 500 },
        paramB: { key: 'T', label: 'Havo temperaturasi', unit: '°C', min: -60, max: 40, step: 1, value: -50 },
      },
    },
    {
      code: '6.19',
      slug: 'faza-va-siklik-chastota',
      order: 19,
      titleUz: 'Faza va siklik chastota',
      titleEn: 'Phase and Angular Frequency',
      difficulty: 'ORTA',
      summary: "Ikki shar aylanada yugurmoqda, soyalari esa yuqoriga-pastga tebranadi. Birini boshqasidan oldinga suring va faza nima ekanini ko'ring.",
      keywords: ['faza', "boshlang'ich faza", 'siklik chastota', 'garmonik tebranish', 'faza siljishi', 'davr', 'phase and angular frequency'],
      theory: `Aylana bo'ylab tekis harakatlanayotgan nuqtaning soyasi to'g'ri chiziqda **garmonik tebranadi**. Shuning uchun tebranishni aylana yordamida tasvirlash qulay: bir marta aylanish — bitta tebranish.

**Siklik chastota** ω nuqta bir sekundda necha radianga burilishini ko'rsatadi. Bitta aylanish 2π radian, shuning uchun ω = 2πν. Chastota 1 Hz bo'lsa, ω = 6,28 rad/s.

Kosinus ichidagi ωt + φ₀ ifoda **faza** deyiladi: u tebranish hozir qaysi bosqichda ekanini aytadi. φ₀ — boshlang'ich faza, ya'ni t = 0 dagi holat. Ikki tebranish fazasi 180° ga farq qilsa, ular doim bir-biriga qarama-qarshi harakat qiladi, 360° ga farq qilsa, farqi umuman sezilmaydi.

### Hayotiy misol
Shovqinni yo'qotuvchi quloqchin aynan shunga asoslangan: mikrofon tashqi shovqinni eshitadi, karnay esa fazasi 180° ga siljigan tovush chiqaradi va ikkalasi bir-birini so'ndiradi.`,
      formulas: [
        { latex: 'x = A \\cos(\\omega t + \\varphi_0)', label: 'Garmonik tebranish' },
        { latex: '\\omega = 2 \\pi \\nu = \\frac{2 \\pi}{T}', label: 'Siklik chastota' },
        { latex: '\\Delta t = \\frac{\\varphi_0}{\\omega}', label: 'Fazaga mos vaqt siljishi' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'x = A \\cos(\\omega t + \\varphi_0)',
        paramA: { key: 'f', label: 'Chastota ν', unit: 'Hz', min: 0.1, max: 2, step: 0.05, value: 0.5 },
        paramB: { key: 'a', label: "Boshlang'ich faza φ₀", unit: '°', min: 0, max: 360, step: 5, value: 60 },
      },
    },
    {
      code: '6.20',
      slug: 'tebranishda-energiya',
      order: 20,
      titleUz: 'Tebranishda energiyaning aylanishi',
      titleEn: 'Energy in Oscillation',
      difficulty: 'OSON',
      summary: "Shar chuqurda yugurmoqda: chetda butun energiya potensial, tubida esa kinetik. Yig'indisi doim bir xil balandlikda turadi.",
      keywords: ['tebranish energiyasi', 'potensial energiya', 'kinetik energiya', 'prujina', 'amplituda', 'energiya saqlanishi', 'energy in oscillation'],
      theory: `Prujinani tortib qo'yib yuborsak, unda to'plangan energiya harakatga aylana boshlaydi. Muvozanat nuqtasida prujina cho'zilmagan, shuning uchun u yerda hamma energiya **kinetik** va tezlik eng katta. Chetki nuqtada yuk bir lahza to'xtaydi: hamma energiya **potensial**.

Yig'indi o'zgarmaydi va amplitudaning **kvadratiga** bog'liq: E = kA²/2. Amplituda 2 marta ortsa, energiya 4 marta ortadi.

Bitta tebranish davomida energiya ikki marta kinetikka va ikki marta potensialga aylanadi. Shuning uchun energiyalar siljishdan **ikki marta tez** tebranadi. Ular o'rtada emas, A/√2 ≈ 0,7A siljishda tenglashadi.

### Hayotiy misol
Arg'imchoqni eslang: eng pastda shamol yuzingizga uradi, eng yuqorida bir zum to'xtaysiz. Har safar biroz turtib yuborish faqat ishqalanish yeb qo'ygan energiyani to'ldiradi.`,
      formulas: [
        { latex: 'E = \\frac{k A^2}{2}', label: "To'la energiya" },
        { latex: '\\frac{m v^2}{2} + \\frac{k x^2}{2} = const', label: 'Energiyaning saqlanishi' },
        { latex: 'v_0 = A \\sqrt{\\frac{k}{m}}', label: 'Eng katta tezlik' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'E = \\frac{k A^2}{2}',
        paramA: { key: 'k', label: 'Prujina bikrligi k', unit: 'N/m', min: 10, max: 200, step: 5, value: 50 },
        paramB: { key: 'A', label: 'Amplituda A', unit: 'cm', min: 2, max: 30, step: 1, value: 10 },
      },
    },
    {
      code: '6.21',
      slug: 'tovush-qattiqligi',
      order: 21,
      titleUz: 'Tovush intensivligi va qattiqligi',
      titleEn: 'Sound Intensity and Loudness',
      difficulty: 'OSON',
      summary: 'Odamni karnaydan uzoqlashtiring va detsibel shkalasini kuzating: shivirlashdan reaktiv samolyotgacha bir trillion marta farq bor.',
      keywords: ['tovush qattiqligi', 'detsibel', 'intensivlik', 'eshitish chegarasi', "og'riq chegarasi", 'shovqin', 'sound intensity and loudness'],
      theory: `**Intensivlik** — tovush to'lqini har sekundda 1 m² yuzadan olib o'tadigan energiya. Tovush sharsimon tarqaladi, shuning uchun masofa 2 marta ortsa, intensivlik 4 marta kamayadi.

Quloq juda keng oraliqni sezadi: eng zaif tovush 10⁻¹² W/m², og'riqli tovush esa 1 W/m² atrofida. Bunday sonlar noqulay, shu sababli logarifmik **detsibel** shkalasi ishlatiladi. Intensivlik 10 marta ortsa, daraja 10 dB ga ko'tariladi, 100 marta ortsa — 20 dB ga.

Shuning uchun o'nta bir xil karnay bittasidan 10 marta emas, atigi 10 dB baland. Odamga esa bu taxminan 2 marta qattiqroqdek tuyuladi.

### Hayotiy misol
85 dB dan baland tovushni uzoq eshitish quloqqa zarar qiladi. Quloqchindagi musiqani yoningizdagi odam ham eshitayotgan bo'lsa, ovozni pasaytirish vaqti kelgan: yo'qolgan eshitish qobiliyati qaytmaydi.`,
      formulas: [
        { latex: 'I = \\frac{P}{4 \\pi r^2}', label: 'Tovush intensivligi' },
        { latex: 'L = 10 \\log_{10} \\frac{I}{I_0}', label: 'Tovush darajasi, dB' },
        { latex: 'I_0 = 10^{-12}', label: 'Eshitish chegarasi, W/m²' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'I = \\frac{P}{4 \\pi r^2}',
        paramA: { key: 'x', label: 'Karnay quvvati 10^x W', unit: '', min: -6, max: 2, step: 0.1, value: -3 },
        paramB: { key: 'r', label: 'Masofa r', unit: 'm', min: 1, max: 100, step: 1, value: 5 },
      },
    },
    {
      code: '6.22',
      slug: 'infratovush-va-ultratovush',
      order: 22,
      titleUz: 'Infratovush va ultratovush',
      titleEn: 'Infrasound and Ultrasound',
      difficulty: 'ORTA',
      summary: "Kema suvga tovush yuboradi va aks sadosini tutadi. Chastotani oshiring: to'lqin qisqarib, mayda baliqni ham ko'radi, lekin uzoqqa yetolmay qoladi.",
      keywords: ['ultratovush', 'infratovush', 'exolokatsiya', 'gidrolokator', 'UTT', 'delfin', "ko'rshapalak", 'infrasound and ultrasound'],
      theory: `Odam 20 Hz dan 20 000 Hz gacha bo'lgan tovushni eshitadi. Undan pasti **infratovush**, yuqorisi **ultratovush**. Bular ham oddiy tovush to'lqini, faqat qulog'imiz ularni sezmaydi.

Ultratovushning to'lqini qisqa, shuning uchun u tor dasta bo'lib tarqaladi va **mayda narsalardan** ham qaytadi: to'lqin undan uzun bo'lsa, jismni «aylanib o'tadi». Lekin yutilish chastota kvadratiga proporsional: juda yuqori chastotali tovush suvda ham tez so'nadi. Infratovush esa minglab kilometrga yetib boradi.

Impuls yuborib, aks sado vaqtini o'lchasak, masofani topamiz. Ko'rshapalak va delfin aynan shunday ov qiladi, bu **exolokatsiya**.

### Hayotiy misol
Shifokor ultratovush yordamida bolani tug'ilmasdan oldin ko'radi. Fillar bir-biri bilan infratovushda bir necha kilometrdan «gaplashadi», zilzila va vulqonni ham infratovush oldindan sezdiradi.`,
      formulas: [
        { latex: 'd = \\frac{v t}{2}', label: "Aks sado bo'yicha masofa" },
        { latex: '\\lambda = \\frac{v}{\\nu}', label: "To'lqin uzunligi" },
        { latex: '20 \\le \\nu \\le 20000', label: 'Odam eshitadigan tovush, Hz' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'd = \\frac{v t}{2}',
        paramA: { key: 'x', label: 'Chastota 10^x Hz', unit: '', min: 0, max: 7, step: 0.05, value: 3 },
        paramB: { key: 'd', label: 'Baliqqacha chuqurlik d', unit: 'm', min: 1, max: 200, step: 1, value: 40 },
      },
    },
    {
      code: '6.23',
      slug: 'tolqin-difraksiyasi',
      order: 23,
      titleUz: "To'lqin difraksiyasi",
      titleEn: 'Diffraction of Waves',
      difficulty: 'ORTA',
      summary: "Suv to'lqinini tirqishdan o'tkazing. Tirqish keng bo'lsa, to'lqin to'g'ri ketadi, torayganda esa yelpig'ichdek har tomonga yoyiladi.",
      keywords: ['difraksiya', 'tirqish', 'gyuygens prinsipi', "suv to'lqini", "to'lqin uzunligi", "to'siq", 'diffraction of waves'],
      theory: `To'lqin to'siqqa duch kelganda uning chetidan **egilib o'tadi**. Bu hodisa **difraksiya**. Gyuygens prinsipiga ko'ra, tirqishga yetib kelgan to'lqinning har bir nuqtasi yangi kichik to'lqin manbai bo'ladi, ularning yig'indisi esa keyingi manzarani beradi.

Hammasini **b/λ nisbat** hal qiladi. Tirqish to'lqindan ancha keng bo'lsa, to'lqin deyarli to'g'ri ketadi va orqada «soya» qoladi. Tirqish to'lqin uzunligiga yaqinlashsa, dasta tobora kengroq yoyiladi. b ≤ λ bo'lganda tirqish oddiy nuqtaviy manbadek ishlaydi.

Difraksiya har qanday to'lqinda bor: suvda, tovushda, yorug'likda va hatto elektronlarda.

### Hayotiy misol
Ko'cha muyulishidagi odamni ko'rmaysiz, lekin ovozini eshitasiz: tovush to'lqini 1 m atrofida va binoni bemalol aylanib o'tadi, yorug'lik to'lqini esa millimetrning mingdan biridan ham qisqa. Portdagi to'lqinqaytargichlarning kirish joyi ham shu hisob bilan quriladi.`,
      formulas: [
        { latex: 'b \\sin \\alpha = \\lambda', label: "Birinchi so'nish yo'nalishi" },
        { latex: 'v = \\lambda \\nu', label: "To'lqin tezligi" },
        { latex: 'b \\le \\lambda', label: "To'liq yoyilish sharti" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'b \\sin \\alpha = \\lambda',
        paramA: { key: 'L', label: "To'lqin uzunligi λ", unit: 'cm', min: 1, max: 5, step: 0.25, value: 1.5 },
        paramB: { key: 'b', label: 'Tirqish kengligi b', unit: 'cm', min: 1, max: 15, step: 0.5, value: 9 },
      },
    },
  ],
};
