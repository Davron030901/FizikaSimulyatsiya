import type { SectionSeed } from './types';

const ACCENT = '#4D7C0F';

export const geometriyaYuqori: SectionSeed = {
  subject: 'matematika',
  code: '20',
  slug: 'geometriya-yuqori',
  order: 20,
  titleUz: 'Geometriya: yuqori',
  titleEn: 'Geometry: advanced',
  description:
    'Kvaternionlar, egri chiziq va sirtlar, minimal sirtlar, topologiya, tugunlar, fraktallar va to‘rt o‘lchovli jismlar.',
  icon: 'solid',
  color: ACCENT,
  topics: [
    {
      code: '20.1',
      slug: 'kvaternion-gimbal-lock',
      order: 1,
      titleUz: 'Kvaternionlar va gimbal lock',
      titleEn: 'Quaternions and Gimbal Lock',
      difficulty: 'QIYIN',
      summary: 'Uchta halqali karkasda samolyotni buring. Tangaj 90° bo‘lganda ikki halqa ustma-ust tushib, bitta burilish yo‘qoladi. Taxtachada kvaternion yozilib turadi.',
      keywords: ['kvaternion', 'gimbal lock', 'Eyler burchaklari', 'burilish', 'giroskop', 'quaternions and gimbal lock'],
      theory: `Jismning fazodagi holatini uch burchak bilan berish qulay: burilish, tangaj va qiyalik. Karkasda har bir burchakka bitta halqa to‘g‘ri keladi, halqalar bir-birining ichiga osilgan.

Tangaj 90° ga yetganda tashqi va ichki halqa o‘qlari ustma-ust tushadi. Endi ikkalasi ham jismni bir xil o‘q atrofida aylantiradi va bitta erkinlik yo‘qoladi. Bu holat **gimbal lock**, ya’ni halqalar qulflanishi deb ataladi.

Kvaternion holatni to‘rt son bilan yozadi: w burilish kattaligini, x, y, z esa burilish **o‘qini** ko‘rsatadi. To‘rt sonning kvadratlari yig‘indisi doim 1 ga teng. Bunday yozuvda qulflanadigan nuqta yo‘q, ikki holat orasidagi harakat ham silliq chiqadi.

### Hayotiy misol
«Apollon-11» kemasida uch halqali giroskop bor edi, ekipaj qulflanish chegarasiga yaqinlashmaslikka harakat qilgan. Bugun dronlar, telefonlar, robotlar va kompyuter o‘yinlari holatni kvaternionlar bilan hisoblaydi.`,
      formulas: [
        { latex: 'q = \\cos\\frac{\\varphi}{2} + \\vec{n}\\sin\\frac{\\varphi}{2}', label: 'φ burchakka burish kvaternioni' },
        { latex: "\\vec{v}' = q\\,\\vec{v}\\,q^{*}", label: 'Vektorni burish' },
        { latex: 'i^2 = j^2 = k^2 = ijk = -1', label: 'Mavhum birliklar qoidasi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'q = \\cos\\frac{\\varphi}{2} + \\vec{n}\\sin\\frac{\\varphi}{2}',
        paramA: { key: 'y', label: 'Burilish ψ', unit: '°', min: -180, max: 180, step: 5, value: -35 },
        paramB: { key: 't', label: 'Tangaj θ', unit: '°', min: -90, max: 90, step: 5, value: 30 },
      },
    },
    {
      code: '20.2',
      slug: 'stereografik-proyeksiya',
      order: 2,
      titleUz: 'Stereografik proyeksiya',
      titleEn: 'Stereographic Projection',
      difficulty: 'QIYIN',
      summary: 'Shishasimon shar tepasidagi chiroq sirtdagi aylanani stolga soya qilib tushiradi. Aylanani sudrang: soyasi doim aylana, faqat bir holatda to‘g‘ri chiziq bo‘ladi.',
      keywords: ['stereografik proyeksiya', 'shar', 'soya', 'xarita', 'konform akslantirish', 'stereographic projection'],
      theory: `Shar tekislikda turibdi, tepasida, shimoliy qutbda chiroq yonmoqda. Sharning har bir nuqtasidan o‘tgan nur tekislikni bitta nuqtada kesadi. Shu moslik **stereografik proyeksiya** deb ataladi. Faqat shimoliy qutbning soyasi yo‘q: u cheksizlikka ketadi.

Bu proyeksiyaning ajoyib xossasi bor: shardagi har qanday aylana tekislikda ham **aylana** bo‘lib chiqadi. Agar aylana qutbdan o‘tsa, soya to‘g‘ri chiziqqa aylanadi. Burchaklar ham o‘zgarmaydi, shuning uchun u konform akslantirish deyiladi.

Kattalashtirish esa har joyda har xil: janubiy qutb yonida 1 ga teng, ekvatorda 2 ga, tepaga yaqinlashganda cheksiz o‘sadi.

### Hayotiy misol
Qutb hududlari xaritalari, yulduzlar xaritasi va qadimgi usturlob shu proyeksiyada chizilgan. Kristallograflar ham kristall yoqlari orasidagi burchaklarni shu usulda qog‘ozga tushiradi. Matematikada esa u butun tekislikni bitta sharga joylaydi.`,
      formulas: [
        { latex: 'r = 2R\\tan\\frac{\\alpha}{2}', label: 'Soya nuqtasining urinish nuqtasidan uzoqligi' },
        { latex: 'k = \\frac{1}{\\cos^2(\\alpha/2)}', label: 'Kattalashtirish koeffitsiyenti' },
        { latex: '(X;\\ Y) = \\left(\\frac{2Rx}{2R - z};\\ \\frac{2Ry}{2R - z}\\right)', label: 'Nuqta koordinatalari' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'r = 2R\\tan\\frac{\\alpha}{2}',
        paramA: { key: 'c', label: 'Aylana markazining burchagi α', unit: '°', min: 0, max: 150, step: 5, value: 60 },
        paramB: { key: 'a', label: 'Aylananing burchak radiusi', unit: '°', min: 10, max: 60, step: 5, value: 25 },
      },
    },
    {
      code: '20.3',
      slug: 'fazoviy-egri-chiziqlar',
      order: 3,
      titleUz: 'Fazoviy egri chiziqlar: vint, sferik spiral, Lissaju',
      titleEn: 'Space Curves: Helix, Spherical Spiral, Lissajous',
      difficulty: 'QIYIN',
      summary: 'Dron uch xil egri chiziq bo‘ylab uchadi. Aylanishlar soni va chastotalarni o‘zgartirib, yangi naqshlar chizdiring.',
      keywords: ['vint chizig‘i', 'spiral', 'Lissaju', 'parametrik chiziq', 'uzunlik', 'space curves: helix, spherical spiral, lissajous'],
      theory: `Fazoviy egri chiziqni harakatlanayotgan nuqtaning izi deb tasavvur qiling. Har bir t paytda uchta son beriladi: x(t), y(t), z(t). Bunday yozuv **parametrik** tenglama deb ataladi.

Vint chizig‘ida nuqta aylana bo‘ylab yuradi va bir tekis ko‘tariladi. Sferik spiral shar sirtida bir qutbdan ikkinchisigacha o‘raladi. Lissaju chizig‘ida uchta o‘qning har biri bo‘ylab alohida **tebranish** bor, ularning chastotalari butun sonlar nisbatida bo‘lsa, chiziq yopiladi.

Chiziq uzunligini topish uchun uni mayda bo‘laklarga bo‘lamiz va tezlik modulini vaqt bo‘yicha integrallaymiz. Vint silindrini yoyib yuborsak, u oddiy to‘g‘ri kesmaga aylanadi, uzunligi Pifagor teoremasidan chiqadi.

### Hayotiy misol
Bolt rezbasi, prujina va DNK — vint chiziqlari. Kema doimiy kurs bilan suzsa, izi shar ustidagi spiralga o‘xshaydi. Lissaju shakllari bilan ossillografda ikki signalning chastotalari solishtiriladi.`,
      formulas: [
        { latex: '\\vec{r}(t) = (R\\cos t;\\ R\\sin t;\\ ct)', label: 'Vint chizig‘i' },
        { latex: "L = \\int_{t_1}^{t_2} |\\vec{r}'(t)|\\,dt", label: 'Egri chiziq uzunligi' },
        { latex: '\\vec{r}(t) = (\\sin at;\\ \\cos bt;\\ \\sin (a + b)t)', label: 'Fazoviy Lissaju chizig‘i' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\vec{r}(t) = (R\\cos t;\\ R\\sin t;\\ ct)',
        paramA: { key: 'a', label: 'Kattalik a (radius yoki chastota)', unit: '', min: 1, max: 5, step: 1, value: 2 },
        paramB: { key: 'b', label: 'Aylanishlar soni b', unit: '', min: 1, max: 8, step: 1, value: 3 },
      },
    },
    {
      code: '20.4',
      slug: 'egrilik-va-buralish',
      order: 4,
      titleUz: 'Egrilik va buralish',
      titleEn: 'Curvature and Torsion',
      difficulty: 'QIYIN',
      summary: 'Suv sirpanchig‘ining radiusi va qadamini o‘zgartiring. Binafsha aylana yo‘lning qanchalik egilganini ko‘rsatadi, bolani esa istalgan joyga suring.',
      keywords: ['egrilik', 'buralish', 'vint chizig‘i', 'egrilik radiusi', 'sirpanchiq', 'curvature and torsion'],
      theory: `Yo‘l qanchalik keskin burilishini **egrilik** κ o‘lchaydi. Har bir nuqtada chiziqqa eng yaxshi yopishadigan aylanani topish mumkin, uning radiusi 1/κ. Aylana kichik bo‘lsa, burilish keskin. To‘g‘ri chiziqda egrilik nolga teng.

**Buralish** τ esa chiziqning tekislikdan qanchalik chiqib ketishini ko‘rsatadi. Tekislikda yotgan har qanday chiziqda τ = 0. Sirpanchiq qadami c nol bo‘lsa, u oddiy aylanaga aylanadi va buralish yo‘qoladi.

Vint chizig‘i alohida: unda egrilik ham, buralish ham hamma joyda bir xil. Shu ikki son chiziqning shaklini to‘liq belgilaydi: κ va τ berilgan bo‘lsa, chiziqni fazodagi o‘rnigacha aniqlikda qayta tiklash mumkin.

### Hayotiy misol
Yo‘l quruvchilar burilish radiusini mashina tezligiga qarab tanlaydi, attraksion muhandislari esa egrilikni sekin o‘zgartiradi, aks holda yo‘lovchini siltab yuboradi. Biologlar oqsil spirallarini κ va τ orqali taqqoslaydi.`,
      formulas: [
        { latex: "\\kappa = \\frac{|\\vec{r}' \\times \\vec{r}''|}{|\\vec{r}'|^3}", label: 'Egrilik' },
        { latex: "\\tau = \\frac{(\\vec{r}' \\times \\vec{r}'') \\cdot \\vec{r}'''}{|\\vec{r}' \\times \\vec{r}''|^2}", label: 'Buralish' },
        { latex: '\\kappa = \\frac{r}{r^2 + c^2}, \\quad \\tau = \\frac{c}{r^2 + c^2}', label: 'Vint chizig‘i uchun' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: "\\kappa = \\frac{|\\vec{r}' \\times \\vec{r}''|}{|\\vec{r}'|^3}",
        paramA: { key: 'r', label: 'Sirpanchiq radiusi r', unit: 'm', min: 0.6, max: 2.4, step: 0.1, value: 1.6 },
        paramB: { key: 'c', label: 'Qadam c (bir radianga ko‘tarilish)', unit: 'm', min: 0, max: 0.6, step: 0.05, value: 0.2 },
      },
    },
    {
      code: '20.5',
      slug: 'frene-serre-uchligi',
      order: 5,
      titleUz: 'Frene–Serre uchligi',
      titleEn: 'The Frenet–Serret Frame',
      difficulty: 'QIYIN',
      summary: 'Attraksion vagoniga uchta strelka o‘rnatilgan: oldinga, burilish tomonga va yon tomonga. Vagonni yo‘l bo‘ylab suring va uchlik qanday burilishini kuzating.',
      keywords: ['Frene', 'urinma', 'normal', 'binormal', 'attraksion', 'the frenet–serret frame'],
      theory: `Egri chiziqda yurayotgan vagon o‘zi bilan uchta o‘zaro perpendikulyar birlik vektorni olib yuradi. T — **urinma**, u harakat yo‘nalishini ko‘rsatadi. N — bosh **normal**, u yo‘l burilayotgan tomonga qaraydi. B — **binormal**, u T va N ga tik turadi.

Uchlik yo‘l bo‘ylab aylanib boradi. Uning qanday aylanishini faqat ikki son boshqaradi: egrilik κ uchlikni burilish tomonga buradi, buralish τ esa uni harakat o‘qi atrofida buraydi. Shu uch tenglama Frene–Serre formulalari deyiladi.

Yo‘l tekis bo‘lsa, B doim tik turadi va τ = 0. Tepaliklar paydo bo‘lishi bilan B og‘a boshlaydi. Egrilik nolga teng bo‘lgan joyda N aniqlanmaydi va uchlik keskin sakrab ketishi mumkin.

### Hayotiy misol
Attraksion loyihachilari vagon og‘ishini shu uchlikka qarab hisoblaydi. Animatorlar kamerani egri yo‘l bo‘ylab olib o‘tadi, jarrohlar esa bukiladigan endoskop harakatini xuddi shu usulda rejalaydi.`,
      formulas: [
        { latex: "\\vec{T} = \\frac{\\vec{r}'}{|\\vec{r}'|}, \\quad \\vec{N} = \\frac{\\vec{T}'}{|\\vec{T}'|}, \\quad \\vec{B} = \\vec{T} \\times \\vec{N}", label: 'Uchlik vektorlari' },
        { latex: '\\frac{d\\vec{T}}{ds} = \\kappa\\vec{N}, \\quad \\frac{d\\vec{B}}{ds} = -\\tau\\vec{N}', label: 'Urinma va binormal o‘zgarishi' },
        { latex: '\\frac{d\\vec{N}}{ds} = -\\kappa\\vec{T} + \\tau\\vec{B}', label: 'Normal o‘zgarishi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: "\\vec{T} = \\frac{\\vec{r}'}{|\\vec{r}'|}, \\quad \\vec{N} = \\frac{\\vec{T}'}{|\\vec{T}'|}, \\quad \\vec{B} = \\vec{T} \\times \\vec{N}",
        paramA: { key: 't', label: 'Vagonning yo‘ldagi o‘rni', unit: '°', min: 0, max: 355, step: 5, value: 40 },
        paramB: { key: 'h', label: 'Tepaliklar balandligi h', unit: 'm', min: 0, max: 1.2, step: 0.1, value: 0.6 },
      },
    },
    {
      code: '20.6',
      slug: 'geodezik-chiziqlar',
      order: 6,
      titleUz: 'Geodezik chiziqlar',
      titleEn: 'Geodesics',
      difficulty: 'QIYIN',
      summary: 'Chumoli sirt ustida faqat to‘g‘ri yuradi: na chapga, na o‘ngga buriladi. Yo‘nalishni tanlang va uning shar, silindr va tor ustidagi izini ko‘ring.',
      keywords: ['geodezik chiziq', 'eng qisqa yo‘l', 'shar', 'tor', 'Klero teoremasi', 'geodesics'],
      theory: `Egri sirtda «to‘g‘ri» yurish nima degani? Chumoli oldinga qadam tashlaydi va na chapga, na o‘ngga burilmaydi. Uning izi **geodezik chiziq** deb ataladi. Yetarlicha yaqin ikki nuqta orasida u eng qisqa yo‘l bo‘ladi.

Shar ustida geodezik chiziqlar — katta aylanalar: chumoli 2πR yo‘l bosib, boshlagan joyiga qaytadi. Silindrni yoyish mumkin, shuning uchun unda geodeziklar vint chiziqlari bo‘ladi. Torda esa iz halqani goh tashqaridan, goh teshik orqali o‘rab, juda murakkab chiqadi.

Aylanma sirtlarda **Klero qoidasi** ishlaydi: o‘qqa bo‘lgan masofa bilan parallelga nisbatan burchak kosinusi ko‘paytmasi o‘zgarmaydi. Shu sababli chumoli o‘qqa istalgancha yaqinlasha olmaydi.

### Hayotiy misol
Samolyotlar Toshkentdan Nyu-Yorkka katta aylana bo‘ylab shimolroqdan uchadi, bu xaritada egri, aslida esa eng qisqa yo‘l. Umumiy nisbiylik nazariyasida sayyoralar ham egri fazo-vaqtning geodeziklari bo‘ylab harakat qiladi.`,
      formulas: [
        { latex: '\\rho\\cos\\alpha = \\mathrm{const}', label: 'Klero munosabati' },
        { latex: 's = R\\,\\varphi', label: 'Shar ustidagi masofa' },
        { latex: '\\kappa_g = 0', label: 'Geodezik egrilik' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\rho\\cos\\alpha = \\mathrm{const}',
        paramA: { key: 'a', label: 'Boshlang‘ich yo‘nalish α', unit: '°', min: 0, max: 85, step: 5, value: 30 },
        paramB: { key: 's', label: 'Yo‘l uzunligi s', unit: 'm', min: 0.5, max: 12, step: 0.25, value: 4 },
      },
    },
    {
      code: '20.7',
      slug: 'parametrik-sirtlar',
      order: 7,
      titleUz: 'Parametrik sirtlar va normallar',
      titleEn: 'Parametric Surfaces and Normals',
      difficulty: 'QIYIN',
      summary: 'Oq sharchani sirt ustida yurgizing: qizil va yashil strelkalar u va v yo‘nalishlarini, sariq strelka esa sirtga tik normalni ko‘rsatadi.',
      keywords: ['parametrik sirt', 'normal', 'urinma tekislik', 'yuz elementi', 'gelikoid', 'parametric surfaces and normals'],
      theory: `Yer yuzidagi har bir joyni ikki son bilan topamiz: uzunlik va kenglik. Har qanday sirtda ham xuddi shunday qilish mumkin: ikki **parametr** u va v beriladi, formula esa ularga fazodagi nuqtani mos qo‘yadi.

Faqat u ni o‘zgartirsak, nuqta bitta to‘r chizig‘i bo‘ylab yuradi, uning tezligi r_u. Faqat v ni o‘zgartirsak, tezlik r_v bo‘ladi. Shu ikki vektor **urinma tekislikni** hosil qiladi. Ularning vektor ko‘paytmasi esa sirtga tik, ya’ni normal yo‘nalishini beradi.

Vektor ko‘paytmaning uzunligi kichik katak yuzini bildiradi. Shar qutbida barcha meridianlar uchrashadi, r_u nolga aylanadi va normalni bu formuladan topib bo‘lmaydi. Lekin sirtning o‘zi u yerda ham silliq: ayb koordinatalarda.

### Hayotiy misol
Kompyuter o‘yinlarida har bir nuqtaning normali yorug‘lik qanday qaytishini aniqlaydi. Avtomobil kuzovi va samolyot qanoti ham parametrik sirtlar bilan chiziladi, stanok kesgichi esa normal bo‘ylab yo‘naltiriladi.`,
      formulas: [
        { latex: '\\vec{r}(u;\\ v) = (x(u;\\ v);\\ y(u;\\ v);\\ z(u;\\ v))', label: 'Sirtning parametrik tenglamasi' },
        { latex: '\\vec{n} = \\frac{\\vec{r}_u \\times \\vec{r}_v}{|\\vec{r}_u \\times \\vec{r}_v|}', label: 'Birlik normal' },
        { latex: 'S = \\iint |\\vec{r}_u \\times \\vec{r}_v|\\,du\\,dv', label: 'Sirt yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{r}(u;\\ v) = (x(u;\\ v);\\ y(u;\\ v);\\ z(u;\\ v))',
        paramA: { key: 'u', label: 'Parametr u', unit: '°', min: 0, max: 360, step: 5, value: 30 },
        paramB: { key: 'v', label: 'Parametr v', unit: '°', min: 0, max: 180, step: 5, value: 60 },
      },
    },
    {
      code: '20.8',
      slug: 'gauss-egriligi',
      order: 8,
      titleUz: 'Bosh egriliklar, Gauss va o‘rtacha egrilik',
      titleEn: 'Principal, Gaussian and Mean Curvature',
      difficulty: 'QIYIN',
      summary: 'Sirt chetlarini qo‘l bilan eging: kosa, tarnov yoki egar yasang. Tekislikni buring va kesimning egriligi qanday o‘zgarishini ko‘ring.',
      keywords: ['Gauss egriligi', 'o‘rtacha egrilik', 'egar', 'bosh egriliklar', 'sirt', 'principal, gaussian and mean curvature'],
      theory: `Sirtning bir nuqtasida uni tik tekislik bilan kesamiz. Kesimda egri chiziq chiqadi va uning egriligi tekislik yo‘nalishiga bog‘liq. Eng katta va eng kichik qiymatlar **bosh egriliklar** k₁ va k₂ deyiladi, ularning yo‘nalishlari o‘zaro perpendikulyar.

Ikki sonning ko‘paytmasi **Gauss egriligi** K. K > 0 bo‘lsa, sirt kosaga o‘xshaydi. K < 0 bo‘lsa, u egarga o‘xshaydi. K = 0 bo‘lsa, tarnov yoki silindrga o‘xshaydi. Yarim yig‘indisi esa o‘rtacha egrilik H.

Gaussning «ajoyib teoremasi»ga ko‘ra, sirtni cho‘zmasdan egsak, K o‘zgarmaydi. Qog‘ozning K si nol, sharniki noldan katta, shuning uchun qog‘ozdan shar yasab bo‘lmaydi va yer xaritasi doim biror joyida buziladi.

### Hayotiy misol
Pitsa bo‘lagini chetidan bukib ushlasangiz, uchi osilib qolmaydi: K nol bo‘lib qolishi kerak. Gofrirovka qilingan tunuka va tuxum po‘chog‘i ham shu tufayli mustahkam. Muhandislar kuzov va linza sirtini K va H xaritasi bilan tekshiradi.`,
      formulas: [
        { latex: 'K = k_1 k_2', label: 'Gauss egriligi' },
        { latex: 'H = \\frac{k_1 + k_2}{2}', label: 'O‘rtacha egrilik' },
        { latex: 'k(\\psi) = k_1\\cos^2\\psi + k_2\\sin^2\\psi', label: 'Eyler formulasi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'K = k_1 k_2',
        paramA: { key: 'a', label: 'Bosh egrilik k₁', unit: '1/dm', min: -1, max: 1, step: 0.1, value: 0.8 },
        paramB: { key: 'b', label: 'Bosh egrilik k₂', unit: '1/dm', min: -1, max: 1, step: 0.1, value: 0.4 },
      },
    },
    {
      code: '20.9',
      slug: 'minimal-sirtlar',
      order: 9,
      titleUz: 'Minimal sirtlar: sovun pardasi, katenoid, gelikoid',
      titleEn: 'Minimal Surfaces: Soap Film, Catenoid, Helicoid',
      difficulty: 'QIYIN',
      summary: 'Ikki halqani sovunli suvga botirib, sekin torting. Ular orasida belli parda paydo bo‘ladi, juda uzoqlashsa, parda uzilib, ikki doiraga aylanadi.',
      keywords: ['minimal sirt', 'sovun pardasi', 'katenoid', 'gelikoid', 'sirt taranglik', 'minimal surfaces: soap film, catenoid, helicoid'],
      theory: `Sovun pardasi sirt taranglik kuchi tufayli yuzini iloji boricha kichraytiradi. U simga tortilganda **minimal sirt** hosil bo‘ladi: har bir nuqtada ikki bosh egrilik bir-birini yo‘qotadi, ya’ni o‘rtacha egrilik H = 0.

Ikki halqa orasidagi parda **katenoid** shaklini oladi. Bu osilgan zanjir chizig‘ini o‘q atrofida aylantirishdan hosil bo‘lgan sirt. Simli zinaga tortilgan parda esa **gelikoid** bo‘ladi.

Halqalarni uzoqlashtirsak, bel ingichkalashadi. Masofa diametrning taxminan 0,66 qismidan oshganda katenoid umuman mavjud bo‘lmaydi: parda uzilib, ikki tekis doiraga aylanadi. Aslida undan sal oldin ham ikki doira yuzi kichikroq bo‘lib qoladi.

### Hayotiy misol
Myunxendagi Olimpiya stadioni tomi sovun pardasi modellari yordamida loyihalangan. Bunday yengil tomlarda tortishish kuchi hamma yo‘nalishda teng taqsimlanadi. Biologiyada hujayra membranalari ham shunga o‘xshash shakllarni hosil qiladi.`,
      formulas: [
        { latex: 'H = \\frac{k_1 + k_2}{2} = 0', label: 'Minimal sirt sharti' },
        { latex: '\\rho = c\\,\\mathrm{ch}\\frac{z}{c}', label: 'Katenoid' },
        { latex: 'S = \\pi c^2\\left(\\mathrm{sh}\\frac{h}{c} + \\frac{h}{c}\\right)', label: 'Katenoid yuzi' },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: 'H = \\frac{k_1 + k_2}{2} = 0',
        paramA: { key: 'h', label: 'Halqalar orasidagi masofa h', unit: 'dm', min: 0.4, max: 2, step: 0.1, value: 1 },
        paramB: { key: 'r', label: 'Halqa radiusi r', unit: 'dm', min: 0.6, max: 1.5, step: 0.1, value: 1 },
      },
    },
    {
      code: '20.10',
      slug: 'chiziqli-sirtlar',
      order: 10,
      titleUz: 'Chiziqli sirtlar',
      titleEn: 'Ruled Surfaces',
      difficulty: 'QIYIN',
      summary: 'Ikki halqa orasiga tik iplar tortilgan. Ustki halqani burang: to‘g‘ri iplardan egri minora paydo bo‘ladi, 180° da esa u konusga aylanadi.',
      keywords: ['chiziqli sirt', 'giperboloid', 'giperbolik paraboloid', 'minora', 'ip', 'ruled surfaces'],
      theory: `To‘g‘ri chiziqni fazoda harakatlantirsak, u iz qoldiradi. Shunday hosil bo‘lgan sirt **chiziqli sirt** deyiladi. Uning har bir nuqtasidan sirtda to‘liq yotuvchi kamida bitta to‘g‘ri chiziq o‘tadi. Silindr va konus eng sodda misollar.

Ikki halqa orasidagi iplarni burasak, **bir pallali giperboloid** chiqadi: ko‘zga egri ko‘ringan sirt faqat to‘g‘ri iplardan iborat. Burash 180° ga yetganda barcha iplar bitta nuqtada uchrashadi va konus hosil bo‘ladi.

Ikki ayqash to‘singa tortilgan iplar esa egar, ya’ni **giperbolik paraboloid** beradi. Bu ikki sirtda har bir nuqtadan bittadan emas, ikkitadan to‘g‘ri chiziq o‘tadi.

### Hayotiy misol
Muhandis Vladimir Shuxov 1896-yildan boshlab to‘g‘ri po‘lat tayoqlardan yengil giperboloid minoralar qurgan. Elektr stansiyalarining sovitish minoralari ham shu shaklda. Egarsimon tomlarni to‘g‘ri taxtalardan yig‘ish oson, shu sababli me’morlar ularni yaxshi ko‘radi.`,
      formulas: [
        { latex: '\\vec{r}(u;\\ v) = \\vec{a}(u) + v\\,\\vec{b}(u)', label: 'Chiziqli sirt tenglamasi' },
        { latex: 'r_0 = r\\cos\\frac{\\varphi}{2}', label: 'Minora bo‘yni radiusi' },
        { latex: 'l = \\sqrt{h^2 + 4r^2\\sin^2\\frac{\\varphi}{2}}', label: 'Ip uzunligi' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: '\\vec{r}(u;\\ v) = \\vec{a}(u) + v\\,\\vec{b}(u)',
        paramA: { key: 'f', label: 'Burash burchagi φ', unit: '°', min: 0, max: 180, step: 5, value: 60 },
        paramB: { key: 'm', label: 'Iplar soni', unit: '', min: 8, max: 48, step: 4, value: 24 },
      },
    },
    {
      code: '20.11',
      slug: 'myobius-tasmasi',
      order: 11,
      titleUz: 'Myobius tasmasi',
      titleEn: 'The Möbius Strip',
      difficulty: 'ORTA',
      summary: 'Lentani yarim burab, uchlarini yelimlang va ustida chumolini yurgizing. Bir aylanadan keyin u boshlagan joyiga teskari tomondan qaytadi!',
      keywords: ['Myobius tasmasi', 'bir tomonli sirt', 'topologiya', 'chet', 'chumoli', 'the möbius strip'],
      theory: `Qog‘oz lentaning uchlarini shunchaki yopishtirsak, halqa chiqadi. Uning ikki tomoni va ikki cheti bor. Yopishtirishdan oldin bir uchini yarim burasak, **Myobius tasmasi** hosil bo‘ladi: uning tomoni ham, cheti ham bitta.

Chumoli tasma o‘rtasidan yursa, bir aylanadan keyin boshlagan joyiga keladi, lekin teskari tomonda turadi. Asl holatiga ikki aylanadan keyin qaytadi. Bunday sirt **orientatsiyalanmaydigan** deb ataladi: unda «ustki» va «ostki» tomonni ajratib bo‘lmaydi.

Yarim burilishlar soni toq bo‘lsa, tomon bitta, juft bo‘lsa, ikkita. Tasmani o‘rtasidan uzunasiga qirqsangiz, u ikkiga ajralmaydi, balki uzunroq bitta buralgan halqa bo‘ladi. Buni qog‘oz bilan sinab ko‘ring!

### Hayotiy misol
Ilgari ayrim konveyer lentalari yarim burab ulangan, chunki ikki tomoni bir tekis yeyilgan. Magnit tasmalar va printer lentalarida ham shu usul ishlatilgan. Qayta ishlash belgisi ham Myobius tasmasiga o‘xshaydi.`,
      formulas: [
        { latex: '\\chi = V - E + F = 0', label: 'Tasmaning Eyler soni' },
        { latex: 'x = \\left(R + v\\cos\\frac{ku}{2}\\right)\\cos u', label: 'x koordinata' },
        { latex: 'z = v\\sin\\frac{ku}{2}', label: 'z koordinata (k — yarim burilishlar soni)' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\chi = V - E + F = 0',
        paramA: { key: 'k', label: 'Yarim burilishlar soni k', unit: '', min: 0, max: 5, step: 1, value: 2 },
        paramB: { key: 't', label: 'Chumolining yo‘li', unit: '°', min: 0, max: 720, step: 15, value: 90 },
      },
    },
    {
      code: '20.12',
      slug: 'kleyn-butilkasi',
      order: 12,
      titleUz: 'Kleyn butilkasi',
      titleEn: 'The Klein Bottle',
      difficulty: 'QIYIN',
      summary: 'Shisha idishning bo‘yni devoridan o‘tib, tubiga ulanadi. Devorini kesib oching va chumolini yurgizing: ichi qayer, tashqarisi qayer?',
      keywords: ['Kleyn butilkasi', 'bir tomonli sirt', 'topologiya', 'to‘rtinchi o‘lchov', 'the klein bottle'],
      theory: `Kvadratning ikki qarama-qarshi tomonini yelimlasak, naycha chiqadi. Naychaning ikki uchini oddiy ulasak, tor hosil bo‘ladi. Agar uchlarini **teskari** yo‘nalishda ulasak, Kleyn butilkasi paydo bo‘ladi.

Buning uchun naycha bo‘yni idish devoridan o‘tib, ichidan tubiga ulanishi kerak. Uch o‘lchovli fazoda bu joyda sirt o‘zini **kesib o‘tadi**. To‘rtinchi o‘lchov bo‘lganda bo‘yinni devor yonidan aylantirib o‘tkazish mumkin edi, xuddi qog‘ozdagi chiziqdan uchinchi o‘lchov orqali sakrab o‘tgandek.

Butilkaning cheti yo‘q, tomoni esa bitta. Chumoli bir aylana yurib, devorning narigi betiga chiqib qoladi, hech qayerdan teshib o‘tmaydi. Butilkani uzunasiga kesib yuborsak, ikkita Myobius tasmasi chiqadi.

### Hayotiy misol
Shishasozlar haqiqiy Kleyn butilkalarini yasaydi, ular muzeylarda ko‘rgazmaga qo‘yilgan. Bunday sirtlar fizikada maydonlarning mumkin bo‘lgan shakllarini tasniflashda, ma’lumotlar tahlilida esa rasm bo‘laklarining tuzilishini o‘rganishda uchraydi.`,
      formulas: [
        { latex: '\\chi = V - E + F = 0', label: 'Eyler soni' },
        { latex: '(u;\\ 0) \\sim (u;\\ 1), \\quad (0;\\ v) \\sim (1;\\ 1 - v)', label: 'Kvadrat tomonlarini yelimlash qoidasi' },
        { latex: 'K = M \\cup M', label: 'Butilka ikki Myobius tasmasidan yig‘iladi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\chi = V - E + F = 0',
        paramA: { key: 'c', label: 'Kesib olingan qismi', unit: '', min: 0, max: 0.8, step: 0.05, value: 0.2 },
        paramB: { key: 't', label: 'Chumolining yo‘li', unit: '°', min: 0, max: 720, step: 15, value: 60 },
      },
    },
    {
      code: '20.13',
      slug: 'boy-sirti',
      order: 13,
      titleUz: 'Boy sirti va proyektiv tekislik',
      titleEn: 'Boy’s Surface and the Projective Plane',
      difficulty: 'QIYIN',
      summary: 'Rim sirtini sekin Boy sirtiga aylantiring, so‘ng ustini kesib, ichidagi uch qatlam uchrashgan nuqtani toping.',
      keywords: ['Boy sirti', 'proyektiv tekislik', 'Rim sirti', 'topologiya', 'uch karra nuqta', 'boy’s surface and the projective plane'],
      theory: `Sharning har bir nuqtasini unga qarama-qarshi nuqta bilan bitta deb hisoblasak, **proyektiv tekislik** hosil bo‘ladi. Uni Myobius tasmasining yagona chetiga doira yopishtirib ham olish mumkin. Bu sirt yopiq, cheti yo‘q va tomoni bitta.

Uch o‘lchovli fazoda uni o‘zini kesmasdan yasab bo‘lmaydi. Shteynerning Rim sirti eng sodda model, lekin unda o‘tkir **chimdilgan** nuqtalar bor. 1901-yilda Verner Boy silliq modelni topdi: unda chimdilgan joy yo‘q, faqat qatlamlar bir-birini kesib o‘tadi.

Boy sirtida uch qatlam bitta nuqtada uchrashadi. Bu **uch karra nuqta** deyiladi va usiz ish bitmaydi. Sirtni o‘qi atrofida 120° ga bursangiz, u o‘ziga ustma-ust tushadi.

### Hayotiy misol
Perspektivada chizilgan rasm va kamera modeli proyektiv geometriyaga tayanadi: relslar ufqda «cheksiz uzoq» nuqtada uchrashadi. Kompyuter ko‘rishi va 3D grafika shu qoidalar bilan ishlaydi. Germaniyaning Obervolfax matematika instituti oldida Boy sirtining katta metall haykali turibdi.`,
      formulas: [
        { latex: '\\chi = V - E + F = 1', label: 'Proyektiv tekislikning Eyler soni' },
        { latex: '(x;\\ y;\\ z) \\sim (-x;\\ -y;\\ -z)', label: 'Shardagi qarama-qarshi nuqtalar bitta hisoblanadi' },
        { latex: 'P = M \\cup D', label: 'Myobius tasmasi va doira' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\chi = V - E + F = 1',
        paramA: { key: 'a', label: 'Shakl o‘tishi (0 — Rim sirti, 1 — Boy sirti)', unit: '', min: 0, max: 1, step: 0.05, value: 0.4 },
        paramB: { key: 'c', label: 'Ustidan kesilgan qismi', unit: '', min: 0, max: 0.9, step: 0.05, value: 0 },
      },
    },
    {
      code: '20.14',
      slug: 'enneper-dini',
      order: 14,
      titleUz: 'Enneper va Dini sirtlari',
      titleEn: 'Enneper and Dini Surfaces',
      difficulty: 'QIYIN',
      summary: 'Doirani kattalashtiring: Enneper sirtining qanotlari qayrilib, oxiri bir-birini kesadi. Dini sirtini esa burab, chig‘anoqqa o‘xshatib cho‘zing.',
      keywords: ['Enneper sirti', 'Dini sirti', 'psevdosfera', 'manfiy egrilik', 'minimal sirt', 'enneper and dini surfaces'],
      theory: `**Enneper sirti** oddiy ko‘phadlar bilan yoziladi. U minimal sirt: har bir nuqtada o‘rtacha egrilik nolga teng, xuddi sovun pardasidek. Kichik doira uchun u egarga o‘xshaydi, doira kattalashganda qanotlari qayriladi va r = √3 dan keyin sirt o‘zini kesib o‘tadi.

**Dini sirti** boshqacha: unda Gauss egriligi hamma joyda bir xil va manfiy. Uni psevdosferani o‘q bo‘ylab burab cho‘zish bilan olish mumkin. Burash qadami b nol bo‘lsa, oddiy psevdosfera qoladi.

Doimiy manfiy egrilik muhim: bunday sirtda Yevklid geometriyasi emas, Lobachevskiy geometriyasi ishlaydi. Uchburchak burchaklari yig‘indisi 180° dan kichik chiqadi. Sirt bo‘lagini cho‘zmasdan sirtning boshqa joyiga surish mumkin.

### Hayotiy misol
Karam bargi va marjonning to‘lqinsimon cheti ham manfiy egrilikka ega: chetidagi to‘qima tezroq o‘sib, buklanib qoladi. Dizaynerlar shunday shakllardan kiyim, chiroq va yengil qurilmalar yasashda foydalanadi.`,
      formulas: [
        { latex: 'x = u - \\frac{u^3}{3} + uv^2, \\quad z = u^2 - v^2', label: 'Enneper sirti' },
        { latex: 'K = -\\frac{4}{(1 + r^2)^4}', label: 'Enneper sirtining Gauss egriligi' },
        { latex: 'K = -\\frac{1}{a^2 + b^2}', label: 'Dini sirtining Gauss egriligi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'x = u - \\frac{u^3}{3} + uv^2, \\quad z = u^2 - v^2',
        paramA: { key: 'r', label: 'Doira radiusi r (Enneper)', unit: 'dm', min: 0.4, max: 2.2, step: 0.1, value: 1 },
        paramB: { key: 'b', label: 'Burash qadami b (Dini)', unit: 'dm', min: 0, max: 0.5, step: 0.05, value: 0.15 },
      },
    },
    {
      code: '20.15',
      slug: 'tugunlar-trefoil',
      order: 15,
      titleUz: 'Tugunlar nazariyasi va trefoil',
      titleEn: 'Knot Theory and the Trefoil',
      difficulty: 'QIYIN',
      summary: 'Arqonni teshik kulcha atrofida p va q marta o‘rang. Qaysi sonlarda haqiqiy tugun chiqadi, qaysilarida arqon bir nechta halqaga bo‘linib ketadi?',
      keywords: ['tugun', 'trefoil', 'tor tuguni', 'kesishmalar soni', 'topologiya', 'knot theory and the trefoil'],
      theory: `Matematikada tugun — uchlari ulangan arqon. Uni kesmasdan oddiy halqaga keltirib bo‘lmasa, u **haqiqiy tugun**. Ikki arqonni bir-biriga kesmasdan keltirish mumkin bo‘lsa, ular bitta tugun hisoblanadi.

Eng sodda haqiqiy tugun — **trefoil**, uch bargli tugun. Uni chizganda kamida uchta kesishma chiqadi. Trefoil arqonni tor atrofida uzunasiga ikki marta, ko‘ndalangiga uch marta o‘rash bilan hosil bo‘ladi.

p va q ning umumiy bo‘luvchisi bo‘lsa, bitta arqon emas, bir nechta ilashgan halqa chiqadi. Sonlardan biri 1 ga teng bo‘lsa, tugun yechilib, oddiy halqaga aylanadi. Tugunlarni ajratish uchun **invariantlar** ishlatiladi: arqonni qanday qimirlatmang, ular o‘zgarmaydi.

### Hayotiy misol
DNK molekulasi hujayrada tugunlanib qoladi, maxsus fermentlar uni kesib, qayta ulab yechadi. Kimyogarlar trefoil shaklidagi molekulalarni sintez qilgan. Dengizchi va alpinistlar uchun esa tugunning mustahkamligi hayotiy masala.`,
      formulas: [
        { latex: 'c = \\min(p(q - 1);\\ q(p - 1))', label: 'Kesishmalarning eng kam soni' },
        { latex: 'g = \\frac{(p - 1)(q - 1)}{2}', label: 'Tugun jinsi' },
        { latex: 'd = \\mathrm{gcd}(p;\\ q)', label: 'Halqalar soni' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'c = \\min(p(q - 1);\\ q(p - 1))',
        paramA: { key: 'p', label: 'Uzunasiga aylanishlar p', unit: '', min: 1, max: 5, step: 1, value: 3 },
        paramB: { key: 'q', label: 'Ko‘ndalangiga aylanishlar q', unit: '', min: 1, max: 7, step: 1, value: 1 },
      },
    },
    {
      code: '20.16',
      slug: 'reydemeyster-almashtirishlari',
      order: 16,
      titleUz: 'Reydemeyster almashtirishlari',
      titleEn: 'Reidemeister Moves',
      difficulty: 'QIYIN',
      summary: 'Arqonni torting: halqa yechiladi, ikki arqon ajraladi yoki uchinchisi kesishma ustidan o‘tadi. Taxtada tugun chizmasi qanday o‘zgarishini kuzating.',
      keywords: ['Reydemeyster', 'tugun chizmasi', 'kesishma', 'halqa', 'invariant', 'reidemeister moves'],
      theory: `Tugun fazoda turadi, uni qog‘ozga chizganimizda esa kesishmalar hosil bo‘ladi: qaysi arqon ustidan o‘tgani uzilgan chiziq bilan ko‘rsatiladi. Arqonni qimirlatsak, chizma ham o‘zgaradi. Ikki xil chizma bitta tugunga tegishli bo‘lishi mumkin.

1927-yilda Kurt **Reydemeyster** muhim teoremani isbotladi: har qanday qimirlatish faqat uch xil sodda qadamdan iborat. Birinchisi halqani yechadi yoki qo‘shadi. Ikkinchisi bir arqonni ikkinchisining ustiga suradi. Uchinchisi arqonni kesishma yonidan o‘tkazadi.

Bu nega foydali? Agar biror son shu uch qadamda o‘zgarmasa, u tugunning **invarianti** bo‘ladi. Ikki tugunning invarianti har xil bo‘lsa, ularni bir-biriga aylantirib bo‘lmaydi. Trefoilni uch rangga bo‘yash mumkinligi shu usulda isbotlangan.

### Hayotiy misol
Quloqchin simi cho‘ntakda chigallashsa, uni yechayotganda siz aynan shu uch qadamni qilasiz. Biologlar DNK tugunlarini, kimyogarlar esa uzun polimer molekulalarini shu chizmalar yordamida o‘rganadi.`,
      formulas: [
        { latex: '\\mathrm{I}: c \\to c \\pm 1', label: 'Halqa qo‘shish yoki yechish' },
        { latex: '\\mathrm{II}: c \\to c \\pm 2', label: 'Ikki arqonni ustma-ust surish' },
        { latex: '\\mathrm{III}: c \\to c', label: 'Kesishma ostidan o‘tish' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\mathrm{I}: c \\to c \\pm 1',
        paramA: { key: 'n', label: 'Almashtirish turi (1–3)', unit: '', min: 1, max: 3, step: 1, value: 1 },
        paramB: { key: 'u', label: 'Arqon qancha surilgan', unit: '', min: 0, max: 1, step: 0.05, value: 0 },
      },
    },
    {
      code: '20.17',
      slug: 'delone-voronoi-3d',
      order: 17,
      titleUz: 'Delone va Voronoi bo‘linishlari 3D da',
      titleEn: 'Delaunay and Voronoi Tessellations in 3D',
      difficulty: 'QIYIN',
      summary: 'Kub ichiga nuqtalar tashlang: har bir nuqta o‘ziga eng yaqin joyni egallaydi. Kataklarni torib ajrating va qo‘shnilarni bog‘lovchi Delone to‘rini ko‘ring.',
      keywords: ['Voronoi', 'Delone', 'katak', 'eng yaqin nuqta', 'ko‘pik', 'kristall', 'delaunay and voronoi tessellations in 3d'],
      theory: `Fazoda bir nechta nuqta bor. Har bir joyni unga eng yaqin nuqtaga beramiz. Natijada fazo kataklarga bo‘linadi, ular **Voronoi kataklari** deyiladi. Ikki katak orasidagi devor ikki nuqtadan teng uzoqlikda yotadi, shuning uchun u tekis va kataklar qavariq ko‘pyoqlar bo‘ladi.

Devori umumiy bo‘lgan nuqtalarni kesma bilan birlashtirsak, **Delone to‘ri** chiqadi. U fazoni tetraedrlarga bo‘ladi va har bir tetraedrning tashqi shari ichida boshqa nuqta bo‘lmaydi. Ikki bo‘linish bir-birining **ikkilanganidir**.

Lloyd usulida har bir nuqta o‘z katagining og‘irlik markaziga suriladi. Bir necha qadamdan keyin kataklar bir xilroq bo‘lib, ko‘pikka o‘xshab qoladi.

### Hayotiy misol
Kristall panjarasida bunday kataklar Vigner–Zeyts kataklari deyiladi. Metall donachalari, hujayralar va ko‘pik ham shunga o‘xshaydi. Muhandislar binoning mustahkamligini hisoblashdan oldin uni Delone to‘ri bilan tetraedrlarga bo‘ladi, mobil aloqada esa antennalar qamrovi Voronoi kataklari bilan baholanadi.`,
      formulas: [
        { latex: 'V(p_i) = (x: \\ |x - p_i| \\le |x - p_j|)', label: 'Voronoi katagi' },
        { latex: '\\vec{n} = p_j - p_i, \\quad \\vec{n} \\cdot \\left(x - \\frac{p_i + p_j}{2}\\right) = 0', label: 'Kataklar orasidagi devor' },
        { latex: 'p_i \\to \\frac{1}{V_i}\\int_{V_i} x\\,dV', label: 'Lloyd qadami' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'V(p_i) = (x: \\ |x - p_i| \\le |x - p_j|)',
        paramA: { key: 'N', label: 'Nuqtalar soni N', unit: '', min: 2, max: 30, step: 1, value: 12 },
        paramB: { key: 'l', label: 'Tekislash qadamlari (Lloyd)', unit: '', min: 0, max: 5, step: 1, value: 0 },
      },
    },
    {
      code: '20.18',
      slug: 'qavariq-qobiq',
      order: 18,
      titleUz: 'Qavariq qobiq algoritmlari',
      titleEn: 'Convex Hull Algorithms',
      difficulty: 'QIYIN',
      summary: 'Nuqtalar bittadan qo‘shiladi, qobiq esa ularning ustiga tarang tortilgan parda kabi o‘sadi. Qaysi nuqta qobiqni kengaytiradi, qaysi biri ichkarida qoladi?',
      keywords: ['qavariq qobiq', 'algoritm', 'nuqtalar buluti', 'ko‘pyoq', 'robot', 'convex hull algorithms'],
      theory: `Stolga mixlar qoqib, atrofiga rezina halqa tortsak, u eng chetdagi mixlarga tayanadi. Fazoda ham xuddi shunday: nuqtalarni o‘rab turgan eng kichik qavariq jism ularning **qavariq qobig‘i** deyiladi.

Bosqichma-bosqich algoritm to‘rtta nuqtadan boshlanadi, ular tetraedr hosil qiladi. Keyin har bir yangi nuqta tekshiriladi. U barcha yoqlarning ichki tomonida bo‘lsa, hech narsa o‘zgarmaydi. Tashqarida bo‘lsa, unga **ko‘rinadigan** yoqlar olib tashlanadi va hosil bo‘lgan teshik cheti yangi nuqta bilan tutashtiriladi.

Barcha yoqlar uchburchak bo‘lganda Eyler formulasidan F = 2V − 4 chiqadi. Yaxshi algoritmlar N ta nuqtani N·log N ga yaqin amalda qayta ishlaydi, shuning uchun millionlab nuqta ham muammo emas.

### Hayotiy misol
Kompyuter o‘yinlari va robotlar to‘qnashuvni tez tekshirish uchun murakkab jismni uning qobig‘i bilan almashtiradi. Lazerli skaner buluti, hayvonlar yashash hududi va qadoqlash qutisi hajmi ham shu usul bilan baholanadi.`,
      formulas: [
        { latex: '\\mathrm{conv}(P) = \\left(\\sum \\lambda_i p_i: \\ \\lambda_i \\ge 0, \\ \\sum \\lambda_i = 1\\right)', label: 'Qavariq qobiq' },
        { latex: '(p - a) \\cdot \\vec{n} > 0', label: 'Nuqta yoqdan tashqarida' },
        { latex: 'F = 2V - 4', label: 'Yoqlari uchburchak bo‘lsa' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\mathrm{conv}(P) = \\left(\\sum \\lambda_i p_i: \\ \\lambda_i \\ge 0, \\ \\sum \\lambda_i = 1\\right)',
        paramA: { key: 'N', label: 'Hamma nuqtalar soni N', unit: '', min: 6, max: 60, step: 2, value: 30 },
        paramB: { key: 'k', label: 'Qo‘shilgan nuqtalar k', unit: '', min: 4, max: 60, step: 1, value: 5 },
      },
    },
    {
      code: '20.19',
      slug: 'noevklid-geometriyalar',
      order: 19,
      titleUz: 'Noevklid geometriyalar: sferik uchburchak va Puankare shari',
      titleEn: 'Non-Euclidean Geometry: Spherical Triangle and Poincaré Ball',
      difficulty: 'QIYIN',
      summary: 'Bir xil uchburchakni sferada va Puankare sharida torting. Birida burchaklar yig‘indisi 180° dan katta, ikkinchisida kichik chiqadi.',
      keywords: ['noevklid geometriya', 'sferik uchburchak', 'Lobachevskiy', 'Puankare shari', 'burchaklar yig‘indisi', 'non-euclidean geometry: spherical triangle and poincaré ball'],
      theory: `Yevklidning beshinchi postulati shunday: to‘g‘ri chiziq tashqarisidagi nuqtadan unga bitta parallel o‘tkazish mumkin. Ikki ming yil davomida uni isbotlashga urinishdi. XIX asrda Lobachevskiy va Boyyai bu postulatsiz ham ziddiyatsiz **boshqa geometriya** borligini ko‘rsatdi.

Sferada «to‘g‘ri chiziqlar» katta aylanalardir. Ular doim kesishadi, parallellar yo‘q, uchburchak burchaklari yig‘indisi 180° dan **katta**. Qutbdan ekvatorgacha cho‘zilgan uchburchakda uchala burchak ham 90° bo‘lishi mumkin!

Lobachevskiy fazosining modeli — **Puankare shari**. Uning ichidagi butun cheksiz fazo sharga sig‘adi, chetga yaqinlashgan sari masshtab kichrayadi. To‘g‘ri chiziqlar chegaraga tik keluvchi yoylardir. Uchburchak burchaklari yig‘indisi 180° dan **kichik**, farq esa yuzga teng.

### Hayotiy misol
Samolyot marshrutlari sferik geometriya bilan hisoblanadi. Umumiy nisbiylik nazariyasida massa fazo-vaqtni egadi, kosmologlar esa Olam uchburchagi burchaklarini o‘lchab, u deyarli yassi ekanini topishgan.`,
      formulas: [
        { latex: '\\alpha + \\beta + \\gamma = \\pi + \\frac{S}{R^2}', label: 'Sferada burchaklar yig‘indisi' },
        { latex: '\\alpha + \\beta + \\gamma = \\pi - \\frac{S}{R^2}', label: 'Lobachevskiy fazosida burchaklar yig‘indisi' },
        { latex: '\\mathrm{ch}\\,c = \\mathrm{ch}\\,a\\,\\mathrm{ch}\\,b - \\mathrm{sh}\\,a\\,\\mathrm{sh}\\,b\\cos\\gamma', label: 'Giperbolik kosinuslar teoremasi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\alpha + \\beta + \\gamma = \\pi + \\frac{S}{R^2}',
        paramA: { key: 'a', label: 'Tomon uzunligi a', unit: '', min: 0.2, max: 2, step: 0.05, value: 1 },
        paramB: { key: 'c', label: 'Uchdagi burchak γ', unit: '°', min: 20, max: 150, step: 5, value: 60 },
      },
    },
    {
      code: '20.20',
      slug: 'serpinskiy-piramidasi',
      order: 20,
      titleUz: 'Serpinskiy piramidasi va oktaedri',
      titleEn: 'Sierpinski Pyramid and Octahedron',
      difficulty: 'ORTA',
      summary: 'Jism har qadamda o‘zining yarimta nusxalariga almashadi. Qadamlarni oshiring: bo‘laklar minglab bo‘ladi, hajm esa nolga yaqinlashadi.',
      keywords: ['Serpinskiy', 'fraktal', 'piramida', 'oktaedr', 'fraktal o‘lcham', 'sierpinski pyramid and octahedron'],
      theory: `Tetraedrni olamiz va uni burchaklarida turgan to‘rtta yarimta tetraedr bilan almashtiramiz, o‘rtasida bo‘shliq qoladi. Shu ishni har bir bo‘lak bilan yana takrorlaymiz. Cheksiz davom etsak, **Serpinskiy piramidasi** hosil bo‘ladi.

Har qadamda bo‘laklar 4 marta ko‘payadi, bittasining hajmi esa 8 marta kichrayadi. Demak umumiy hajm ikki marta kamayadi va nolga intiladi. Sirt yuzi ajoyib tarzda **o‘zgarmaydi**: 4 marta ko‘p bo‘lak, 4 marta kichik yuz.

Bunday jismning o‘lchamini D = log N / log 2 formula beradi. Piramida uchun D = log 4 / log 2 = 2 chiqadi: hajmsiz jism, lekin sirt kabi «qalin». Oktaedrda oltita nusxa bor va D ≈ 2,585. **Fraktal** har masshtabda o‘ziga o‘xshaydi.

### Hayotiy misol
Telefon antennalari fraktal shaklda yasaladi: kichik joyda bir nechta chastotani tutadi. Aleksandr Bell tetraedrlardan yengil va mustahkam uchar varraklar yasagan. Shunday tuzilish ko‘prik va ferma konstruksiyalarida ham material tejaydi.`,
      formulas: [
        { latex: 'D = \\frac{\\log N}{\\log 2}', label: 'Fraktal o‘lcham' },
        { latex: 'V_k = \\left(\\frac{4}{8}\\right)^k V_0', label: 'Piramida hajmi' },
        { latex: 'S_k = \\left(\\frac{4}{4}\\right)^k S_0 = S_0', label: 'Piramida sirti o‘zgarmaydi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'D = \\frac{\\log N}{\\log 2}',
        paramA: { key: 'k', label: 'Qadamlar soni k', unit: '', min: 0, max: 5, step: 1, value: 1 },
        paramB: { key: 'n', label: 'Shakl (1 — piramida, 2 — oktaedr)', unit: '', min: 1, max: 2, step: 1, value: 1 },
      },
    },
    {
      code: '20.21',
      slug: 'menger-gubkasi',
      order: 21,
      titleUz: 'Menger gubkasi',
      titleEn: 'The Menger Sponge',
      difficulty: 'ORTA',
      summary: 'Kubni 27 bo‘lakka bo‘lib, markaziy bo‘laklarni olib tashlang va buni takrorlang. So‘ng gubkani qiya kesing: ichidan olti burchakli yulduzlar chiqadi!',
      keywords: ['Menger gubkasi', 'fraktal', 'kub', 'kesim', 'sirt yuzi', 'the menger sponge'],
      theory: `Kubni Rubik kubi kabi 27 ta kichik kubga bo‘lamiz. Markazdagi bittasini va har bir yoq o‘rtasidagi oltitasini olib tashlaymiz, 20 tasi qoladi. Har bir kichik kub bilan ham shu ishni takrorlaymiz. Shunday jismni 1926-yilda Karl **Menger** tasvirlagan.

Har qadamda hajm 20/27 marta, ya’ni taxminan to‘rtdan birga kamayadi va nolga intiladi. Sirt yuzi esa cheksiz **o‘sadi**, chunki yangi teshiklar yangi devorlar ochadi. Cheksiz gubka hajmsiz, lekin sirti cheksiz jism bo‘ladi.

Uning fraktal o‘lchami 2,73 ga yaqin: sirtdan ko‘proq, jismdan kamroq. Gubkani markazidan, diagonaliga tik tekislik bilan kessak, kesimda olti burchakli **yulduzlar** paydo bo‘ladi.

### Hayotiy misol
Ko‘mir filtrlari, o‘pka va katalizatorlar ham shu g‘oyada ishlaydi: kichik hajmda juda katta sirt kerak. Bir gramm faollashtirilgan ko‘mirning ichki sirti ming kvadrat metrgacha yetadi. Fraktal materiallar tovush va radio to‘lqinlarini yaxshi yutadi.`,
      formulas: [
        { latex: 'N_k = 20^k', label: 'Kubchalar soni' },
        { latex: 'V_k = \\left(\\frac{20}{27}\\right)^k V_0', label: 'Hajm' },
        { latex: 'D = \\frac{\\log 20}{\\log 3} \\approx 2.727', label: 'Fraktal o‘lcham' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'N_k = 20^k',
        paramA: { key: 'k', label: 'Qadamlar soni k', unit: '', min: 0, max: 3, step: 1, value: 1 },
        paramB: { key: 'c', label: 'Qiya kesim chuqurligi', unit: '', min: 0, max: 0.8, step: 0.05, value: 0 },
      },
    },
    {
      code: '20.22',
      slug: 'kox-sirti-daraxtlar',
      order: 22,
      titleUz: 'Kox sirti va fraktal daraxtlar',
      titleEn: 'Koch Surface and Fractal Trees',
      difficulty: 'ORTA',
      summary: 'Oddiy qoidani takrorlang: har uchburchakdan yangi tetraedr yoki har shoxdan uchta yangi shox o‘sadi. Burchakni o‘zgartirib, o‘z daraxtingizni yarating.',
      keywords: ['Kox sirti', 'fraktal daraxt', 'takrorlash', 'o‘xshashlik', 'shox', 'koch surface and fractal trees'],
      theory: `Fraktal yaratish uchun ikki narsa kerak: boshlang‘ich shakl va uni almashtirish **qoidasi**. Qoidani qayta-qayta qo‘llaymiz, murakkab shakl o‘z-o‘zidan paydo bo‘ladi. Bunday usul iteratsiya deyiladi.

**Kox sirtida** har uchburchak to‘rtga bo‘linadi, o‘rtasidagisi ustiga tetraedr o‘rnatiladi. Bitta uchburchak o‘rniga oltita yarimta uchburchak chiqadi. Yuz har safar 1,5 marta o‘sadi, lekin hajm chegaralangan. Ajabki, shakl asta-sekin oddiy **kubga** yaqinlashadi, sirti esa cheksiz g‘adir-budur bo‘lib boradi.

Daraxtda har bir shox uchta kichikroq shoxga bo‘linadi. Burchak va qisqarish koeffitsiyentini o‘zgartirsak, terak, archa yoki butaga o‘xshash shakllar chiqadi.

### Hayotiy misol
Tabiatda ham shunday: daraxt shoxlari, o‘pka naychalari, qon tomirlari va daryo irmoqlari bir xil qoida bilan tarmoqlanadi. Shu sababli film va o‘yinlardagi o‘rmonlarni qo‘lda chizishmaydi, kompyuter ularni fraktal qoidalar bilan o‘stiradi.`,
      formulas: [
        { latex: 'S_k = \\left(\\frac{3}{2}\\right)^k S_0', label: 'Kox sirti yuzi' },
        { latex: 'D = \\frac{\\log 6}{\\log 2} \\approx 2.585', label: 'Kox sirtining fraktal o‘lchami' },
        { latex: 'N = 1 + 3 + 9 + ... + 3^k = \\frac{3^{k+1} - 1}{2}', label: 'Daraxt shoxlari soni' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'S_k = \\left(\\frac{3}{2}\\right)^k S_0',
        paramA: { key: 'k', label: 'Qadamlar soni k', unit: '', min: 0, max: 5, step: 1, value: 3 },
        paramB: { key: 'g', label: 'Shoxlar burchagi', unit: '°', min: 10, max: 70, step: 5, value: 30 },
      },
    },
    {
      code: '20.23',
      slug: 'tesserakt',
      order: 23,
      titleUz: 'Tesserakt, ya’ni giperkub',
      titleEn: 'The Tesseract, or Hypercube',
      difficulty: 'QIYIN',
      summary: 'To‘rt o‘lchovli kubning uch o‘lchovli soyasini ushlab aylantiring. Kichik kub kattasining ichidan chiqib, uning o‘rnini egallaydi.',
      keywords: ['tesserakt', 'giperkub', 'to‘rtinchi o‘lchov', 'proyeksiya', 'aylanish', 'the tesseract, or hypercube'],
      theory: `Nuqtani sursak, kesma chiqadi. Kesmani o‘ziga tik sursak, kvadrat, kvadratni sursak, kub hosil bo‘ladi. Kubni uchala o‘qqa ham tik bo‘lgan **to‘rtinchi** yo‘nalishda sursak, **tesserakt** paydo bo‘ladi. Uning 16 ta uchi, 32 ta qirrasi, 24 ta kvadrati va 8 ta kub katagi bor.

Biz uni to‘liq ko‘ra olmaymiz, lekin soyasini ko‘ramiz. Kubning qog‘ozdagi rasmida orqa yog‘i kichikroq chiqadi. Xuddi shunday, tesseraktning uzoqdagi kubi ham kattasining **ichida** kichik bo‘lib ko‘rinadi, aslida esa ikkalasi teng.

To‘rt o‘lchovda aylanish o‘q atrofida emas, **tekislikda** yuz beradi. xw tekisligida burganda ichki kub tashqariga chiqadi, tashqarisi ichkariga kiradi, hech narsa yirtilmaydi va cho‘zilmaydi.

### Hayotiy misol
Ma’lumotlar tahlilida har bir mijoz yoki rasm yuzlab o‘lchovli fazodagi nuqta bo‘ladi va uni ekranga shunday proyeksiyalashadi. Ko‘p protsessorli kompyuterlar giperkub shaklida ulangan. Parijdagi Buyuk Ark binosi ham tesserakt soyasiga o‘xshaydi.`,
      formulas: [
        { latex: '(x;\\ y;\\ z;\\ w) \\to \\frac{d}{d - w}(x;\\ y;\\ z)', label: 'Markaziy proyeksiya' },
        { latex: 'V - E + F - C = 16 - 32 + 24 - 8 = 0', label: 'Tesserakt uchun Eyler formulasi' },
        { latex: "x' = x\\cos\\alpha - w\\sin\\alpha, \\quad w' = x\\sin\\alpha + w\\cos\\alpha", label: 'xw tekisligida aylanish' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '(x;\\ y;\\ z;\\ w) \\to \\frac{d}{d - w}(x;\\ y;\\ z)',
        paramA: { key: 'a', label: 'xw tekisligida aylanish', unit: '°', min: 0, max: 360, step: 5, value: 0 },
        paramB: { key: 'b', label: 'zw tekisligida aylanish', unit: '°', min: 0, max: 360, step: 5, value: 20 },
      },
    },
    {
      code: '20.24',
      slug: 'politoplar-24-600',
      order: 24,
      titleUz: '24 va 600 katakli politoplar',
      titleEn: 'The 24-Cell and the 600-Cell',
      difficulty: 'QIYIN',
      summary: 'To‘rt o‘lchovli muntazam jismlarning soyasini aylantiring. Kesish buramasi bilan ichki qavatlarini birma-bir oching.',
      keywords: ['politop', '24 katakli', '600 katakli', 'to‘rtinchi o‘lchov', 'simmetriya', 'the 24-cell and the 600-cell'],
      theory: `Uch o‘lchovli fazoda beshta muntazam ko‘pyoq bor. To‘rt o‘lchovda ular **oltita**: tetraedr, kub, oktaedr, dodekaedr va ikosaedrning qarindoshlari hamda mutlaqo yangi jism, **24 katakli**. Uning kataklari 24 ta oktaedr va u o‘ziga o‘zi ikkilangan.

**600 katakli** jism 600 ta tetraedrdan yig‘ilgan, har bir uchida 20 tasi uchrashadi. U ikosaedrning to‘rt o‘lchovli akasi. Uning 120 ta uchini birlik kvaternionlar deb yozish mumkin va ularni bir-biriga ko‘paytirsak, yana shu to‘plamdan chiqadi.

Rasmda uchlarning to‘rtinchi koordinatasi rang bilan berilgan. Aylantirsak, uzoqdagi uchlar yaqinlashib, ichkaridan tashqariga chiqadi. Kesish chegarasini ko‘tarsak, politopning faqat bir **qalpog‘i** qoladi.

### Hayotiy misol
Bunday zich joylashuv amalda kerak: 24 katakli jism uchlari optik aloqada signallarni shovqindan yaxshi ajratadi. To‘rt o‘lchovda har bir sharga aynan 24 ta teng shar tega oladi. 600 katakli jism esa kvazikristallar tuzilishini tushunishga yordam bergan.`,
      formulas: [
        { latex: 'V - E + F - C = 0', label: 'To‘rt o‘lchovda Eyler formulasi' },
        { latex: '24 - 96 + 96 - 24 = 0', label: '24 katakli jism' },
        { latex: '120 - 720 + 1200 - 600 = 0', label: '600 katakli jism' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'V - E + F - C = 0',
        paramA: { key: 'a', label: 'To‘rtinchi o‘q orqali aylanish', unit: '°', min: 0, max: 360, step: 5, value: 25 },
        paramB: { key: 'w', label: 'Kesish chegarasi w', unit: '', min: -1, max: 1, step: 0.05, value: -1 },
      },
    },
    {
      code: '20.25',
      slug: 'hopf-tolalanishi',
      order: 25,
      titleUz: 'Hopf tolalanishi',
      titleEn: 'The Hopf Fibration',
      difficulty: 'QIYIN',
      summary: 'Kichik sferadagi har bir nuqtaga fazoda bitta aylana mos keladi. Nuqtalarni suring: aylanalar torlarga yig‘iladi va har ikkitasi zanjir halqalaridek ilashadi.',
      keywords: ['Hopf tolalanishi', 'uch o‘lchovli sfera', 'aylana', 'tor', 'ilashish', 'the hopf fibration'],
      theory: `Oddiy sfera uch o‘lchovli fazoda yotadi. To‘rt o‘lchovli fazoda esa **uch o‘lchovli sfera** bor. 1931-yilda Xaynts **Hopf** uni aylanalarga ajratish mumkinligini topdi: aylanalar bir-biriga tegmaydi va butun sferani to‘ldiradi.

Bu aylanalar **tolalar** deb ataladi. Har bir tolaga oddiy sferaning bitta nuqtasi mos keladi. Rasmda tolalar stereografik proyeksiya bilan bizning fazoga tushirilgan: bitta parallelda yotgan nuqtalar birgalikda torni to‘qiydi.

Eng qizig‘i: istalgan ikki tola zanjir halqalaridek aynan **bir marta ilashgan**. Ularni uzmasdan ajratib bo‘lmaydi. Demak uch o‘lchovli sfera shunchaki «sfera ko‘paytirilgan aylana» emas, u yaxlit buralgan.

### Hayotiy misol
Kvant kompyuterining bitta kubiti holati aynan shunday tuzilgan: umumiy faza tola bo‘ylab siljitadi, Blox sferasidagi nuqta esa o‘zgarmaydi. Robot va dron holatini tekis tanlashda, suyuq kristallar tugunlarida va elektromagnit maydon halqalarida ham Hopf tuzilishi uchraydi.`,
      formulas: [
        { latex: '|z_1|^2 + |z_2|^2 = 1', label: 'Uch o‘lchovli sfera' },
        { latex: 'h(z_1;\\ z_2) = (2z_1z^*_2;\\ |z_1|^2 - |z_2|^2)', label: 'Hopf akslantirishi' },
        { latex: '(z_1;\\ z_2) \\to e^{i\\varphi}(z_1;\\ z_2)', label: 'Tola bo‘ylab harakat' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '|z_1|^2 + |z_2|^2 = 1',
        paramA: { key: 't', label: 'Sferadagi burchak θ (shimoliy qutbdan)', unit: '°', min: 15, max: 150, step: 5, value: 60 },
        paramB: { key: 'N', label: 'Tolalar soni N', unit: '', min: 1, max: 36, step: 1, value: 12 },
      },
    },
  ],
};
