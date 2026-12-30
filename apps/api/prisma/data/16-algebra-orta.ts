import type { SectionSeed } from './types';

const ACCENT = '#2563EB';

export const algebraOrta: SectionSeed = {
  subject: 'matematika',
  code: '16',
  slug: 'algebra-orta',
  order: 16,
  titleUz: 'Algebra va analiz: o‘rta',
  titleEn: 'Algebra and calculus: intermediate',
  description:
    'Ikki o‘zgaruvchili funksiyalar, tekisliklar sistemasi, vektor ko‘paytmalar, kvadrikalar, ehtimollik va splayn sirtlar.',
  icon: 'axis',
  color: ACCENT,
  topics: [
    {
      code: '16.1',
      slug: 'ikki-ozgaruvchili-funksiya',
      order: 1,
      titleUz: "Ikki o'zgaruvchili funksiya grafigi",
      titleEn: 'Graph of a Function of Two Variables',
      difficulty: 'ORTA',
      summary: "To'rtta sirtdan birini tanlang va sharchani uning ustida suring. Har bir (x; y) nuqtaga bitta balandlik z = f(x; y) mos keladi.",
      keywords: ['funksiya', "ikki o'zgaruvchi", 'sirt', 'grafik', 'kesim', 'graph of a function of two variables'],
      theory: `y = f(x) funksiyaning grafigi — egri chiziq. Agar natija ikkita songa bog'liq bo'lsa, z = f(x; y) deb yozamiz va grafik **sirt**ga aylanadi: (x; y) — poldagi joy, z — shu joy ustidagi balandlik.

Sirtni tushunishning eng yaxshi yo'li — uni **kesish**. y ni qotirib, faqat x ni o'zgartirsak, oddiy egri chiziq chiqadi. Sahnada qizil chiziq shunday kesim, yashili esa x qotirilgandagi kesim.

Har bir (x; y) uchun z faqat bitta. Shuning uchun butun sferani bitta funksiya bilan yozib bo'lmaydi: uning har bir ichki nuqtasi ustida ikki balandlik bor. Tepalik, egar, to'lqin va chodir — to'rt xil formula, to'rt xil relyef.

### Hayotiy misol
Tog' xaritasi — tayyor misol: kenglik va uzunlik kiritiladi, dengiz sathidan balandlik chiqadi. Xonadagi harorat ham nuqtaga bog'liq funksiya. Do'kondagi hisob ham shunday: narx olma va nonning miqdoriga, ya'ni ikki songa bog'liq.`,
      formulas: [
        { latex: 'z = f(x;\\, y)', label: "Ikki o'zgaruvchili funksiya" },
        { latex: 'z = f(x;\\, y_0)', label: "y o'zgarmas bo'lgandagi kesim" },
        { latex: 'z = 4 e^{-r^2/2.2}', label: "Tepalik (r — cho'qqigacha masofa)" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'z = f(x;\\, y)',
        paramA: { key: 'x', label: 'x koordinata', unit: '', min: -3, max: 3, step: 0.1, value: -1 },
        paramB: { key: 'y', label: 'y koordinata', unit: '', min: -3, max: 3, step: 0.1, value: 0.5 },
      },
    },
    {
      code: '16.2',
      slug: 'uch-tekislik-sistemasi',
      order: 2,
      titleUz: "Uch noma'lumli sistema: uch tekislik",
      titleEn: 'Three Unknowns, Three Planes',
      difficulty: 'ORTA',
      summary: 'Uchta shisha tekislikni suring. Ular bitta nuqtada uchrashadi — shu nuqta tenglamalar sistemasining yechimi.',
      keywords: ['chiziqli tenglamalar sistemasi', 'tekislik', 'yechim', 'kesishish nuqtasi', 'kramer', 'three unknowns, three planes'],
      theory: `Ikki noma'lumli tenglama tekislikda to'g'ri chiziq beradi, uch noma'lumli tenglama esa fazoda — **tekislik**. Demak, uch tenglamali sistema — bu uchta tekislik, yechim esa ularning uchalasiga ham tegishli nuqta.

Ikki tekislik odatda to'g'ri chiziq bo'ylab kesishadi (sahnadagi oq chiziqlar). Uchinchi tekislik o'sha chiziqni bitta nuqtada teshib o'tadi: (x; y; z) topildi.

Yechish usuli ham ko'rinib turadi: birinchi tenglamadan ikkinchisini ayirsak, 2y = a − b qoladi. O'ng tomondagi son o'zgarsa, tekislik burilmaydi, faqat **parallel suriladi**, yechim nuqtasi ham shunga qarab siljiydi. Agar tekisliklar maxsus joylashsa, yechim bo'lmasligi yoki cheksiz ko'p bo'lishi mumkin.

### Hayotiy misol
Xona burchagi — jonli misol: ikki devor va pol bitta nuqtada uchrashadi. Telefon GPS uchun bir nechta yo'ldoshdan kelgan tenglamalarni yechadi. Oshpaz oqsil, yog' va uglevod miqdorini uch xil mahsulot bilan tenglaganda ham uch noma'lumli sistemani yechadi.`,
      formulas: [
        { latex: 'x + y + z = a', label: 'Birinchi tekislik' },
        { latex: 'x - y + z = b', label: 'Ikkinchi tekislik' },
        { latex: 'y = \\frac{a - b}{2},\\; z = \\frac{a - c}{2},\\; x = \\frac{b + c}{2}', label: 'Sistemaning yechimi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'x + y + z = a',
        paramA: { key: 'a', label: 'Birinchi tenglama: a', unit: '', min: -4, max: 4, step: 0.5, value: 3 },
        paramB: { key: 'b', label: 'Ikkinchi tenglama: b', unit: '', min: -4, max: 4, step: 0.5, value: 0 },
      },
    },
    {
      code: '16.3',
      slug: 'tekisliklar-joylashuvi',
      order: 3,
      titleUz: "Tekisliklarning o'zaro joylashuvi",
      titleEn: 'How Two Planes Can Lie',
      difficulty: 'ORTA',
      summary: 'Sariq tekislikni burib, yashil tekislikka parallel qiling, ustma-ust tushiring yoki kesishtiring. Uch holatning sonlardagi izini toping.',
      keywords: ['parallel tekisliklar', 'ustma-ust', "kesishish chizig'i", 'normal vektor', 'ikki tekislik orasidagi burchak', 'how two planes can lie'],
      theory: `Ikki tekislik uchun faqat uch imkoniyat bor: ular **parallel**, **ustma-ust** yoki to'g'ri chiziq bo'ylab **kesishadi**. Boshqa holat yo'q: ikki tekislik faqat bitta nuqtada uchrasha olmaydi.

Hammasini **normal vektor** — tekislikka tik strelka hal qiladi. z = ax + by + c uchun u (−a; −b; 1). Normallar parallel bo'lsa, ya'ni a va b mos kelsa, tekisliklar parallel yoki ustma-ust. Qaysi biri ekanini c aytadi.

Normallar parallel bo'lmasa, tekisliklar albatta kesishadi. Ular orasidagi burchak normallar orasidagi burchakka teng, burchak 90° bo'lishi uchun normallarning skalyar ko'paytmasi nol bo'lishi kerak.

### Hayotiy misol
Javon taxtalari — parallel tekisliklar, ochiq kitob varaqlari kitob muqovasi orqasida, ya'ni to'g'ri chiziqda kesishadi. Usta devorning polga tikligini aynan 90° bilan tekshiradi. Ikki oynali derazadagi oynalar qat'iy parallel bo'lishi shart, aks holda manzara ikkilanib ko'rinadi.`,
      formulas: [
        { latex: '\\cos\\varphi = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|}', label: 'Tekisliklar orasidagi burchak' },
        { latex: '\\vec{n} = (-a;\\, -b;\\, 1)', label: 'Tekislikning normal vektori' },
        { latex: 'd = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2 + 1}}', label: 'Parallel tekisliklar orasidagi masofa' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\cos\\varphi = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|}',
        paramA: { key: 'a', label: "x bo'yicha qiyalik a", unit: '', min: -2, max: 2, step: 0.1, value: -0.3 },
        paramB: { key: 'b', label: "y bo'yicha qiyalik b", unit: '', min: -1, max: 1, step: 0.1, value: 0.2 },
      },
    },
    {
      code: '16.4',
      slug: 'skalyar-kopaytma',
      order: 4,
      titleUz: "Skalyar ko'paytma va burchak",
      titleEn: 'The Dot Product and the Angle',
      difficulty: 'ORTA',
      summary: "Qizil vektorni aylantiring va uning soyasiga qarang. Skalyar ko'paytma — bir vektor uzunligi ikkinchisining soyasiga ko'paytirilgani.",
      keywords: ["skalyar ko'paytma", 'proyeksiya', 'kosinus', 'burchak', 'perpendikulyar', 'the dot product and the angle'],
      theory: `Ikki vektorni ko'paytirib **son** olish mumkin. Tepadan yorug'lik tushsa, b vektor a chizig'iga soya soladi. Soyaning uzunligi |b|·cos φ — bu **proyeksiya**. Skalyar ko'paytma: a uzunligi × b ning soyasi.

Burchak o'tkir bo'lsa natija musbat, 90° da soya yo'qoladi va natija **nol**, o'tmas burchakda esa soya teskari tomonga tushadi va natija manfiy. Shuning uchun a·b = 0 — perpendikulyarlikning eng qulay belgisi.

Koordinatalarda hisoblash juda oson: mos sonlarni ko'paytirib qo'shamiz. (1; 2; 3)·(4; 0; −1) = 4 + 0 − 3 = 1. Bundan teskarisiga, burchakni ham topish mumkin: cos φ = a·b/(|a||b|).

### Hayotiy misol
Chanani arqon bilan tortganingizda foydali ish kuch va yo'lning skalyar ko'paytmasiga teng: arqon qancha tik bo'lsa, foydasi shuncha kam. Quyosh paneli ham nurlarga to'g'ri qaraganda eng ko'p quvvat oladi. Kompyuter o'yini esa shu amal bilan yuzani qanchalik yoritishni hisoblaydi.`,
      formulas: [
        { latex: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\varphi', label: "Ta'rif" },
        { latex: '\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3', label: 'Koordinatalar orqali' },
        { latex: '\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0', label: 'Perpendikulyarlik sharti' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\varphi',
        paramA: { key: 'a', label: 'a vektor uzunligi', unit: '', min: 1, max: 5, step: 0.5, value: 4 },
        paramB: { key: 'b', label: 'b vektor uzunligi', unit: '', min: 1, max: 4, step: 0.5, value: 3 },
      },
    },
    {
      code: '16.5',
      slug: 'vektor-kopaytma',
      order: 5,
      titleUz: "Vektor ko'paytma",
      titleEn: 'The Cross Product',
      difficulty: 'ORTA',
      summary: 'Gayka kalitini buring: ikki vektordan ularga tik uchinchisi chiqadi. Uning uzunligi parallelogramm yuziga teng.',
      keywords: ["vektor ko'paytma", 'parallelogramm yuzi', "o'ng vint qoidasi", 'kuch momenti', 'normal', 'the cross product'],
      theory: `Skalyar ko'paytma son beradi, **vektor ko'paytma** esa yangi vektor. U ikkala vektorga ham tik turadi, uzunligi esa a va b ustiga qurilgan parallelogrammning **yuziga** teng: |a||b|sin φ.

Yo'nalishini o'ng vint qoidasi aytadi: vintni a dan b ga buraymiz — u qayerga yursa, a × b ham o'sha tomonga qaraydi. Shuning uchun tartib muhim: b × a — xuddi shunday uzun, lekin teskari.

Vektorlar parallel bo'lsa, parallelogramm yassilanadi va natija nol. Burchak 90° bo'lganda yuza eng katta. Yarmi esa uchburchak yuzini beradi: fazodagi istalgan uchburchak yuzi shu usulda bir zumda topiladi.

### Hayotiy misol
Gayka kalitining burash kuchi — moment ham vektor ko'paytma: yelka × kuch. Kalit uzunroq bo'lsa yoki uni tik tortsangiz, gayka osonroq buraladi. Kompyuter grafikasida har bir uchburchakning qaysi tomonga qaragani shu amal bilan topiladi, dvigateldagi simga ta'sir etuvchi kuch ham shunday hisoblanadi.`,
      formulas: [
        { latex: '|\\vec{a} \\times \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin\\varphi', label: 'Uzunligi — parallelogramm yuzi' },
        { latex: '\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}', label: 'Tartib almashsa, ishora almashadi' },
        { latex: 'S = \\frac{1}{2} |\\vec{a} \\times \\vec{b}|', label: 'Uchburchak yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '|\\vec{a} \\times \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin\\varphi',
        paramA: { key: 'a', label: 'a vektor uzunligi', unit: '', min: 1, max: 4, step: 0.5, value: 3 },
        paramB: { key: 'b', label: 'b vektor uzunligi', unit: '', min: 1, max: 4, step: 0.5, value: 2 },
      },
    },
    {
      code: '16.6',
      slug: 'aralash-kopaytma',
      order: 6,
      titleUz: "Aralash ko'paytma va hajm",
      titleEn: 'The Triple Product and Volume',
      difficulty: 'ORTA',
      summary: "Karta dastasini qiyshaytiring: shakli o'zgaradi, hajmi esa yo'q. Aralash ko'paytma aynan shu hajmni beradi.",
      keywords: ["aralash ko'paytma", 'parallelepiped hajmi', 'determinant', 'komplanar vektorlar', 'the triple product and volume'],
      theory: `Uchta vektor bitta nuqtadan chiqsa, ular ustiga qiyshiq quti — **parallelepiped** quriladi. Uning hajmini **aralash ko'paytma** beradi: avval b × c vektor ko'paytma, keyin a bilan skalyar ko'paytma.

Buning ma'nosi sodda: vektor ko'paytma asos yuzini beradi, skalyar ko'paytma esa balandlikni ajratib oladi. Yuza × balandlik = hajm. Yon qirra qancha qiyshaymasin, balandlik o'zgarmasa hajm ham o'zgarmaydi. Karta dastasi buni yaqqol ko'rsatadi.

Natija **nol** bo'lsa, quti yassilangan: uchala vektor bitta tekislikda yotadi, ya'ni komplanar. Ishorasi esa vektorlar o'ng yoki chap uchlik hosil qilishini aytadi. Olti barobar kichigi — shu vektorlarga qurilgan tetraedr hajmi.

### Hayotiy misol
Konchilar qiya qatlamdagi ruda hajmini shunday baholaydi. Kristallografiyada atom katakchasining hajmi uch qirra vektori orqali topiladi: osh tuzi katagi ham shunday hisoblangan. 3D dasturlar murakkab modelni tetraedrlarga bo'lib, butun hajmini shu formula bilan yig'adi.`,
      formulas: [
        { latex: 'V = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|', label: 'Parallelepiped hajmi' },
        { latex: '\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = 0', label: 'Vektorlar bitta tekislikda' },
        { latex: 'V = \\frac{1}{6} |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|', label: 'Tetraedr hajmi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|',
        paramA: { key: 'a', label: 'a vektor uzunligi', unit: '', min: 1, max: 4, step: 0.5, value: 3 },
        paramB: { key: 'b', label: 'b vektor uzunligi', unit: '', min: 1, max: 3.5, step: 0.5, value: 2 },
      },
    },
    {
      code: '16.7',
      slug: 'elliptik-paraboloid',
      order: 7,
      titleUz: 'Elliptik paraboloid',
      titleEn: 'The Elliptic Paraboloid',
      difficulty: 'ORTA',
      summary: "Kosani ikki tomonga har xil cho'zing. Kesim ellipsga aylanadi, sharcha esa ikki yo'nalishda ikki xil tezlikda tebranadi.",
      keywords: ['elliptik paraboloid', 'ellips', 'kesim', "yarim o'q", 'lissaju', 'the elliptic paraboloid'],
      theory: `Aylanma paraboloidni bir tomonga cho'zsak, **elliptik paraboloid** hosil bo'ladi: z = x²/a² + y²/b². Endi u x va y yo'nalishlarida har xil tezlikda ko'tariladi. a qancha katta bo'lsa, kosa shu tomonga shuncha yotiq.

Gorizontal kesim — **ellips**, yarim o'qlari a√h va b√h. Tik tekisliklar bilan kesimlar esa parabolalar. Kesim yuzi πabh balandlikka to'g'ri proporsional: suv sathi ikki marta ko'tarilsa, ko'zgu yuzi ham ikki marta kattalashadi.

Kosa tubiga sharcha qo'yib turtsangiz, u ikki yo'nalishda ikki xil davr bilan tebranadi: tik tomonga tezroq, yotiq tomonga sekinroq. Ikki tebranish qo'shilib, chiroyli **Lissaju** chizig'ini chizadi.

### Hayotiy misol
Skeytbord hovuzi, vanna va lavabo shu shaklga yaqin. Muhandis har qanday silliq chuqurning tubini elliptik paraboloid bilan almashtiradi: kichik tebranishlarni hisoblash uchun shu yetarli. Uzun antennalar ham ba'zan elliptik qilib yasaladi: nur bir tomonga kengroq tarqaladi.`,
      formulas: [
        { latex: 'z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}', label: 'Elliptik paraboloid' },
        { latex: 'S = \\pi a b h', label: 'h balandlikdagi kesim yuzi' },
        { latex: '\\frac{x^2}{a^2 h} + \\frac{y^2}{b^2 h} = 1', label: 'Kesim — ellips' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}',
        paramA: { key: 'a', label: "x bo'yicha kenglik a", unit: '', min: 0.5, max: 1.5, step: 0.05, value: 1.4 },
        paramB: { key: 'b', label: "y bo'yicha kenglik b", unit: '', min: 0.5, max: 1.5, step: 0.05, value: 0.9 },
      },
    },
    {
      code: '16.8',
      slug: 'giperbolik-paraboloid',
      order: 8,
      titleUz: 'Giperbolik paraboloid (egar)',
      titleEn: 'The Hyperbolic Paraboloid (Saddle)',
      difficulty: 'ORTA',
      summary: "Egilgan tom faqat to'g'ri to'sinlardan yig'ilgan. Uni egib, turli balandlikda kesib ko'ring.",
      keywords: ['giperbolik paraboloid', 'egar', 'chiziqli sirt', 'giperbola', 'tom', 'the hyperbolic paraboloid (saddle)'],
      theory: `z = (x² − y²)/a² sirt bir yo'nalishda yuqoriga, unga tik yo'nalishda pastga egilgan. Markazi — **egar nuqta**: oldinga-orqaga yursangiz ko'tarilasiz, o'ngga-chapga yursangiz tushasiz.

Gorizontal tekislik uni **giperbola** bo'yicha kesadi. h musbat bo'lsa shoxlari bir tomonga, manfiy bo'lsa boshqa tomonga qaraydi, h = 0 da esa giperbola ikki kesishuvchi to'g'ri chiziqqa aylanadi. Tik kesimlar — parabolalar, nomi ham shundan.

Eng ajoyib tomoni: sirt butunlay **to'g'ri chiziqlardan** tashkil topgan! x² − y² = (x − y)(x + y) bo'lgani uchun, x − y ni qotirsak, z chiziqli o'zgaradi. Har bir nuqtadan ikkita to'g'ri chiziq o'tadi.

### Hayotiy misol
Me'morlar buni juda yaxshi ko'radi: egri tomni oddiy tekis taxtalar bilan qoplash mumkin va u ingichka bo'lsa ham mustahkam. Moskvadan Meksikagacha ko'plab bozor va stadion tomlari shunday. Kartoshka chipsi ham shu shaklda: egar sinishga yaxshi qarshilik qiladi va taxlashga qulay.`,
      formulas: [
        { latex: 'z = \\frac{x^2 - y^2}{a^2}', label: 'Giperbolik paraboloid' },
        { latex: 'x^2 - y^2 = a^2 h', label: 'Gorizontal kesim — giperbola' },
        { latex: 'z = \\frac{(x - y)(x + y)}{a^2}', label: "To'g'ri chiziqlar shundan chiqadi" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'z = \\frac{x^2 - y^2}{a^2}',
        paramA: { key: 'a', label: 'Yotiqlik a', unit: '', min: 2, max: 6, step: 0.1, value: 3.4 },
        paramB: { key: 'h', label: 'Kesim balandligi h', unit: '', min: -2, max: 2, step: 0.25, value: 0.75 },
      },
    },
    {
      code: '16.9',
      slug: 'giperboloidlar',
      order: 9,
      titleUz: 'Bir va ikki pallali giperboloid',
      titleEn: 'One-Sheet and Two-Sheet Hyperboloids',
      difficulty: 'ORTA',
      summary: 'Issiqlik elektr stansiyasi minorasining belini siqing: u konusga aylanadi, keyin esa ikkiga ajralib ketadi.',
      keywords: ['giperboloid', 'bir pallali', 'ikki pallali', 'konus', 'gradirnya', 'shuxov minorasi', 'one-sheet and two-sheet hyperboloids'],
      theory: `x² + y² − m·z² = c tenglamadagi bitta c soni butun shaklni hal qiladi. c **musbat** bo'lsa, sirt yaxlit, beli ingichka — bir pallali giperboloid. c **manfiy** bo'lsa, o'rtada hech narsa yo'q: sirt ikkita alohida kosaga ajraladi.

Ular orasidagi chegara — c = 0, ya'ni **konus**. Giperboloid uzoqlashgan sari shu konusga yaqinlashib boradi, xuddi giperbola asimptotalariga yaqinlashganidek. Har bir gorizontal kesim — aylana.

Bir pallali giperboloid ham to'g'ri chiziqlardan iborat. Ikki halqani tik iplar bilan bog'lab, yuqorigisini burasangiz, iplar qiyalashadi va bel paydo bo'ladi. Sahnadagi oq sterjenlar aynan shunday — ular to'g'ri!

### Hayotiy misol
Issiqlik elektr stansiyalarining bahaybat minoralari — bir pallali giperboloidlar: to'g'ri armaturadan oson quriladi, shamolga chidamli va havoni yaxshi tortadi. Moskvadagi Shuxov minorasi ham shunday. Ikki pallali shakl esa teleskop ko'zgularida uchraydi.`,
      formulas: [
        { latex: 'x^2 + y^2 - m z^2 = c', label: 'Umumiy tenglama' },
        { latex: 'r_0 = \\sqrt{c}', label: 'Bel radiusi (c > 0)' },
        { latex: 'd = 2\\sqrt{\\frac{-c}{m}}', label: 'Pallalar orasi (c < 0)' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'x^2 + y^2 - m z^2 = c',
        paramA: { key: 'c', label: 'c son', unit: '', min: -4, max: 4, step: 0.25, value: 2 },
        paramB: { key: 'm', label: 'Kenglik koeffitsiyenti m', unit: '', min: 0.1, max: 1, step: 0.05, value: 0.35 },
      },
    },
    {
      code: '16.10',
      slug: 'ellipsoid-va-sferoid',
      order: 10,
      titleUz: 'Ellipsoid va sferoid',
      titleEn: 'Ellipsoid and Spheroid',
      difficulty: 'ORTA',
      summary: "Tarvuzni uch tomonga cho'zing yoki siqing. Uchta yarim o'q uning shakli, hajmi va nomini belgilaydi.",
      keywords: ['ellipsoid', 'sferoid', "yarim o'q", 'shar', 'hajm', 'yer shakli', 'ellipsoid and spheroid'],
      theory: `Sharni uch o'q bo'ylab har xil cho'zsak, **ellipsoid** chiqadi. a, b va c — markazdan sirtgacha masofalar, ular yarim o'qlar deyiladi. Istalgan tekis kesimi — ellips yoki aylana.

Hajmni topish uchun yangi formula o'ylash shart emas: birlik sharning hajmi 4π/3, x bo'ylab a marta, y bo'ylab b marta, z bo'ylab c marta cho'zilsa, hajm ham **abc marta** oshadi. Sirt yuzi esa bunday sodda emas: uning aniq formulasi oddiy funksiyalar bilan yozilmaydi.

Ikki yarim o'q teng bo'lsa — **sferoid**: yassilangan (lagan-tarvuz) yoki cho'zilgan (qovun, regbi to'pi). Uchchalasi teng bo'lsa — shar.

### Hayotiy misol
Yer ham sferoid: aylangani uchun ekvator tomonga 21 km ko'proq bo'rtgan, qutb radiusi 6357 km, ekvatorniki 6378 km. GPS balandlikni aynan shu ellipsoiddan o'lchaydi. Tibbiyotda shifokor buyrak yoki jigar hajmini UZI da uch o'lchov olib, V = 4πabc/3 bilan baholaydi.`,
      formulas: [
        { latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1', label: 'Ellipsoid tenglamasi' },
        { latex: 'V = \\frac{4}{3} \\pi a b c', label: 'Hajmi' },
        { latex: 'a = b = c = R', label: 'Shar — xususiy hol' },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
        paramA: { key: 'a', label: "Yarim o'q a", unit: 'dm', min: 0.5, max: 3, step: 0.1, value: 2 },
        paramB: { key: 'b', label: "Yarim o'q b", unit: 'dm', min: 0.5, max: 3, step: 0.1, value: 1.5 },
      },
    },
    {
      code: '16.11',
      slug: 'konus-sirt-qum-soati',
      order: 11,
      titleUz: 'Konus sirt: z² = x² + y²',
      titleEn: 'The Conical Surface z² = x² + y²',
      difficulty: 'ORTA',
      summary: "Qum soati — uchma-uch turgan ikki konus. Qum sathini, qiyalikni o'zgartiring va soatni yurgizing.",
      keywords: ['konus sirt', 'yasovchi', 'qum soati', 'kesim', 'hajm', 'the conical surface z² = x² + y²'],
      theory: `z² = x² + y² tenglamada z musbat ham, manfiy ham bo'lishi mumkin. Shuning uchun u **ikkita** konusni beradi: biri yuqoriga, biri pastga ochilgan, uchlari esa koordinatalar boshida tutashgan.

Balandlik h da kesim — radiusi r = h/k bo'lgan aylana. k = 1 da yasovchi 45° burchak ostida ko'tariladi va konus uchidagi burchak 90° bo'ladi. k katta bo'lsa konus tor.

Konusning asosiy xossasi — **o'xshashlik**: istalgan sathda u o'zining kichraytirilgan nusxasi. Sath ikki marta tushsa, radius ham ikki marta, hajm esa **sakkiz** marta kamayadi! Shuning uchun qum soatida sath avval sekin, oxirida juda tez tushadi. Bir tekis to'kilsa ham, sath bir tekis tushmaydi.

### Hayotiy misol
Voronka, muzqaymoq vafli va ovoz karnayi — konuslar. Omborga to'kilgan bug'doy ham konus shaklida uyuladi va uning qiyaligi har doim bir xil. Fizikada z² = x² + y² shaklidagi yorug'lik konusi qaysi hodisa qaysi biriga ta'sir qila olishini ko'rsatadi.`,
      formulas: [
        { latex: 'z^2 = k^2 (x^2 + y^2)', label: 'Konus sirt tenglamasi' },
        { latex: 'V = \\frac{1}{3} \\pi r^2 h', label: 'Konus hajmi' },
        { latex: '\\tan\\frac{\\alpha}{2} = \\frac{1}{k}', label: 'Konus uchidagi burchak' },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: 'z^2 = k^2 (x^2 + y^2)',
        paramA: { key: 'k', label: 'Qiyalik k', unit: '', min: 0.9, max: 3, step: 0.1, value: 1.5 },
        paramB: { key: 'h', label: 'Qum sathi h', unit: 'cm', min: 0.5, max: 3, step: 0.1, value: 2.4 },
      },
    },
    {
      code: '16.12',
      slug: 'davriy-sirtlar',
      order: 12,
      titleUz: "Davriy to'lqin sirtlar",
      titleEn: 'Periodic Wave Surfaces',
      difficulty: 'ORTA',
      summary: "Biri tuxum qolipiga, biri suvga tushgan tomchi halqalariga o'xshaydi. To'lqin zichligini o'zgartiring va davrni toping.",
      keywords: ['davriy funksiya', 'sinus', 'kosinus', "to'lqin", 'davr', "radial to'lqin", 'periodic wave surfaces'],
      theory: `Sinus har 2π da takrorlanadi. Uni ikki o'zgaruvchiga qo'ysak, naqsh butun tekislik bo'ylab takrorlanadi: sin kx + cos ky sirtda tepalik va chuqurliklar shaxmat tartibida, **tuxum qolipi** kabi joylashadi.

Agar x va y o'rniga markazgacha masofa r = √(x² + y²) qo'yilsa, balandlik faqat masofaga bog'liq bo'ladi va **halqalar** paydo bo'ladi. Real to'lqin tarqalgan sari kattaroq aylanaga yoyiladi, shuning uchun u pasayib boradi — √(1 + r) ga bo'lish shuni bildiradi.

k soni to'lqin qanchalik zichligini aytadi: davr T = 2π/k. k ikki marta oshsa, to'lqinlar ikki marta tez-tez keladi.

### Hayotiy misol
Ko'lmakka tushgan tomchi, dinamik membranasi, tovush to'lqini — hammasi shu ikki formulaga yaqin. Tuxum qolipi shaklidagi porolon studiya devorlariga yopishtiriladi: u tovushni turli tomonga sochib, aks sadoni yo'qotadi. Shiferning to'lqinli shakli esa yupqa listni mustahkam qiladi.`,
      formulas: [
        { latex: 'z = \\sin(k x) + \\cos(k y)', label: 'Tuxum qolipi sirti' },
        { latex: 'z = \\frac{1.5 \\sin(k r)}{\\sqrt{1 + r}},\\; r = \\sqrt{x^2 + y^2}', label: "Halqasimon to'lqin" },
        { latex: 'T = \\frac{2\\pi}{k}', label: 'Davr' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'z = \\sin(k x) + \\cos(k y)',
        paramA: { key: 'n', label: 'Sirt turi', unit: '', min: 1, max: 2, step: 1, value: 1 },
        paramB: { key: 'k', label: "To'lqin zichligi k", unit: '', min: 0.5, max: 3, step: 0.1, value: 1.6 },
      },
    },
    {
      code: '16.13',
      slug: 'eksponensial-logarifmik-sirt',
      order: 13,
      titleUz: 'Eksponensial va logarifmik sirtlar',
      titleEn: 'Exponential and Logarithmic Surfaces',
      difficulty: 'ORTA',
      summary: "Vulqon yonbag'ri eksponenta bo'ylab pasayadi, girdob voronkasi esa logarifm bo'ylab cheksizlikka tushadi.",
      keywords: ['eksponenta', 'logarifm', "so'nish", 'yarim kamayish masofasi', 'girdob', 'exponential and logarithmic surfaces'],
      theory: `Eksponenta va logarifm — bir-biriga teskari ikki funksiya. Ularni o'q atrofida aylantirsak, ikki xil sirt chiqadi: biri **tepalik**, ikkinchisi **voronka**.

z = 4e^(−kr) da har bir teng qadamda balandlik bir xil **marta** kamayadi. Masalan har ln2/k masofada u roppa-rosa ikki barobar tushadi. Tepalik tez pasayadi, lekin hech qachon nolga yetmaydi.

z = ln r da esa aksincha: masofa ikki **marta** oshsa, balandlik bir xil **songa** ko'tariladi. Markazga yaqinlashganda ln r cheksiz pastga ketadi, shuning uchun voronkaning tubi yo'q.

### Hayotiy misol
Atmosfera bosimi balandlik bilan eksponenta bo'yicha kamayadi: har 5,5 km da taxminan ikki marta. Dori qondan ham shunday chiqib ketadi. Quloq esa logarifm bilan ishlaydi: tovush quvvati 10 marta oshsa, biz faqat 10 dB ko'proq eshitamiz. Zilzila ballari ham logarifmik shkala.`,
      formulas: [
        { latex: 'z = 4 e^{-k r}', label: 'Eksponensial sirt' },
        { latex: 'z = 2 + \\frac{\\ln r}{k}', label: 'Logarifmik sirt' },
        { latex: 'r_{1/2} = \\frac{\\ln 2}{k}', label: 'Balandlik ikki marta kamayadigan masofa' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'z = 4 e^{-k r}',
        paramA: { key: 'k', label: 'Tiklik k', unit: '', min: 0.2, max: 2, step: 0.1, value: 1 },
        paramB: { key: 'r', label: "O'qdan masofa r", unit: '', min: 0.2, max: 3, step: 0.1, value: 1.2 },
      },
    },
    {
      code: '16.14',
      slug: 'qatlam-chiziqlari',
      order: 14,
      titleUz: 'Qatlam chiziqlari va topografik xarita',
      titleEn: 'Contour Lines and a Topographic Map',
      difficulty: 'ORTA',
      summary: "Tog'larni suvga bostiring: qirg'oq chizig'i xaritadagi qatlam chizig'ining o'zi. Qachon bitta orol ikkitaga bo'linadi?",
      keywords: ["qatlam chizig'i", 'izogips', 'xarita', 'relyef', 'nishab', "daraja chizig'i", 'contour lines and a topographic map'],
      theory: `Qog'oz tekis, tog' esa tekis emas. Balandlikni xaritada ko'rsatish uchun bir xil balandlikdagi nuqtalar chiziq bilan tutashtiriladi — bu **qatlam chizig'i**. Tenglamasi oddiy: f(x; y) = h.

Uni suv bilan tasavvur qilish oson: vodiyni h balandlikkacha suvga to'ldirsak, qirg'oq aynan shu chiziq bo'ladi. Suvni ko'tarib boramiz — chiziqlar birma-bir chiqadi.

Chiziqlar **zich** bo'lsa qiyalik tik, siyrak bo'lsa yotiq. Turli balandlikdagi ikki chiziq hech qachon kesishmaydi: bitta nuqtaning ikkita balandligi bo'lmaydi. Ichma-ich yopiq chiziqlar cho'qqi yoki chuqurlikni bildiradi, sakkiz shaklidagi chiziq esa dovondan, ya'ni egar nuqtadan o'tadi.

### Hayotiy misol
Sayyoh yo'l tanlaganda chiziqlarni kesib emas, ular bo'ylab yurishni afzal ko'radi — shunda kam ko'tariladi. Yo'l muhandislari, suv ombori loyihachilari shu xaritadan foydalanadi. Ob-havo xaritasidagi izobaralar ham qatlam chiziqlari, faqat balandlik o'rnida havo bosimi turadi.`,
      formulas: [
        { latex: 'f(x;\\, y) = h', label: "Qatlam chizig'i" },
        { latex: '\\tan\\varphi \\approx \\frac{\\Delta h}{d}', label: 'Nishab: chiziqlar farqi / orasi' },
        { latex: 'h_n = n \\cdot \\Delta h', label: 'Chiziqlar balandligi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'f(x;\\, y) = h',
        paramA: { key: 'h', label: 'Suv sathi h', unit: '×100 m', min: 0, max: 3.5, step: 0.1, value: 0.6 },
        paramB: { key: 'q', label: 'Qatlam chiziqlari orasi', unit: '×100 m', min: 0.1, max: 1, step: 0.05, value: 0.3 },
      },
    },
    {
      code: '16.15',
      slug: 'lokal-ekstremumlar',
      order: 15,
      titleUz: 'Lokal maksimum, minimum va egar nuqta',
      titleEn: 'Local Maximum, Minimum and Saddle',
      difficulty: 'ORTA',
      summary: "Sharchani sirtga qo'ying va qo'yib yuboring. U qayerda tinch tura oladi? Urinma tekislik gorizontal bo'lgan to'rtta nuqtani toping.",
      keywords: ['ekstremum', 'maksimum', 'minimum', 'egar nuqta', 'urinma tekislik', 'hosila', 'local maximum, minimum and saddle'],
      theory: `Cho'qqida, chuqur tubida va dovonda bir umumiylik bor: urinma tekislik **gorizontal**, ya'ni ikkala nishab nolga teng. Bunday joylar **kritik nuqtalar** deyiladi.

Ularni qanday farqlaymiz? Sirtning egilishiga qaraymiz. Hamma tomonga yuqoriga egilsa — **minimum**, hamma tomonga pastga egilsa — **maksimum**, bir tomonga yuqoriga, boshqasiga pastga bo'lsa — **egar**. Buni bitta son aytadi: D = f_xx·f_yy − f_xy². D < 0 bo'lsa egar, D > 0 bo'lsa f_xx ning ishorasiga qaraladi.

Sahnadagi kumush sharcha minimumga dumalab boradi. Maksimum va egarda ham u tinch turishi mumkin, lekin ozgina turtki yetadi — bu beqaror muvozanat.

### Hayotiy misol
Tog' dovoni — egar nuqta: yo'l bo'ylab eng baland, tizma bo'ylab esa eng past joy. Korxona foydani maksimum, xarajatni minimum qilish uchun aynan shu shartni yechadi. Neyron tarmoq o'rgatilganda ham kompyuter xatolik sirtida pastga «dumalab», minimumni qidiradi.`,
      formulas: [
        { latex: '\\frac{\\partial f}{\\partial x} = 0,\\; \\frac{\\partial f}{\\partial y} = 0', label: 'Kritik nuqta sharti' },
        { latex: 'D = f_{xx} f_{yy} - f_{xy}^2', label: 'Diskriminant' },
        { latex: 'D > 0,\\; f_{xx} > 0', label: 'Lokal minimum' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\frac{\\partial f}{\\partial x} = 0,\\; \\frac{\\partial f}{\\partial y} = 0',
        paramA: { key: 'x', label: 'x koordinata', unit: '', min: -2, max: 2, step: 0.1, value: 0.4 },
        paramB: { key: 'y', label: 'y koordinata', unit: '', min: -2, max: 2, step: 0.1, value: -0.3 },
      },
    },
    {
      code: '16.16',
      slug: 'kompleks-modul-faza',
      order: 16,
      titleUz: 'Kompleks funksiya: modul va faza',
      titleEn: 'A Complex Function: Modulus and Phase',
      difficulty: 'QIYIN',
      summary: "Kompleks funksiyani bitta sirtda ko'ring: balandlik — modul, rang — faza. Nol nuqtalar chuqurcha, qutblar esa cho'qqi bo'lib ko'rinadi.",
      keywords: ['kompleks son', 'modul', 'argument', 'faza', 'qutb', 'nol nuqta', 'a complex function: modulus and phase'],
      theory: `Kompleks son z = x + iy — tekislikdagi nuqta. Kompleks **funksiya** har bir nuqtaga yana bitta nuqtani mos qo'yadi. Grafigi uchun to'rt o'lcham kerak edi! Hiyla shunday: balandlik bilan **modulni**, rang bilan **fazani** ko'rsatamiz.

Nol nuqtada sirt yerga tegadi, uning atrofida esa hamma ranglar aylanib chiqadi. f(z) = z² da nol nuqta atrofida ranglar **ikki marta** aylanadi: kvadratga oshirish burchakni ikkilantiradi. f(z) = 1/z da markaz — **qutb**: sirt cheksizlikka ko'tariladi, ranglar teskari aylanadi.

z² − 1 ikkita joyda nolga teng: z = 1 va z = −1. Shu sirtga qarab tenglamaning hamma ildizini ko'rish mumkin, haqiqiy o'qda bo'lmagan ildizlar ham yashirinib qolmaydi.

### Hayotiy misol
Elektr zanjirida kuchlanish va tok ham kompleks son bilan yoziladi: modul — kattalik, faza — kechikish. MRT apparati, radio va ovozni siqish dasturlari signalni aynan modul va fazaga ajratib ishlaydi. Samolyot qanotining shakli ham kompleks funksiyalar yordamida hisoblangan.`,
      formulas: [
        { latex: 'z = x + i y,\\; i^2 = -1', label: 'Kompleks son' },
        { latex: '|f| = \\sqrt{(Re f)^2 + (Im f)^2}', label: 'Modul' },
        { latex: 'z^2 = r^2 (\\cos 2\\varphi + i \\sin 2\\varphi)', label: 'Kvadratga oshirish' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'z = x + i y,\\; i^2 = -1',
        paramA: { key: 'x', label: 'Haqiqiy qism Re z', unit: '', min: -2, max: 2, step: 0.1, value: 1.2 },
        paramB: { key: 'y', label: 'Mavhum qism Im z', unit: '', min: -2, max: 2, step: 0.1, value: 0.8 },
      },
    },
    {
      code: '16.17',
      slug: 'ikki-olchovli-normal-taqsimot',
      order: 17,
      titleUz: "Ikki o'lchovli normal taqsimot",
      titleEn: 'The Two-Dimensional Normal Distribution',
      difficulty: 'ORTA',
      summary: "Uch yuzta nayza mo'ljalga otildi. Ular qo'ng'iroq shaklidagi sirt ostida to'planadi. Merganlikni o'zgartiring.",
      keywords: ['normal taqsimot', 'gauss', 'tarqoqlik', 'korrelyatsiya', 'ehtimollik zichligi', 'the two-dimensional normal distribution'],
      theory: `Ko'p mayda tasodifiy xatolar qo'shilsa, natija **normal taqsimot**ga bo'ysunadi: markazga yaqin joy ko'p, uzoq joy kam uchraydi. Ikki yo'nalishdagi xato birga qaralsa, qo'ng'iroq shaklidagi sirt chiqadi.

σ₁ va σ₂ — x va y bo'yicha **tarqoqlik**. Ular kamaysa, qo'ng'iroq torayadi va balandlashadi, lekin ostidagi hajm har doim **1** ga teng: nayza biror joyga albatta tushadi.

ρ — **korrelyatsiya**. ρ = 0 bo'lsa, x va y xatolari bir-biridan mustaqil. ρ musbat bo'lsa, o'ngga og'gan nayza ko'pincha yuqoriga ham og'adi: dog' qiya ellipsga cho'ziladi.

### Hayotiy misol
Odamlarning bo'yi va vazni shunday bog'langan: baland odam odatda og'irroq. Zavodda detal uzunligi va qalinligi, geodeziyada o'lchash xatosi, telefon ko'rsatadigan joylashuv doirasi — hammasi shu sirt bilan baholanadi. Xaritadagi ko'k doira «siz 68 foiz ehtimol bilan shu yerdasiz» degani.`,
      formulas: [
        { latex: 'f = \\frac{1}{2\\pi\\sigma_1\\sigma_2} e^{-\\frac{x^2}{2\\sigma_1^2} - \\frac{y^2}{2\\sigma_2^2}}', label: 'Zichlik (ρ = 0)' },
        { latex: 'f(0;\\, 0) = \\frac{1}{2\\pi\\sigma_1\\sigma_2\\sqrt{1 - \\rho^2}}', label: "Cho'qqi balandligi" },
        { latex: 'P(r < R) = 1 - e^{-R^2/(2\\sigma^2)}', label: 'Doiraga tushish ehtimoli' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'f = \\frac{1}{2\\pi\\sigma_1\\sigma_2} e^{-\\frac{x^2}{2\\sigma_1^2} - \\frac{y^2}{2\\sigma_2^2}}',
        paramA: { key: 'a', label: "x bo'yicha tarqoqlik σ₁", unit: '', min: 0.3, max: 2, step: 0.05, value: 1 },
        paramB: { key: 'b', label: "y bo'yicha tarqoqlik σ₂", unit: '', min: 0.3, max: 2, step: 0.05, value: 0.7 },
      },
    },
    {
      code: '16.18',
      slug: 'tasodifiy-yurish-3d',
      order: 18,
      titleUz: 'Fazoda tasodifiy yurish',
      titleEn: 'A Random Walk in Space',
      difficulty: 'ORTA',
      summary: "Yaltiroqqo'ng'iz har qadamda oltita yo'nalishdan birini tasodifan tanlaydi. Ming qadamdan keyin u qayerda bo'ladi?",
      keywords: ['tasodifiy yurish', 'diffuziya', 'broun harakati', 'ehtimollik', 'kvadrat ildiz qonuni', 'a random walk in space'],
      theory: `Har qadamda yo'nalish tasodifan tanlansa, oldingi qadamlar unutiladi. Bir qadam o'ngga, keyingisi chapga — ko'pi bir-birini **yo'qotadi**. Shuning uchun N qadamdan keyin yaltiroqqo'ng'iz N emas, taxminan **√N** masofada bo'ladi.

100 qadam bosgan bo'lsa — odatda 10 atrofida, 10 000 qadam bosgan bo'lsa — faqat 100 atrofida. Bu o'rtacha qiymat: alohida urinishlar juda farq qiladi, shuning uchun «Urinish» murvatini aylantirib ko'ring.

Arzimagan **shamol** hammasini o'zgartiradi: endi siljish √N emas, N ga proporsional o'sadi va oxir-oqibat tasodifni yengadi. Tekislikda adashgan yo'lovchi ertami-kechmi uyiga qaytadi, fazoda esa atigi 34% ehtimol bilan.

### Hayotiy misol
Xonada sepilgan atir hidi shunday tarqaladi, qalam uchi qog'ozda ham atomlar shu tarzda aralashadi. Birja narxlari, suvdagi chang zarrasi (Broun harakati) va Quyosh markazidan chiqayotgan foton ham tasodifiy yuradi: foton sirtga yuz ming yilda yetib keladi.`,
      formulas: [
        { latex: '\\sqrt{\\langle R^2 \\rangle} = l \\sqrt{N}', label: "O'rtacha uzoqlashish" },
        { latex: '\\langle \\vec{R} \\rangle = 0', label: "O'rtacha siljish (shamolsiz)" },
        { latex: 's = N l', label: "Bosib o'tilgan yo'l" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\sqrt{\\langle R^2 \\rangle} = l \\sqrt{N}',
        paramA: { key: 'n', label: 'Qadamlar soni N', unit: '', min: 10, max: 1000, step: 10, value: 300 },
        paramB: { key: 's', label: 'Urinish raqami', unit: '', min: 1, max: 30, step: 1, value: 1 },
      },
    },
    {
      code: '16.19',
      slug: 'korrelyatsiya-regressiya',
      order: 19,
      titleUz: 'Korrelyatsiya va regressiya tekisligi',
      titleEn: 'Correlation and the Regression Plane',
      difficulty: 'ORTA',
      summary: "Yigirma to'rtta uyning narxi — havodagi nuqtalar. Ularga eng yaxshi mos keladigan tekislikni qo'l bilan qo'ying.",
      keywords: ['regressiya', 'korrelyatsiya', 'eng kichik kvadratlar usuli', 'bashorat', 'statistika', 'correlation and the regression plane'],
      theory: `Uy narxi maydonga va metrogacha masofaga bog'liq. Har bir uyni nuqta qilib qo'ysak, bulut chiqadi. U orqali eng yaxshi o'tadigan tekislik — **regressiya tekisligi** — yangi uyning narxini bashorat qiladi.

«Eng yaxshi» degani nima? Har bir uydan tekislikkacha tik masofani — **xatoni** olamiz, kvadratga oshirib qo'shamiz. Yig'indi eng kichik bo'lgan tekislik g'olib. Bu — eng kichik kvadratlar usuli. Sahnadagi oq iplar — xatolar.

a musbat: maydon katta bo'lsa narx baland. b manfiy: metro uzoq bo'lsa narx past. **Korrelyatsiya** r bog'liqlik qanchalik mahkamligini aytadi: 1 ga yaqin bo'lsa nuqtalar deyarli bitta chiziqda, 0 ga yaqin bo'lsa bog'liqlik ko'rinmaydi.

### Hayotiy misol
Bank kredit berishda, shifokor xavfni baholashda, dehqon hosilni bashorat qilishda shu usuldan foydalanadi. Bir narsani unutmang: korrelyatsiya sabab degani emas. Muzqaymoq sotuvi va cho'kishlar birga oshadi, ammo sababi — jazirama.`,
      formulas: [
        { latex: 'E = \\sum (z_i - a x_i - b y_i - c)^2', label: "Xatolar kvadratlari yig'indisi" },
        { latex: 'r = \\frac{\\sum (x_i - \\bar{x})(z_i - \\bar{z})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (z_i - \\bar{z})^2}}', label: 'Korrelyatsiya koeffitsiyenti' },
        { latex: '-1 \\le r \\le 1', label: 'Uning chegaralari' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'E = \\sum (z_i - a x_i - b y_i - c)^2',
        paramA: { key: 'a', label: "Maydon ta'siri a", unit: '', min: -1, max: 1.5, step: 0.05, value: 0 },
        paramB: { key: 'b', label: "Metro ta'siri b", unit: '', min: -1, max: 1, step: 0.05, value: 0.2 },
      },
    },
    {
      code: '16.20',
      slug: 'monte-karlo-hajm',
      order: 20,
      titleUz: 'Monte-Karlo usuli bilan hajm',
      titleEn: 'Volume by the Monte Carlo Method',
      difficulty: 'ORTA',
      summary: "Qutiga nuqtalarni ko'r-ko'rona seping va jism ichiga tushganlarini sanang. Tasodif hajmni o'lchab beradi, hatto yuraknikini ham.",
      keywords: ['monte-karlo', 'tasodifiy son', 'hajm', 'pi soni', 'baholash xatosi', 'volume by the monte carlo method'],
      theory: `Yurak shaklidagi jism hajmini qanday topamiz? Formulasi yo'q. Uni qutiga solamiz va qutiga ko'p nuqta **tasodifan** sepamiz. Nuqtalarning qancha ulushi jism ichiga tushsa, jism qutining shuncha ulushini egallaydi: V ≈ V₀·n/N.

Yagona shart — har bir nuqta uchun «ichidami yoki tashqaridami?» degan savolga javob bera olish. Shakl qanchalik murakkab bo'lsa ham farqi yo'q. Shar uchun shu usul π sonini beradi: n/N ≈ π/6.

Aniqlik sekin oshadi: xato **1/√N** kabi kamayadi. Xatoni 10 marta kamaytirish uchun nuqtalarni 100 marta ko'paytirish kerak. Bir necha urinishni solishtirib, tasodif qanchalik o'ynashini ko'ring.

### Hayotiy misol
Usul 1940-yillarda yadro fizikasida paydo bo'lgan va kazino shahri nomini olgan. Bugun u kinodagi yorug'likni hisoblaydi, bank xatarini baholaydi, ob-havoni bashorat qiladi. Shifokorlar o'smaga beriladigan nurlanish dozasini ham millionlab tasodifiy zarralar bilan hisoblaydi.`,
      formulas: [
        { latex: 'V \\approx V_0 \\frac{n}{N}', label: 'Hajm bahosi' },
        { latex: '\\varepsilon \\sim \\frac{1}{\\sqrt{N}}', label: 'Xato qanday kamayadi' },
        { latex: '\\pi \\approx 6 \\frac{n}{N}', label: 'Shar orqali π ni topish' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'V \\approx V_0 \\frac{n}{N}',
        paramA: { key: 'n', label: 'Jism (1 — shar, 2 — tor, 3 — yurak)', unit: '', min: 1, max: 3, step: 1, value: 1 },
        paramB: { key: 'N', label: 'Nuqtalar soni N', unit: '', min: 100, max: 5000, step: 100, value: 500 },
      },
    },
    {
      code: '16.21',
      slug: 'bezye-splayn-sirtlar',
      order: 21,
      titleUz: 'Bezye va B-splayn sirtlari',
      titleEn: 'Bézier and B-Spline Surfaces',
      difficulty: 'QIYIN',
      summary: "Avtomobil kapotini to'rtta nuqtani tortib shakllantiring. Dizaynerlar silliq shakllarni aynan shunday yasaydi.",
      keywords: ['bezye', 'splayn', 'boshqaruv nuqtasi', 'kompyuter grafikasi', 'silliq sirt', 'bézier and b-spline surfaces'],
      theory: `Silliq kapotni formula bilan yozish qiyin, lekin uni **boshqaruv nuqtalari** bilan osongina egish mumkin. Bezye sirtida 16 ta nuqta 4×4 to'r hosil qiladi. Sirtning har bir nuqtasi — ularning hammasining **vaznli o'rtachasi**.

Vaznlar u va v ga qarab silliq o'zgaradi va yig'indisi doim 1 ga teng. Shuning uchun sirt hech qachon nuqtalar qobig'idan chiqib ketmaydi. Nuqtani tortsangiz, sirt magnitga tortilgandek ergashadi, ammo unga yetib bormaydi.

Bezye sirti burchak nuqtalaridan aniq o'tadi. **B-splayn** esa burchaklardan ham o'tmaydi, ammo bo'laklar tutashganda yanada silliq bo'ladi: egilish ham uzilmaydi. Shuning uchun katta shakllar ko'p bo'lakli splaynlardan yig'iladi.

### Hayotiy misol
Usulni 1960-yillarda «Reno» zavodi muhandisi Per Bezye avtomobil kuzovi uchun ishlab chiqqan. Bugun samolyot, telefon korpusi, multfilm qahramonlari ham shunday chiziladi. Hozir o'qiyotgan harflaringizning konturi ham Bezye egri chiziqlaridan iborat.`,
      formulas: [
        { latex: 'S(u;\\, v) = \\sum_{i=0}^{3} \\sum_{j=0}^{3} B_i(u) B_j(v) P_{ij}', label: 'Bezye sirti' },
        { latex: 'B_1(u) = 3 u (1 - u)^2', label: "Bernshteyn ko'phadi" },
        { latex: '\\sum_{i=0}^{3} B_i(u) = 1', label: "Vaznlar yig'indisi" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'S(u;\\, v) = \\sum_{i=0}^{3} \\sum_{j=0}^{3} B_i(u) B_j(v) P_{ij}',
        paramA: { key: 'a', label: '1-nuqta balandligi', unit: '', min: 0, max: 5, step: 0.25, value: 3 },
        paramB: { key: 'b', label: '2-nuqta balandligi', unit: '', min: 0, max: 5, step: 0.25, value: 1.5 },
      },
    },
  ],
};
