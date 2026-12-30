import type { SectionSeed } from './types';

const ACCENT = '#C2410C';

export const geometriyaBoshlangich: SectionSeed = {
  subject: 'matematika',
  code: '18',
  slug: 'geometriya-boshlangich',
  order: 18,
  titleUz: 'Geometriya: boshlang‘ich',
  titleEn: 'Geometry: basics',
  description:
    'Nuqta, to‘g‘ri chiziq va tekislik, kub, prizma, piramida, silindr, konus, shar, yoyilmalar va proyeksiyalar.',
  icon: 'solid',
  color: ACCENT,
  topics: [
    {
      code: '18.1',
      slug: 'nuqta-chiziq-tekislik',
      order: 1,
      titleUz: 'Nuqta, to‘g‘ri chiziq va tekislik',
      titleEn: 'Point, Line and Plane',
      difficulty: 'OSON',
      summary: 'Lazer nurini shisha stolga nisbatan burang va suring. Nur stolda yotishi, unga parallel yurishi yoki uni bitta nuqtada teshib o‘tishi mumkin.',
      keywords: ['nuqta', 'to‘g‘ri chiziq', 'tekislik', 'parallel', 'kesishish', 'stereometriya aksiomalari', 'point, line and plane'],
      theory: `Stereometriya uchta asosiy narsadan boshlanadi: **nuqta**, **to‘g‘ri chiziq** va **tekislik**. Nuqtaning o‘lchami yo‘q, to‘g‘ri chiziqning qalinligi yo‘q va u ikki tomonga cheksiz davom etadi. Tekislik ham cheksiz, biz esa uning faqat bir bo‘lagini chizamiz.

Nuqta tekislikda yotadi yoki yotmaydi. To‘g‘ri chiziq uchun uch hol bor. U tekislikda to‘liq **yotadi** (cheksiz ko‘p umumiy nuqta), unga **parallel** bo‘ladi (umumiy nuqta yo‘q) yoki uni bitta nuqtada **kesadi**.

Muhim aksioma: chiziqning ikkita nuqtasi tekislikda yotsa, butun chiziq shu tekislikda yotadi. Shu sababli chiziq tekislikni aynan ikkita nuqtada kesib o‘ta olmaydi. Bir to‘g‘ri chiziqda yotmagan uchta nuqta orqali esa faqat bitta tekislik o‘tadi.

### Hayotiy misol
Uch oyoqli kursi hech qachon qimirlamaydi, chunki uchta oyoq uchi doimo bitta tekislikda bo‘ladi. Duradgor taxta tekisligini chizg‘ich qirrasi bilan tekshiradi: chizg‘ich har tomonga zich yotsa, yuza tekis.`,
      formulas: [
        { latex: 'a \\subset \\alpha', label: 'Chiziq tekislikda yotadi' },
        { latex: 'a \\parallel \\alpha', label: 'Umumiy nuqta yo‘q' },
        { latex: 'a \\cap \\alpha = M', label: 'Bitta umumiy nuqta' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'a \\subset \\alpha',
        paramA: { key: 'h', label: 'P nuqtaning balandligi h', unit: 'dm', min: -1, max: 1.5, step: 0.25, value: 1 },
        paramB: { key: 'f', label: 'Nurning tekislikka og‘ishi φ', unit: '°', min: 0, max: 60, step: 5, value: 25 },
      },
    },
    {
      code: '18.2',
      slug: 'kub-parallelepiped',
      order: 2,
      titleUz: 'Kub va parallelepiped',
      titleEn: 'Cube and Cuboid',
      difficulty: 'OSON',
      summary: 'Akvarium devorlarini torting: uzunlik, en va balandlik o‘zgarganda suv hajmi, shisha yuzi va diagonal qanday o‘sishini ko‘ring.',
      keywords: ['kub', 'parallelepiped', 'hajm', 'to‘la sirt', 'diagonal', 'akvarium', 'cube and cuboid'],
      theory: `**To‘g‘ri burchakli parallelepiped** oltita to‘g‘ri to‘rtburchakdan tuzilgan jism. Uning 6 ta yog‘i, 12 ta qirrasi va 8 ta uchi bor, qarama-qarshi yoqlari teng. Uch o‘lchami — uzunlik, en va balandlik teng bo‘lsa, u **kub** deyiladi.

Hajm V = abc — jismga nechta birlik kubik sig‘ishini bildiradi. Bir qatorda a ta, bir qavatda ab ta kubik turadi, qavatlar soni esa c ta. Barcha o‘lcham 2 marta oshsa, sirt 4 marta, hajm esa 8 marta oshadi.

Fazoviy **diagonal** qarama-qarshi uchlarni birlashtiradi. Uni topish uchun Pifagor teoremasi ikki marta qo‘llanadi: avval asos diagonali, keyin balandlik bilan birga. Kub uchun D = a√3.

### Hayotiy misol
Akvarium sotib olganda hajmni shunday hisoblaymiz: 1 dm³ roppa-rosa 1 litr. Uzunligi 5 dm, eni 3 dm, balandligi 4 dm bo‘lgan akvariumga 60 litr suv ketadi va suvning o‘zi 60 kg bo‘ladi — shuning uchun taglik mustahkam bo‘lishi kerak.`,
      formulas: [
        { latex: 'V = abc', label: 'Parallelepiped hajmi' },
        { latex: 'S = 2(ab + bc + ca)', label: 'To‘la sirt yuzi' },
        { latex: 'D = \\sqrt{a^2 + b^2 + c^2}', label: 'Fazoviy diagonal' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = abc',
        paramA: { key: 'a', label: 'Uzunligi a', unit: 'dm', min: 1, max: 5, step: 0.5, value: 4 },
        paramB: { key: 'b', label: 'Eni b', unit: 'dm', min: 1, max: 5, step: 0.5, value: 2 },
      },
    },
    {
      code: '18.3',
      slug: 'prizma',
      order: 3,
      titleUz: 'Prizma: uch, to‘rt va olti burchakli',
      titleEn: 'Prisms: Triangular, Square and Hexagonal',
      difficulty: 'OSON',
      summary: 'Asosining shaklini tanlang, tomonini va balandligini torting. Yonida yon sirtining yoyilmasi — bitta uzun to‘g‘ri to‘rtburchak ko‘rinib turadi.',
      keywords: ['prizma', 'asos', 'yon yoq', 'yon sirt', 'perimetr', 'muntazam ko‘pburchak', 'prisms: triangular, square and hexagonal'],
      theory: `**Prizma** — ikki teng va parallel ko‘pburchak (asoslar) hamda ularni tutashtiruvchi yon yoqlardan iborat jism. Yon qirralari asosga tik bo‘lsa, prizma **to‘g‘ri** deyiladi, asosi muntazam ko‘pburchak bo‘lsa — **muntazam**. Nomi asosidagi burchaklar soniga qarab qo‘yiladi.

Hajmni topish oson: asos yuzi balandlikka ko‘paytiriladi. Prizmani bir xil qog‘oz varaqlari taxlami deb tasavvur qiling: har bir varaq asosga teng, qalinliklari yig‘indisi esa h.

To‘g‘ri prizmaning yon sirtini yoysak, bitta to‘g‘ri to‘rtburchak chiqadi. Uning eni asos perimetri P, bo‘yi h, demak yon sirt yuzi P·h. To‘la sirt uchun ikki asos yuzi ham qo‘shiladi.

### Hayotiy misol
Asalari uyasi olti burchakli prizmalardan iborat: teng yuzli uyachalar orasida oltiburchak devorga eng kam mum sarflaydi va bo‘sh joy qoldirmaydi. Qalamlar ham shu shaklda: ular stoldan dumalab ketmaydi va qutiga zich joylashadi.`,
      formulas: [
        { latex: 'V = S_{asos} \\cdot h', label: 'Prizma hajmi' },
        { latex: 'S_{yon} = P \\cdot h', label: 'Yon sirt: perimetr × balandlik' },
        { latex: 'S_{asos} = \\frac{n a^2}{4 \\tan(180°/n)}', label: 'Muntazam n burchak yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = S_{asos} \\cdot h',
        paramA: { key: 'a', label: 'Asos tomoni a', unit: 'cm', min: 2, max: 6, step: 0.5, value: 4 },
        paramB: { key: 'h', label: 'Prizma balandligi h', unit: 'cm', min: 2, max: 10, step: 0.5, value: 7 },
      },
    },
    {
      code: '18.4',
      slug: 'piramida',
      order: 4,
      titleUz: 'Piramida: muntazam va ixtiyoriy',
      titleEn: 'Pyramids: Regular and Oblique',
      difficulty: 'OSON',
      summary: 'Sahrodagi piramidaning asosini, balandligini va uchining o‘rnini o‘zgartiring. Uchi yonga siljisa, shakl qiyshayadi, hajm esa o‘zgarmaydi.',
      keywords: ['piramida', 'apofema', 'balandlik', 'muntazam piramida', 'og‘ma piramida', 'Xeops', 'pyramids: regular and oblique'],
      theory: `**Piramida** — asosi ko‘pburchak, yon yoqlari esa umumiy uchga ega uchburchaklardan iborat jism. Uchidan asosga tushirilgan tik kesma **balandlik** deyiladi. Asosi muntazam ko‘pburchak bo‘lib, balandligi asos markaziga tushsa, piramida **muntazam** bo‘ladi.

Hajm V = S·h/3: piramida asosi va balandligi o‘ziga teng prizmaning roppa-rosa uchdan bir qismini egallaydi. Kubni uchta bir xil piramidaga bo‘lib, buni ko‘rsatish mumkin.

Uchini asosga parallel siljitsangiz, h o‘zgarmaydi, har bir balandlikdagi kesim yuzi ham o‘zgarmaydi. Shuning uchun hajm saqlanadi. Yon yoqlar esa cho‘ziladi va yon sirt kattalashadi. **Apofema** faqat muntazam piramidada hamma yon yoqda bir xil.

### Hayotiy misol
Xeops piramidasining asos tomoni taxminan 230 m, dastlabki balandligi 147 m bo‘lgan. Formula bo‘yicha hajmi 2,6 million m³ chiqadi — har biri 2,5 tonnacha keladigan 2,3 million tosh blok shu hajmni to‘ldirgan.`,
      formulas: [
        { latex: 'V = \\frac{1}{3} S_{asos} h', label: 'Piramida hajmi' },
        { latex: 'l = \\sqrt{h^2 + k^2}', label: 'Apofema, k — asosga ichki chizilgan aylana radiusi' },
        { latex: 'S_{yon} = \\frac{1}{2} P l', label: 'Muntazam piramidaning yon sirti' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\frac{1}{3} S_{asos} h',
        paramA: { key: 'a', label: 'Asos tomoni a', unit: 'm', min: 2, max: 5, step: 0.5, value: 4 },
        paramB: { key: 'h', label: 'Piramida balandligi h', unit: 'm', min: 1, max: 5, step: 0.5, value: 3 },
      },
    },
    {
      code: '18.5',
      slug: 'silindr',
      order: 5,
      titleUz: 'Silindr',
      titleEn: 'Cylinder',
      difficulty: 'OSON',
      summary: 'Konserva bankasini kengaytiring yoki cho‘zing. Bir xil hajmga eng kam tunuka sarflanadigan shaklni o‘zingiz toping.',
      keywords: ['silindr', 'radius', 'balandlik', 'yon sirt', 'o‘q kesimi', 'konserva bankasi', 'cylinder'],
      theory: `To‘g‘ri to‘rtburchakni bir tomoni atrofida aylantirsak, **silindr** hosil bo‘ladi. Uning ikki asosi teng doiralar, yon sirti esa egilgan, ammo cho‘zilmasdan tekislikka yoyiladi. O‘q orqali o‘tgan kesim — tomonlari 2r va h bo‘lgan to‘g‘ri to‘rtburchak.

Hajm asos yuzi bilan balandlik ko‘paytmasiga teng: V = πr²h. Radius kvadratda turibdi, shuning uchun bankani 2 marta kengaytirish hajmni 4 marta, 2 marta cho‘zish esa faqat 2 marta oshiradi.

Yon sirt yoyilsa, eni 2πr va bo‘yi h bo‘lgan to‘g‘ri to‘rtburchak chiqadi. Hajm berilganda eng kam sirt balandlik diametrga teng bo‘lganda, ya’ni h = 2r da olinadi.

### Hayotiy misol
Bo‘yoq va konserva bankalari shu shaklga yaqin. Ichimlik bankasi esa balandroq: uni qo‘lda ushlash qulay, tubi va qopqog‘i qalinroq metalldan bo‘lgani uchun ularni kichikroq qilish foydali. Quvurlar va bosimli ballonlar ham silindr, chunki bosim devorga bir tekis tarqaladi.`,
      formulas: [
        { latex: 'V = \\pi r^2 h', label: 'Silindr hajmi' },
        { latex: 'S_{yon} = 2\\pi r h', label: 'Yon sirt yuzi' },
        { latex: 'S = 2\\pi r (r + h)', label: 'To‘la sirt yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\pi r^2 h',
        paramA: { key: 'r', label: 'Asos radiusi r', unit: 'cm', min: 2, max: 8, step: 0.5, value: 3.5 },
        paramB: { key: 'h', label: 'Silindr balandligi h', unit: 'cm', min: 4, max: 18, step: 0.5, value: 12 },
      },
    },
    {
      code: '18.6',
      slug: 'konus',
      order: 6,
      titleUz: 'Konus',
      titleEn: 'Cone',
      difficulty: 'OSON',
      summary: 'Vafli konusni suvga to‘ldirib, xuddi shunday asos va balandlikdagi silindrga quying. Necha marta quyish kerakligini o‘zingiz sanang.',
      keywords: ['konus', 'yasovchi', 'hajm', 'yon sirt', 'uchdan bir', 'cone'],
      theory: `To‘g‘ri burchakli uchburchakni bir kateti atrofida aylantirsak, **konus** hosil bo‘ladi. Bu katet — balandlik h, ikkinchisi — asos radiusi r, gipotenuza esa **yasovchi** l. Pifagor teoremasiga ko‘ra l = √(r² + h²).

Konus hajmi asosi va balandligi bir xil silindr hajmining roppa-rosa **uchdan biri**. Sahnada buni quyib ko‘rasiz: uch marta quyilgan suyuqlik silindrni to‘ldiradi.

Yon sirt yoyilsa, doira sektori chiqadi: radiusi l, yoyi 2πr. Shundan S = πrl formulasi kelib chiqadi. O‘q kesimi — teng yonli uchburchak, o‘qqa tik kesimlar esa doiralardir.

### Hayotiy misol
To‘kilgan qum, don yoki shag‘al uyumi o‘zi konus shaklini oladi: qiyalik burchagi donalar ishqalanishiga bog‘liq. Omborchi uyumning aylanasi va balandligini o‘lchab, shu formula bilan necha kub metr don borligini hisoblaydi. Voronka va yo‘l konuslari ham shu shaklda.`,
      formulas: [
        { latex: 'V = \\frac{1}{3}\\pi r^2 h', label: 'Konus hajmi' },
        { latex: 'l = \\sqrt{r^2 + h^2}', label: 'Yasovchi' },
        { latex: 'S_{yon} = \\pi r l', label: 'Yon sirt yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\frac{1}{3}\\pi r^2 h',
        paramA: { key: 'r', label: 'Asos radiusi r', unit: 'cm', min: 1, max: 4, step: 0.5, value: 2.5 },
        paramB: { key: 'h', label: 'Konus balandligi h', unit: 'cm', min: 1, max: 6, step: 0.5, value: 5 },
      },
    },
    {
      code: '18.7',
      slug: 'shar-sfera',
      order: 7,
      titleUz: 'Shar va sfera',
      titleEn: 'Ball and Sphere',
      difficulty: 'OSON',
      summary: 'Apelsinni tekislik bilan kesing: qayerdan kesmang, kesim doira chiqadi. Markazga yaqinlashgan sari doira kattalashadi.',
      keywords: ['shar', 'sfera', 'radius', 'kesim', 'katta doira', 'urinma tekislik', 'ball and sphere'],
      theory: `Markazdan bir xil r masofadagi hamma nuqtalar **sferani** tashkil qiladi. Sfera va uning ichi birgalikda **shar** deyiladi. Demak sfera — po‘stloq, shar — butun meva.

Sharning har qanday tekis kesimi doiradir. Tekislik markazdan d masofada o‘tsa, Pifagor teoremasiga ko‘ra kesim radiusi ρ = √(r² − d²). Tekislik markazdan o‘tsa, eng katta — **katta doira** chiqadi. d = r bo‘lsa, tekislik sferaga bitta nuqtada urinadi, d > r da esa umumiy nuqta yo‘q.

Sfera yuzi to‘rtta katta doira yuziga teng: S = 4πr². Hajmi V = 4πr³/3. Radius 2 marta oshsa, yuzi 4 marta, hajmi 8 marta ortadi.

### Hayotiy misol
Berilgan hajm uchun eng kichik sirt aynan sharda bo‘ladi. Shuning uchun sovun pufagi va vaznsizlikdagi suv tomchisi yumaloq, sovuqda mushuk ham g‘ujanak bo‘lib oladi: sirti kichraysa, issiqlikni kamroq yo‘qotadi. Yerdagi ekvator va meridianlar esa katta doiralardir.`,
      formulas: [
        { latex: 'V = \\frac{4}{3}\\pi r^3', label: 'Shar hajmi' },
        { latex: 'S = 4\\pi r^2', label: 'Sfera yuzi' },
        { latex: '\\rho = \\sqrt{r^2 - d^2}', label: 'Kesim radiusi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\frac{4}{3}\\pi r^3',
        paramA: { key: 'r', label: 'Shar radiusi r', unit: 'dm', min: 1, max: 3, step: 0.25, value: 2.25 },
        paramB: { key: 'd', label: 'Markazdan tekislikkacha masofa d', unit: 'dm', min: 0, max: 3, step: 0.25, value: 1 },
      },
    },
    {
      code: '18.8',
      slug: 'kub-yoyilmasi',
      order: 8,
      titleUz: 'Kub va parallelepiped yoyilmasi',
      titleEn: 'Net of a Cube and a Cuboid',
      difficulty: 'OSON',
      summary: 'Karton yoyilmaning chetini ko‘taring: oltita to‘rtburchak buklanib qutiga aylanadi. Teskarisiga tushirsangiz, quti yana tekis yotadi.',
      keywords: ['yoyilma', 'quti', 'kub', 'karton', 'buklash', 'sirt yuzi', 'net of a cube and a cuboid'],
      theory: `Ko‘pyoq sirtini qirralari bo‘ylab qirqib, bitta tekislikka yotqizsak, uning **yoyilmasi** hosil bo‘ladi. Parallelepipedning yoyilmasi oltita to‘g‘ri to‘rtburchakdan iborat bo‘lib, ular juft-juft teng.

Yoyilmaning yuzi jismning to‘la sirtiga teng, chunki buklashda karton cho‘zilmaydi. Hajm esa faqat quti to‘liq yopilganda, ya’ni hamma yoqlar 90° ga burilganda ma’noga ega bo‘ladi.

Bitta jismning yoyilmasi bir nechta bo‘lishi mumkin: kubning roppa-rosa **11 xil** yoyilmasi bor. Ammo oltita kvadratning har qanday birikmasi yaramaydi: masalan, bir qatorga terilgan oltita kvadratdan kub chiqmaydi.

### Hayotiy misol
Poyabzal, pitsa va sharbat qutilari zavodda aynan shunday yassi kartondan qirqiladi. Yassi holda minglab dona bitta yuk mashinasiga sig‘adi, ularni do‘konda bir necha soniyada yig‘ishadi. Muhandis esa yoyilmalarni karton varag‘iga chiqindi kam qoladigan qilib joylashtiradi.`,
      formulas: [
        { latex: 'S = 2(ab + bc + ca)', label: 'Yoyilma yuzi' },
        { latex: 'S_{kub} = 6a^2', label: 'Kub yoyilmasining yuzi' },
        { latex: 'V = abc', label: 'Yig‘ilgan quti hajmi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'S = 2(ab + bc + ca)',
        paramA: { key: 'a', label: 'Uzunligi a', unit: 'dm', min: 1, max: 3, step: 0.5, value: 2.5 },
        paramB: { key: 'f', label: 'Buklash burchagi', unit: '°', min: 0, max: 90, step: 5, value: 35 },
      },
    },
    {
      code: '18.9',
      slug: 'silindr-konus-yoyilmasi',
      order: 9,
      titleUz: 'Silindr va konus yoyilmasi',
      titleEn: 'Unrolling a Cylinder and a Cone',
      difficulty: 'ORTA',
      summary: 'Qog‘oz naychaning chetidan ushlab yoying: silindrdan to‘g‘ri to‘rtburchak, konusdan esa doira sektori chiqadi.',
      keywords: ['yoyilma', 'sektor', 'silindr', 'konus', 'yasovchi', 'yon sirt', 'unrolling a cylinder and a cone'],
      theory: `Silindr va konusning yon sirti egri bo‘lsa ham, ularni cho‘zmasdan tekislikka yoyish mumkin. Bunday sirtlar **yoyiladigan** sirtlar deyiladi. Shar sirti esa yoyilmaydi: apelsin po‘stlog‘ini tekislasangiz, u albatta yirtiladi.

Silindrning yon sirti **to‘g‘ri to‘rtburchak** bo‘lib yoyiladi. Bir tomoni balandlik h, ikkinchisi asos aylanasining uzunligi 2πr. Shuning uchun yuzi 2πrh.

Konusning yon sirti **doira sektoriga** yoyiladi. Sektor radiusi yasovchi l ga, yoyi esa 2πr ga teng. To‘la aylana 2πl bo‘lgani uchun sektor burchagi φ = 360°·r/l, yuzi esa πrl. Masalan l = 2r bo‘lsa, yoyilma yarim doira bo‘ladi.

### Hayotiy misol
Tunukasoz mo‘ri yoki voronka yasashdan oldin avval qog‘ozda yoyilmasini chizadi, keyin metalldan qirqib o‘raydi. Bayram qalpoqchasi ham sektordan o‘raladi, banka yorlig‘i esa ochilganda to‘g‘ri to‘rtburchak bo‘ladi.`,
      formulas: [
        { latex: 'S_{sil} = 2\\pi r h', label: 'Silindr yon sirti: to‘rtburchak yuzi' },
        { latex: 'S_{kon} = \\pi r l', label: 'Konus yon sirti: sektor yuzi' },
        { latex: '\\varphi = 360° \\cdot \\frac{r}{l}', label: 'Sektor burchagi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'S_{sil} = 2\\pi r h',
        paramA: { key: 'r', label: 'Asos radiusi r', unit: 'dm', min: 0.5, max: 1.5, step: 0.25, value: 0.75 },
        paramB: { key: 'l', label: 'Balandlik yoki yasovchi', unit: 'dm', min: 1, max: 3, step: 0.25, value: 2 },
      },
    },
    {
      code: '18.10',
      slug: 'ikki-nuqta-masofasi',
      order: 10,
      titleUz: 'Ikki nuqta orasidagi masofa',
      titleEn: 'Distance Between Two Points',
      difficulty: 'OSON',
      summary: 'Yuk dronining yo‘lini belgilang: ikkinchi uyni suring va qavatlarini oshiring. Tomdan tomgacha masofa uch o‘qdagi farqlardan yig‘iladi.',
      keywords: ['masofa', 'koordinatalar', 'Pifagor teoremasi', 'dron', 'kesma uzunligi', 'distance between two points'],
      theory: `Tekislikda ikki nuqta orasidagi masofa Pifagor teoremasi bilan topiladi. Fazoda shu teorema **ikki marta** ishlaydi: avval yerdagi masofa, keyin balandliklar farqi bilan birga.

Natijada AB = √(Δx² + Δy² + Δz²). Bu yerda Δx, Δy, Δz — koordinatalar farqi. Farqning ishorasi muhim emas, chunki u kvadratga ko‘tariladi: A dan B gacha va B dan A gacha masofa teng.

Geometrik jihatdan bu — qirralari Δx, Δy va Δz bo‘lgan parallelepipedning **diagonali**. Farqlardan ikkitasi nol bo‘lsa, masofa uchinchisining moduliga teng bo‘ladi. Diagonal har doim har bir farqdan uzun yoki unga teng, uchala farq yig‘indisidan esa oshmaydi.

### Hayotiy misol
Yetkazib beruvchi dron batareyasini shu masofa bo‘yicha rejalashtiradi, telefon esa GPS sun’iy yo‘ldoshlarigacha bo‘lgan masofalardan o‘z o‘rnini topadi. O‘yin dasturlari ham har kadrda shu formula bilan qahramon va raqib qanchalik yaqinligini tekshiradi.`,
      formulas: [
        { latex: 'AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}', label: 'Ikki nuqta orasidagi masofa' },
        { latex: '\\Delta x = x_2 - x_1', label: 'O‘q bo‘yicha farq' },
        { latex: 'd_{xy} = \\sqrt{\\Delta x^2 + \\Delta y^2}', label: 'Yer bo‘ylab masofa' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}',
        paramA: { key: 'x', label: 'B uyning x koordinatasi', unit: '', min: -4, max: 4, step: 0.5, value: 2 },
        paramB: { key: 'y', label: 'B uyning y koordinatasi', unit: '', min: -3, max: 3, step: 0.5, value: 1 },
      },
    },
    {
      code: '18.11',
      slug: 'kesma-ortasi',
      order: 11,
      titleUz: 'Kesmaning o‘rtasi',
      titleEn: 'Midpoint of a Segment',
      difficulty: 'OSON',
      summary: 'Ikki ustun orasiga arqon torting: fonar doimo qoq o‘rtada osilib turadi. Ilgaklarni suring va fonarni kerakli joyga olib boring.',
      keywords: ['kesma o‘rtasi', 'o‘rta nuqta', 'koordinatalar', 'o‘rtacha arifmetik', 'fonar', 'midpoint of a segment'],
      theory: `Kesmaning **o‘rtasi** uni ikkita teng bo‘lakka ajratadi. Koordinatalari juda sodda topiladi: har bir koordinata uchlar koordinatalarining **o‘rtacha arifmetigiga** teng.

Nega shunday? A dan B ga borishda x, y va z bir tekis o‘zgaradi. Yo‘lning yarmida har biri o‘z farqining yarmini o‘tgan bo‘ladi: x₁ + (x₂ − x₁)/2 = (x₁ + x₂)/2. Uch o‘q bir-biriga bog‘liq emas, shuning uchun ularni alohida hisoblash mumkin.

Xuddi shu usul bilan kesmani istalgan nisbatda bo‘lish mumkin: masalan, A dan boshlab uchdan bir qismi A + (B − A)/3 nuqtada. Uchburchak uchlari koordinatalarining o‘rtachasi esa og‘irlik markazini beradi.

### Hayotiy misol
Ko‘cha chiroqlari va kanat yo‘li tayanchlari orasidagi o‘rta nuqta shunday topiladi. Kompyuter grafikasida ham sirt silliqlanayotganda har bir qirraning o‘rtasiga yangi nuqta qo‘yiladi, ikki do‘st uchrashadigan joyni esa xaritada ularning koordinatalari o‘rtachasidan topish mumkin.`,
      formulas: [
        { latex: 'M = \\left(\\frac{x_1+x_2}{2};\\, \\frac{y_1+y_2}{2};\\, \\frac{z_1+z_2}{2}\\right)', label: 'O‘rta nuqta koordinatalari' },
        { latex: 'AM = MB = \\frac{AB}{2}', label: 'O‘rta nuqtadan uchlargacha' },
        { latex: '\\vec{OM} = \\frac{\\vec{OA} + \\vec{OB}}{2}', label: 'Vektor ko‘rinishi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'M = \\left(\\frac{x_1+x_2}{2};\\, \\frac{y_1+y_2}{2};\\, \\frac{z_1+z_2}{2}\\right)',
        paramA: { key: 'a', label: 'A ilgakning y koordinatasi', unit: 'm', min: -2, max: 2, step: 0.5, value: -1 },
        paramB: { key: 'b', label: 'B ilgakning y koordinatasi', unit: 'm', min: -2, max: 2, step: 0.5, value: 1.5 },
      },
    },
    {
      code: '18.12',
      slug: 'yoq-qirra-uch-sanash',
      order: 12,
      titleUz: 'Ko‘pyoqning yoqlari, qirralari va uchlari',
      titleEn: 'Faces, Edges and Vertices of a Polyhedron',
      difficulty: 'OSON',
      summary: 'Jismni aylantiring va elementlarini birma-bir belgilab sanang: har bir yoq, qirra yoki uch o‘z raqamini oladi. Hech biri ikki marta sanalmaydi.',
      keywords: ['ko‘pyoq', 'yoq', 'qirra', 'uch', 'sanash', 'kub', 'prizma', 'faces, edges and vertices of a polyhedron'],
      theory: `Ko‘pyoq tekis ko‘pburchaklar bilan chegaralangan jismdir. Bu ko‘pburchaklar — **yoqlar**, ikki yoq tutashgan kesma — **qirra**, qirralar uchrashadigan nuqta — **uch**.

Sanashda adashmaslik uchun tartib kerak: masalan, avval yuqoridagilar, keyin yondagilar, oxirida pastdagilar. Kubda qirralar 4 + 4 + 4 = 12 ta, uchlar 4 + 4 = 8 ta, yoqlar esa 6 ta.

Qirralarni aqlli usulda ham topish mumkin: har bir yoqning tomonlari sonini qo‘shib, **ikkiga bo‘lamiz**, chunki har bir qirra roppa-rosa ikki yoqqa tegishli. Kub uchun 6·4/2 = 12. Kubooktaedrda 8 ta uchburchak va 6 ta kvadrat bor: (8·3 + 6·4)/2 = 24 ta qirra.

### Hayotiy misol
Bu sonlar amalda ham kerak: chodir karkasiga nechta naycha va nechta biriktirgich kerakligini qirra va uchlar soni aytadi. 3D modellashtirish dasturi har bir obyekt yonida uning uchlar, qirralar va yoqlar sonini ko‘rsatib turadi.`,
      formulas: [
        { latex: 'E = \\frac{n_1 + n_2 + \\dots + n_F}{2}', label: 'Har bir qirra ikki yoqqa tegishli' },
        { latex: 'F = n + 2,\\; E = 3n,\\; V = 2n', label: 'n burchakli prizma uchun' },
        { latex: 'F = n + 1,\\; E = 2n,\\; V = n + 1', label: 'n burchakli piramida uchun' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'E = \\frac{n_1 + n_2 + \\dots + n_F}{2}',
        paramA: { key: 'n', label: 'Ko‘pyoq raqami', unit: '', min: 1, max: 6, step: 1, value: 2 },
        paramB: { key: 't', label: 'Nima sanaladi (1 — yoq, 2 — qirra, 3 — uch)', unit: '', min: 1, max: 3, step: 1, value: 1 },
      },
    },
    {
      code: '18.13',
      slug: 'simmetriya-tekisliklari',
      order: 13,
      titleUz: 'Simmetriya tekisliklari',
      titleEn: 'Planes of Symmetry',
      difficulty: 'ORTA',
      summary: 'Ko‘zguni jism ichidan o‘tkazib aylantiring. Pushti aks jismning o‘zi bilan ustma-ust tushsa, simmetriya tekisligi topildi.',
      keywords: ['simmetriya', 'ko‘zgu', 'simmetriya tekisligi', 'kapalak', 'akslantirish', 'planes of symmetry'],
      theory: `Nuqtaning tekislikka nisbatan **aksi** xuddi ko‘zgudagidek topiladi: nuqtadan tekislikka tik tushiriladi va narigi tomonga xuddi shuncha masofa qo‘yiladi. Jismning har bir nuqtasi o‘zining boshqa nuqtasiga akslansa, bu tekislik jismning **simmetriya tekisligi** deyiladi.

Har xil o‘lchamli qutida bunday tekislik 3 ta: har biri qarama-qarshi yoqlar o‘rtasidan o‘tadi. Kubda 9 ta: 3 tasi yoqlarga parallel, 6 tasi diagonal bo‘ylab. Muntazam to‘rtburchakli piramidada 4 ta, sharda esa cheksiz ko‘p.

Simmetriya tekisligi doim jismning og‘irlik markazidan o‘tadi. Shuning uchun ko‘zguni yonga sursangiz, moslik darhol buziladi.

### Hayotiy misol
Kapalak, barg, odam yuzi va samolyotda bitta simmetriya tekisligi bor: chap va o‘ng tomon bir-birining aksi. Samolyot shunday bo‘lmasa, bir tomonga tortib ketardi. Me’morlar ham Registondagi peshtoqlarda aynan shu tartibdan foydalangan.`,
      formulas: [
        { latex: "AA' \\perp \\alpha,\\; AO = OA'", label: 'Nuqta va uning aksi' },
        { latex: "A' = A - 2(\\vec n \\cdot \\vec A - d)\\vec n", label: 'Aksning koordinatalari' },
        { latex: '3 + 6 = 9', label: 'Kubning simmetriya tekisliklari soni' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: "AA' \\perp \\alpha,\\; AO = OA'",
        paramA: { key: 'f', label: 'Ko‘zgu normalining burchagi φ', unit: '°', min: 0, max: 175, step: 5, value: 130 },
        paramB: { key: 'd', label: 'Ko‘zguning siljishi d', unit: '', min: -1, max: 1, step: 0.1, value: 0.4 },
      },
    },
    {
      code: '18.14',
      slug: 'uch-korinish',
      order: 14,
      titleUz: 'Old, yon va yuqori ko‘rinishlar',
      titleEn: 'Front, Side and Top Views',
      difficulty: 'OSON',
      summary: 'Kubiklardan ustunlar quring: orqadagi, yondagi va pastdagi ekranlarda jismning uch ko‘rinishi darhol chiziladi.',
      keywords: ['ortogonal proyeksiya', 'old ko‘rinish', 'yon ko‘rinish', 'yuqori ko‘rinish', 'chizmachilik', 'front, side and top views'],
      theory: `Hajmli buyumni qog‘ozda aniq ko‘rsatish uchun uni uch tomondan chizamiz: **oldidan**, **yonidan** va **yuqoridan**. Har bir nuqtadan ekranga tik nur tushiriladi, shuning uchun bu usul **ortogonal proyeksiya** deyiladi.

Har bir ko‘rinishda bitta koordinata yo‘qoladi. Old ko‘rinishda chuqurlik, yon ko‘rinishda en, yuqori ko‘rinishda balandlik ko‘rinmaydi. O‘lchamlar esa buzilmaydi: nur ekranga tik bo‘lgani uchun ekranga parallel kesmalar o‘z uzunligida chiqadi.

Bitta ko‘rinish yetarli emas: turli jismlar bir xil soya berishi mumkin. Hatto uch ko‘rinish ham ba’zan bir nechta javob beradi: orqadagi pastroq ustun oldidagi baland ustun ortida yashirinib qoladi.

### Hayotiy misol
Zavodda detal, me’morlikda bino, mebel yig‘ish qo‘llanmasida shkaf aynan shu uch ko‘rinishda chiziladi. Usta ularni solishtirib, buyumni xayolida yig‘adi. Bu usulni XVIII asr oxirida fransuz olimi Gaspar Monj tartibga solgan.`,
      formulas: [
        { latex: '(x;\\, y;\\, z) \\to (x;\\, z)', label: 'Old ko‘rinish' },
        { latex: '(x;\\, y;\\, z) \\to (y;\\, z)', label: 'Yon ko‘rinish' },
        { latex: '(x;\\, y;\\, z) \\to (x;\\, y)', label: 'Yuqori ko‘rinish' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '(x;\\, y;\\, z) \\to (x;\\, z)',
        paramA: { key: 'a', label: 'Old chap ustun', unit: '', min: 0, max: 3, step: 1, value: 1 },
        paramB: { key: 'b', label: 'Old o‘ng ustun', unit: '', min: 0, max: 3, step: 1, value: 3 },
      },
    },
  ],
};
