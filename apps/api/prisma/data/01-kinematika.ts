import type { SectionSeed } from './types';

const ACCENT = '#3B82F6';

export const kinematika: SectionSeed = {
  code: '1',
  slug: 'kinematika',
  order: 1,
  titleUz: 'Kinematika',
  titleEn: 'Kinematics',
  description:
    "Harakatni uni vujudga keltirgan sabablarsiz o'rganadigan bo'lim: pozitsiya, tezlik, tezlanish va traektoriya.",
  icon: 'move-right',
  color: ACCENT,
  topics: [
    {
      code: '1.1',
      slug: 'tekis-togri-chiziqli-harakat',
      order: 1,
      titleUz: "Tekis to'g'ri chiziqli harakat",
      titleEn: 'Uniform linear motion',
      difficulty: 'OSON',
      summary: "Tezligi o'zgarmas bo'lgan to'g'ri chiziqli harakat va s = vt bog'lanishi.",
      keywords: ['tekis harakat', 'tezlik', 'masofa', 'uniform motion', 'v const'],
      theory: `Tekis to'g'ri chiziqli harakat — jism to'g'ri chiziq bo'ylab harakatlanib, ixtiyoriy teng vaqt oraliqlarida teng masofalarni bosib o'tadigan eng sodda harakat turi. Bunda tezlik ham kattaligi, ham yo'nalishi bo'yicha o'zgarmaydi, ya'ni tezlanish nolga teng.

Bosib o'tilgan yo'l vaqtga to'g'ri proporsional: masofa vaqt ortishi bilan bir tekis ortadi. Shu sababli masofa-vaqt grafigi og'ma to'g'ri chiziq bo'ladi va uning burchak koeffitsiyenti aynan tezlikni beradi. Tezlik-vaqt grafigi esa gorizontal chiziq: qiymat vaqtga bog'liq emas.

Muhim nozik jihat — **yo'l** va **ko'chish** farqi. To'g'ri chiziq bo'ylab bir tomonga harakatda ular teng, lekin jism orqaga qaytsa, yo'l ortishda davom etadi, ko'chish esa kamayadi.

### Hayotiy misol
Kruiz-kontrol yoqilgan avtomobil tekis magistralda 90 km/soat tezlik bilan ketmoqda. 2 soatda u 180 km yo'l bosadi. Xuddi shunday, konveyer lentasi va eskalator ham amalda tekis harakatga misol bo'ladi.`,
      formulas: [
        { latex: 's = v \\cdot t', label: "Bosib o'tilgan masofa" },
        { latex: 'v = \\frac{s}{t}', label: 'Tezlik' },
        { latex: 'x = x_0 + v t', label: 'Koordinata tenglamasi' },
        { latex: 'a = 0', label: 'Tezlanish' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 's = v \\cdot t',
        paramA: { key: 'v', label: 'Tezlik v', unit: 'm/s', min: 0, max: 30, step: 0.5, value: 10 },
        paramB: { key: 't', label: 'Vaqt t', unit: 's', min: 0, max: 60, step: 1, value: 10 },
      },
    },
    {
      code: '1.2',
      slug: 'tekis-ozgaruvchan-harakat',
      order: 2,
      titleUz: "Tekis o'zgaruvchan harakat",
      titleEn: 'Uniformly accelerated motion',
      difficulty: 'OSON',
      summary: "Tezlanishi o'zgarmas harakat: v = v₀ + at va s = v₀t + at²/2.",
      keywords: ['tezlanish', 'tezlanuvchan harakat', 'sekinlanish', 'parabola', 'acceleration'],
      theory: `Tekis o'zgaruvchan harakatda tezlanish o'zgarmas bo'ladi, ya'ni tezlik har sekundda bir xil miqdorga ortadi yoki kamayadi. Tezlanish musbat bo'lsa harakat tezlanuvchan, tezlik yo'nalishiga qarama-qarshi bo'lsa sekinlanuvchan deyiladi.

Tezlik vaqtga chiziqli bog'langani uchun tezlik-vaqt grafigi og'ma to'g'ri chiziq bo'ladi. Bu chiziq ostidagi yuza esa bosib o'tilgan masofani beradi — shuning uchun masofa-vaqt grafigi parabola shaklida bo'ladi. Boshlang'ich tezlik nolga teng bo'lsa, masofa vaqt kvadratiga proporsional o'sadi: vaqt ikki barobar ortsa, masofa to'rt barobar ortadi.

Vaqt noma'lum bo'lgan masalalarda tezlik, tezlanish va masofani bog'lovchi uchinchi formuladan foydalanish qulay.

### Hayotiy misol
Svetoforda turgan avtomobilning joyidan qo'zg'alishi, tormozlash masofasini hisoblash va erkin tushish (a = g) — barchasi tekis o'zgaruvchan harakat modeliga mos keladi.`,
      formulas: [
        { latex: 'v = v_0 + a t', label: 'Tezlik' },
        { latex: 's = v_0 t + \\frac{a t^2}{2}', label: 'Masofa' },
        { latex: 'v^2 = v_0^2 + 2 a s', label: 'Vaqtsiz formula' },
        { latex: 's = \\frac{v_0 + v}{2} \\cdot t', label: "O'rtacha tezlik orqali" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 's = v_0 t + \\frac{a t^2}{2}',
        paramA: {
          key: 'v0',
          label: "Boshlang'ich tezlik v0",
          unit: 'm/s',
          min: 0,
          max: 30,
          step: 0.5,
          value: 5,
        },
        paramB: {
          key: 'a',
          label: 'Tezlanish a',
          unit: 'm/s²',
          min: -10,
          max: 10,
          step: 0.1,
          value: 2,
        },
      },
    },
    {
      code: '1.3',
      slug: 'burchak-tezligi',
      order: 3,
      titleUz: 'Burchak tezligi',
      titleEn: 'Angular velocity',
      difficulty: 'ORTA',
      summary: "Aylanma harakatda burchakning o'zgarish tezligi va uning chiziqli tezlik bilan bog'lanishi.",
      keywords: ['burchak tezligi', 'omega', 'aylanish', 'rad/s', 'RPM', 'angular velocity'],
      theory: `Burchak tezligi aylanayotgan jism radius-vektorining vaqt birligida burgan burchagini ko'rsatadi. U odatda radian/sekundda o'lchanadi. Bir to'liq aylanish 2π radianga teng, shuning uchun aylanish davri va chastota burchak tezligi bilan bevosita bog'liq.

Amalda tez-tez uchraydigan birlik — daqiqadagi aylanishlar soni (RPM). Uni rad/s ga o'tkazish uchun 2π ga ko'paytirib, 60 ga bo'lish kerak.

Qattiq jism aylanganda uning barcha nuqtalari bir xil burchak tezlikka ega bo'ladi, lekin chiziqli tezlik har xil: o'qdan qanchalik uzoq bo'lsa, nuqta shunchalik tez harakatlanadi. Chiziqli tezlik vektori har doim aylanaga urinma bo'ylab yo'nalgan.

### Hayotiy misol
Vinil plastinka chetidagi nuqta markazga yaqin nuqtaga qaraganda ancha tez harakatlanadi, garchi ikkalasi ham bir xil vaqtda bir marta aylanib chiqsa ham.`,
      formulas: [
        { latex: '\\omega = \\frac{\\Delta \\theta}{\\Delta t}', label: 'Burchak tezligi' },
        { latex: '\\theta = \\omega t', label: 'Burilgan burchak' },
        { latex: 'v = \\omega r', label: 'Chiziqli tezlik' },
        { latex: '\\omega = \\frac{2\\pi}{T} = 2\\pi f', label: 'Davr va chastota orqali' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'v = \\omega r',
        paramA: {
          key: 'omega',
          label: 'Burchak tezligi ω',
          unit: 'rad/s',
          min: 0,
          max: 12,
          step: 0.1,
          value: 2,
        },
        paramB: { key: 'r', label: 'Radius r', unit: 'm', min: 0.2, max: 5, step: 0.1, value: 2 },
      },
    },
    {
      code: '1.4',
      slug: 'burchak-tezlanishi',
      order: 4,
      titleUz: 'Burchak tezlanishi',
      titleEn: 'Angular acceleration',
      difficulty: 'ORTA',
      summary: "Burchak tezligining o'zgarish tezligi va tezlanuvchan aylanma harakat tenglamalari.",
      keywords: ['burchak tezlanishi', 'alfa', 'tangensial tezlanish', 'angular acceleration'],
      theory: `Burchak tezlanishi burchak tezligining vaqt bo'yicha o'zgarish tezligini bildiradi va rad/s² da o'lchanadi. Uning tenglamalari to'g'ri chiziqli harakat tenglamalari bilan to'liq o'xshash: masofa o'rnini burchak, tezlik o'rnini burchak tezligi, tezlanish o'rnini burchak tezlanishi egallaydi.

Aylanayotgan jismning istalgan nuqtasi ikki xil tezlanishga ega bo'ladi. Tangensial tezlanish aylanaga urinma bo'ylab yo'nalgan va tezlik modulini o'zgartiradi. Markazga intiluvchi (normal) tezlanish esa markaz tomon yo'nalgan va faqat tezlik yo'nalishini o'zgartiradi. Ularning geometrik yig'indisi to'liq tezlanishni beradi.

Burchak tezlanishi burchak tezligi bilan bir xil ishorada bo'lsa aylanish tezlashadi, qarama-qarshi bo'lsa sekinlashadi.

### Hayotiy misol
Ishga tushayotgan kir yuvish mashinasining barabani nolga teng tezlikdan asta-sekin to'liq aylanish tezligiga chiqadi — bu tekis o'zgaruvchan aylanma harakat.`,
      formulas: [
        { latex: '\\alpha = \\frac{\\Delta \\omega}{\\Delta t}', label: 'Burchak tezlanishi' },
        { latex: '\\omega = \\omega_0 + \\alpha t', label: 'Burchak tezligi' },
        {
          latex: '\\theta = \\omega_0 t + \\frac{\\alpha t^2}{2}',
          label: 'Burilgan burchak',
        },
        { latex: 'a_t = \\alpha r', label: 'Tangensial tezlanish' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: '\\omega = \\omega_0 + \\alpha t',
        paramA: {
          key: 'omega0',
          label: "Boshlang'ich ω0",
          unit: 'rad/s',
          min: 0,
          max: 10,
          step: 0.1,
          value: 1,
        },
        paramB: {
          key: 'alpha',
          label: 'Burchak tezlanishi α',
          unit: 'rad/s²',
          min: -3,
          max: 3,
          step: 0.05,
          value: 0.5,
        },
      },
    },
    {
      code: '1.5',
      slug: 'proyektil-harakati',
      order: 5,
      titleUz: 'Proyektil harakati',
      titleEn: 'Projectile motion',
      difficulty: 'ORTA',
      summary:
        "Burchak ostida otilgan jismning parabolik traektoriyasi, maksimal balandlik va uchish masofasi.",
      keywords: ['proyektil', 'parabola', 'otish burchagi', 'traektoriya', 'projectile'],
      theory: `Burchak ostida otilgan jism harakati ikkita mustaqil harakatga ajratiladi. Gorizontal yo'nalishda havo qarshiligi hisobga olinmasa hech qanday kuch ta'sir qilmaydi, shuning uchun bu yo'nalishda harakat tekis. Vertikal yo'nalishda esa faqat og'irlik kuchi ta'sir qiladi va harakat erkin tushish tezlanishi bilan tekis o'zgaruvchan bo'ladi.

Shu ikki harakatning qo'shilishi paraboladan iborat traektoriyani beradi. Eng yuqori nuqtada vertikal tezlik nolga aylanadi, gorizontal tezlik esa o'zgarmay qoladi — shuning uchun bu nuqtada tezlik nolga teng bo'lmaydi.

Uchish masofasi otish burchagiga bog'liq va bir xil boshlang'ich tezlikda 45 gradusda maksimal qiymatga erishadi. Qiziq jihati: 30 va 60 gradus kabi bir-birini 90 gradusgacha to'ldiruvchi burchaklar bir xil masofa beradi.

### Hayotiy misol
Basketbol to'pining savatga uchishi, favvora suvining yoyi va to'p snaryadining traektoriyasi — barchasi shu model bilan tavsiflanadi.`,
      formulas: [
        { latex: 'x = v_0 \\cos\\theta \\cdot t', label: 'Gorizontal koordinata' },
        {
          latex: 'y = v_0 \\sin\\theta \\cdot t - \\frac{g t^2}{2}',
          label: 'Vertikal koordinata',
        },
        { latex: 'H = \\frac{(v_0 \\sin\\theta)^2}{2g}', label: 'Maksimal balandlik' },
        { latex: 'R = \\frac{v_0^2 \\sin 2\\theta}{g}', label: 'Uchish masofasi' },
        { latex: 't = \\frac{2 v_0 \\sin\\theta}{g}', label: 'Uchish vaqti' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'R = \\frac{v_0^2 \\sin 2\\theta}{g}',
        paramA: {
          key: 'v0',
          label: "Boshlang'ich tezlik v0",
          unit: 'm/s',
          min: 1,
          max: 60,
          step: 1,
          value: 20,
        },
        paramB: {
          key: 'theta',
          label: 'Otish burchagi θ',
          unit: '°',
          min: 0,
          max: 90,
          step: 1,
          value: 45,
        },
      },
    },
    {
      code: '1.6',
      slug: 'nisbiy-harakat',
      order: 6,
      titleUz: 'Nisbiy harakat',
      titleEn: 'Relative motion',
      difficulty: 'ORTA',
      summary: "Turli sanoq sistemalarida tezlikning o'zgarishi va nisbiy tezlik vektori.",
      keywords: ['nisbiy tezlik', 'sanoq sistemasi', 'relative motion', 'vektor ayirmasi'],
      theory: `Harakat har doim biror sanoq sistemasiga nisbatan qaraladi. Bir sanoq sistemasida tinch turgan jism boshqasida harakatlanayotgan bo'lishi mumkin — mutlaq harakat degan tushuncha yo'q.

Ikki jismning bir-biriga nisbatan tezligini topish uchun ularning tezlik vektorlari ayiriladi. Jismlar bir yo'nalishda harakatlansa, nisbiy tezlik modullari ayirmasiga teng bo'ladi va ular bir-biridan sekin uzoqlashadi. Qarama-qarshi yo'nalishda harakatlansa, nisbiy tezlik modullari yig'indisiga teng bo'ladi.

Yo'nalishlar burchak hosil qilsa, vektorlarni komponentlarga ajratib ayirish kerak. Daryodan suzib o'tish masalalari aynan shunday yechiladi: qayiqning suvga nisbatan tezligiga oqim tezligi vektor sifatida qo'shiladi.

### Hayotiy misol
Yonma-yon bir xil tezlikda ketayotgan ikki poyezd yo'lovchilariga bir-biri qimirlamayotgandek tuyuladi, chunki ularning nisbiy tezligi nolga teng.`,
      formulas: [
        { latex: '\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B', label: 'Nisbiy tezlik' },
        { latex: '\\vec{v}_A = \\vec{v}_{AB} + \\vec{v}_B', label: 'Tezliklarni qo\u2018shish' },
        { latex: 'v_{AB} = v_A + v_B', label: "Qarama-qarshi harakat" },
        { latex: 'v_{AB} = |v_A - v_B|', label: "Bir yo'nalishdagi harakat" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B',
        paramA: {
          key: 'vA',
          label: 'A jism tezligi',
          unit: 'm/s',
          min: -30,
          max: 30,
          step: 1,
          value: 20,
        },
        paramB: {
          key: 'vB',
          label: 'B jism tezligi',
          unit: 'm/s',
          min: -30,
          max: 30,
          step: 1,
          value: -10,
        },
      },
    },
    {
      code: '1.7',
      slug: 'tezlik-vektori',
      order: 7,
      titleUz: 'Tezlik vektori',
      titleEn: 'Velocity vector',
      difficulty: 'OSON',
      summary: "Tezlikning komponentlari, moduli va yo'nalish burchagi.",
      keywords: ['tezlik vektori', 'komponentlar', 'modul', 'velocity vector', 'proyeksiya'],
      theory: `Tezlik — vektor kattalik, ya'ni uni to'liq tavsiflash uchun son qiymatidan tashqari yo'nalishni ham ko'rsatish kerak. Tekislikdagi harakatda tezlik vektori ikkita o'zaro perpendikulyar komponentga ajratiladi.

Vektor moduli Pifagor teoremasi orqali topiladi, yo'nalish burchagi esa komponentlar nisbatining arktangensi bilan aniqlanadi. Aksincha, modul va burchak berilgan bo'lsa, komponentlarni kosinus va sinus orqali hisoblash mumkin.

Muhim xususiyat: tezlik vektori har doim traektoriyaga urinma bo'ylab yo'naladi. Aynan shuning uchun aylanma harakatda tezlik moduli o'zgarmasa ham, tezlik vektori doimo o'zgarib turadi — bu esa tezlanish mavjudligini anglatadi.

Vektorlarni qo'shishda ularning komponentlari alohida-alohida qo'shiladi.

### Hayotiy misol
Silliq burilishda ketayotgan avtomobilning spidometri o'zgarmas qiymat ko'rsatadi, lekin tezlik vektori har lahzada yangi yo'nalishga ega bo'ladi.`,
      formulas: [
        { latex: '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}', label: 'Tezlik moduli' },
        { latex: '\\theta = \\arctan\\frac{v_y}{v_x}', label: "Yo'nalish burchagi" },
        { latex: 'v_x = v \\cos\\theta', label: 'Gorizontal komponent' },
        { latex: 'v_y = v \\sin\\theta', label: 'Vertikal komponent' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}',
        paramA: {
          key: 'vx',
          label: 'vx komponent',
          unit: 'm/s',
          min: -20,
          max: 20,
          step: 0.5,
          value: 8,
        },
        paramB: {
          key: 'vy',
          label: 'vy komponent',
          unit: 'm/s',
          min: -20,
          max: 20,
          step: 0.5,
          value: 6,
        },
      },
    },
    {
      code: '1.8',
      slug: 'tezlanish-vektori',
      order: 8,
      titleUz: 'Tezlanish vektori',
      titleEn: 'Acceleration vector',
      difficulty: 'QIYIN',
      summary: "Tezlanishning normal va tangensial tashkil etuvchilari, egri chiziqli harakat.",
      keywords: ['tezlanish vektori', 'normal tezlanish', 'tangensial', 'egrilik radiusi'],
      theory: `Tezlanish tezlik vektorining o'zgarish tezligini bildiradi. Tezlik vektori ikki yo'l bilan o'zgarishi mumkin: moduli o'zgarishi yoki yo'nalishi o'zgarishi. Shunga mos ravishda tezlanish ikkita tashkil etuvchiga ajratiladi.

Tangensial tezlanish traektoriyaga urinma bo'ylab yo'nalgan va tezlik modulining o'zgarishiga javob beradi. Normal (markazga intiluvchi) tezlanish traektoriya egriligining markaziga qarab yo'nalgan va faqat yo'nalishni o'zgartiradi. To'liq tezlanish ularning vektor yig'indisiga teng.

To'g'ri chiziqli harakatda normal tashkil etuvchi nolga teng, tekis aylanma harakatda esa aksincha — tangensial tashkil etuvchi nolga teng bo'ladi va faqat markazga intiluvchi tezlanish qoladi.

### Hayotiy misol
Poyga avtomobili burilishga kirganda gazni bossa, u bir vaqtning o'zida ham tezlashadi, ham burilib boradi — ikkala tashkil etuvchi ham nolga teng emas.`,
      formulas: [
        { latex: '\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t}', label: "O'rtacha tezlanish" },
        { latex: 'a_n = \\frac{v^2}{r}', label: 'Normal tezlanish' },
        { latex: 'a_t = \\frac{dv}{dt}', label: 'Tangensial tezlanish' },
        { latex: 'a = \\sqrt{a_n^2 + a_t^2}', label: "To'liq tezlanish" },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'a_n = \\frac{v^2}{r}',
        paramA: { key: 'v', label: 'Tezlik v', unit: 'm/s', min: 1, max: 40, step: 1, value: 15 },
        paramB: {
          key: 'r',
          label: 'Egrilik radiusi r',
          unit: 'm',
          min: 2,
          max: 100,
          step: 1,
          value: 25,
        },
      },
    },
    {
      code: '1.9',
      slug: 'erkin-tushish',
      order: 9,
      titleUz: 'Erkin tushish',
      titleEn: 'Free fall',
      difficulty: 'OSON',
      summary: "Faqat og'irlik kuchi ta'sirida tushish: tezlik va yo'l massaga bog'liq emas.",
      keywords: ['erkin tushish', "og'irlik kuchi tezlanishi", 'Galiley', 'vakuum', 'free fall'],
      theory: `Erkin tushish — jismning faqat og'irlik kuchi ta'siridagi harakati. Havo qarshiligi bo'lmasa, barcha jismlar bir joyda bir xil tezlanish bilan tushadi: og'ir temir shar ham, yengil pat ham yerga bir vaqtda yetadi.

Sababi oddiy. Massasi katta jismni Yer kuchliroq tortadi, lekin uni tezlatish ham shuncha marta qiyinroq. Bu ikki ta'sir bir-birini aniq qoplaydi va massa formuladan qisqarib ketadi.

Tinch holatdan tushgan jism teng vaqt oraliqlarida 1 : 3 : 5 : 7 nisbatdagi masofalarni bosadi. Tushish vaqti balandlikning kvadrat ildiziga proporsional: balandlik to'rt marta ortsa, vaqt faqat ikki marta ortadi.

Erkin tushish tezlanishi sayyoraga bog'liq: Yerda 9,8, Oyda 1,6, Yupiterda taxminan 25 m/s².

### Hayotiy misol
1971-yilda Oyda astronavt Devid Skott bolg'a va patni bir vaqtda qo'yib yubordi. Havo yo'q joyda ikkisi ham Oy sirtiga bir paytda tushdi.`,
      formulas: [
        { latex: 'h = \\frac{g t^2}{2}', label: "Bosib o'tilgan balandlik" },
        { latex: 't = \\sqrt{\\frac{2h}{g}}', label: 'Tushish vaqti' },
        { latex: 'v = \\sqrt{2gh}', label: 'Yerga urilish tezligi' },
        { latex: 'v = g t', label: 'Oniy tezlik' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'h = \\frac{g t^2}{2}',
        paramA: { key: 'h', label: 'Balandlik h', unit: 'm', min: 1, max: 100, step: 1, value: 45 },
        paramB: { key: 'g', label: 'Erkin tushish tezlanishi g', unit: 'm/s²', min: 1.6, max: 25, step: 0.1, value: 9.8 },
      },
    },
    {
      code: '1.10',
      slug: 'yuqoriga-tik-otilgan-jism',
      order: 10,
      titleUz: 'Yuqoriga tik otilgan jism',
      titleEn: 'Vertical throw',
      difficulty: 'OSON',
      summary: "Jism yuqoriga sekinlanib ko'tariladi, to'xtaydi va tezlanib qaytib tushadi.",
      keywords: ['tik otish', 'maksimal balandlik', "ko'tarilish vaqti", 'simmetriya', 'vertical motion'],
      theory: `Yuqoriga tik otilgan jismga uchish davomida faqat og'irlik kuchi ta'sir qiladi. Shuning uchun uning tezlanishi ko'tarilishda ham, eng yuqori nuqtada ham, tushishda ham bir xil: pastga yo'nalgan g.

Ko'tarilishda tezlik har sekundda 9,8 m/s ga kamayadi va eng yuqori nuqtada nolga teng bo'ladi. Shu nuqtada tezlik nol, ammo **tezlanish nol emas** — aks holda jism havoda osilib qolardi.

Harakat simmetrik. Otilgan sathga qaytganda tezlik moduli boshlang'ich tezlikka teng, ko'tarilish va shu sathgacha tushish vaqtlari ham teng. Maksimal balandlik boshlang'ich tezlikning kvadratiga proporsional: ikki marta tez otilgan jism to'rt marta balandroqqa chiqadi.

### Hayotiy misol
Koptokni 10 m/s tezlik bilan tepaga otsangiz, u qo'lingizdan taxminan 5 metr yuqoriga ko'tariladi va 2 sekunddan keyin qaytib keladi. Favvora suvi ham xuddi shu qonun bilan ko'tarilib tushadi.`,
      formulas: [
        { latex: 'v = v_0 - g t', label: 'Oniy tezlik' },
        { latex: 'y = h_0 + v_0 t - \\frac{g t^2}{2}', label: 'Balandlik' },
        { latex: 'H = h_0 + \\frac{v_0^2}{2g}', label: 'Maksimal balandlik' },
        { latex: 't_k = \\frac{v_0}{g}', label: "Ko'tarilish vaqti" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'H = h_0 + \\frac{v_0^2}{2g}',
        paramA: { key: 'v0', label: "Boshlang'ich tezlik v0", unit: 'm/s', min: 1, max: 40, step: 0.5, value: 15 },
        paramB: { key: 'h0', label: 'Otish balandligi h0', unit: 'm', min: 0, max: 20, step: 0.5, value: 2 },
      },
    },
    {
      code: '1.11',
      slug: 'aylana-boylab-tekis-harakat',
      order: 11,
      titleUz: "Aylana bo'ylab tekis harakat",
      titleEn: 'Uniform circular motion',
      difficulty: 'OSON',
      summary:
        "Tezlik moduli o'zgarmaydi, yo'nalishi esa uzluksiz o'zgaradi: davr, chastota va chiziqli tezlik.",
      keywords: ['aylanish davri', 'chastota', 'chiziqli tezlik', 'charxpalak', 'circular motion'],
      theory: `Aylana bo'ylab tekis harakatda jism teng vaqtlarda teng yoylarni bosadi. Uning tezligi kattaligi bo'yicha o'zgarmaydi, lekin yo'nalishi har lahzada burilib turadi: tezlik vektori doim aylanaga urinma bo'ladi.

To'liq bir aylanishga ketgan vaqt **davr**, bir sekunddagi aylanishlar soni **chastota** deyiladi. Ular bir-biriga teskari kattaliklar.

Tezlik yo'nalishi o'zgargani uchun harakat tezlanishga ega. Bu tezlanish markazga yo'nalgan bo'lib, normal yoki markazga intilma tezlanish deb ataladi. Demak, «tekis» so'zi bu yerda tezlanish yo'qligini anglatmaydi.

Bir jismning markazdan uzoqroq nuqtalari bir xil davrda uzunroq yo'l bosadi, ya'ni ularning chiziqli tezligi katta, burchak tezligi esa bir xil bo'ladi.

### Hayotiy misol
Charxpalakdagi barcha kabinalar bir xil davr bilan aylanadi. Radiusi 20 m, davri 60 s bo'lgan charxpalakda kabina taxminan 2 m/s tezlik bilan, ya'ni tez yurgan odamdek harakatlanadi.`,
      formulas: [
        { latex: 'v = \\frac{2\\pi r}{T}', label: 'Chiziqli tezlik' },
        { latex: '\\nu = \\frac{1}{T}', label: 'Aylanish chastotasi' },
        { latex: '\\omega = \\frac{2\\pi}{T}', label: 'Burchak tezlik' },
        { latex: 'a_n = \\frac{v^2}{r} = \\frac{4\\pi^2 r}{T^2}', label: 'Normal tezlanish' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'v = \\frac{2\\pi r}{T}',
        paramA: { key: 'r', label: 'Radius r', unit: 'm', min: 1, max: 60, step: 1, value: 20 },
        paramB: { key: 'T', label: 'Aylanish davri T', unit: 's', min: 2, max: 120, step: 1, value: 20 },
      },
    },
    {
      code: '1.12',
      slug: 'harakat-grafiklari',
      order: 12,
      titleUz: 'Harakat grafiklari',
      titleEn: 'Motion graphs',
      difficulty: 'ORTA',
      summary:
        "Koordinata, tezlik va tezlanishning vaqtga bog'lanishi: bitta harakatning uchta grafigi.",
      keywords: ['grafik', 'koordinata', 'qiyalik', 'grafik ostidagi yuza', 'motion graph'],
      theory: `Bitta harakatni uchta grafik bilan tasvirlash mumkin: koordinata x(t), tezlik v(t) va tezlanish a(t). Ular mustaqil emas — har biri keyingisini aniqlaydi.

Koordinata grafigining **qiyaligi** tezlikni beradi: grafik tik ko'tarilsa, jism tez harakatlanadi, gorizontal bo'lsa, tinch turadi. Tezlik grafigining qiyaligi esa tezlanishga teng.

Teskari yo'nalishda **yuza** ishlaydi. Tezlik grafigi ostidagi yuza ko'chishga, tezlanish grafigi ostidagi yuza tezlik o'zgarishiga teng. Vaqt o'qidan pastdagi yuza manfiy hisoblanadi.

O'zgarmas tezlanishda a(t) gorizontal chiziq, v(t) og'ma to'g'ri chiziq, x(t) esa parabola bo'ladi. Parabolaning uchi jism to'xtab, orqaga qaytgan paytga to'g'ri keladi: aynan shu paytda v(t) grafigi nolni kesib o'tadi.

### Hayotiy misol
Avtomobil taxografi tezlik grafigini yozib boradi. Grafik ostidagi yuzadan bosib o'tilgan yo'l, keskin tushgan joylaridan esa qattiq tormozlash bilinadi.`,
      formulas: [
        { latex: 'x = v_0 t + \\frac{a t^2}{2}', label: 'Koordinata grafigi — parabola' },
        { latex: 'v = v_0 + a t', label: "Tezlik grafigi — to'g'ri chiziq" },
        { latex: 'v = \\frac{\\Delta x}{\\Delta t}', label: 'x(t) grafigining qiyaligi' },
        { latex: 't_0 = -\\frac{v_0}{a}', label: "To'xtash payti" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'x = v_0 t + \\frac{a t^2}{2}',
        paramA: { key: 'v0', label: "Boshlang'ich tezlik v0", unit: 'm/s', min: -10, max: 10, step: 0.5, value: 5 },
        paramB: { key: 'a', label: 'Tezlanish a', unit: 'm/s²', min: -4, max: 4, step: 0.1, value: -1.5 },
      },
    },
    {
      code: '1.13',
      slug: 'koriolis-effekti',
      order: 13,
      titleUz: 'Koriolis effekti',
      titleEn: 'Coriolis effect',
      difficulty: 'QIYIN',
      summary: "Aylanayotgan platformada to'g'ri uchayotgan jism yo'lidan burilgandek ko'rinadi.",
      keywords: ['Koriolis', 'aylanuvchi sanoq sistemasi', 'inersiya kuchi', 'siklon', 'Coriolis'],
      theory: `Aylanayotgan platformada turgan kuzatuvchi uchun erkin uchayotgan shar to'g'ri yo'ldan chetga buriladi. Tashqaridan qaragan odam esa sharning to'g'ri chiziq bo'ylab ketayotganini, platforma uning ostida burilayotganini ko'radi.

Aylanuvchi sanoq sistemasida shu burilishni tushuntirish uchun **Koriolis kuchi** kiritiladi. U inersiya kuchi: uni boshqa jism hosil qilmaydi, u faqat sanoq sistemasi aylangani uchun paydo bo'ladi.

Koriolis tezlanishi burchak tezlikka va jismning platformaga nisbatan tezligiga proporsional hamda tezlikka perpendikulyar. Shu sababli u tezlik modulini o'zgartirmaydi, faqat yo'nalishni buradi. Platforma soat miliga teskari aylansa, jism o'ngga og'adi.

Yer sekin aylangani uchun effekt kundalik masofalarda sezilmaydi, lekin yuzlab kilometrlarda hal qiluvchi bo'ladi.

### Hayotiy misol
Shimoliy yarimsharda shamollar o'ngga og'adi, shuning uchun siklonlar soat miliga teskari aylanadi. Janubiy yarimsharda esa hammasi aksincha. Vannadagi suv girdobi bunga aloqador emas: unda effekt juda kichik.`,
      formulas: [
        { latex: 'a_K = 2 \\omega v', label: "Koriolis tezlanishi (v aylanish o'qiga tik)" },
        { latex: '\\vec{F}_K = -2m\\, \\vec{\\omega} \\times \\vec{v}', label: 'Koriolis kuchi' },
        { latex: 's = \\omega R \\cdot \\frac{R}{v}', label: "Platforma chetidagi og'ish yoyi" },
        { latex: 't = \\frac{R}{v}', label: 'Chetga yetish vaqti' },
      ],
      sim: {
        demoType: 'orbit',
        accent: ACCENT,
        formula: 'a_K = 2 \\omega v',
        paramA: { key: 'omega', label: 'Burchak tezlik ω', unit: 'rad/s', min: 0, max: 3, step: 0.05, value: 1 },
        paramB: { key: 'v', label: 'Shar tezligi v', unit: 'm/s', min: 0.5, max: 10, step: 0.1, value: 2 },
      },
    },
    {
      code: '1.14',
      slug: 'moddiy-nuqta',
      order: 14,
      titleUz: 'Moddiy nuqta',
      titleEn: 'Point Mass',
      difficulty: 'OSON',
      summary: "Poyezdni nuqta deb olsa bo'ladimi? Hammasi yo'lning uzunligiga bog'liq: ko'prikni uzaytirib, xato qanday yo'qolishini ko'ring.",
      keywords: ['moddiy nuqta', 'mexanik harakat', 'kinematika', "o'lcham", 'model', 'point mass'],
      theory: `**Moddiy nuqta** — o'lchami va shakli berilgan masalada ahamiyatsiz bo'lgan jism. Uning butun massasi bitta nuqtada to'plangan deb olinadi, harakati esa bitta koordinata bilan ifodalanadi. Bu haqiqiy jism emas, fizik model.

Bir jismning o'zi bir masalada nuqta, boshqasida nuqta emas. 200 metrli poyezd 400 metrli ko'prikdan o'tayotganda uning uzunligini tashlab yuborsak, vaqtni uchdan birga kam topamiz. O'sha poyezd 20 km yo'l bosganda esa xato 1 % dan oshmaydi: endi u **moddiy nuqta**.

Aylanayotgan yoki deformatsiyalanayotgan jismni nuqta deb bo'lmaydi, chunki uning qismlari turlicha harakatlanadi. Ilgarilanma harakatda barcha nuqtalar bir xil yo'l bosadi, shuning uchun bitta nuqtani kuzatish yetarli.

### Hayotiy misol
Xaritadagi navigator mashinangizni nuqta qilib ko'rsatadi va bu yo'lni hisoblash uchun yetarli. Garajga orqaga yurib kirayotganda esa nuqta modeli yaramaydi: endi har bir santimetr muhim.`,
      formulas: [
        { latex: '\\Delta = \\frac{L}{S + L}', label: 'Nuqta modelining nisbiy xatosi' },
        { latex: 't = \\frac{S}{v}', label: "Nuqta uchun o'tish vaqti" },
        { latex: 't = \\frac{S + L}{v}', label: "O'lchami hisobga olingan vaqt" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '\\Delta = \\frac{L}{S + L}',
        paramA: { key: 'S', label: "Ko'prik uzunligi S", unit: 'm', min: 20, max: 20000, step: 10, value: 400 },
        paramB: { key: 'n', label: 'Jism: 1 — odam, 2 — avtomobil, 3 — poyezd', unit: '', min: 1, max: 3, step: 1, value: 3 },
      },
    },
    {
      code: '1.15',
      slug: 'trayektoriya',
      order: 15,
      titleUz: 'Trayektoriya',
      titleEn: 'Trajectory',
      difficulty: 'ORTA',
      summary: "G'ildirakdagi bitta nuqta yo'ldagi odam uchun sakrab-sakrab, aravadagi odam uchun esa aylana chizib boradi.",
      keywords: ['trayektoriya', 'sikloida', 'sanoq sistemasi', "g'ildirak", 'nisbiylik', 'trajectory'],
      theory: `**Trayektoriya** — jism harakati davomida fazoda chizadigan chiziq. U to'g'ri yoki egri bo'lishi mumkin va harakat turini belgilaydi: to'g'ri chiziqli yoki egri chiziqli.

Trayektoriyaning shakli **sanoq sistemasiga** bog'liq. Aravadagi odam uchun g'ildirak chetidagi nuqta oddiy aylana chizadi. Yo'l chetida turgan odam uchun aylanishga ilgarilanma harakat qo'shiladi va nuqta **sikloida** chizadi. Bu egri chiziqning bitta yoyi roppa-rosa 8R ga teng.

Nuqta yerga tekkan paytda uning yo'ldagi kuzatuvchiga nisbatan tezligi nolga teng, eng yuqorida esa aravacha tezligidan ikki marta katta. Shuning uchun suratda g'ildirakning pastki kegaylari aniq, yuqorigilari yoyilib chiqadi.

### Hayotiy misol
Poyezd g'ildiragining gardishi relsdan pastga tushib turadi (ρ > R). Undagi nuqta har aylanishda bir lahza orqaga yuradi: poyezd oldinga uchib ketayotganda ham uning ba'zi nuqtalari orqaga harakatlanadi.`,
      formulas: [
        { latex: 'x = v t - \\rho \\sin \\omega t', label: 'Nuqtaning gorizontal koordinatasi' },
        { latex: 'y = R - \\rho \\cos \\omega t', label: 'Nuqtaning balandligi' },
        { latex: '\\omega = \\frac{v}{R}', label: 'Sirpanmasdan dumalash sharti' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'x = v t - \\rho \\sin \\omega t',
        paramA: { key: 'k', label: 'Nuqtaning markazdan uzoqligi ρ/R', unit: '', min: 0, max: 1.4, step: 0.05, value: 1 },
        paramB: { key: 'v', label: 'Aravacha tezligi v', unit: 'm/s', min: 0.2, max: 3, step: 0.1, value: 1 },
      },
    },
    {
      code: '1.16',
      slug: 'yol-va-kochish',
      order: 16,
      titleUz: "Yo'l va ko'chish",
      titleEn: 'Distance and Displacement',
      difficulty: 'OSON',
      summary: "Sportchi stadionni aylanib, boshlagan joyiga qaytdi. Yo'l bosildi, ko'chish esa nol: nega shunday?",
      keywords: ["yo'l", "ko'chish", 'vektor', 'skalyar kattalik', 'stadion', 'distance and displacement'],
      theory: `**Yo'l** — trayektoriya uzunligi. U skalyar kattalik, faqat ortadi va hech qachon manfiy bo'lmaydi. **Ko'chish** — harakatning boshlanish nuqtasidan oxirgi nuqtasiga yo'nalgan vektor. Unga jism qanday egri-bugri yurgani emas, faqat ikki nuqtaning o'rni ta'sir qiladi.

Aylana bo'ylab yarim aylanishda yo'l πR, ko'chish esa 2R ga teng va bu eng katta ko'chish. To'liq aylanishda yo'l 2πR ga yetadi, ko'chish yana **nolga** qaytadi.

Ko'chishning moduli yo'lga faqat bitta holda teng: jism to'g'ri chiziq bo'ylab bir tomonga harakatlansa. Qolgan barcha hollarda u yo'ldan kichik.

### Hayotiy misol
Taksi hisoblagichi yo'lni, xaritadagi «to'g'ri chiziq bo'yicha masofa» esa ko'chishni ko'rsatadi. Uydan ishga va orqaga borib kelgan haydovchi kun oxirida nol ko'chish bilan ham to'liq bakni sarflab qo'yadi.`,
      formulas: [
        { latex: '|\\Delta \\vec{r}| = 2 R |\\sin \\pi n|', label: "Aylana bo'ylab ko'chish moduli" },
        { latex: 's = 2 \\pi R n', label: "Bosib o'tilgan yo'l" },
        { latex: '|\\Delta \\vec{r}| \\le s', label: "Ko'chish yo'ldan katta bo'lolmaydi" },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: '|\\Delta \\vec{r}| = 2 R |\\sin \\pi n|',
        paramA: { key: 'n', label: 'Bosilgan davralar n', unit: '', min: 0, max: 3, step: 0.01, value: 0.3 },
        paramB: { key: 'R', label: "Yo'lak radiusi R", unit: 'm', min: 5, max: 100, step: 1, value: 60 },
      },
    },
    {
      code: '1.17',
      slug: 'gorizontal-otilgan-jism',
      order: 17,
      titleUz: 'Gorizontal otilgan jism harakati',
      titleEn: 'Horizontally Launched Projectile',
      difficulty: 'ORTA',
      summary: "Biri otildi, ikkinchisi shunchaki tashlandi. Qaysi shar yerga oldin tushadi? Javob ko'pchilikni hayratga soladi.",
      keywords: ['gorizontal otish', 'parabola', 'erkin tushish', 'uchish uzoqligi', 'mustaqil harakatlar', 'horizontally launched projectile'],
      theory: `Gorizontal otilgan jism bir vaqtda ikkita **mustaqil** harakatda qatnashadi. Gorizontal yo'nalishda unga kuch ta'sir qilmaydi, shuning uchun v₀ tezligi o'zgarmaydi. Vertikal yo'nalishda esa u oddiy erkin tushadi: v_y = gt.

Shu ikki harakat qo'shilib **parabola** hosil qiladi. Uchish vaqti faqat balandlik va g ga bog'liq, otish tezligiga bog'liq emas. Shuning uchun to'pdan otilgan shar ham, xuddi shu paytda tashlab yuborilgan shar ham yerga **bir vaqtda** tushadi.

Tezlik oshirilsa, jism shu vaqt ichida uzoqroqqa uchib ulguradi: uzoqlik v₀ ga to'g'ri proporsional, balandlikka esa faqat uning kvadrat ildizi orqali bog'liq.

### Hayotiy misol
Yordam yukini tashlayotgan samolyot nishon ustiga yetmasdan oldin yukni qo'yib yuboradi. 500 m balandda 60 m/s tezlik bilan uchayotgan samolyot buni nishonga taxminan 600 m qolganda qilishi kerak.`,
      formulas: [
        { latex: 'L = v_0 \\sqrt{\\frac{2 h}{g}}', label: 'Uchish uzoqligi' },
        { latex: 't = \\sqrt{\\frac{2 h}{g}}', label: 'Uchish vaqti' },
        { latex: 'v = \\sqrt{v_0^2 + 2 g h}', label: 'Yerga urilish tezligi' },
      ],
      sim: {
        demoType: 'motion',
        accent: ACCENT,
        formula: 'L = v_0 \\sqrt{\\frac{2 h}{g}}',
        paramA: { key: 'v0', label: "Boshlang'ich tezlik v₀", unit: 'm/s', min: 0, max: 40, step: 0.5, value: 12 },
        paramB: { key: 'h', label: 'Balandlik h', unit: 'm', min: 1, max: 100, step: 0.5, value: 20 },
      },
    },
  ],
};
