import type { SectionSeed } from './types';

const ACCENT = '#0E7C86';

export const algebraBoshlangich: SectionSeed = {
  subject: 'matematika',
  code: '15',
  slug: 'algebra-boshlangich',
  order: 15,
  titleUz: 'Algebra va analiz: boshlang‘ich',
  titleEn: 'Algebra and calculus: basics',
  description:
    'Koordinatalar, vektorlar, tekislik va paraboloid, tengsizliklar, progressiyalar, silindr va konus sirtlari.',
  icon: 'axis',
  color: ACCENT,
  topics: [
    {
      code: '15.1',
      slug: 'fazoda-koordinatalar',
      order: 1,
      titleUz: 'Fazodagi koordinatalar va nuqta',
      titleEn: 'Coordinates and a Point in Space',
      difficulty: 'OSON',
      summary: "Dronni havoda suring: uning o'rni uchta son bilan aniq yoziladi. Har bir son bitta o'q bo'ylab necha qadam yurishni aytadi.",
      keywords: ['koordinata', 'abssissa', 'ordinata', 'aplikata', 'oktant', 'fazo', 'coordinates and a point in space'],
      theory: `Tekislikda nuqta o'rnini ikki son belgilaydi, fazoda esa **uchta** son kerak. Uchta o'zaro tik o'q O nuqtada — koordinatalar boshida kesishadi. Ular x, y va z o'qlari deyiladi.

Nuqtani topish uchun O dan x o'qi bo'ylab x qadam, so'ng y o'qiga parallel y qadam, oxirida tik yuqoriga z qadam yuriladi. Manfiy son teskari tomonni bildiradi. Yozuvda tartib muhim: (2; 1; 3) va (3; 1; 2) — boshqa-boshqa nuqtalar.

Uchta koordinata tekisligi fazoni sakkiz bo'lakka — **oktantlarga** ajratadi. Agar koordinatalardan biri nol bo'lsa, nuqta koordinata tekisligida yotadi. Masalan z = 0 bo'lsa, u «polda», ya'ni Oxy tekisligida turadi.

### Hayotiy misol
Kvartirangiz manzilini eslang: ko'cha, uy va qavat. Qavat — uchinchi koordinata. Dron uchuvchisi, kran operatori va 3D printer ham har bir nuqtaga uchta son orqali boradi: printer kallagi x va y bo'ylab yuradi, taglik esa z bo'ylab pastga tushadi.`,
      formulas: [
        { latex: 'M(x;\\, y;\\, z)', label: 'Nuqtaning koordinatalari' },
        { latex: '|OM| = \\sqrt{x^2 + y^2 + z^2}', label: 'Koordinatalar boshigacha masofa' },
        { latex: 'z = 0', label: 'Oxy tekisligining tenglamasi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'M(x;\\, y;\\, z)',
        paramA: { key: 'x', label: 'Abssissa x', unit: '', min: -4, max: 4, step: 0.5, value: 2 },
        paramB: { key: 'y', label: 'Ordinata y', unit: '', min: -3, max: 3, step: 0.5, value: 1.5 },
      },
    },
    {
      code: '15.2',
      slug: 'ustunli-diagramma-3d',
      order: 2,
      titleUz: 'Sonlarning 3D ustunli diagrammasi',
      titleEn: 'A 3D Bar Chart of Numbers',
      difficulty: 'OSON',
      summary: "Shisha naychalardagi suv — bir yilda yoqqan yomg'ir. Ustunlarni torting va sonlar qanday qilib balandlikka aylanishini ko'ring.",
      keywords: ['diagramma', 'ustun', "o'rtacha qiymat", 'statistika', "yig'indi", 'taqqoslash', 'a 3d bar chart of numbers'],
      theory: `Sonlar jadvalini o'qish qiyin, balandliklarni esa ko'z bir qarashda solishtiradi. **Ustunli diagramma** har bir sonni ustunga aylantiradi: son qancha katta bo'lsa, ustun shuncha baland.

3D diagrammada ikki belgi bo'yicha solishtirish mumkin: chapdan o'ngga — fasllar, oldindan orqaga — shaharlar. Ustun balandligi — uchinchi o'q, ya'ni yog'in miqdori.

Diagrammadan tez-tez **o'rtacha qiymat** izlanadi: hamma sonni qo'shib, ularning soniga bo'lamiz. Bu — suv barcha naychalarga teng quyilgandagi sath. O'zgarish kengligi esa eng baland va eng past ustun orasidagi farq. O'qlar noldan boshlanmasa, diagramma aldashi mumkin: kichik farq juda katta ko'rinadi.

### Hayotiy misol
Ob-havo xizmati, bank va maktab hisobotlari shunday diagrammalar bilan to'la. Toshkentda yomg'irning asosiy qismi bahor va qishda yog'adi, yoz esa deyarli quruq. Dehqon suv omborini shu sonlarga qarab rejalaydi. Telefoningizdagi «ekran vaqti» ham ustunli diagramma.`,
      formulas: [
        { latex: '\\bar{a} = \\frac{a_1 + a_2 + a_3 + a_4}{4}', label: "O'rtacha qiymat" },
        { latex: 'S = a_1 + a_2 + a_3 + a_4', label: "Yillik yig'indi" },
        { latex: 'R = a_{max} - a_{min}', label: "O'zgarish kengligi" },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\bar{a} = \\frac{a_1 + a_2 + a_3 + a_4}{4}',
        paramA: { key: 'a', label: "Bahorgi yog'in", unit: 'mm', min: 0, max: 200, step: 5, value: 170 },
        paramB: { key: 'b', label: "Yozgi yog'in", unit: 'mm', min: 0, max: 200, step: 5, value: 15 },
      },
    },
    {
      code: '15.3',
      slug: 'kopaytirish-jadvali-sirti',
      order: 3,
      titleUz: "Ko'paytirish jadvalining 3D sirti",
      titleEn: 'The Multiplication Table as a 3D Surface',
      difficulty: 'OSON',
      summary: "Yodlangan jadval tepalikka aylandi: har bir ustun balandligi a·b ga teng. Sharchani suring va ko'paytmalar landshaftida yuring.",
      keywords: ["ko'paytirish jadvali", "ko'paytma", 'sirt', "to'g'ri to'rtburchak yuzi", 'kvadrat sonlar', 'the multiplication table as a 3d surface'],
      theory: `Ko'paytirish jadvalini stolga yoyib, har bir katakka javobiga teng balandlikdagi ustun qo'ysak, silliq ko'tariladigan **sirt** hosil bo'ladi. Uning tenglamasi z = a·b.

a = 4 qator bo'ylab yursak, har qadamda balandlik bir xil — 4 taga oshadi. Demak, har bir qator to'g'ri chiziq bo'ylab ko'tariladi va a qancha katta bo'lsa, shuncha tik. Diagonal bo'ylab esa 1, 4, 9, 16… — **kvadrat sonlar** turadi va yo'l borgan sari tiklashadi.

Jadval diagonalga nisbatan simmetrik: 3·7 va 7·3 ustunlari teng. Shuning uchun yodlash kerak bo'lgan sonlar deyarli ikki marta kam. Yorug' to'rtburchakdagi kataklar soni ham aynan a·b ga teng: ko'paytma — bu yuza.

### Hayotiy misol
Kafel teruvchi usta shu sirtdan har kuni foydalanadi: eni 4 ta, bo'yi 6 ta plitka bo'lsa, 24 ta kerak. Tomonlar yig'indisi bir xil bo'lganda eng ko'p plitka kvadratga ketadi: 5·5 = 25, 4·6 = 24, 1·9 = 9.`,
      formulas: [
        { latex: 'z = a \\cdot b', label: "Ko'paytma — ustun balandligi" },
        { latex: 'a \\cdot b = b \\cdot a', label: "O'rin almashtirish qonuni" },
        { latex: 'a \\cdot (b + 1) = a \\cdot b + a', label: "Bir qadam yurganda qo'shiladigan son" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'z = a \\cdot b',
        paramA: { key: 'a', label: "Birinchi ko'paytuvchi a", unit: '', min: 1, max: 10, step: 1, value: 4 },
        paramB: { key: 'b', label: "Ikkinchi ko'paytuvchi b", unit: '', min: 1, max: 10, step: 1, value: 6 },
      },
    },
    {
      code: '15.4',
      slug: 'tekislik-tenglamasi',
      order: 4,
      titleUz: 'Tekislik: z = ax + by + c',
      titleEn: 'The Plane z = ax + by + c',
      difficulty: 'OSON',
      summary: "Taxtaning chetini ko'taring va sharcha qayerga dumalashini kuzating. Uchta son tekislikni to'liq belgilaydi.",
      keywords: ['tekislik', 'chiziqli funksiya', 'burchak koeffitsiyenti', 'nishab', 'ozod had', 'the plane z = ax + by + c'],
      theory: `To'g'ri chiziq y = kx + b ning fazodagi «opasi» — **tekislik**: z = ax + by + c. Unda ikki o'zgaruvchi bor va hech biri darajaga ko'tarilmagan. Shuning uchun sirt mutlaqo tekis.

a soni x yo'nalishida bir qadam yurganda balandlik qanchaga o'zgarishini aytadi, b soni esa y yo'nalishida. **c** — koordinatalar boshi ustidagi balandlik. a yoki b manfiy bo'lsa, tekislik o'sha tomonga pasayadi.

Eng tik nishab x yoki y o'qi bo'ylab emas, ular orasida yotadi: uning tangensi √(a² + b²) ga teng. Sharcha aynan shu yo'nalishda pastga dumalaydi. a = b = 0 bo'lganda taxta gorizontal va sharcha joyidan jilmaydi.

### Hayotiy misol
Tom, pandus va avtomobil yo'li — tekislik bo'laklari. Hovli yoki dush polini terishda usta 1 metrga 1–2 sm nishab beradi: a = 0,01–0,02. Shunda suv o'zi oqib ketadi. Stolingiz qimirlasa, uning oyoqlari bitta tekislikda emas, uch oyoqli kursi esa hech qachon qimirlamaydi: uch nuqta orqali doim tekislik o'tadi.`,
      formulas: [
        { latex: 'z = a x + b y + c', label: 'Tekislik tenglamasi' },
        { latex: '\\tan\\varphi = \\sqrt{a^2 + b^2}', label: 'Eng katta nishab' },
        { latex: 'x_0 = -\\frac{c}{a}', label: "x o'qi bilan kesishish" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'z = a x + b y + c',
        paramA: { key: 'a', label: "x bo'yicha qiyalik a", unit: '', min: -1.5, max: 1.5, step: 0.1, value: 0.5 },
        paramB: { key: 'b', label: "y bo'yicha qiyalik b", unit: '', min: -1.5, max: 1.5, step: 0.1, value: 0.3 },
      },
    },
    {
      code: '15.5',
      slug: 'paraboloid-antenna',
      order: 5,
      titleUz: 'Paraboloid z = x² + y²',
      titleEn: 'The Paraboloid z = x² + y²',
      difficulty: 'ORTA',
      summary: "Sun'iy yo'ldosh antennasi — aylantirilgan parabola. Kosani oching, kesim balandligini suring va nurlar bitta nuqtada yig'ilishini ko'ring.",
      keywords: ['paraboloid', 'parabola', 'aylanish sirti', 'fokus', 'antenna', 'kesim', 'the paraboloid z = x² + y²'],
      theory: `y = x² parabolani o'z o'qi atrofida aylantirsak, kosa shaklidagi sirt — **paraboloid** hosil bo'ladi. x² + y² — o'qdan masofaning kvadrati, shuning uchun balandlik faqat o'qdan uzoqlikka bog'liq: z = k·r².

Gorizontal tekislik paraboloidni **aylana** bo'yicha kesadi. h balandlikdagi aylana radiusi √(h/k) ga teng: balandlik 4 marta oshsa, radius 2 marta oshadi. O'q orqali o'tgan tik tekislik esa oddiy parabolani beradi.

k katta bo'lsa kosa tor va chuqur, kichik bo'lsa keng va sayoz. Paraboloidning ajoyib xossasi bor: o'qqa parallel nurlarning hammasi qaytib, bitta nuqta — **fokusdan** o'tadi. Fokus kosa tubidan 1/(4k) balandlikda.

### Hayotiy misol
Tomdagi antenna, avtomobil farasi, prokektor va quyosh pechi — paraboloidlar. Antennada qabul qilgich aynan fokusda turadi, farada esa lampa fokusga qo'yiladi va nurlar parallel chiqadi. Choynakdagi choyni aylantirib qorishtirsangiz, uning sathi ham paraboloid shaklini oladi.`,
      formulas: [
        { latex: 'z = k (x^2 + y^2)', label: 'Paraboloid tenglamasi' },
        { latex: 'r = \\sqrt{\\frac{h}{k}}', label: 'h balandlikdagi kesim radiusi' },
        { latex: 'f = \\frac{1}{4 k}', label: 'Fokus masofasi' },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'z = k (x^2 + y^2)',
        paramA: { key: 'k', label: 'Koeffitsiyent k', unit: '', min: 0.1, max: 1, step: 0.05, value: 0.4 },
        paramB: { key: 'h', label: 'Kesim balandligi h', unit: '', min: 0.2, max: 3, step: 0.1, value: 2 },
      },
    },
    {
      code: '15.6',
      slug: 'vektor-boshi-va-oxiri',
      order: 6,
      titleUz: 'Fazoda vektor: boshi va oxiri',
      titleEn: 'A Vector in Space: Start and End',
      difficulty: 'OSON',
      summary: "Ikki sharchani suring: vektor A nuqtadan B nuqtaga yo'l ko'rsatadi. Samolyotcha shu yo'l bo'ylab uchadi.",
      keywords: ['vektor', 'vektor boshi', 'vektor oxiri', "yo'nalish", 'koordinatalar', "parallel ko'chirish", 'a vector in space: start and end'],
      theory: `**Vektor** — yo'nalishi va uzunligi bor kesma. U A nuqtadan (boshi) B nuqtaga (oxiri) qanday borishni aytadi: x bo'yicha qancha, y bo'yicha qancha va z bo'yicha qancha.

Koordinatalarini topish oson: **oxiridan boshi ayriladi**. Masalan A(1; 2; 0) va B(4; 1; 3) bo'lsa, AB = (3; −1; 3). Tartibni almashtirsak, hamma ishora teskari bo'ladi va strelka orqaga qaraydi.

Vektor muayyan joyga bog'lanmagan: uni parallel ko'chirsak, koordinatalari o'zgarmaydi. Sahnadagi binafsha strelka — o'sha vektorning koordinatalar boshidan qo'yilgan nusxasi. Shunda uning oxiri koordinatalarni bevosita ko'rsatadi. Boshi va oxiri ustma-ust tushsa, **nol vektor** chiqadi.

### Hayotiy misol
Navigator «300 metr sharqqa, 100 metr shimolga» deganda vektor aytadi. Samolyot uchun uchinchi son — balandlikning o'zgarishi. Kompyuter o'yinida qahramonning har bir qadami ham vektor: yangi o'rin = eski o'rin + siljish vektori. Shamol xaritasidagi strelkalar ham shunday.`,
      formulas: [
        { latex: '\\vec{AB} = (x_2 - x_1;\\, y_2 - y_1;\\, z_2 - z_1)', label: 'Vektor koordinatalari' },
        { latex: '|\\vec{AB}| = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}', label: 'Vektor uzunligi' },
        { latex: '\\vec{BA} = -\\vec{AB}', label: 'Qarama-qarshi vektor' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{AB} = (x_2 - x_1;\\, y_2 - y_1;\\, z_2 - z_1)',
        paramA: { key: 'x1', label: 'A nuqta: x₁', unit: '', min: -3, max: 3, step: 0.5, value: -2 },
        paramB: { key: 'y1', label: 'A nuqta: y₁', unit: '', min: -3, max: 3, step: 0.5, value: -1.5 },
      },
    },
    {
      code: '15.7',
      slug: 'vektor-uzunligi-pifagor',
      order: 7,
      titleUz: 'Vektor uzunligi va fazoviy Pifagor',
      titleEn: 'Vector Length and Pythagoras in Space',
      difficulty: 'OSON',
      summary: "Qutiga eng uzun qanday tayoq sig'adi? Quti tomonlarini torting va Pifagor teoremasi ikki marta ishlashini ko'ring.",
      keywords: ['pifagor teoremasi', 'diagonal', 'vektor uzunligi', 'modul', 'parallelepiped', 'vector length and pythagoras in space'],
      theory: `Pifagor teoremasi to'g'ri burchakli uchburchak haqida, ammo u fazoda ham ishlaydi — faqat **ikki marta** qo'llanadi. Avval quti asosida: d² = a² + b².

Keyin tik uchburchakka qaraymiz: uning bir kateti — asos diagonali d, ikkinchisi — balandlik c. Gipotenuza esa qutining bir burchagidan qarama-qarshi burchagiga boradi: D² = d² + c² = a² + b² + c².

Vektorning uzunligi ham aynan shu. (a; b; c) vektorni tomonlari a, b va c bo'lgan qutining diagonali deb tasavvur qiling. Shuning uchun **|v| = √(a² + b² + c²)**. Ba'zan butun son chiqadi: 1, 2, 2 → 3 yoki 2, 3, 6 → 7.

### Hayotiy misol
Yangi uyga ko'chayotganda shu formula kerak bo'ladi: 2,4 m li gilam 2 × 1 × 1,2 m li liftga sig'adimi? Diagonal √(4 + 1 + 1,44) ≈ 2,54 m — sig'adi! Televizor o'lchami ham diagonal bo'yicha aytiladi, telefon esa sun'iy yo'ldoshgacha masofani koordinatalar farqidan shu formula bilan topadi.`,
      formulas: [
        { latex: 'd = \\sqrt{a^2 + b^2}', label: 'Asos diagonali' },
        { latex: 'D = \\sqrt{a^2 + b^2 + c^2}', label: 'Fazoviy diagonal' },
        { latex: '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2 + v_z^2}', label: 'Vektor uzunligi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'd = \\sqrt{a^2 + b^2}',
        paramA: { key: 'a', label: 'Uzunlik a', unit: 'dm', min: 1, max: 7, step: 0.5, value: 5 },
        paramB: { key: 'b', label: 'Kenglik b', unit: 'dm', min: 1, max: 6, step: 0.5, value: 2.5 },
      },
    },
    {
      code: '15.8',
      slug: 'vektorlarni-qoshish-ayirish',
      order: 8,
      titleUz: "Vektorlarni qo'shish va ayirish",
      titleEn: 'Adding and Subtracting Vectors',
      difficulty: 'OSON',
      summary: "Ikki dron bitta yukni arqon bilan tortadi. Ularni suring: yuk parallelogramm diagonali bo'ylab tortiladi.",
      keywords: ["vektorlar yig'indisi", 'ayirma', 'uchburchak qoidasi', 'parallelogramm qoidasi', "teng ta'sir etuvchi", 'adding and subtracting vectors'],
      theory: `Ikki vektorni qo'shish uchun mos koordinatalarini qo'shamiz. Chizmada buning ikki yo'li bor. **Uchburchak qoidasi**: birinchi vektor oxiriga ikkinchisining boshini qo'yamiz, yig'indi boshidan oxirigacha boradi.

**Parallelogramm qoidasi**: ikkala vektorni bitta nuqtadan chizamiz va parallelogramm yasaymiz. Uning diagonali — yig'indi. Ikkala usul bir xil natija beradi va qo'shiluvchilar tartibi muhim emas.

**Ayirma** a − b — ikkinchi diagonal: u b ning oxiridan a ning oxiriga qaraydi. U «b dan a ga qanday boriladi?» degan savolga javob beradi. Yig'indi uzunligi qo'shiluvchilar uzunliklari yig'indisidan katta bo'la olmaydi. Ular tenglashadi, faqat vektorlar bir tomonga qaragan bo'lsa.

### Hayotiy misol
Aravani ikki kishi ikki tomonga tortsa, u o'rtaga qarab yuradi. Daryoni kesib o'tayotgan qayiq tezligi — eshkak tezligi va oqim tezligining yig'indisi. Osma ko'prikda ham tros kuchlari shunday qo'shiladi: yon tomonga tortuvchi qismlari bir-birini yo'qotadi, yuqoriga tortuvchi qismlari esa qo'shiladi.`,
      formulas: [
        { latex: '\\vec{a} + \\vec{b} = (a_1 + b_1;\\, a_2 + b_2;\\, a_3 + b_3)', label: "Vektorlar yig'indisi" },
        { latex: '\\vec{a} - \\vec{b} = (a_1 - b_1;\\, a_2 - b_2;\\, a_3 - b_3)', label: 'Vektorlar ayirmasi' },
        { latex: '|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|', label: 'Uchburchak tengsizligi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{a} + \\vec{b} = (a_1 + b_1;\\, a_2 + b_2;\\, a_3 + b_3)',
        paramA: { key: 'ax', label: 'a vektor: x', unit: '', min: -3, max: 3, step: 0.5, value: -2 },
        paramB: { key: 'ay', label: 'a vektor: y', unit: '', min: -3, max: 3, step: 0.5, value: 1.5 },
      },
    },
    {
      code: '15.9',
      slug: 'vektorni-songa-kopaytirish',
      order: 9,
      titleUz: "Vektorni songa ko'paytirish",
      titleEn: 'Multiplying a Vector by a Number',
      difficulty: 'OSON',
      summary: "Sariq uchni torting: vektor cho'ziladi, qisqaradi yoki orqaga aylanadi, lekin doim bitta to'g'ri chiziqda qoladi.",
      keywords: ['vektor', 'skalyar', "songa ko'paytirish", 'kollinear vektorlar', "yo'nalish", 'multiplying a vector by a number'],
      theory: `Vektorni songa ko'paytirganda uning **har bir** koordinatasi shu songa ko'payadi. Yo'nalish chizig'i o'zgarmaydi, faqat uzunlik |k| marta o'zgaradi.

k > 1 bo'lsa vektor cho'ziladi, 0 < k < 1 bo'lsa qisqaradi. **Manfiy k** vektorni teskari tomonga qaratadi, k = 0 esa uni nuqtaga — nol vektorga aylantiradi. Masalan −1·a = −a: uzunligi o'sha, yo'nalishi teskari.

Bir-biridan faqat son bilan farq qiladigan vektorlar **kollinear** deyiladi: ular bitta to'g'ri chiziqda yoki parallel chiziqlarda yotadi. Vektorni o'z uzunligiga bo'lsak, uzunligi 1 bo'lgan birlik vektor chiqadi. U faqat yo'nalishni bildiradi.

### Hayotiy misol
Tezlikni ikki marta oshirgan dron shu yo'nalishda ikki marta uzoqqa boradi: siljish = vaqt × tezlik vektori. Orqaga uchish — manfiy son. Kompyuter o'yinlari yo'nalish uchun birlik vektorni saqlaydi va uni kerakli tezlikka ko'paytiradi. Kuch ham shunday: F = m·a formulasida massa tezlanish vektorini cho'zadi.`,
      formulas: [
        { latex: 'k\\vec{a} = (k a_1;\\, k a_2;\\, k a_3)', label: "Songa ko'paytirish" },
        { latex: '|k\\vec{a}| = |k| \\cdot |\\vec{a}|', label: 'Natijaning uzunligi' },
        { latex: '\\vec{e} = \\frac{\\vec{a}}{|\\vec{a}|}', label: 'Birlik vektor' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'k\\vec{a} = (k a_1;\\, k a_2;\\, k a_3)',
        paramA: { key: 'k', label: "Ko'paytuvchi k", unit: '', min: -3, max: 3, step: 0.1, value: 2 },
        paramB: { key: 'f', label: 'Burilish burchagi', unit: '°', min: -180, max: 180, step: 5, value: 35 },
      },
    },
    {
      code: '15.10',
      slug: 'tengsizliklar-sohasi',
      order: 10,
      titleUz: 'Tengsizliklar fazoda: sohalar',
      titleEn: 'Inequalities in Space: Regions',
      difficulty: 'ORTA',
      summary: "Tengsizlik fazodan bir bo'lak kesib oladi: yarim fazo, kub yoki shar. Shart bajarilgan nuqtalar yonadi.",
      keywords: ['tengsizlik', 'yarim fazo', 'shar', 'kub', 'soha', 'modul', 'inequalities in space: regions'],
      theory: `Tenglama fazoda odatda **sirt** beradi, tengsizlik esa butun **soha**ni. x² + y² + z² = R² — sfera, ya'ni po'choq. Belgini ≤ ga almashtirsak, po'choq bilan birga ichi ham kiradi va shar hosil bo'ladi.

Nuqta sohaga tegishlimi? Koordinatalarini tengsizlikka qo'yib ko'ramiz: shart bajarilsa — ichida, bajarilmasa — tashqarida, tenglik bo'lsa — aynan chegarada. Bitta tengsizlik, masalan x + y + z ≤ R, fazoni tekislik bilan ikkiga bo'ladi va **yarim fazo**ni ajratadi.

Bir nechta shart birga bajarilishi kerak bo'lsa, sohalarning **umumiy qismi** olinadi. Kub shunday tuziladi: oltita yarim fazoning kesishmasi. Modullar yig'indisi |x| + |y| + |z| ≤ R esa sakkiz yoqli oktaedrni beradi.

### Hayotiy misol
Kompyuter o'yinida o'q nishonga tekkanini aynan shunday tekshiradi: o'q va dushman markazi orasidagi masofa R dan kichikmi? Telefon signali minoradan ma'lum radiusgacha yetadi, dron uchun taqiqlangan hudud ham tengsizlik bilan yoziladi. Zavod esa detal o'lchami ruxsat etilgan chegarada ekanini shu usulda nazorat qiladi.`,
      formulas: [
        { latex: 'x^2 + y^2 + z^2 \\le R^2', label: 'Shar' },
        { latex: '|x| \\le R,\\; |y| \\le R,\\; |z| \\le R', label: 'Kub' },
        { latex: 'x + y + z \\le R', label: 'Yarim fazo' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: 'x^2 + y^2 + z^2 \\le R^2',
        paramA: { key: 'n', label: 'Soha turi', unit: '', min: 1, max: 4, step: 1, value: 3 },
        paramB: { key: 'R', label: 'Chegara R', unit: '', min: 0.5, max: 3, step: 0.25, value: 2 },
      },
    },
    {
      code: '15.11',
      slug: 'progressiyalar-tangalar',
      order: 11,
      titleUz: "Progressiyalar va yig'indilar",
      titleEn: 'Progressions and Sums',
      difficulty: 'OSON',
      summary: "Tangalarni ustun-ustun tering. Bir turda ustunlar bir tekis o'sadi, boshqasida portlab ketadi yoki so'nadi.",
      keywords: ['arifmetik progressiya', 'geometrik progressiya', "yig'indi", 'ayirma', 'maxraj', 'qator', 'progressions and sums'],
      theory: `**Arifmetik** progressiyada har bir keyingi son oldingisidan bir xil d ga farq qiladi: 2, 5, 8, 11… Tangalar ustunlari tekis zina hosil qiladi. **Geometrik** progressiyada esa har safar bir xil q ga ko'paytiriladi: 1, 2, 4, 8…

Arifmetik yig'indini topish uchun ajoyib hiyla bor. Zinaning teskari nusxasini ustiga qo'ysak, hamma ustun teng bo'lib, to'g'ri to'rtburchak chiqadi. Balandligi a₁ + aₙ, eni n. Bizga uning **yarmi** kerak. Sahnadagi ko'k shaffof ustunlar — aynan shu nusxa.

Geometrik progressiyada q > 1 bo'lsa sonlar juda tez o'sadi, q < 1 bo'lsa so'nadi. So'nuvchi progressiyaning **cheksiz** hadlari yig'indisi ham chekli: 1 + 1/2 + 1/4 + … = 2.

### Hayotiy misol
Aytishlaricha, yosh Gauss 1 dan 100 gacha yig'indini shu usulda bir zumda topgan: 101·50 = 5050. Shaxmat taxtasi haqidagi rivoyatda don har katakda ikkilanadi — butun dunyo hosili ham yetmaydi. Bankdagi foiz, virus tarqalishi va koptokning tobora pasayib sakrashi — geometrik progressiya.`,
      formulas: [
        { latex: 'S_n = \\frac{a_1 + a_n}{2} \\cdot n', label: "Arifmetik progressiya yig'indisi" },
        { latex: 'S_n = a_1 \\frac{1 - q^n}{1 - q}', label: "Geometrik progressiya yig'indisi" },
        { latex: 'S = \\frac{a_1}{1 - q}', label: "Cheksiz yig'indi, |q| < 1" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'S_n = \\frac{a_1 + a_n}{2} \\cdot n',
        paramA: { key: 'a', label: 'Birinchi had a₁', unit: '', min: 1, max: 8, step: 1, value: 2 },
        paramB: { key: 'n', label: 'Hadlar soni n', unit: '', min: 1, max: 10, step: 1, value: 7 },
      },
    },
    {
      code: '15.12',
      slug: 'silindr-konus-sirtlari',
      order: 12,
      titleUz: 'Silindr va konus sirtlari',
      titleEn: 'Cylinder and Cone Surfaces',
      difficulty: 'OSON',
      summary: "Kulolchilik charxini aylantiring: bitta to'g'ri chiziq o'q atrofida aylanib, silindr, konus yoki kesik konus yasaydi.",
      keywords: ['silindr sirti', 'konus sirti', 'yasovchi', 'aylanish sirti', 'yon sirt yuzi', 'cylinder and cone surfaces'],
      theory: `To'g'ri chiziqni o'q atrofida aylantirsak, **aylanish sirti** chiqadi. Chiziq o'qqa parallel bo'lsa — silindr, o'qni kesib o'tsa — konus. Aylanayotgan chiziq sirtning **yasovchisi** deyiladi.

Silindrda hamma nuqta o'qdan bir xil r masofada, shuning uchun tenglamasi juda sodda: x² + y² = r². z unda umuman yo'q, ya'ni u har qanday bo'lishi mumkin. Konusda esa radius balandlik bilan bir tekis kamayib, uchida nolga aylanadi.

Yon sirtni qirqib yoysak, silindrdan to'g'ri to'rtburchak, konusdan doira sektori chiqadi. Yuzasi: S = π(r + r₁)l. Bunda r₁ = r bo'lsa silindr uchun 2πrh, r₁ = 0 bo'lsa konus uchun πrl kelib chiqadi. Bitta formula uch jismga yaraydi.

### Hayotiy misol
Stakan, quvur va konserva bankasi — silindr, muzqaymoq vafli va voronka — konus, chelak va qog'oz stakan — kesik konus. Tikuvchi yubka bichishda, tunukachi quvur yasashda aynan shu yoyilmalardan foydalanadi. Kulol esa loyni charxda aylantirib, qo'li bilan yasovchini chizadi.`,
      formulas: [
        { latex: 'x^2 + y^2 = r^2', label: 'Silindr sirti tenglamasi' },
        { latex: 'S = \\pi (r + r_1) l', label: 'Yon sirt yuzi' },
        { latex: 'l = \\sqrt{h^2 + (r - r_1)^2}', label: 'Yasovchi uzunligi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'x^2 + y^2 = r^2',
        paramA: { key: 'r', label: 'Asos radiusi r', unit: 'dm', min: 0.5, max: 3, step: 0.1, value: 2 },
        paramB: { key: 'h', label: 'Balandlik h', unit: 'dm', min: 1, max: 5, step: 0.1, value: 4 },
      },
    },
  ],
};
