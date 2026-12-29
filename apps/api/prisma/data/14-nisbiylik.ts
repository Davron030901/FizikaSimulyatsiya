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
    {
      code: '14.6',
      slug: 'yoruglik-tezligining-ozgarmasligi',
      order: 6,
      titleUz: "Yorug'lik tezligining o'zgarmasligi",
      titleEn: 'The Constancy of the Speed of Light',
      difficulty: 'ORTA',
      summary: "Maykelsonning mashhur stolini buring. Nazariya bo'yicha yo'llar siljishi kerak edi, tajribada esa ular qimirlamadi. Shundan nisbiylik nazariyasi boshlandi.",
      keywords: ["yorug'lik tezligi", 'maykelson morli tajribasi', 'efir', 'interferometr', 'eynshteyn postulatlari', 'the constancy of the speed of light'],
      theory: `XIX asrda yorug'lik butun olamni to'ldirgan **efirda** tarqaladi deb o'ylashgan. Unda Yer efir ichida 30 km/s tezlikda uchadi va «efir shamoli» esishi kerak: shamol bo'ylab va ko'ndalang ketgan nurlar har xil vaqtda qaytadi.

1887-yilda Maykelson va Morli nurni ikkiga bo'lib, tik yelkalarga yubordi va qayta uchrashtirdi. Stol burilganda interferensiya yo'llari 0,4 yo'l siljishi kutilgan edi. Tajribada esa **hech qanday siljish** bo'lmadi.

1905-yilda Eynshteyn buni asos qilib oldi: vakuumda yorug'lik tezligi hamma inersial sanoq sistemasida **bir xil** va manba tezligiga bog'liq emas. Buning evaziga vaqt va uzunlik nisbiy bo'lib chiqadi.

### Hayotiy misol
Bugun metr ham shu tezlik orqali aniqlanadi: yorug'lik 1/299 792 458 sekundda bosib o'tgan yo'l. Telefoningizdagi GPS ham yo'ldoshgacha masofani radio signal vaqtini c ga ko'paytirib topadi. Shunday interferometr hozir gravitatsion to'lqinlarni tutadi.`,
      formulas: [
        { latex: 'c = 299792458', label: "Yorug'lik tezligi, m/s" },
        { latex: '\\Delta N = \\frac{2 L v^2}{\\lambda c^2}', label: 'Efir nazariyasi kutgan siljish' },
        { latex: 't = \\frac{2 L}{c}', label: 'Nurning borib-kelish vaqti' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'c = 299792458',
        paramA: { key: 'v', label: 'Efir shamoli v', unit: 'km/s', min: 0, max: 300, step: 5, value: 30 },
        paramB: { key: 'a', label: 'Stol burilishi φ', unit: '°', min: 0, max: 90, step: 1, value: 0 },
      },
    },
    {
      code: '14.7',
      slug: 'lorens-almashtirishlari',
      order: 7,
      titleUz: 'Lorens almashtirishlari',
      titleEn: 'Lorentz Transformations',
      difficulty: 'QIYIN',
      summary: "Bitta hodisa, ikki kuzatuvchi. Raketa tezligini oshirsangiz, uning koordinata o'qlari og'adi va hodisaning vaqti ham, joyi ham boshqacha bo'lib chiqadi.",
      keywords: ['lorens almashtirishlari', 'minkovskiy diagrammasi', 'fazo-vaqt', 'interval', "yorug'lik konusi", 'sanoq sistemasi', 'lorentz transformations'],
      theory: `Oddiy hayotda poyezddagi koordinatani topish uchun tezlikni vaqtga ko'paytirib ayiramiz, vaqt esa hamma uchun bir xil. Bu Galiley almashtirishi. Lekin unda yorug'lik tezligi har kimga har xil bo'lib chiqadi, tajriba esa buni rad etadi.

**Lorens almashtirishlarida** vaqt ham o'zgaradi: raketadagi t′ hodisaning joyiga ham bog'liq. Diagrammada raketaning ikkala o'qi yorug'lik chizig'i tomon qaychidek yopiladi. Yorug'lik chizig'ining o'zi esa joyida qoladi, chunki c hamma uchun bir xil.

Joy va vaqt nisbiy, lekin ularning birikmasi — **interval** hamma kuzatuvchi uchun bir xil. Interval vaqtsimon bo'lsa, bir hodisa ikkinchisiga sabab bo'la oladi va tartibi hech qachon almashmaydi.

### Hayotiy misol
Tezlik kichik bo'lganda γ ≈ 1 va oddiy formulalar qaytadi, shuning uchun avtomobilda buni sezmaymiz. Zarra tezlatgichlari va GPS dasturlari esa har kuni aynan shu formulalar bilan ishlaydi.`,
      formulas: [
        { latex: "x' = \\gamma (x - v t)", label: 'Koordinata almashtirishi' },
        { latex: "t' = \\gamma (t - \\frac{v x}{c^2})", label: 'Vaqt almashtirishi' },
        { latex: 's^2 = c^2 t^2 - x^2', label: "Interval (o'zgarmaydi)" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: "x' = \\gamma (x - v t)",
        paramA: { key: 'v', label: 'Raketa tezligi v/c', unit: '', min: -0.95, max: 0.95, step: 0.01, value: 0.3 },
        paramB: { key: 'x', label: 'Hodisa joyi x (yorug‘lik yili)', unit: '', min: -3, max: 3, step: 0.1, value: 2 },
      },
    },
    {
      code: '14.8',
      slug: 'bir-vaqtlilikning-nisbiyligi',
      order: 8,
      titleUz: 'Bir vaqtlilikning nisbiyligi',
      titleEn: 'Relativity of Simultaneity',
      difficulty: 'QIYIN',
      summary: "Poyezdning ikki uchiga chaqmoq urdi. Platformadagi odam uchun — bir vaqtda, poyezddagi yo'lovchi uchun esa yo'q! Ikkalasi ham haq.",
      keywords: ['bir vaqtlilik', 'nisbiylik', 'eynshteyn poyezdi', 'chaqmoq', 'sanoq sistemasi', "yorug'lik signali", 'relativity of simultaneity'],
      theory: `«Hozir» degan so'z hamma uchun bir xil ma'noni bildiradimi? Eynshteyn buni xayoliy tajriba bilan tekshirdi. Poyezdning old va orqa uchiga chaqmoq uradi. Platforma o'rtasidagi odamga ikkala nur birga yetadi, demak u uchun chaqmoqlar **bir vaqtda** urgan.

Poyezddagi yo'lovchi esa oldingi nurga qarshi, orqadagisidan qochib ketyapti. Unga avval oldingi nur yetadi. Yorug'lik tezligi uning uchun ham c, vagon uchlari undan teng uzoqda. Demak, u uchun oldingi chaqmoq **chindan ham oldin** urgan.

Bu ko'z aldanishi emas: har bir sanoq sistemasining o'z «hozir»i bor. Fazoda ajralgan hodisalarning bir vaqtliligi nisbiy. Lekin sabab va oqibat hech qachon o'rin almashmaydi.

### Hayotiy misol
Kundalik tezliklarda farq juda kichik: 100 m li tezyurar poyezdda atigi 10⁻¹⁴ s. Ammo qit'alararo atom soatlarini moslashda Yer aylanishi tufayli aynan shu ta'sir hisobga olinadi.`,
      formulas: [
        { latex: "\\Delta t' = \\gamma \\frac{v L}{c^2}", label: 'Poyezddagi vaqt farqi' },
        { latex: '\\gamma = \\frac{1}{\\sqrt{1 - v^2 / c^2}}', label: "Lorens ko'paytuvchisi" },
        { latex: 't = \\frac{L}{2 (c + v)}', label: "Oldingi nur yo'lovchiga yetishi" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: "\\Delta t' = \\gamma \\frac{v L}{c^2}",
        paramA: { key: 'v', label: 'Poyezd tezligi v/c', unit: '', min: 0, max: 0.6, step: 0.05, value: 0.5 },
        paramB: { key: 'L', label: 'Chaqmoqlar orasi L', unit: 'm', min: 20, max: 400, step: 10, value: 100 },
      },
    },
    {
      code: '14.9',
      slug: 'tezliklarni-qoshish',
      order: 9,
      titleUz: "Tezliklarni relyativistik qo'shish",
      titleEn: 'Relativistic Velocity Addition',
      difficulty: 'ORTA',
      summary: "0,8c bilan uchayotgan kemadan 0,8c tezlikda zond uchiring. 1,6c bo'ladimi? Yo'q, yorug'likni quvib o'tib bo'lmaydi!",
      keywords: ["tezliklarni qo'shish", 'relyativistik', "yorug'lik tezligi", 'kema', 'zond', 'nisbiylik', 'relativistic velocity addition'],
      theory: `Poyezd ichida oldinga yursangiz, tezligingiz poyezdnikiga qo'shiladi: 100 + 5 = 105 km/h. Bu qoida juda aniq ishlaydi, lekin faqat tezlik yorug'liknikidan ancha kichik bo'lganda.

Yorug'likka yaqin tezliklarda maxrajdagi **1 + u′v/c²** ko'paytuvchi kuchga kiradi. Yarim c ga yarim c qo'shilsa, bir c emas, balki 0,8c chiqadi. Chunki kemadagi soat va chizg'ich yerdagilardan boshqacha o'lchaydi.

Kemadan zond o'rniga nur yuborilsa, u′ = c va formula aynan **c** beradi. Demak, nurga kema tezligi umuman qo'shilmaydi — Eynshteyn postulati bajariladi. Qancha qo'shsangiz ham, c dan oshib bo'lmaydi.

### Hayotiy misol
1851-yilda Fizo oqayotgan suvda yorug'lik tezligini o'lchab, natija oddiy qo'shishdan kichikligini ko'rgan edi. Yarim asrdan keyin buni aynan shu formula tushuntirdi. Tezlatgichdagi zarra parchalari tezligi ham shu formula bilan hisoblanadi.`,
      formulas: [
        { latex: "u = \\frac{u' + v}{1 + u' v / c^2}", label: "Relyativistik qo'shish" },
        { latex: "u = u' + v", label: "Oddiy qo'shish (kichik tezlikda)" },
        { latex: "u' = c \\Rightarrow u = c", label: "Yorug'lik uchun" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: "u = \\frac{u' + v}{1 + u' v / c^2}",
        paramA: { key: 'v', label: 'Kema tezligi v/c', unit: '', min: 0, max: 0.99, step: 0.01, value: 0.5 },
        paramB: { key: 'u', label: 'Zondning kemaga nisbatan tezligi', unit: 'c', min: 0, max: 1, step: 0.01, value: 0.3 },
      },
    },
    {
      code: '14.10',
      slug: 'relyativistik-impuls-energiya',
      order: 10,
      titleUz: 'Relyativistik impuls va energiya',
      titleEn: 'Relativistic Momentum and Energy',
      difficulty: 'QIYIN',
      summary: "Elektronni tezlatgichda haydang. Energiya ming marta oshadi, tezlik esa c ga yaqinlashib, undan o'ta olmaydi.",
      keywords: ['relyativistik impuls', "to'la energiya", 'kinetik energiya', 'tezlatgich', 'kollayder', 'elektron', 'proton', 'relativistic momentum and energy'],
      theory: `Nyuton mexanikasida kinetik energiya mv²/2, demak energiya bersak, tezlik cheksiz oshaveradi. Lekin 1964-yilda Bertotsi elektronlarni tezlatib o'lchaganda, tezlik yorug'liknikida **to'xtab qolgani** ko'rindi.

Haqiqiy formulalarda **γ** ko'paytuvchi bor: p = γmv va E = γmc². v tezlik c ga yaqinlashsa, γ cheksiz o'sadi. Shuning uchun berilgan energiya endi tezlikni emas, impuls va to'la energiyani oshiradi.

Tinch turgan zarraning ham energiyasi bor: E₀ = mc². Massasiz foton uchun esa E = pc, u faqat c tezlikda ucha oladi.

### Hayotiy misol
Katta adron kollayderida protonning γ si 7000 ga yaqin, tezligi c dan atigi 3 m/s ga kam. Eski televizor kineskopida ham elektronlar 0,3c tezlikda uchgan, shuning uchun muhandislar nisbiylik nazariyasini hisobga olishgan. Shifoxonadagi nur bilan davolash apparatida elektron 0,999c gacha tezlanadi.`,
      formulas: [
        { latex: 'p = \\gamma m v', label: 'Relyativistik impuls' },
        { latex: 'E = \\gamma m c^2', label: "To'la energiya" },
        { latex: 'E^2 = (p c)^2 + (m c^2)^2', label: "Energiya va impuls bog'lanishi" },
        { latex: 'E_k = (\\gamma - 1) m c^2', label: 'Kinetik energiya' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'p = \\gamma m v',
        paramA: { key: 'x', label: 'Kinetik energiya 10^x MeV', unit: '', min: -3, max: 7, step: 0.05, value: -1 },
        paramB: { key: 'n', label: 'Zarra: 1 — elektron, 2 — proton', unit: '', min: 1, max: 2, step: 1, value: 1 },
      },
    },
    {
      code: '14.11',
      slug: 'ekvivalentlik-prinsipi',
      order: 11,
      titleUz: 'Ekvivalentlik prinsipi',
      titleEn: 'The Equivalence Principle',
      difficulty: 'ORTA',
      summary: "Derazasiz kabinada turibsiz. Oyog'ingiz polga bosilyapti: siz Yerdamisiz yoki tezlanayotgan raketadami? Hech qanday tajriba buni ayta olmaydi!",
      keywords: ['ekvivalentlik prinsipi', 'umumiy nisbiylik', 'tezlanish', 'tortishish', 'raketa', 'lift', 'vaznsizlik', 'the equivalence principle'],
      theory: `Eynshteyn «hayotimdagi eng baxtli fikr» deb atagan g'oya oddiy: erkin tushayotgan odam o'z vaznini sezmaydi. Demak, tortishish va tezlanish **bir-biriga ekvivalent**.

Raketa 9,8 m/s² tezlanish bilan uchsa, ichidagi tarozi, tushayotgan shar, mayatnik — hammasi xuddi Yerdagidek ishlaydi. Sababi, **inert massa gravitatsion massaga teng**. Bu tenglik tajribada 10⁻¹⁵ aniqlik bilan tekshirilgan.

Bundan ajoyib xulosa chiqadi. Tezlanayotgan kabinada ko'ndalang ketgan nur egiladi, chunki pol unga qarab ko'tariladi. Demak, **tortishish ham nurni egadi**! Shu fikrdan umumiy nisbiylik nazariyasi o'sib chiqdi.

### Hayotiy misol
Buni o'zingiz ham his qilasiz: lift yuqoriga siltanganda og'irlashasiz, pastga siltanganda yengillashasiz. Kosmonavtlar erkin tushayotgan samolyotda vaznsizlikka o'rganadi, sentrifugada esa katta «tortishish»ga chidashni mashq qiladi.`,
      formulas: [
        { latex: 'm_{in} = m_{gr}', label: 'Inert va gravitatsion massa tengligi' },
        { latex: 'N = m a = m g', label: "Tarozi ko'rsatishi" },
        { latex: '\\delta = \\frac{g L^2}{2 c^2}', label: 'Kabinada nurning egilishi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'm_{in} = m_{gr}',
        paramA: { key: 'a', label: 'Raketa tezlanishi a', unit: 'm/s²', min: 0, max: 30, step: 0.1, value: 5 },
        paramB: { key: 'g', label: 'Sayyorada erkin tushish tezlanishi g', unit: 'm/s²', min: 1.6, max: 24.8, step: 0.1, value: 9.8 },
      },
    },
    {
      code: '14.12',
      slug: 'fazo-vaqt-egriligi',
      order: 12,
      titleUz: "Fazo-vaqt egriligi. Nurning og'ishi",
      titleEn: 'Curved Spacetime and the Bending of Light',
      difficulty: 'QIYIN',
      summary: "Yulduz fazo-vaqt to'rini chuqurga aylantiradi, yonidan o'tgan nur esa buriladi. Shuning uchun Quyosh ortidagi yulduz boshqa joyda ko'rinadi.",
      keywords: ['fazo-vaqt egriligi', 'umumiy nisbiylik', "nurning og'ishi", 'gravitatsion linza', 'eddington', 'quyosh tutilishi', 'curved spacetime and the bending of light'],
      theory: `Nyuton tortishishni kuch deb bilgan. Eynshteyn 1915-yilda boshqacha tushuntirdi: massa atrofidagi **fazo-vaqtni egadi**, jismlar va nur esa shu egri fazo-vaqtda eng to'g'ri yo'ldan ketadi. Uilerning so'zi bilan: «Modda fazo-vaqtga qanday egilishni, fazo-vaqt moddaga qanday harakatlanishni aytadi».

Nurning massasi yo'q, lekin u ham **og'adi**. Quyosh yonidan sirpanib o'tgan nur 1,75 yoy sekundiga buriladi — Nyuton bo'yicha hisoblangandan aynan ikki marta ko'p.

1919-yilda Eddington Quyosh tutilishi paytida Quyosh yonidagi yulduzlarni suratga oldi: ular haqiqatan siljib ko'ringan edi. Shu kundan Eynshteyn butun dunyoga mashhur bo'ldi.

### Hayotiy misol
Bugun astronomlar butun galaktikalardan ulkan **gravitatsion linza** sifatida foydalanadi: ular ortidagi juda uzoq yulduzlarni kattalashtirib beradi. Merkuriy orbitasining asta burilishi ham, qora tuynuklar ham shu egrilikdan kelib chiqadi.`,
      formulas: [
        { latex: '\\delta = \\frac{4 G M}{c^2 b}', label: "Nurning og'ish burchagi" },
        { latex: 'r_s = \\frac{2 G M}{c^2}', label: 'Shvarsshild radiusi' },
        { latex: 'R_{\\mu\\nu} - \\frac{1}{2} R g_{\\mu\\nu} = \\frac{8 \\pi G}{c^4} T_{\\mu\\nu}', label: 'Eynshteyn tenglamasi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\delta = \\frac{4 G M}{c^2 b}',
        paramA: { key: 'M', label: 'Yulduz massasi M', unit: 'M☉', min: 0.1, max: 10, step: 0.1, value: 1 },
        paramB: { key: 'b', label: 'Nurgacha masofa b (Quyosh radiusida)', unit: '', min: 1, max: 20, step: 0.1, value: 3 },
      },
    },
    {
      code: '14.13',
      slug: 'gravitatsion-vaqt-sekinlashishi',
      order: 13,
      titleUz: 'Gravitatsion vaqt sekinlashishi',
      titleEn: 'Gravitational Time Dilation',
      difficulty: 'QIYIN',
      summary: "Yo'ldoshdagi soat yerdagidan tezroq yuradi! Yo'ldoshni ko'taring va GPS nega har kuni 38 mikrosekundga tuzatilishini bilib oling.",
      keywords: ['vaqt sekinlashishi', 'gravitatsion', 'gps', "yo'ldosh", 'atom soati', 'neytron yulduz', 'umumiy nisbiylik', 'gravitational time dilation'],
      theory: `Umumiy nisbiylik nazariyasiga ko'ra, massa yaqinida **vaqt sekinroq** oqadi. Tog' cho'qqisidagi soat dengiz bo'yidagidan sal tezroq yuradi. 2010-yilda olimlar buni soatni atigi 33 sm ko'tarib ham o'lchashdi!

Yo'ldosh soatiga ikki ta'sir bor. Balandda tortishish kuchsiz — soat **tezlashadi**. Yo'ldosh tez uchadi — maxsus nisbiylik bo'yicha soat **sekinlashadi**. Balandlik Yer radiusining yarmiga teng bo'lganda bu ikkisi bir-birini aynan yo'qotadi.

GPS yo'ldoshlari 20 200 km balandda uchadi: tortishish +45,7 μs, tezlik −7,2 μs beradi, jami kuniga **+38,5 μs**. Shuni tuzatmasa, telefoningizdagi xarita har kuni 11 km ga adashib ketardi.

### Hayotiy misol
Neytron yulduz sirtida soat uzoqdagidan 20 foizdan ko'proq sekin yuradi, qora tuynuk ufqida esa tashqaridan qaraganda butunlay to'xtaydi. «Yulduzlararo» filmidagi bir soat yetti yilga teng bo'lgan sayyora ham shu haqda.`,
      formulas: [
        { latex: '\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{2 G M}{r c^2}}', label: 'Tortishish maydonidagi soat' },
        { latex: '\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{3 G M}{r c^2}}', label: 'Doiraviy orbitadagi soat' },
        { latex: '\\frac{\\Delta \\nu}{\\nu} = \\frac{g H}{c^2}', label: 'Balandlikda chastota siljishi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{2 G M}{r c^2}}',
        paramA: { key: 'h', label: 'Balandlik h / R', unit: '', min: 0, max: 10, step: 0.01, value: 1 },
        paramB: { key: 'n', label: 'Jism: 1 — Yer, 2 — Quyosh, 3 — oq mitti, 4 — neytron yulduz', unit: '', min: 1, max: 4, step: 1, value: 1 },
      },
    },
    {
      code: '14.14',
      slug: 'gravitatsion-tolqinlar',
      order: 14,
      titleUz: "Gravitatsion to'lqinlar",
      titleEn: 'Gravitational Waves',
      difficulty: 'QIYIN',
      summary: "Ikki qora tuynuk bir-biri atrofida aylanib, fazoning o'zini to'lqinlantiradi. Ularni yaqinlashtiring va LIGO detektori nimani «eshitganini» ko'ring.",
      keywords: ["gravitatsion to'lqinlar", 'ligo', 'qora tuynuk', 'neytron yulduz', 'interferometr', 'umumiy nisbiylik', 'gravitational waves'],
      theory: `Suvga tosh tashlasangiz, to'lqin tarqaladi. Eynshteyn 1916-yilda og'ir jismlar tezlanish bilan harakatlansa, **fazo-vaqtning o'zida** ham to'lqin tarqalishini hisoblab chiqdi. U yorug'lik tezligida yuradi va yo'lidagi hamma narsani navbat bilan cho'zib, siqadi.

Ikki qora tuynuk aylanib, to'lqin bilan energiya yo'qotadi, yaqinlashadi va tobora tez aylanadi. Oxirgi soniyalarda chastota va kuch birdan oshadi: bu **«chirp»**, qushning chirqillashiga o'xshash tovush.

Yerga yetganda to'lqin juda zaif: LIGO ning 4 km li yelkasi proton diametridan ming marta kichik miqdorga o'zgaradi. Buni lazerli Maykelson interferometri sezadi.

### Hayotiy misol
2015-yil 14-sentabrda 1,3 milliard yil oldin qo'shilgan ikki qora tuynukning to'lqini birinchi marta tutildi va 2017-yilda bunga Nobel mukofoti berildi. Neytron yulduzlar qo'shilganda esa oltin va platina hosil bo'ladi: uzugingizdagi oltin ham shunday to'qnashuvdan qolgan bo'lishi mumkin.`,
      formulas: [
        { latex: 'h = \\frac{\\Delta L}{L}', label: "To'lqin amplitudasi" },
        { latex: '\\nu = \\frac{1}{\\pi} \\sqrt{\\frac{2 G M}{a^3}}', label: "To'lqin chastotasi" },
        { latex: 'T = \\frac{5 c^5 a^4}{512 G^3 M^3}', label: "Qo'shilishgacha vaqt" },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'h = \\frac{\\Delta L}{L}',
        paramA: { key: 'M', label: 'Har birining massasi M', unit: 'M☉', min: 5, max: 50, step: 1, value: 30 },
        paramB: { key: 'a', label: 'Oradagi masofa a', unit: 'km', min: 200, max: 2000, step: 5, value: 900 },
      },
    },
  ],
};
