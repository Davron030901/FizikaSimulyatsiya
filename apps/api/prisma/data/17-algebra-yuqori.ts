import type { SectionSeed } from './types';

const ACCENT = '#7C3AED';

export const algebraYuqori: SectionSeed = {
  subject: 'matematika',
  code: '17',
  slug: 'algebra-yuqori',
  order: 17,
  titleUz: 'Algebra va analiz: yuqori',
  titleEn: 'Algebra and calculus: advanced',
  description:
    'Matritsalar, gradient va integrallar, vektor maydonlar, qatorlar, fraktallar, attraktorlar va differensial tenglamalar.',
  icon: 'axis',
  color: ACCENT,
  topics: [
    {
      code: '17.1',
      slug: 'matritsa-almashtirishlari',
      order: 1,
      titleUz: 'Matritsali almashtirishlar 3×3',
      titleEn: '3×3 Matrix Transformations',
      difficulty: 'QIYIN',
      summary: "To'qqizta son butun uyni buradi, cho'zadi va qiyshaytiradi. Uchta strelkani suring va matritsa qanday o'zgarishini ko'ring.",
      keywords: ['matritsa', 'chiziqli almashtirish', 'burish', "cho'zish", 'siljitish', 'determinant', '3×3 matrix transformations'],
      theory: `Matritsa — fazoni qayta quradigan **buyruq**. Uning uch ustuni juda oddiy savolga javob beradi: i, j, k birlik vektorlar qayerga boradi? Shu uchtasi ma'lum bo'lsa, qolgan hamma nuqtaning o'rni ham ma'lum.

Sahnada uch amal ketma-ket bajariladi: avval uy x bo'yicha cho'ziladi, keyin z o'qi atrofida buriladi, oxirida siljitiladi — tepasi yonga suriladi, poydevori joyida qoladi. Ketma-ket amallar matritsalarning **ko'paytmasiga** teng. Tartib muhim: avval burib, keyin cho'zsangiz, boshqa uy chiqadi.

To'g'ri chiziqlar to'g'riligicha, parallellar parallelligicha qoladi, koordinata boshi esa qimirlamaydi. Burish va siljitish hajmni o'zgartirmaydi, cho'zish esa uni s marta oshiradi.

### Hayotiy misol
Kompyuter o'yinida har bir personaj, daraxt va kamera shunday matritsalar bilan harakatlanadi: videokarta sekundiga milliardlab nuqtani matritsaga ko'paytiradi. Robot qo'lining har bir bo'g'ini ham bitta matritsa: ularni ko'paytirsak, panja qayerdaligi chiqadi. Qiya harflar esa siljitishning o'zi.`,
      formulas: [
        { latex: "\\vec{x}' = M \\cdot \\vec{x}", label: "Nuqtaning yangi o'rni" },
        { latex: "M = (\\vec{i}' \\;\\; \\vec{j}' \\;\\; \\vec{k}')", label: 'Ustunlar — birlik vektorlar borgan joylar' },
        { latex: '\\det (S \\cdot R \\cdot K) = \\det S \\cdot \\det R \\cdot \\det K', label: "Ko'paytmaning determinanti" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: "\\vec{x}' = M \\cdot \\vec{x}",
        paramA: { key: 'f', label: 'Burish burchagi φ', unit: '°', min: -180, max: 180, step: 5, value: 30 },
        paramB: { key: 's', label: "Cho'zish s", unit: '', min: 0.25, max: 2.5, step: 0.05, value: 1.2 },
      },
    },
    {
      code: '17.2',
      slug: 'determinant-hajm',
      order: 2,
      titleUz: 'Determinant va hajm koeffitsiyenti',
      titleEn: 'Determinant as a Volume Factor',
      difficulty: 'QIYIN',
      summary: "Bir litrli kub uchta vektorga tortiladi. Determinant undagi suyuqlik necha marta ko'payganini aytadi.",
      keywords: ['determinant', 'hajm', 'parallelepiped', 'orientatsiya', 'teskari matritsa', 'determinant as a volume factor'],
      theory: `Determinant deganda ko'pchilik formulani eslaydi, aslida u bitta savolga javob: almashtirishdan keyin **hajm necha marta o'zgardi?** Sariq kubning hajmi 1. Matritsa uni qizil, yashil va ko'k vektorlarga tortilgan qutiga aylantiradi, uning hajmi |det M| ga teng.

Qaysi jismni olsak ham natija shu: uy, shar yoki mushuk — hammasining hajmi bir xil |det M| marta o'zgaradi. Agar vektorlar bitta tekislikka tushib qolsa, quti yassilanadi, determinant **nol** bo'ladi va jismni avvalgi holiga qaytarib bo'lmaydi.

Manfiy ishora ham ma'noga ega: jism ko'zgudagidek **ag'darilgan**, o'ng qo'l qo'lqopi chapga aylangan. Sahnada bunday quti binafsha rangga kiradi.

### Hayotiy misol
Tenglamalar sistemasi yagona yechimga ega bo'lishi uchun determinant nolga teng bo'lmasligi kerak. Muhandis shu yo'l bilan ko'prik fermasi qo'zg'almasligini tekshiradi, animatsiya dasturi esa personaj to'g'risi bilan ag'darilib qolmaganini biladi.`,
      formulas: [
        { latex: '\\det M = e (a d - b c)', label: 'Bu matritsaning determinanti' },
        { latex: "V' = |\\det M| \\cdot V", label: "Hajm necha marta o'zgaradi" },
        { latex: '\\det (A B) = \\det A \\cdot \\det B', label: 'Ketma-ket almashtirishlar' },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\det M = e (a d - b c)',
        paramA: { key: 'a', label: 'a vektorning x koordinatasi', unit: '', min: -2, max: 3, step: 0.25, value: 1.5 },
        paramB: { key: 'b', label: 'b vektorning x koordinatasi', unit: '', min: -2, max: 3, step: 0.25, value: 0.5 },
      },
    },
    {
      code: '17.3',
      slug: 'xos-vektorlar',
      order: 3,
      titleUz: 'Xos vektorlar va xos qiymatlar',
      titleEn: 'Eigenvectors and Eigenvalues',
      difficulty: 'QIYIN',
      summary: "Matritsa deyarli har bir strelkani buradi. Burilmaydigan yo'nalishlarni toping: strelka porlab ketadi.",
      keywords: ['xos vektor', 'xos qiymat', 'simmetrik matritsa', "bosh o'qlar", 'eigenvectors and eigenvalues'],
      theory: `Sariq strelka v ni ko'rsating, qizil strelka matritsa undan nima yasaganini — A·v ni ko'rsatadi. Odatda qizil boshqa tomonga qaraydi. Ammo ba'zi yo'nalishlarda ikkalasi **bir chiziqda** yotadi: strelka faqat uzayadi yoki qisqaradi. Bular xos vektorlar, uzayish koeffitsiyenti λ esa xos qiymat.

Shar matritsa ta'sirida ellipsoidga aylanadi. Simmetrik matritsada uchta xos yo'nalish o'zaro tik bo'lib, aynan shu ellipsoidning **o'qlari** bilan ustma-ust tushadi.

Ularni topish uchun det(A − λI) = 0 tenglama yechiladi. Topilgan o'qlarda matritsa eng sodda ko'rinishga keladi: diagonalda uchta λ, qolgani nol.

### Hayotiy misol
Ko'prik va binolar xos chastotada tebranadi, muhandis ularni xos qiymatlardan topadi va zilzila shu chastotaga tushmasligini ta'minlaydi. Qidiruv tizimi sahifalar mashhurligini ulkan matritsaning xos vektoridan hisoblagan. Yuzni tanish dasturi ham suratlarni «xos yuzlar» yig'indisiga ajratadi.`,
      formulas: [
        { latex: 'A \\vec{v} = \\lambda \\vec{v}', label: "Xos vektor ta'rifi" },
        { latex: '\\det (A - \\lambda I) = 0', label: 'Xos qiymatlar tenglamasi' },
        { latex: '\\lambda_{1,2} = \\frac{3 \\pm \\sqrt{1 + 4 b^2}}{2},\\; \\lambda_3 = 0{,}6', label: 'Shu matritsaning xos qiymatlari' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'A \\vec{v} = \\lambda \\vec{v}',
        paramA: { key: 'f', label: 'Gorizontal burchak φ', unit: '°', min: -180, max: 180, step: 0.5, value: 70 },
        paramB: { key: 'q', label: "Ko'tarilish burchagi", unit: '°', min: -90, max: 90, step: 1, value: 25 },
      },
    },
    {
      code: '17.4',
      slug: 'gram-shmidt',
      order: 4,
      titleUz: 'Bazis almashtirish va Gram–Shmidt usuli',
      titleEn: 'Change of Basis and Gram–Schmidt',
      difficulty: 'QIYIN',
      summary: 'Uchta qiyshiq tayoqdan bir-biriga tik uchta birlik tayoq yasang: har safar ortiqcha soyani ayirasiz.',
      keywords: ['bazis', 'ortogonallashtirish', 'Gram–Shmidt', 'proyeksiya', 'ortonormal bazis', 'change of basis and gram–schmidt'],
      theory: `Bazis — fazoni o'lchaydigan uchta tayoq. Ular qiyshiq bo'lsa ham ishlaydi, lekin hisob og'irlashadi. **Tik va birlik** tayoqlar bilan esa koordinata topish oson: vektorni tayoqqa skalyar ko'paytirish kifoya.

Gram–Shmidt usuli qiyshiq tayoqlarni to'g'rilaydi. Birinchisini qoldiramiz. Ikkinchisining birinchisiga tushgan **soyasini** ayiramiz: qolgan qismi unga tik. Uchinchisidan ikkita soyani ayiramiz va u tekislikka tik turadi. Oxirida har birini o'z uzunligiga bo'lamiz.

Har qadam oldingi tayoqlar qaysi tekislikni qoplaganini o'zgartirmaydi. Agar biror tayoq oldingilarining tekisligida yotgan bo'lsa, ayirgandan so'ng undan hech narsa qolmaydi: demak u ortiqcha ekan.

### Hayotiy misol
Telefon ekranni to'g'ri burish uchun shundan foydalanadi: tortishish yo'nalishi va magnit maydondan uchta tik o'q yasaydi. Dron, samolyot va robot ham datchik xatosidan qiyshaygan o'qlarini sekundiga yuz martalab shunday to'g'rilaydi.`,
      formulas: [
        { latex: '\\vec{b}_2 = \\vec{a}_2 - (\\vec{a}_2 \\cdot \\vec{e}_1) \\vec{e}_1', label: 'Ikkinchi tayoqdan soyasini ayirish' },
        { latex: '\\vec{b}_3 = \\vec{a}_3 - (\\vec{a}_3 \\cdot \\vec{e}_1) \\vec{e}_1 - (\\vec{a}_3 \\cdot \\vec{e}_2) \\vec{e}_2', label: 'Uchinchi tayoqdan ikkita soyani ayirish' },
        { latex: '\\vec{e}_i = \\frac{\\vec{b}_i}{|\\vec{b}_i|}', label: 'Uzunligini 1 ga keltirish' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{b}_2 = \\vec{a}_2 - (\\vec{a}_2 \\cdot \\vec{e}_1) \\vec{e}_1',
        paramA: { key: 'f', label: 'a₁ va a₂ orasidagi burchak', unit: '°', min: 20, max: 160, step: 1, value: 50 },
        paramB: { key: 'q', label: 'a₃ ning qiyaligi', unit: '°', min: 10, max: 90, step: 1, value: 40 },
      },
    },
    {
      code: '17.5',
      slug: 'svd-yoyilmasi',
      order: 5,
      titleUz: 'SVD yoyilmasi: singulyar qiymatlar',
      titleEn: 'Singular Value Decomposition (SVD)',
      difficulty: 'QIYIN',
      summary: "Har qanday matritsa uch qadamga ajraladi: burish, o'qlar bo'ylab cho'zish, yana burish. Koptokda kuzating.",
      keywords: ['SVD', 'singulyar qiymat', 'matritsa yoyilmasi', 'siqish', 'shartlilik soni', 'singular value decomposition (svd)'],
      theory: `Murakkab almashtirish aslida uchta sodda qadamdan iborat: **bur, cho'z, yana bur**. Shar avval o'z o'qida buriladi — bu Vᵀ, ko'zga faqat naqshi siljiydi. Keyin u uch o'q bo'ylab σ₁, σ₂, σ₃ marta cho'ziladi — bu Σ. Oxirida tayyor ellipsoid kerakli tomonga buriladi — bu U.

Singulyar qiymatlar ellipsoid yarim o'qlarining uzunligi. Eng kattasi matritsa vektorni ko'pi bilan necha marta uzaytirishini, eng kichigi esa kamida necha marta qoldirishini aytadi.

Xos vektorlardan farqi shundaki, bunday yoyilma **har qanday** matritsada bor. σ₁/σ₃ nisbati katta bo'lsa, matritsa «kasal»: kichik o'lchash xatosi javobda juda kattalashadi.

### Hayotiy misol
Surat ham sonlar jadvali. Uning eng katta 50 ta singulyar qiymatini qoldirib, qolganini tashlasak, surat deyarli o'zgarmaydi, hajmi esa o'n barobar kichrayadi. Kino tavsiya qiluvchi xizmatlar ham tomoshabinlar jadvalini shu usulda siqib, kimga nima yoqishini topadi.`,
      formulas: [
        { latex: 'M = U \\Sigma V^T', label: 'Singulyar yoyilma' },
        { latex: '\\sigma_i = \\sqrt{\\lambda_i (M^T M)}', label: 'Singulyar qiymatlar' },
        { latex: '|\\det M| = \\sigma_1 \\sigma_2 \\sigma_3', label: 'Hajm koeffitsiyenti' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'M = U \\Sigma V^T',
        paramA: { key: 'a', label: 'Matritsa elementi a', unit: '', min: 0.3, max: 2.5, step: 0.05, value: 1.8 },
        paramB: { key: 'b', label: 'Matritsa elementi b', unit: '', min: -1.5, max: 1.5, step: 0.05, value: 0.8 },
      },
    },
    {
      code: '17.6',
      slug: 'kvadratik-formalar',
      order: 6,
      titleUz: "Kvadratik formalar va kanonik ko'rinish",
      titleEn: 'Quadratic Forms and Canonical Form',
      difficulty: 'QIYIN',
      summary: "To'rtta murvatni burang: ellipsoid yorilib giperboloidga aylanadi. Bosh o'qlarda aralash had yo'qoladi.",
      keywords: ['kvadratik forma', "bosh o'qlar", "kanonik ko'rinish", 'inersiya qonuni', 'giperboloid', 'quadratic forms and canonical form'],
      theory: `Kvadratik forma — faqat ikkinchi darajali hadlar yig'indisi. Q = 1 tenglama fazoda sirt beradi: ellipsoid, giperboloid yoki silindr. Aralash had 2h·xy bo'lsa, sirt koordinata o'qlariga nisbatan **qiyshaygan** turadi.

Uni to'g'rilash uchun sirtni emas, o'qlarni buramiz. Bosh o'qlar u, v, w da aralash had yo'qoladi va uchta λ koeffitsiyent qoladi — bular matritsaning xos qiymatlari.

Shakl faqat λ larning **ishorasiga** bog'liq. Uchalasi musbat — ellipsoid, bittasi manfiy — bir pallali giperboloid, ikkitasi manfiy — ikki pallali. O'qlarni qanday burmang, musbatlar soni o'zgarmaydi: bu inersiya qonuni.

### Hayotiy misol
Aylanayotgan jism ham bosh o'qlarga ega: shinani muvozanatlash — aylanish o'qini bosh o'qqa to'g'rilash. Geologlar tog' jinsidagi bosimni, shifokorlar esa MRT da miya tolalari yo'nalishini shunday ellipsoidlar bilan tasvirlaydi.`,
      formulas: [
        { latex: 'Q = a x^2 + b y^2 + c z^2 + 2 h x y', label: 'Kvadratik forma' },
        { latex: 'Q = \\lambda_1 u^2 + \\lambda_2 v^2 + \\lambda_3 w^2', label: "Kanonik ko'rinish" },
        { latex: '\\tan 2\\varphi = \\frac{2h}{a - b}', label: "Bosh o'qlarning burilishi" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'Q = a x^2 + b y^2 + c z^2 + 2 h x y',
        paramA: { key: 'a', label: 'x² oldidagi a', unit: '', min: -1, max: 1.5, step: 0.25, value: 1 },
        paramB: { key: 'b', label: 'y² oldidagi b', unit: '', min: -1, max: 1.5, step: 0.25, value: 0.5 },
      },
    },
    {
      code: '17.7',
      slug: 'urinma-tekislik',
      order: 7,
      titleUz: 'Xususiy hosilalar va urinma tekislik',
      titleEn: 'Partial Derivatives and the Tangent Plane',
      difficulty: 'QIYIN',
      summary: "Taxtani to'lqinli tepalikka qo'ying: u aynan urinma tekislik bo'lib yotadi. Qizil va yashil chiziqlar ikki xususiy hosila.",
      keywords: ['xususiy hosila', 'urinma tekislik', 'chiziqli yaqinlashish', 'normal', 'partial derivatives and the tangent plane'],
      theory: `Ikki o'zgaruvchili funksiyaning nishabi qaysi tomonga yurishga bog'liq. Eng qulayi — ikki asosiy yo'nalishni tekshirish: y ni qotirib faqat x bo'ylab yursak, **f_x** ni, x ni qotirib faqat y bo'ylab yursak, **f_y** ni topamiz.

Sahnada qizil chiziq — sirtning x bo'ylab kesimi, qizil sterjen esa unga urinma; yashillari y uchun. Ikkala sterjen bitta taxtada yotadi, bu taxta **urinma tekislik**. U nuqta atrofida sirtga juda yaqin: uzoqlashgan sari esa xato ortadi.

Ikkala hosila nol bo'lsa, taxta gorizontal yotadi. Bu tepalik cho'qqisi, chuqurlik tubi yoki egar bo'lishi mumkin.

### Hayotiy misol
Yer shar shaklida, lekin ko'chada u tekis ko'rinadi: biz urinma tekislikda yashaymiz, shuning uchun shahar xaritasini tekis qog'ozga chizsa bo'ladi. Kompyuter o'yinida yorug'lik ham har nuqtadagi urinma tekislikning qiyaligidan hisoblanadi.`,
      formulas: [
        { latex: 'f_x = \\frac{\\partial f}{\\partial x},\\; f_y = \\frac{\\partial f}{\\partial y}', label: 'Xususiy hosilalar' },
        { latex: 'z = f_0 + f_x (x - x_0) + f_y (y - y_0)', label: 'Urinma tekislik' },
        { latex: '\\vec{n} = (-f_x; -f_y; 1)', label: 'Normal vektor' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'f_x = \\frac{\\partial f}{\\partial x},\\; f_y = \\frac{\\partial f}{\\partial y}',
        paramA: { key: 'x', label: 'Nuqtaning x koordinatasi', unit: '', min: -2.4, max: 2.4, step: 0.1, value: 0.6 },
        paramB: { key: 'y', label: 'Nuqtaning y koordinatasi', unit: '', min: -2.4, max: 2.4, step: 0.1, value: 0.8 },
      },
    },
    {
      code: '17.8',
      slug: 'gradient-tik-yonalish',
      order: 8,
      titleUz: "Gradient: eng tik ko'tarilish yo'nalishi",
      titleEn: 'The Gradient: Steepest Ascent',
      difficulty: 'QIYIN',
      summary: "Tumanda qolgan alpinist faqat oyog'i ostidagi nishabni sezadi va gradient bo'ylab yuradi. Qaysi cho'qqiga chiqadi?",
      keywords: ['gradient', "eng tik ko'tarilish", 'gradientli tushish', 'lokal maksimum', 'the gradient: steepest ascent'],
      theory: `Tog' yonbag'rida turib qaysi tomonga yursangiz eng tez ko'tarilasiz? Shu yo'nalishni **gradient** ko'rsatadi. U ikki xususiy hosiladan tuzilgan vektor: yo'nalishi — eng tik ko'tarilish tomoni, uzunligi — o'sha tomondagi nishab.

Gradient doim qatlam chizig'iga tik turadi. Balandlik chizig'i bo'ylab yursangiz na ko'tarilasiz, na tushasiz; unga tik yursangiz eng tez o'zgarasiz.

Alpinist har qadamda gradientga ergashadi, gradient nol bo'lgan joyda to'xtaydi. Ammo bu eng baland cho'qqi bo'lmasligi mumkin: u boshlagan joyiga qarab **lokal** cho'qqida qolib ketadi.

### Hayotiy misol
Sun'iy intellekt aynan shunday o'qitiladi, faqat teskari tomonga: xatolik «tog'i»dan gradientga qarshi pastga tushiladi. Telefondagi tarjimon, yuzni tanish, ovozli yordamchi — hammasi milliardlab shunday qadamdan so'ng ishlay boshlaydi. Yomg'ir suvi ham gradientga qarshi yo'nalishda oqadi.`,
      formulas: [
        { latex: '\\nabla f = (\\frac{\\partial f}{\\partial x}; \\frac{\\partial f}{\\partial y})', label: 'Gradient vektori' },
        { latex: '|\\nabla f| = \\sqrt{f_x^2 + f_y^2}', label: 'Eng katta nishab' },
        { latex: '\\vec{x}_{n+1} = \\vec{x}_n + h \\nabla f(\\vec{x}_n)', label: "Ko'tarilish qadami" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\nabla f = (\\frac{\\partial f}{\\partial x}; \\frac{\\partial f}{\\partial y})',
        paramA: { key: 'x', label: "Boshlang'ich nuqta x", unit: '', min: -3, max: 3, step: 0.1, value: -2.6 },
        paramB: { key: 'y', label: "Boshlang'ich nuqta y", unit: '', min: -3, max: 3, step: 0.1, value: -0.9 },
      },
    },
    {
      code: '17.9',
      slug: 'yonalish-boyicha-hosila',
      order: 9,
      titleUz: "Yo'nalish bo'yicha hosila",
      titleEn: 'Directional Derivative',
      difficulty: 'QIYIN',
      summary: "Bir nuqtadan har tomonga yo'l bor: biri tik, biri tekis, biri pastga. Yo'nalishni aylantiring va nishabni o'lchang.",
      keywords: ["yo'nalish bo'yicha hosila", 'gradient', 'birlik vektor', 'nishab', 'serpantin', 'directional derivative'],
      theory: `Xususiy hosilalar faqat x va y bo'ylab nishabni beradi. Sayyoh esa istalgan tomonga yurishi mumkin. Birlik vektor u bo'ylab nishabni **yo'nalish bo'yicha hosila** aytadi: buning uchun gradientni u ga skalyar ko'paytirish kifoya.

Skalyar ko'paytmada cos α bor, shuning uchun hammasi gradient bilan burchakka bog'liq. α = 0 bo'lsa, ko'tarilish eng tik. α = 90° bo'lsa, hosila **nol**: yo'l qatlam chizig'i bo'ylab tekis ketadi. α = 180° da esa eng tez pastga tushasiz.

Ko'k oyna sirtni yurish yo'nalishida kesadi: oq chiziq — haqiqiy yo'l, sariq strelka — uning urinmasi. Hosila shu strelka tikligiga teng.

### Hayotiy misol
Tog' yo'llari shuning uchun ilon izi bo'lib qurilgan: mashina gradientga katta burchak ostida yuradi va nishab 8–10% dan oshmaydi. Temir yo'lda chegara yanada qattiq, shuning uchun poyezd tog'ni aylanib o'tadi yoki tunneldan yuradi.`,
      formulas: [
        { latex: 'D_{u} f = \\nabla f \\cdot \\vec{u}', label: "Yo'nalish bo'yicha hosila" },
        { latex: 'D_{u} f = |\\nabla f| \\cos \\alpha', label: 'Gradient bilan burchak orqali' },
        { latex: '\\max D_{u} f = |\\nabla f|', label: 'Eng katta qiymati' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'D_{u} f = \\nabla f \\cdot \\vec{u}',
        paramA: { key: 'f', label: "Yurish yo'nalishi φ", unit: '°', min: -180, max: 180, step: 1, value: 20 },
        paramB: { key: 'x', label: 'Sayyoh turgan joy x', unit: '', min: -3, max: 3, step: 0.1, value: 1.2 },
      },
    },
    {
      code: '17.10',
      slug: 'lagranj-kopaytuvchilari',
      order: 10,
      titleUz: "Shartli ekstremum: Lagranj ko'paytuvchilari",
      titleEn: 'Constrained Extrema: Lagrange Multipliers',
      difficulty: 'QIYIN',
      summary: 'Poyezd izdan chiqa olmaydi. Izning eng baland nuqtasida ikki gradient bitta chiziqqa tushadi — shu Lagranj sharti.',
      keywords: ['shartli ekstremum', "Lagranj ko'paytuvchisi", 'gradient', 'optimallashtirish', 'cheklov', 'constrained extrema: lagrange multipliers'],
      theory: `Hayotda «eng yaxshisi»ni ko'pincha **cheklov** ichida qidiramiz: eng katta uy, lekin puli yetgan; eng tez yo'l, lekin yoqilg'i tugamasin. Matematikada bu: f eng katta bo'lsin, faqat g = 0 iz ustida.

Poyezd iz bo'ylab ketayotganda yo'l qatlam chiziqlarini kesib o'tadi va balandlik o'zgaradi. Eng baland nuqtada u chiziqni kesmaydi, faqat unga **urinadi**. Urinish degani ikkala chiziqning tiklari — ∇f va ∇g — bitta chiziqda yotadi: ∇f = λ·∇g.

λ — Lagranj ko'paytuvchisi. U cheklovni ozgina bo'shatsak, natija qancha yaxshilanishini aytadi. Iqtisodchilar uni «soya narxi» deb ataydi.

### Hayotiy misol
Konserva bankasining shakli shunday topiladi: hajmi belgilangan, tunukasi eng kam. Elektr tizimi stansiyalar orasida yukni ham shu usulda taqsimlaydi: talab qondirilsin, yoqilg'i eng kam ketsin. Raketa uchish yo'li ham xuddi shunday hisoblanadi.`,
      formulas: [
        { latex: '\\nabla f = \\lambda \\nabla g', label: 'Lagranj sharti' },
        { latex: 'g(x; y) = x^2 + y^2 - R^2 = 0', label: 'Cheklov: aylana iz' },
        { latex: 'f_{\\max} = 2{,}4 + 0{,}15 R^2', label: 'Shu misoldagi eng katta qiymat' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\nabla f = \\lambda \\nabla g',
        paramA: { key: 'f', label: "Poyezdning izdagi o'rni φ", unit: '°', min: -180, max: 180, step: 1, value: 15 },
        paramB: { key: 'r', label: 'Iz radiusi R', unit: '', min: 1, max: 2.8, step: 0.1, value: 2.4 },
      },
    },
    {
      code: '17.11',
      slug: 'ikki-karrali-integral',
      order: 11,
      titleUz: "Ikki karrali integral: Riman yig'indilari",
      titleEn: 'Double Integrals: Riemann Sums',
      difficulty: 'QIYIN',
      summary: "Gumbaz ostini ustunlar bilan to'ldiring. Ustunlar ingichkalashgan sari yig'indi aniq hajmga yaqinlashadi.",
      keywords: ['ikki karrali integral', "Riman yig'indisi", 'hajm', 'limit', "bo'linish", 'double integrals: riemann sums'],
      theory: `Egri tom ostidagi hajmni qanday topamiz? Asosni kichik kvadratlarga bo'lamiz va har biriga **ustun** qo'yamiz. Ustun hajmini hisoblash oson: asos yuzi ko'paytirilgan balandlik. Hammasini qo'shsak, taxminiy hajm chiqadi — bu Riman yig'indisi.

Ustun balandligini har xil olish mumkin. Kvadratdagi eng past nuqta olinsa, yig'indi doim kam chiqadi, eng baland nuqta olinsa, doim ko'p. Haqiqiy hajm shu ikkisi **orasida**. O'rtadagi nuqta esa xatolarni o'zaro yo'qotib, eng yaxshi natijani beradi.

Kvadratlar maydalashgan sari pastki va yuqori yig'indi bir-biriga yaqinlashadi. Ular uchrashadigan son — ikki karrali **integral**.

### Hayotiy misol
Suv omboridagi suv shunday o'lchanadi: qayiq to'rning har bir katagida chuqurlikni o'lchaydi va ustunlar qo'shiladi. Karyerdan qazilgan tuproq, shaharga yoqqan yomg'ir va tomografdagi organ hajmi ham xuddi shu yo'l bilan topiladi.`,
      formulas: [
        { latex: '\\iint f \\, dA = \\lim_{n \\to \\infty} \\sum_{i} \\sum_{j} f(x_i; y_j) \\Delta A', label: "Integral — yig'indilar limiti" },
        { latex: '\\Delta A = \\frac{16}{n^2}', label: 'Bitta ustun asosining yuzi' },
        { latex: '\\iint (4 - \\frac{x^2 + y^2}{2}) \\, dA = \\frac{128}{3}', label: 'Aniq qiymat' },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\iint f \\, dA = \\lim_{n \\to \\infty} \\sum_{i} \\sum_{j} f(x_i; y_j) \\Delta A',
        paramA: { key: 'n', label: "Bo'linishlar soni n", unit: '', min: 2, max: 20, step: 1, value: 4 },
        paramB: { key: 'm', label: "Usul (1 — pastki, 2 — o'rta, 3 — yuqori)", unit: '', min: 1, max: 3, step: 1, value: 1 },
      },
    },
    {
      code: '17.12',
      slug: 'uch-karrali-integral',
      order: 12,
      titleUz: 'Uch karrali integral: silindrik va sferik koordinatalar',
      titleEn: 'Triple Integrals in Cylindrical and Spherical Coordinates',
      difficulty: 'QIYIN',
      summary: "Pishloq yoki tarvuzdan bo'lak kesing. Uch burchak va radius bo'lakning hajmi va massasini beradi.",
      keywords: ['uch karrali integral', 'silindrik koordinatalar', 'sferik koordinatalar', 'Yakobian', 'massa', 'triple integrals in cylindrical and spherical coordinates'],
      theory: `Dumaloq jismni kubchalarga bo'lish noqulay: chetlarida kubchalar chiqib qoladi. Yaxshisi jismning o'ziga mos koordinata olish: pishloq uchun **silindrik**, tarvuz uchun **sferik**. Shunda chegaralar oddiy sonlarga aylanadi.

Ammo kichik bo'lakning hajmi endi dr·dφ·dz emas. Markazdan uzoqroqdagi bo'lak kengroq, shuning uchun r ko'paytuvchi qo'shiladi, sharda esa r²·sin θ. Bu ko'paytuvchi **Yakobian** deyiladi. Sariq bo'lakcha shuni ko'rsatadi.

Massani topish uchun har bo'lak hajmini zichligiga ko'paytirib qo'shamiz. Bu yerda chetga qarab zichlik ortadi, shuning uchun massaning ko'pi po'stlog'iga yaqin joyda.

### Hayotiy misol
Yer ham shunday: yadro zich, qobiq yengil, uning massasi qatlamlar bo'yicha sferik integral bilan hisoblanadi. Yoqilg'i sisternasidagi benzin, dorining tarqalishi va sayyora atmosferasi ham shu usulda hisoblanadi.`,
      formulas: [
        { latex: 'V = \\iiint r \\, dr \\, d\\varphi \\, dz = \\frac{r^2 \\varphi h}{2}', label: "Silindr bo'lagi" },
        { latex: 'V = \\iiint r^2 \\sin\\theta \\, dr \\, d\\varphi \\, d\\theta = \\frac{r^3 \\varphi (1 - \\cos\\theta)}{3}', label: "Shar bo'lagi" },
        { latex: 'm = \\iiint \\rho \\, dV', label: 'Massa' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'V = \\iiint r \\, dr \\, d\\varphi \\, dz = \\frac{r^2 \\varphi h}{2}',
        paramA: { key: 'r', label: 'Radius r', unit: 'dm', min: 0.5, max: 2, step: 0.1, value: 1.7 },
        paramB: { key: 'f', label: 'Burchak φ', unit: '°', min: 30, max: 360, step: 5, value: 270 },
      },
    },
    {
      code: '17.13',
      slug: 'sirt-integrali-oqim',
      order: 13,
      titleUz: 'Sirt integrali va oqim',
      titleEn: 'Surface Integrals and Flux',
      difficulty: 'QIYIN',
      summary: "Baliqchi to'rini daryoga soling. To'r chuqur bo'lsa ham, undan o'tadigan suv o'sha-o'sha — faqat og'iz halqasi muhim.",
      keywords: ['sirt integrali', 'oqim', 'normal vektor', "skalyar ko'paytma", 'suv sarfi', 'surface integrals and flux'],
      theory: `Sirt integrali sirtdan sekundiga qancha narsa o'tganini hisoblaydi: suv, havo, yorug'lik yoki maydon chiziqlari. Sirtni mayda bo'laklarga bo'lamiz va har birida tezlikning faqat **sirtga tik** qismini olamiz, chunki sirt bo'ylab sirg'anib o'tgan suv ichkariga kirmaydi.

Tekis halqada hammasi bitta formulaga sig'adi: Φ = v·S·cos α. Halqa oqimga qarama-qarshi tursa, oqim eng katta. Yon tomoni bilan tursa — nol. Teskari aylantirsak, ishorasi manfiy bo'ladi.

Endi qizig'i: to'rni qancha chuqur qilmang, matosi ko'payadi, oqim esa **o'zgarmaydi**. Halqadan kirgan suv matoning qayeridandir baribir chiqadi.

### Hayotiy misol
Shuning uchun parrak va shamol turbinasining quvvati faqat u supurgan doira yuziga bog'liq. O'pkada havo oqimi, uyda isitish sarfi, quyosh panelining burchagi va daryodagi suv sarfi ham oqim integrali bilan hisoblanadi.`,
      formulas: [
        { latex: '\\Phi = \\iint \\vec{v} \\cdot \\vec{n} \\, dS', label: "Sirtdan o'tuvchi oqim" },
        { latex: '\\Phi = v S \\cos\\alpha', label: 'Tekis halqa uchun' },
        { latex: 'S = \\pi (R^2 + h^2)', label: "To'r matosining yuzi" },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\Phi = \\iint \\vec{v} \\cdot \\vec{n} \\, dS',
        paramA: { key: 'f', label: 'Halqa burchagi α', unit: '°', min: 0, max: 180, step: 5, value: 30 },
        paramB: { key: 'h', label: "To'r chuqurligi h", unit: 'm', min: 0, max: 1.2, step: 0.1, value: 0.5 },
      },
    },
    {
      code: '17.14',
      slug: 'vektor-maydon-oqim-chiziqlari',
      order: 14,
      titleUz: 'Vektor maydonlar va oqim chiziqlari',
      titleEn: 'Vector Fields and Streamlines',
      difficulty: 'QIYIN',
      summary: "Suvga barg tashlang: u strelkalar ko'rsatgan yo'ldan suzadi. Girdob, manba, egar va ustun yonidan oqishni solishtiring.",
      keywords: ['vektor maydon', "oqim chizig'i", 'girdob', 'manba', 'egar', 'silindrni aylanib oqish', 'vector fields and streamlines'],
      theory: `Vektor maydon har bir nuqtaga strelka qo'yadi: u yerda shamol yoki suv qayerga va qanchalik tez harakatlanadi. Ob-havo xaritasidagi shamol strelkalari aynan shu.

Barg shu strelkalarga ergashib suzsa, orqasida **oqim chizig'i** qoladi. Har nuqtada strelka chiziqqa urinadi. Oqim chiziqlari hech qachon kesishmaydi: bitta nuqtada suv ikki tomonga oqa olmaydi.

Sahnadagi to'rt maydon — deyarli hamma oqimlarning alifbosi. **Girdob**da chiziqlar yopiq aylana, **manba**da markazdan chiqqan nurlar, **egar**da biri keladi, ikkinchisi ketadi. To'rtinchisi ustunni aylanib o'tadi: ustun yon tomonida chiziqlar zichlashadi va tezlik **ikki** barobar ortadi.

### Hayotiy misol
Samolyot qanoti ham shunday ishlaydi: ustida oqim tez, bosim past. Ko'prik ustunlari yonida suv tezlashib, tubini o'yadi, shuning uchun muhandislar tosh tashlab mustahkamlaydi. Neft dog'i qayerga suzishini ham oqim chiziqlari bilan oldindan aytishadi.`,
      formulas: [
        { latex: '\\vec{F}(x; y) = (P(x; y); Q(x; y))', label: 'Har nuqtada bitta vektor' },
        { latex: '\\frac{d\\vec{r}}{dt} = \\vec{F}(\\vec{r})', label: "Oqim chizig'i tenglamasi" },
        { latex: 'v_{\\max} = 2 v_0', label: 'Silindr yonidagi eng katta tezlik' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\vec{F}(x; y) = (P(x; y); Q(x; y))',
        paramA: { key: 'x', label: "Bargning boshlang'ich x", unit: '', min: -2.5, max: 2.5, step: 0.05, value: 1.2 },
        paramB: { key: 'y', label: "Bargning boshlang'ich y", unit: '', min: -2.5, max: 2.5, step: 0.05, value: 0 },
      },
    },
    {
      code: '17.15',
      slug: 'divergensiya',
      order: 15,
      titleUz: 'Divergensiya: manba va yutilish',
      titleEn: 'Divergence: Sources and Sinks',
      difficulty: 'QIYIN',
      summary: "Oqimga jele kubini qo'ying. U shishadimi, qisiladimi yoki faqat shaklini o'zgartiradimi — divergensiya aytadi.",
      keywords: ['divergensiya', 'manba', 'yutilish', 'oqim', 'siqilmaydigan suyuqlik', 'divergence: sources and sinks'],
      theory: `Oqim ichida xayolan kichik kub ajrating. Unga kirayotgan modda bilan chiqayotgan modda tengmi? **Divergensiya** shu farqni hajm birligiga hisoblab beradi. Musbat bo'lsa, kub ichida manba bor: chiqayotgan ko'proq. Manfiy bo'lsa, yutilish bor.

Sahnada maydon uch yo'nalishda mustaqil cho'zadi: a, b va c. Divergensiya ularning oddiy yig'indisi. Kub har o'q bo'ylab alohida cho'ziladi yoki qisiladi, hajmi esa faqat **yig'indi**ga bog'liq.

Eng qiziq hol — yig'indi nol. Kub x bo'yicha cho'zilib, y bo'yicha qisiladi, hajmi esa o'zgarmaydi. Suv ayni shunday oqadi: uni siqib bo'lmaydi, shuning uchun suvda div v = 0. Jo'mrakdan tushayotgan suv tezlashgan sari shuning uchun ingichkalashadi.

### Hayotiy misol
Shamol yer yuzida bir joyga yig'ilsa, divergensiya manfiy bo'ladi, havo yuqoriga ko'tarilib bulut va yomg'ir beradi. Elektr zaryadlari esa maydonning manbalari: div E = ρ/ε₀.`,
      formulas: [
        { latex: '\\text{div} \\vec{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}', label: 'Divergensiya' },
        { latex: '\\text{div} \\vec{F} = \\lim_{V \\to 0} \\frac{1}{V} \\oint \\vec{F} \\cdot d\\vec{S}', label: 'Hajm birligidan chiqayotgan oqim' },
        { latex: 'V(t) = V_0 e^{t \\, \\text{div} F}', label: "Kub hajmining o'zgarishi" },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\text{div} \\vec{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}',
        paramA: { key: 'a', label: "x bo'yicha cho'zilish a", unit: '1/s', min: -1.5, max: 1.5, step: 0.1, value: 0.5 },
        paramB: { key: 'b', label: "y bo'yicha cho'zilish b", unit: '1/s', min: -1.5, max: 1.5, step: 0.1, value: 0.3 },
      },
    },
    {
      code: '17.16',
      slug: 'rotor',
      order: 16,
      titleUz: 'Rotor: uyurma va aylanish',
      titleEn: 'Curl: Vortex and Rotation',
      difficulty: 'QIYIN',
      summary: "Oqimga kichik parrakli g'ildirak tushiring. U aylansa, maydonning rotori bor.",
      keywords: ['rotor', 'uyurma', 'burchak tezlik', 'siljish oqimi', "parrakli g'ildirak", 'curl: vortex and rotation'],
      theory: `Rotor maydonning bir nuqtada qanchalik **aylantirishini** o'lchaydi. Uni his qilishning eng oson yo'li — suvga kichik parrakli g'ildirak tushirish. G'ildirak aylansa, rotor bor; tezligi rotorning yarmiga teng.

Rotor vektor: uning yo'nalishi — eng tez aylanadigan o'q. G'ildirak o'qini shu yo'nalishga tik qilsangiz, u to'xtab qoladi, garchi suv oqishda davom etsa ham.

Kutilmagan narsa: oqim **to'g'ri chiziqli** bo'lsa ham rotor bo'lishi mumkin. a = 0 qilib ko'ring. Suv faqat oldinga-orqaga oqadi, lekin o'ng tomonda tezroq, shuning uchun g'ildirak baribir aylanadi. Aksincha, a = −b da suv qiyshayib oqadi, ammo rotor nol.

### Hayotiy misol
Daryo qirg'og'ida sekin, o'rtasida tez oqadi — shuning uchun cho'p aylanib suzadi. Quyun va siklonni meteorologlar shamol rotoridan taniydi. Magnit maydon esa tok atrofida aylanadi: Maksvell tenglamasida rot B = μ₀j.`,
      formulas: [
        { latex: '\\text{rot} \\vec{F} = \\nabla \\times \\vec{F}', label: 'Rotor' },
        { latex: '(\\text{rot} \\vec{F})_z = \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = a + b', label: "z o'qi bo'yicha qismi" },
        { latex: '\\omega = \\frac{1}{2} \\text{rot} \\vec{F} \\cdot \\vec{n}', label: "G'ildirak burchak tezligi" },
      ],
      sim: {
        demoType: 'fluid',
        accent: ACCENT,
        formula: '\\text{rot} \\vec{F} = \\nabla \\times \\vec{F}',
        paramA: { key: 'a', label: 'Tepadagi oqim tezligi a', unit: '1/s', min: -1.5, max: 1.5, step: 0.1, value: 0.5 },
        paramB: { key: 'b', label: "O'ngdagi oqim tezligi b", unit: '1/s', min: -1.5, max: 1.5, step: 0.1, value: 0.8 },
      },
    },
    {
      code: '17.17',
      slug: 'grin-stoks-gauss',
      order: 17,
      titleUz: 'Grin, Stoks va Ostrogradskiy–Gauss teoremalari',
      titleEn: 'The Theorems of Green, Stokes and Gauss',
      difficulty: 'QIYIN',
      summary: "Qizil sharcha chegarani aylanib yig'indi to'playdi. Oxirida u ichkaridagi integralga aniq teng chiqadi.",
      keywords: ['Grin teoremasi', 'Stoks teoremasi', 'Gauss teoremasi', 'sirkulyatsiya', 'oqim', 'chegara', 'the theorems of green, stokes and gauss'],
      theory: `Uchala teorema bitta g'oyani aytadi: **ichkarida nima bo'layotganini chegaradan bilib olish mumkin**. Xuddi do'kondagi mollar o'zgarishini faqat eshikda sanab topgandek.

Grin: tekis soha ichidagi mayda uyurmalarni qo'shing. Qo'shni uyurmalar umumiy chegarada bir-biriga qarshi yuradi va yo'qoladi. Faqat **tashqi chekka** qoladi — bu chegara bo'ylab sirkulyatsiya.

Stoks: soha gumbaz bo'lib bukilsa ham natija o'sha. Gumbazni baland yoki past qiling: chegarasi bir xil bo'lsa, integral ham bir xil. Gauss: jism ichidagi manbalar yig'indisi uning sirtidan chiqayotgan oqimga teng.

### Hayotiy misol
Qog'oz xaritadagi ko'l yuzini planimetr degan asbob faqat qirg'og'ini aylanib chiqib o'lchaydi — bu Grin teoremasi. Elektr zaryadini unga tegmasdan, atrofidagi maydondan topish — Gauss teoremasi. Generatordagi kuchlanish esa Stoks teoremasi orqali chiqadi.`,
      formulas: [
        { latex: '\\oint (P dx + Q dy) = \\iint (\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}) dA', label: 'Grin teoremasi' },
        { latex: '\\oint \\vec{F} \\cdot d\\vec{l} = \\iint \\text{rot} \\vec{F} \\cdot d\\vec{S}', label: 'Stoks teoremasi' },
        { latex: '\\oint \\vec{F} \\cdot d\\vec{S} = \\iiint \\text{div} \\vec{F} \\, dV', label: 'Ostrogradskiy–Gauss teoremasi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: '\\oint (P dx + Q dy) = \\iint (\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}) dA',
        paramA: { key: 'n', label: 'Teorema (1 — Grin, 2 — Stoks, 3 — Gauss)', unit: '', min: 1, max: 3, step: 1, value: 1 },
        paramB: { key: 'r', label: 'Chegara radiusi r', unit: '', min: 0.5, max: 1.6, step: 0.1, value: 1.2 },
      },
    },
    {
      code: '17.18',
      slug: 'teylor-qatori',
      order: 18,
      titleUz: 'Teylor qatori: sirtga yaqinlashish',
      titleEn: 'Taylor Series: Approximating a Surface',
      difficulty: 'QIYIN',
      summary: "Shaffof sirtga oddiy ko'phad bilan yaqinlashing. Har yangi had yashil «to'g'ri» doirani kengaytiradi.",
      keywords: ['Teylor qatori', "ko'phad", 'hosila', 'yaqinlashish', 'xatolik', 'taylor series: approximating a surface'],
      theory: `Kalkulyator sin yoki eksponentani qanday hisoblaydi? U faqat qo'shish va ko'paytirishni biladi. Teylor qatori murakkab funksiyani oddiy **darajalar yig'indisiga** aylantiradi.

G'oya sodda: ko'phadni shunday tuzamizki, markazda uning qiymati, nishabi, egriligi va keyingi hamma hosilalari funksiyaniki bilan bir xil bo'lsin. Bitta had — tekis pol. Ikkita had — kosa. Har yangi had shaklni aniqlashtiradi.

Markaz yaqinida ko'phad deyarli aniq, uzoqlashgan sari esa birdan yuqoriga yoki pastga «uchib ketadi». Yashil doira xato 0,1 dan kichik joyni ko'rsatadi: hadlar ko'paysa, doira **kengayadi**. Bu ikki funksiyada u cheksiz o'sadi, 1/(1 + x²) da esa 1 da to'xtab qoladi.

### Hayotiy misol
Kalkulyator, telefon va o'yin mashinasi funksiyalarni ayni shunday qisqa ko'phadlar bilan hisoblaydi. Fizikada kichik burchak uchun sin x ≈ x deb olish — Teylor qatorining birinchi hadi xolos: mayatnik formulasi shundan chiqqan.`,
      formulas: [
        { latex: 'f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(0)}{k!} x^k', label: 'Teylor qatori' },
        { latex: 'e^{-r^2/2} = 1 - \\frac{r^2}{2} + \\frac{r^4}{8} - \\ldots', label: "Qo'ng'iroq sirti uchun" },
        { latex: '\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\ldots', label: 'Kosinus uchun' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(0)}{k!} x^k',
        paramA: { key: 'n', label: 'Hadlar soni n', unit: '', min: 1, max: 12, step: 1, value: 2 },
        paramB: { key: 'x', label: 'Tekshiriladigan nuqta x', unit: '', min: 0, max: 3, step: 0.1, value: 1 },
      },
    },
    {
      code: '17.19',
      slug: 'furye-spektr',
      order: 19,
      titleUz: 'Furye qatori va spektr',
      titleEn: 'Fourier Series and the Spectrum',
      difficulty: 'QIYIN',
      summary: "Toza sinuslarni qo'shib, to'rtburchak yoki arra shaklidagi tovushni yasang. Har qo'shilgan garmonikani eshitasiz.",
      keywords: ['Furye qatori', 'garmonika', 'spektr', 'tembr', 'sinus', 'Gibbs hodisasi', 'fourier series and the spectrum'],
      theory: `Har qanday takrorlanuvchi to'lqinni **toza sinuslar** yig'indisi qilib yozish mumkin. Eng sekin sinus — asosiy ton, qolganlari undan 2, 3, 4… marta tez: bular garmonikalar.

Orqadagi rangli iplar — alohida garmonikalar, oldidagi oq chiziq — ularning yig'indisi, yashil chiziq — maqsad. O'ngdagi ustunlar **spektr**: har garmonikaning amplitudasi. Tovushni spektr orqali bir qarashda tanish mumkin.

Uchburchak to'lqin bir nechta garmonikadayoq deyarli tayyor. To'rtburchakda esa keskin burchak bor, shuning uchun juda ko'p garmonika kerak. Burchak yonidagi kichik «shox» garmonika qo'shilsa ham yo'qolmaydi, faqat torayadi: taxminan 9% — bu Gibbs hodisasi.

### Hayotiy misol
Skripka va nay bir xil notada boshqacha eshitiladi, chunki garmonikalari boshqacha. MP3 va JPEG quloq va ko'z sezmaydigan garmonikalarni tashlab yuborib, hajmni o'n marta kamaytiradi. Yurak kardiogrammasi, zilzila va yulduz nuri ham spektri orqali o'rganiladi.`,
      formulas: [
        { latex: 'f(t) = \\sum_{k=1}^{\\infty} a_k \\sin(k \\omega t)', label: 'Furye qatori' },
        { latex: 'a_k = \\frac{4}{\\pi k},\\; k = 1, 3, 5, \\ldots', label: "To'rtburchak to'lqin amplitudalari" },
        { latex: 'a_k = \\frac{2}{\\pi} \\int_{0}^{\\pi} f(t) \\sin(k t) \\, dt', label: 'Amplitudani topish' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: 'f(t) = \\sum_{k=1}^{\\infty} a_k \\sin(k \\omega t)',
        paramA: { key: 'n', label: 'Garmonikalar soni n', unit: '', min: 1, max: 25, step: 1, value: 3 },
        paramB: { key: 'm', label: "To'lqin shakli", unit: '', min: 1, max: 3, step: 1, value: 1 },
      },
    },
    {
      code: '17.20',
      slug: 'riman-sferasi',
      order: 20,
      titleUz: 'Riman sferasi: cheksizlik ham nuqta',
      titleEn: 'The Riemann Sphere: Infinity Is a Point',
      difficulty: 'QIYIN',
      summary: "Qutbdagi chiroq har bir kompleks sonni shisha sharga tushiradi. Son qancha katta bo'lsa, shuncha shimolga yaqin.",
      keywords: ['Riman sferasi', 'kompleks son', 'stereografik proyeksiya', 'cheksizlik', 'inversiya', 'the riemann sphere: infinity is a point'],
      theory: `Kompleks sonlar cheksiz tekislikni egallaydi. Uni qo'lga sig'adigan sharga joylab bo'ladimi? Riman yo'lini topdi: shimoliy qutbga **chiroq** qo'yamiz. Chiroqdan tekislikdagi z songa ketgan nur sharni bitta nuqtada teshib o'tadi — bu nuqta sonning shardagi o'rni.

|z| = 1 bo'lgan sonlar ekvatorga tushadi, kichiklari janubiy yarim sharga, kattalari shimoliyga. Son o'sgan sari nuqta qutbga yaqinlashadi, lekin yetib bormaydi. Shuning uchun qutbning o'ziga **cheksizlik** nomi berildi: u ham endi oddiy nuqta.

Shunda 1/z amali juda sodda ko'rinadi: shar haqiqiy o'q atrofida **180° ga** aylanadi. Nol va cheksizlik o'rin almashadi. Binafsha nuqtani kuzating.

### Hayotiy misol
Kvant kompyuterdagi kubit holati aynan shunday shar nuqtasi bilan beriladi (Blox sferasi). Radio muhandisi antennani moslashda ishlatadigan Smit diagrammasi ham shu g'oyaga tayanadi. Dunyo xaritasining qutbiy ko'rinishi ham shunday chiziladi.`,
      formulas: [
        { latex: 'X = \\frac{2x}{1 + |z|^2},\\; Y = \\frac{2y}{1 + |z|^2}', label: 'Sferadagi gorizontal koordinatalar' },
        { latex: 'Z = \\frac{|z|^2 - 1}{|z|^2 + 1}', label: 'Sferadagi balandlik' },
        { latex: '\\frac{1}{0} = \\infty,\\; \\frac{1}{\\infty} = 0', label: "Sferada bu amallar ma'noga ega" },
      ],
      sim: {
        demoType: 'ray',
        accent: ACCENT,
        formula: 'X = \\frac{2x}{1 + |z|^2},\\; Y = \\frac{2y}{1 + |z|^2}',
        paramA: { key: 'x', label: 'Haqiqiy qism x', unit: '', min: -4, max: 4, step: 0.1, value: 1.5 },
        paramB: { key: 'y', label: 'Mavhum qism y', unit: '', min: -4, max: 4, step: 0.1, value: 1 },
      },
    },
    {
      code: '17.21',
      slug: 'konform-akslantirish',
      order: 21,
      titleUz: 'Konform akslantirishlar',
      titleEn: 'Conformal Maps',
      difficulty: 'QIYIN',
      summary: "Rezina to'rni kompleks funksiya bilan cho'zing. To'r bukiladi, lekin chiziqlar hamma joyda 90° da kesishadi.",
      keywords: ['konform akslantirish', 'kompleks hosila', 'Jukovskiy funksiyasi', 'qanot profili', 'burchak', 'conformal maps'],
      theory: `Kompleks funksiya tekislikning har bir nuqtasini boshqa joyga ko'chiradi. Butun to'r cho'ziladi va egiladi, ammo bitta ajoyib xossa saqlanadi: kichik joydagi **shakl buzilmaydi**. Kichik kvadrat kichik kvadratligicha qoladi, faqat kattalashadi va buriladi.

Kattalashtirish va burilishni hosila f′(z) beradi: uning moduli necha marta kattalashganini, argumenti necha gradusga burilganini aytadi. Hosila nol bo'lgan nuqtada bu qoida buziladi: z² da nol atrofidagi burchaklar ikki barobar ortadi.

To'rtinchi funksiya oddiy aylanadan **qanot profilini** yasaydi. N. Jukovskiy XX asr boshida shu yo'l bilan aylana atrofidagi ma'lum oqimdan qanot atrofidagi oqimni topgan va uning ko'tarish kuchini hisoblagan.

### Hayotiy misol
Merkator dunyo xaritasi ham konform: Grenlandiya juda katta ko'rinadi, lekin burchaklar to'g'ri, shuning uchun dengizchilar kompas bilan shu xaritadan foydalangan. Miya yuzasini tekis ekranga yoyishda ham konform akslantirish ishlatiladi.`,
      formulas: [
        { latex: "f'(z) = |f'(z)| (\\cos\\alpha + i \\sin\\alpha)", label: 'Hosila: kattalashtirish va burish' },
        { latex: 'w = z + \\frac{1}{z}', label: 'Jukovskiy funksiyasi' },
        { latex: "f'(z) \\ne 0 \\Rightarrow \\alpha' = \\alpha", label: 'Burchaklar saqlanadi' },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: "f'(z) = |f'(z)| (\\cos\\alpha + i \\sin\\alpha)",
        paramA: { key: 'n', label: 'Funksiya raqami', unit: '', min: 1, max: 4, step: 1, value: 1 },
        paramB: { key: 's', label: 'Akslantirish bosqichi s', unit: '', min: 0, max: 1, step: 0.05, value: 0.5 },
      },
    },
    {
      code: '17.22',
      slug: 'mandelbulb',
      order: 22,
      titleUz: "Mandelbulb va Jyulia to'plami",
      titleEn: 'The Mandelbulb and Julia Sets',
      difficulty: 'QIYIN',
      summary: "Bitta qisqa formula takrorlanib cheksiz mayda bezakli jism yasaydi. Darajani va takrorlashlar sonini o'zgartiring.",
      keywords: ["Mandelbrot to'plami", 'Mandelbulb', "Jyulia to'plami", 'fraktal', 'takrorlash', 'the mandelbulb and julia sets'],
      theory: `Qoida juda qisqa: sonni kvadratga oshir va c ni qo'sh, keyin yana, yana. Ba'zi c larda natija cheksizga qochadi, ba'zilarida doim chegarada qoladi. Qoladiganlari **Mandelbrot to'plamini** hosil qiladi — tekislikdagi eng mashhur fraktal.

Fazoda kompleks sonlar kabi qulay sonlar yo'q. 2009-yilda ixlosmandlar daraja o'rniga sferik koordinatalarni ishlatishdi: masofani n-darajaga oshirib, ikki burchakni n ga ko'paytirishdi. Shunda **Mandelbulb** paydo bo'ldi, eng mashhuri 8-darajali.

Birinchi takrorlashda oddiy shar ko'rinadi. Har yangi takrorlash sirtga mayda bo'rtmalar qo'shadi, hajm esa kamayadi. Jyulia to'plamida c hamma nuqta uchun bir xil.

### Hayotiy misol
Kinodagi g'aroyib sayyoralar va o'yinlardagi tog'lar fraktal formulalar bilan chiziladi. Tabiat ham takrorlashni yaxshi ko'radi: gulkaram, qirg'oq chizig'i, o'pka va qon tomirlari. Telefon antennasi fraktal shaklda buklansa, kichik joyda bir nechta to'lqinni tutadi.`,
      formulas: [
        { latex: 'z_{k+1} = z_k^2 + c', label: 'Tekislikdagi Mandelbrot qoidasi' },
        { latex: '(r; \\theta; \\varphi)^n = (r^n; n\\theta; n\\varphi)', label: 'Fazodagi daraja' },
        { latex: '|q_k| \\le 2', label: "Nuqta to'plamda qoladi" },
      ],
      sim: {
        demoType: 'field',
        accent: ACCENT,
        formula: 'z_{k+1} = z_k^2 + c',
        paramA: { key: 'n', label: 'Daraja n', unit: '', min: 2, max: 9, step: 1, value: 5 },
        paramB: { key: 'm', label: 'Takrorlashlar soni', unit: '', min: 1, max: 8, step: 1, value: 4 },
      },
    },
    {
      code: '17.23',
      slug: 'differensial-tenglama',
      order: 23,
      titleUz: "Yo'nalishlar maydoni va differensial tenglamalar",
      titleEn: 'Direction Fields and Differential Equations',
      difficulty: 'QIYIN',
      summary: "Ko'ldagi baliq qancha bo'ladi? Har nuqtadagi kichik strelka kelajakka yo'l ko'rsatadi. Ortiqcha ovlasangiz, ko'l bo'shab qoladi.",
      keywords: ['differensial tenglama', "yo'nalishlar maydoni", "logistik o'sish", 'muvozanat', 'Koshi masalasi', 'direction fields and differential equations'],
      theory: `Oddiy tenglama noma'lum sonni so'raydi, differensial tenglama esa noma'lum **funksiyani**. U funksiyaning o'zini emas, har bir holatda qanday tezlik bilan o'zgarishini aytadi.

Shu tezlikni har nuqtaga kichik strelka qilib qo'ysak, yo'nalishlar maydoni chiqadi. Yechim topish — strelkalarga ergashib yurish. Qaysi nuqtadan boshlashingizga qarab boshqa yo'l chiqadi, hammasi birga rangli sirtni hosil qiladi.

Hovuzda baliq oz bo'lsa, u tez ko'payadi; 4 tonnaga yaqinlashganda ozuqa yetishmay to'xtaydi. Yashil chiziq — **turg'un muvozanat**: hamma yo'llar unga intiladi. Ovlash kuchaysa, u pastga tushadi va bir kuni butunlay yo'qoladi — ko'l bo'shaydi.

### Hayotiy misol
Shimoliy Atlantikada treska aynan shunday yo'qolgan: 1992-yilda ov to'xtatilgan. Epidemiya tarqalishi, dorining qondan chiqishi, choyning sovishi va raketa uchishi ham differensial tenglama bilan yoziladi.`,
      formulas: [
        { latex: '\\frac{dy}{dt} = r y (1 - \\frac{y}{K}) - h', label: 'Logistik tenglama, ovlash bilan' },
        { latex: 'y(0) = y_0', label: "Boshlang'ich shart" },
        { latex: 'h_{\\max} = \\frac{r K}{4}', label: 'Eng katta xavfsiz ovlash' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\frac{dy}{dt} = r y (1 - \\frac{y}{K}) - h',
        paramA: { key: 'y', label: "Boshlang'ich baliq miqdori", unit: 't', min: 0.1, max: 5, step: 0.1, value: 0.5 },
        paramB: { key: 'r', label: "Ko'payish tezligi r", unit: '1/yil', min: 0.2, max: 2, step: 0.05, value: 0.8 },
      },
    },
    {
      code: '17.24',
      slug: 'lotka-volterra',
      order: 24,
      titleUz: "Lotka–Volterra: yirtqich va o'lja",
      titleEn: 'Lotka–Volterra: Predator and Prey',
      difficulty: 'QIYIN',
      summary: "Quyon ko'paysa, tulki ko'payadi; tulki ko'paysa, quyon kamayadi. Vaqt o'qi bo'ylab cho'zilgan prujina shuni ko'rsatadi.",
      keywords: ['Lotka–Volterra', 'yirtqich', "o'lja", 'fazo portreti', 'davriy yechim', 'ekologiya', 'lotka–volterra: predator and prey'],
      theory: `O'tloqda quyon va tulki yashaydi. Quyon o'zi ko'payadi, tulkiga duch kelganda kamayadi. Tulki quyonsiz ochdan o'ladi, quyon ko'p bo'lsa ko'payadi. Shu ikki gap ikki differensial tenglamaga aylanadi.

Yechim **davriy**: avval quyon ko'payadi, keyin tulki, so'ng quyon kamayadi, oxirida tulki ham. Tulkilar soni quyonlardan doim kechikadi. Vaqtni uchinchi o'q qilsak, prujina chiqadi, pastga tushgan soyasi esa yopiq halqa — **fazo portreti**.

Yashil o'q ustida (x = 1, y = a) hech narsa o'zgarmaydi. Undan qancha uzoqdan boshlasangiz, tebranish shuncha kuchli. Ko'payish tezligi a ni oshirsangiz, qizig'i, quyonning o'rtachasi emas, tulkilarniki ortadi.

### Hayotiy misol
Kanadada mo'yna savdosi daftarlari 90 yillik quyon va silovsin sonini saqlagan: ular taxminan har 10 yilda shunday tebrangan. Iqtisodda ish haqi va bandlik, kimyoda tebranma reaksiyalar ham shu tenglamalarga bo'ysunadi.`,
      formulas: [
        { latex: '\\frac{dx}{dt} = a x - x y', label: 'Quyonlar' },
        { latex: '\\frac{dy}{dt} = -y + x y', label: 'Tulkilar' },
        { latex: 'x - \\ln x + y - a \\ln y = \\text{const}', label: 'Saqlanuvchi kattalik' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\frac{dx}{dt} = a x - x y',
        paramA: { key: 'x', label: 'Quyonlar x (yuzlab)', unit: '', min: 0.2, max: 4, step: 0.1, value: 2.5 },
        paramB: { key: 'y', label: 'Tulkilar y (yuzlab)', unit: '', min: 0.2, max: 4, step: 0.1, value: 1.2 },
      },
    },
    {
      code: '17.25',
      slug: 'lorens-attraktori',
      order: 25,
      titleUz: 'Lorens attraktori va kapalak effekti',
      titleEn: 'The Lorenz Attractor and the Butterfly Effect',
      difficulty: 'QIYIN',
      summary: "Ikki kapalak deyarli bir nuqtadan uchadi. Bir necha soniyadan keyin ular butunlay boshqa joyda bo'ladi.",
      keywords: ['Lorens attraktori', 'xaos', 'kapalak effekti', 'ob-havo', 'sezgirlik', 'the lorenz attractor and the butterfly effect'],
      theory: `1961-yilda meteorolog Edvard Lorens ob-havo modelini kompyuterda qayta hisobladi va vaqtni tejash uchun 0,506127 o'rniga 0,506 kiritdi. Bir necha «oy»dan keyin ob-havo butunlay boshqacha chiqdi. U **xaosni** topgan edi.

Uch oddiy tenglama havoning isib aylanishini tasvirlaydi. Yo'l hech qachon o'zini takrorlamaydi va hech qachon chegaradan chiqmaydi, u kapalak qanotiga o'xshash shaklga o'raladi. Bu shakl — **attraktor**.

Har qadam aniq qoida bilan topiladi, tasodif yo'q. Lekin boshlang'ich farq har birlik vaqtda taxminan 2,5 baravar ortadi, shuning uchun uzoq kelajakni aytib bo'lmaydi. ρ kichik bo'lsa, xaos yo'qoladi: ikkala kapalak ham bitta nuqtaga qo'nadi.

### Hayotiy misol
Shu sababli ob-havo prognozi ikki haftadan nariga ishonchli emas. Meteorologlar bir modelni ozgina boshqacha boshlab 50 marta ishga tushiradi va natijalar qanchalik tarqalganiga qarab «yomg'ir ehtimoli 70%» deydi.`,
      formulas: [
        { latex: '\\frac{dx}{dt} = \\sigma (y - x)', label: 'Birinchi tenglama' },
        { latex: '\\frac{dy}{dt} = x (\\rho - z) - y,\\; \\frac{dz}{dt} = x y - \\frac{8}{3} z', label: 'Ikkinchi va uchinchi tenglama' },
        { latex: '\\delta(t) \\approx \\varepsilon e^{0{,}9 t}', label: "Farqning o'sishi (ρ = 28)" },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\frac{dx}{dt} = \\sigma (y - x)',
        paramA: { key: 'r', label: 'Parametr ρ', unit: '', min: 0, max: 40, step: 0.5, value: 28 },
        paramB: { key: 'e', label: "Boshlang'ich farq ε", unit: '', min: 0.01, max: 1, step: 0.01, value: 0.1 },
      },
    },
    {
      code: '17.26',
      slug: 'rossler-chua',
      order: 26,
      titleUz: 'Rössler va Chua attraktorlari',
      titleEn: 'The Rössler and Chua Attractors',
      difficulty: 'QIYIN',
      summary: "Parametrni oshiring: bitta halqa ikkiga, to'rtga bo'linadi va xaosga aylanadi. Ikkinchi tizim — haqiqiy elektr zanjir.",
      keywords: ['Rössler attraktori', 'Chua zanjiri', 'davr ikkilanishi', 'bifurkatsiya', 'xaos', 'the rössler and chua attractors'],
      theory: `Tartibdan xaosga qanday o'tiladi? Rössler tizimida buni qadamma-qadam ko'rish mumkin. c kichik bo'lsa, nuqta bitta **halqa** bo'ylab aylanadi. c ortsa, halqa ikkiga ajraladi: yo'l ikki aylanishdan keyin yopiladi. Keyin to'rt, sakkiz… va birdan xaos.

Bu davr ikkilanishi deyiladi. Mitchell Feygenbaum qiziq narsani topdi: ikkilanishlar orasidagi masofa har safar taxminan **4,669** marta qisqaradi. Bu son suv tomchisida ham, elektr zanjirda ham, hayvonlar sonida ham bir xil.

Xaotik yo'l cho'ziladi va buklanadi — xamir qorishga o'xshaydi. Yonma-yon turgan ikki nuqta tezda uzoqlashib ketadi.

### Hayotiy misol
Leon Chua 1983-yilda xaos faqat formulada emasligini isbotlash uchun bir nechta oddiy detaldan zanjir yig'di: uni har kim uyda yasashi mumkin. Bunday zanjirlar tasodifiy son olish va aloqani shifrlashda sinab ko'rilgan. Yurak ritmi buzilishi ham davr ikkilanishidan boshlanishi mumkin.`,
      formulas: [
        { latex: '\\frac{dz}{dt} = 0{,}2 + z (x - c)', label: "Rössler tizimidagi yagona ko'paytma" },
        { latex: '\\frac{dx}{dt} = \\alpha (y - x - g(x))', label: 'Chua zanjiri' },
        { latex: '\\frac{c_{n} - c_{n-1}}{c_{n+1} - c_{n}} \\to 4{,}669', label: 'Feygenbaum soni' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\frac{dz}{dt} = 0{,}2 + z (x - c)',
        paramA: { key: 'n', label: 'Tizim (1 — Rössler, 2 — Chua)', unit: '', min: 1, max: 2, step: 1, value: 1 },
        paramB: { key: 'c', label: 'Rössler parametri c', unit: '', min: 2, max: 10, step: 0.1, value: 5.7 },
      },
    },
    {
      code: '17.27',
      slug: 'issiqlik-tenglamasi',
      order: 27,
      titleUz: "Issiqlik o'tkazuvchanlik tenglamasi",
      titleEn: 'The Heat Equation',
      difficulty: 'QIYIN',
      summary: "Plastina o'rtasi qizdirildi. Dog' misda bir zumda tarqaladi, yog'ochda esa joyida qoladi. Termometrni suring.",
      keywords: ['issiqlik tenglamasi', 'diffuziya', 'Laplas operatori', 'temperatura', "issiqlik o'tkazuvchanlik", 'the heat equation'],
      theory: `Issiqlik tenglamasi bitta oddiy qoidani aytadi: nuqta atrofidagi **o'rtachadan** sovuqroq bo'lsa isiydi, issiqroq bo'lsa soviydi. Shuning uchun har qanday do'nglik pasayib, chuqurlik to'ladi, keskin chegara esa bir zumda silliqlanadi.

Dog' kengayib boradi, lekin sekinlashib: radiusi vaqtning **kvadrat ildiziga** proporsional. Ikki marta uzoqqa yetish uchun to'rt marta ko'p vaqt kerak. Jami issiqlik esa o'zgarmaydi: sirt ostidagi hajm doim bir xil.

Tezlikni α koeffitsiyenti belgilaydi. Misda u yog'ochnikidan 700 marta katta, shuning uchun qoshiq yog'och bo'lsa qo'l kuymaydi. Uzoqdagi nuqta avval isiydi, keyin soviydi — eng issiq payti keyinroq keladi.

### Hayotiy misol
Yer ham shunday: yozgi issiq bir necha metr chuqurga faqat qishda yetib boradi, shuning uchun yerto'la doim salqin. Aynan shu tenglama siyohning suvda tarqalishini, suratni xiralashtirishni va birjadagi opsion narxini ham tasvirlaydi.`,
      formulas: [
        { latex: '\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u', label: 'Issiqlik tenglamasi' },
        { latex: 'u = u_0 + \\frac{\\Delta T R_0^2}{R^2} e^{-r^2 / R^2}', label: "Dog'ning yechimi" },
        { latex: 'R^2 = R_0^2 + 4 \\alpha t', label: "Dog'ning kengayishi" },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u',
        paramA: { key: 'T', label: "Boshlang'ich temperatura", unit: '°C', min: 100, max: 600, step: 20, value: 400 },
        paramB: { key: 'm', label: "Material (1 — mis, 2 — temir, 3 — yog'och)", unit: '', min: 1, max: 3, step: 1, value: 2 },
      },
    },
    {
      code: '17.28',
      slug: 'tolqin-tenglamasi',
      order: 28,
      titleUz: "To'lqin tenglamasi: membrana va xona",
      titleEn: 'The Wave Equation: Membrane and Room',
      difficulty: 'QIYIN',
      summary: "Nog'oraga qum seping: qum tebranmaydigan chiziqlarga yig'iladi. Xonada esa havo qayerda jim turishini ko'ring.",
      keywords: ["to'lqin tenglamasi", 'membrana', "turg'un to'lqin", 'Xladni shakllari', 'xos tebranish', 'the wave equation: membrane and room'],
      theory: `To'lqin tenglamasi: nuqta atrofidagi o'rtachadan yuqorida bo'lsa, u pastga **tezlanadi**. Issiqlikdan farqi shundaki, u shunchaki tushmaydi, inersiya bilan o'tib ketadi va tebranadi.

Chetlari qotirilgan membranada faqat ma'lum shakllar uzoq yashaydi: tomonlarga butun sonda yarim to'lqin sig'ishi kerak. Har shaklning o'z chastotasi bor, m va n qancha katta bo'lsa, tovush shuncha baland. Harakatsiz qoladigan chiziqlar **tugun chiziqlari**: qum aynan ularga yig'iladi.

Uch o'lchovda ham xuddi shunday. Xonadagi havo bosimi turg'un to'lqin hosil qiladi: burchaklarda tovush kuchli, tugun tekisliklarda deyarli eshitilmaydi. Kvadrat shaklda (m; n) va (n; m) bir xil chastota beradi.

### Hayotiy misol
Skripka ustalari 200 yil davomida yog'och ustiga qum sepib, shaklga qarab uni yo'nib kelgan. Konsert zallari qiyshiq devorli qilinadi, toki bitta chastota kuchayib ketmasin. Mikroto'lqinli pechdagi sovuq joylar ham tugunlar, shuning uchun taom aylantiriladi.`,
      formulas: [
        { latex: '\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u', label: "To'lqin tenglamasi" },
        { latex: 'u = \\sin(m \\pi x) \\sin(n \\pi y) \\cos(\\omega t)', label: 'Membrananing xos tebranishi' },
        { latex: 'f_{mn} = f_0 \\sqrt{\\frac{m^2 + n^2}{2}}', label: 'Chastota' },
      ],
      sim: {
        demoType: 'wave',
        accent: ACCENT,
        formula: '\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u',
        paramA: { key: 'm', label: "x bo'yicha to'lqin soni m", unit: '', min: 1, max: 5, step: 1, value: 2 },
        paramB: { key: 'n', label: "y bo'yicha to'lqin soni n", unit: '', min: 1, max: 5, step: 1, value: 1 },
      },
    },
    {
      code: '17.29',
      slug: 'shredinger-orbitallari',
      order: 29,
      titleUz: 'Shryodinger tenglamasi va orbitallar',
      titleEn: 'The Schrödinger Equation and Orbitals',
      difficulty: 'QIYIN',
      summary: 'Uch butun son elektron bulutining shaklini belgilaydi: shar, gantel yoki yaproqli gul.',
      keywords: ['Shryodinger tenglamasi', 'orbital', 'ehtimollik buluti', 'kvant sonlari', 'sferik garmonikalar', 'the schrödinger equation and orbitals'],
      theory: `Atomdagi elektron sayyora kabi aylanmaydi. U **to'lqin**: Shryodinger tenglamasi nog'ora membranasidagi kabi turg'un shakllarni beradi, faqat uch o'lchovda. |ψ|² elektronni shu joyda topish ehtimoli: nuqta zich joyda ehtimol katta.

Matematik jihatdan yechim ikkiga ajraladi: markazdan uzoqlikka bog'liq qism va burchakka bog'liq qism. Ikkinchisi **sferik garmonikalar** — shar sirtidagi turg'un to'lqinlar. Uch butun son shaklni belgilaydi: n — kattaligi, l — turi (s, p, d, f), m — burilishi.

To'q sariq va ko'k ranglar ψ ning ishorasi. Ular orasida **tugun sirtlar** bor: u yerda elektron topilmaydi. Jami tugunlar n − 1 ta.

### Hayotiy misol
Butun kimyo shundan chiqadi: Mendeleyev jadvalining qatorlari, suv molekulasining egri shakli, olmosning qattiqligi. Sferik garmonikalar esa Yer tortishish maydonini, Quyosh tebranishini va kino uchun hajmiy tovushni yozishda ham ishlatiladi.`,
      formulas: [
        { latex: '-\\frac{\\hbar^2}{2m} \\nabla^2 \\psi + U \\psi = E \\psi', label: 'Shryodinger tenglamasi' },
        { latex: 'E_n = -\\frac{13{,}6}{n^2} \\; \\text{eV}', label: 'Vodorod energiyasi' },
        { latex: '\\psi = R_{nl}(r) \\cdot Y_{lm}(\\theta; \\varphi)', label: 'Radial va burchak qismi' },
      ],
      sim: {
        demoType: 'particles',
        accent: ACCENT,
        formula: '-\\frac{\\hbar^2}{2m} \\nabla^2 \\psi + U \\psi = E \\psi',
        paramA: { key: 'n', label: 'Bosh kvant soni n', unit: '', min: 1, max: 4, step: 1, value: 3 },
        paramB: { key: 'l', label: 'Orbital kvant soni l', unit: '', min: 0, max: 3, step: 1, value: 2 },
      },
    },
    {
      code: '17.30',
      slug: 'gamilton-fazo-portreti',
      order: 30,
      titleUz: 'Gamilton tizimlari va fazo portreti',
      titleEn: 'Hamiltonian Systems and Phase Portraits',
      difficulty: 'QIYIN',
      summary: 'Mayatnikning butun taqdiri energiya sirtidagi bitta chiziqda yozilgan. Sharcha doim bir xil balandlikda yuradi.',
      keywords: ['Gamilton funksiyasi', 'fazo portreti', 'separatrisa', 'mayatnik', 'energiya saqlanishi', 'hamiltonian systems and phase portraits'],
      theory: `Mayatnikning hozirgi holatini bilish uchun ikki son kifoya: burchak q va impuls p. Shu ikki sonni o'q qilsak, har bir holat bitta nuqta, harakat esa chiziq bo'ladi. Bunday rasm **fazo portreti** deyiladi.

Balandlik qilib energiya H ni olamiz. Ishqalanish yo'q, energiya saqlanadi, demak nuqta sirtda doim **bir xil balandlikda** yuradi — aynan qatlam chizig'i bo'ylab. Harakatni topish uchun tenglama yechish ham shart emas, xaritaga qarash kifoya.

Chuqurlikdagi yopiq halqalar — oddiy tebranish. Yuqoridagi ochiq chiziqlar — mayatnik to'xtamasdan aylanadi. Ularni oq chiziq, **separatrisa** ajratadi: unda mayatnik teskari turgan holatga cheksiz uzoq yaqinlashadi.

### Hayotiy misol
Gamilton tili butun fizikaga mos keladi: sayyoralar, tezlatkichdagi zarralar, kvant mexanikasi. NASA kosmik kemani separatrisaga o'xshash chegaralardan o'tkazib, deyarli yoqilg'isiz sayohat yo'llarini topgan.`,
      formulas: [
        { latex: 'H = \\frac{p^2}{2} - \\cos q', label: 'Mayatnik energiyasi' },
        { latex: '\\frac{dq}{dt} = \\frac{\\partial H}{\\partial p},\\; \\frac{dp}{dt} = -\\frac{\\partial H}{\\partial q}', label: 'Gamilton tenglamalari' },
        { latex: '\\frac{dH}{dt} = 0', label: 'Energiya saqlanadi' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'H = \\frac{p^2}{2} - \\cos q',
        paramA: { key: 'q', label: "Boshlang'ich burchak q", unit: '°', min: -180, max: 180, step: 5, value: 60 },
        paramB: { key: 'p', label: "Boshlang'ich impuls p", unit: '', min: -3, max: 3, step: 0.1, value: 0 },
      },
    },
  ],
};
