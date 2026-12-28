globalThis.PHYSICS_CATALOG = [
  {
    "code": "1",
    "slug": "kinematika",
    "order": 1,
    "titleUz": "Kinematika",
    "titleEn": "Kinematics",
    "description": "Harakatni uni vujudga keltirgan sabablarsiz o'rganadigan bo'lim: pozitsiya, tezlik, tezlanish va traektoriya.",
    "icon": "move-right",
    "color": "#3B82F6",
    "topics": [
      {
        "code": "1.1",
        "slug": "tekis-togri-chiziqli-harakat",
        "order": 1,
        "titleUz": "Tekis to'g'ri chiziqli harakat",
        "titleEn": "Uniform linear motion",
        "difficulty": "OSON",
        "summary": "Tezligi o'zgarmas bo'lgan to'g'ri chiziqli harakat va s = vt bog'lanishi.",
        "keywords": [
          "tekis harakat",
          "tezlik",
          "masofa",
          "uniform motion",
          "v const"
        ],
        "theory": "Tekis to'g'ri chiziqli harakat — jism to'g'ri chiziq bo'ylab harakatlanib, ixtiyoriy teng vaqt oraliqlarida teng masofalarni bosib o'tadigan eng sodda harakat turi. Bunda tezlik ham kattaligi, ham yo'nalishi bo'yicha o'zgarmaydi, ya'ni tezlanish nolga teng.\n\nBosib o'tilgan yo'l vaqtga to'g'ri proporsional: masofa vaqt ortishi bilan bir tekis ortadi. Shu sababli masofa-vaqt grafigi og'ma to'g'ri chiziq bo'ladi va uning burchak koeffitsiyenti aynan tezlikni beradi. Tezlik-vaqt grafigi esa gorizontal chiziq: qiymat vaqtga bog'liq emas.\n\nMuhim nozik jihat — **yo'l** va **ko'chish** farqi. To'g'ri chiziq bo'ylab bir tomonga harakatda ular teng, lekin jism orqaga qaytsa, yo'l ortishda davom etadi, ko'chish esa kamayadi.\n\n### Hayotiy misol\nKruiz-kontrol yoqilgan avtomobil tekis magistralda 90 km/soat tezlik bilan ketmoqda. 2 soatda u 180 km yo'l bosadi. Xuddi shunday, konveyer lentasi va eskalator ham amalda tekis harakatga misol bo'ladi.",
        "formulas": [
          {
            "latex": "s = v \\cdot t",
            "label": "Bosib o'tilgan masofa"
          },
          {
            "latex": "v = \\frac{s}{t}",
            "label": "Tezlik"
          },
          {
            "latex": "x = x_0 + v t",
            "label": "Koordinata tenglamasi"
          },
          {
            "latex": "a = 0",
            "label": "Tezlanish"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "s = v \\cdot t",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 0,
            "max": 30,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "t",
            "label": "Vaqt t",
            "unit": "s",
            "min": 0,
            "max": 60,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "1.2",
        "slug": "tekis-ozgaruvchan-harakat",
        "order": 2,
        "titleUz": "Tekis o'zgaruvchan harakat",
        "titleEn": "Uniformly accelerated motion",
        "difficulty": "OSON",
        "summary": "Tezlanishi o'zgarmas harakat: v = v₀ + at va s = v₀t + at²/2.",
        "keywords": [
          "tezlanish",
          "tezlanuvchan harakat",
          "sekinlanish",
          "parabola",
          "acceleration"
        ],
        "theory": "Tekis o'zgaruvchan harakatda tezlanish o'zgarmas bo'ladi, ya'ni tezlik har sekundda bir xil miqdorga ortadi yoki kamayadi. Tezlanish musbat bo'lsa harakat tezlanuvchan, tezlik yo'nalishiga qarama-qarshi bo'lsa sekinlanuvchan deyiladi.\n\nTezlik vaqtga chiziqli bog'langani uchun tezlik-vaqt grafigi og'ma to'g'ri chiziq bo'ladi. Bu chiziq ostidagi yuza esa bosib o'tilgan masofani beradi — shuning uchun masofa-vaqt grafigi parabola shaklida bo'ladi. Boshlang'ich tezlik nolga teng bo'lsa, masofa vaqt kvadratiga proporsional o'sadi: vaqt ikki barobar ortsa, masofa to'rt barobar ortadi.\n\nVaqt noma'lum bo'lgan masalalarda tezlik, tezlanish va masofani bog'lovchi uchinchi formuladan foydalanish qulay.\n\n### Hayotiy misol\nSvetoforda turgan avtomobilning joyidan qo'zg'alishi, tormozlash masofasini hisoblash va erkin tushish (a = g) — barchasi tekis o'zgaruvchan harakat modeliga mos keladi.",
        "formulas": [
          {
            "latex": "v = v_0 + a t",
            "label": "Tezlik"
          },
          {
            "latex": "s = v_0 t + \\frac{a t^2}{2}",
            "label": "Masofa"
          },
          {
            "latex": "v^2 = v_0^2 + 2 a s",
            "label": "Vaqtsiz formula"
          },
          {
            "latex": "s = \\frac{v_0 + v}{2} \\cdot t",
            "label": "O'rtacha tezlik orqali"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "s = v_0 t + \\frac{a t^2}{2}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik v0",
            "unit": "m/s",
            "min": 0,
            "max": 30,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "a",
            "label": "Tezlanish a",
            "unit": "m/s²",
            "min": -10,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "1.3",
        "slug": "burchak-tezligi",
        "order": 3,
        "titleUz": "Burchak tezligi",
        "titleEn": "Angular velocity",
        "difficulty": "ORTA",
        "summary": "Aylanma harakatda burchakning o'zgarish tezligi va uning chiziqli tezlik bilan bog'lanishi.",
        "keywords": [
          "burchak tezligi",
          "omega",
          "aylanish",
          "rad/s",
          "RPM",
          "angular velocity"
        ],
        "theory": "Burchak tezligi aylanayotgan jism radius-vektorining vaqt birligida burgan burchagini ko'rsatadi. U odatda radian/sekundda o'lchanadi. Bir to'liq aylanish 2π radianga teng, shuning uchun aylanish davri va chastota burchak tezligi bilan bevosita bog'liq.\n\nAmalda tez-tez uchraydigan birlik — daqiqadagi aylanishlar soni (RPM). Uni rad/s ga o'tkazish uchun 2π ga ko'paytirib, 60 ga bo'lish kerak.\n\nQattiq jism aylanganda uning barcha nuqtalari bir xil burchak tezlikka ega bo'ladi, lekin chiziqli tezlik har xil: o'qdan qanchalik uzoq bo'lsa, nuqta shunchalik tez harakatlanadi. Chiziqli tezlik vektori har doim aylanaga urinma bo'ylab yo'nalgan.\n\n### Hayotiy misol\nVinil plastinka chetidagi nuqta markazga yaqin nuqtaga qaraganda ancha tez harakatlanadi, garchi ikkalasi ham bir xil vaqtda bir marta aylanib chiqsa ham.",
        "formulas": [
          {
            "latex": "\\omega = \\frac{\\Delta \\theta}{\\Delta t}",
            "label": "Burchak tezligi"
          },
          {
            "latex": "\\theta = \\omega t",
            "label": "Burilgan burchak"
          },
          {
            "latex": "v = \\omega r",
            "label": "Chiziqli tezlik"
          },
          {
            "latex": "\\omega = \\frac{2\\pi}{T} = 2\\pi f",
            "label": "Davr va chastota orqali"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#3B82F6",
          "formula": "v = \\omega r",
          "paramA": {
            "key": "omega",
            "label": "Burchak tezligi ω",
            "unit": "rad/s",
            "min": 0,
            "max": 12,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "r",
            "label": "Radius r",
            "unit": "m",
            "min": 0.2,
            "max": 5,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "1.4",
        "slug": "burchak-tezlanishi",
        "order": 4,
        "titleUz": "Burchak tezlanishi",
        "titleEn": "Angular acceleration",
        "difficulty": "ORTA",
        "summary": "Burchak tezligining o'zgarish tezligi va tezlanuvchan aylanma harakat tenglamalari.",
        "keywords": [
          "burchak tezlanishi",
          "alfa",
          "tangensial tezlanish",
          "angular acceleration"
        ],
        "theory": "Burchak tezlanishi burchak tezligining vaqt bo'yicha o'zgarish tezligini bildiradi va rad/s² da o'lchanadi. Uning tenglamalari to'g'ri chiziqli harakat tenglamalari bilan to'liq o'xshash: masofa o'rnini burchak, tezlik o'rnini burchak tezligi, tezlanish o'rnini burchak tezlanishi egallaydi.\n\nAylanayotgan jismning istalgan nuqtasi ikki xil tezlanishga ega bo'ladi. Tangensial tezlanish aylanaga urinma bo'ylab yo'nalgan va tezlik modulini o'zgartiradi. Markazga intiluvchi (normal) tezlanish esa markaz tomon yo'nalgan va faqat tezlik yo'nalishini o'zgartiradi. Ularning geometrik yig'indisi to'liq tezlanishni beradi.\n\nBurchak tezlanishi burchak tezligi bilan bir xil ishorada bo'lsa aylanish tezlashadi, qarama-qarshi bo'lsa sekinlashadi.\n\n### Hayotiy misol\nIshga tushayotgan kir yuvish mashinasining barabani nolga teng tezlikdan asta-sekin to'liq aylanish tezligiga chiqadi — bu tekis o'zgaruvchan aylanma harakat.",
        "formulas": [
          {
            "latex": "\\alpha = \\frac{\\Delta \\omega}{\\Delta t}",
            "label": "Burchak tezlanishi"
          },
          {
            "latex": "\\omega = \\omega_0 + \\alpha t",
            "label": "Burchak tezligi"
          },
          {
            "latex": "\\theta = \\omega_0 t + \\frac{\\alpha t^2}{2}",
            "label": "Burilgan burchak"
          },
          {
            "latex": "a_t = \\alpha r",
            "label": "Tangensial tezlanish"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#3B82F6",
          "formula": "\\omega = \\omega_0 + \\alpha t",
          "paramA": {
            "key": "omega0",
            "label": "Boshlang'ich ω0",
            "unit": "rad/s",
            "min": 0,
            "max": 10,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "alpha",
            "label": "Burchak tezlanishi α",
            "unit": "rad/s²",
            "min": -3,
            "max": 3,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "1.5",
        "slug": "proyektil-harakati",
        "order": 5,
        "titleUz": "Proyektil harakati",
        "titleEn": "Projectile motion",
        "difficulty": "ORTA",
        "summary": "Burchak ostida otilgan jismning parabolik traektoriyasi, maksimal balandlik va uchish masofasi.",
        "keywords": [
          "proyektil",
          "parabola",
          "otish burchagi",
          "traektoriya",
          "projectile"
        ],
        "theory": "Burchak ostida otilgan jism harakati ikkita mustaqil harakatga ajratiladi. Gorizontal yo'nalishda havo qarshiligi hisobga olinmasa hech qanday kuch ta'sir qilmaydi, shuning uchun bu yo'nalishda harakat tekis. Vertikal yo'nalishda esa faqat og'irlik kuchi ta'sir qiladi va harakat erkin tushish tezlanishi bilan tekis o'zgaruvchan bo'ladi.\n\nShu ikki harakatning qo'shilishi paraboladan iborat traektoriyani beradi. Eng yuqori nuqtada vertikal tezlik nolga aylanadi, gorizontal tezlik esa o'zgarmay qoladi — shuning uchun bu nuqtada tezlik nolga teng bo'lmaydi.\n\nUchish masofasi otish burchagiga bog'liq va bir xil boshlang'ich tezlikda 45 gradusda maksimal qiymatga erishadi. Qiziq jihati: 30 va 60 gradus kabi bir-birini 90 gradusgacha to'ldiruvchi burchaklar bir xil masofa beradi.\n\n### Hayotiy misol\nBasketbol to'pining savatga uchishi, favvora suvining yoyi va to'p snaryadining traektoriyasi — barchasi shu model bilan tavsiflanadi.",
        "formulas": [
          {
            "latex": "x = v_0 \\cos\\theta \\cdot t",
            "label": "Gorizontal koordinata"
          },
          {
            "latex": "y = v_0 \\sin\\theta \\cdot t - \\frac{g t^2}{2}",
            "label": "Vertikal koordinata"
          },
          {
            "latex": "H = \\frac{(v_0 \\sin\\theta)^2}{2g}",
            "label": "Maksimal balandlik"
          },
          {
            "latex": "R = \\frac{v_0^2 \\sin 2\\theta}{g}",
            "label": "Uchish masofasi"
          },
          {
            "latex": "t = \\frac{2 v_0 \\sin\\theta}{g}",
            "label": "Uchish vaqti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "R = \\frac{v_0^2 \\sin 2\\theta}{g}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik v0",
            "unit": "m/s",
            "min": 1,
            "max": 60,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "theta",
            "label": "Otish burchagi θ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 1,
            "value": 45
          }
        }
      },
      {
        "code": "1.6",
        "slug": "nisbiy-harakat",
        "order": 6,
        "titleUz": "Nisbiy harakat",
        "titleEn": "Relative motion",
        "difficulty": "ORTA",
        "summary": "Turli sanoq sistemalarida tezlikning o'zgarishi va nisbiy tezlik vektori.",
        "keywords": [
          "nisbiy tezlik",
          "sanoq sistemasi",
          "relative motion",
          "vektor ayirmasi"
        ],
        "theory": "Harakat har doim biror sanoq sistemasiga nisbatan qaraladi. Bir sanoq sistemasida tinch turgan jism boshqasida harakatlanayotgan bo'lishi mumkin — mutlaq harakat degan tushuncha yo'q.\n\nIkki jismning bir-biriga nisbatan tezligini topish uchun ularning tezlik vektorlari ayiriladi. Jismlar bir yo'nalishda harakatlansa, nisbiy tezlik modullari ayirmasiga teng bo'ladi va ular bir-biridan sekin uzoqlashadi. Qarama-qarshi yo'nalishda harakatlansa, nisbiy tezlik modullari yig'indisiga teng bo'ladi.\n\nYo'nalishlar burchak hosil qilsa, vektorlarni komponentlarga ajratib ayirish kerak. Daryodan suzib o'tish masalalari aynan shunday yechiladi: qayiqning suvga nisbatan tezligiga oqim tezligi vektor sifatida qo'shiladi.\n\n### Hayotiy misol\nYonma-yon bir xil tezlikda ketayotgan ikki poyezd yo'lovchilariga bir-biri qimirlamayotgandek tuyuladi, chunki ularning nisbiy tezligi nolga teng.",
        "formulas": [
          {
            "latex": "\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B",
            "label": "Nisbiy tezlik"
          },
          {
            "latex": "\\vec{v}_A = \\vec{v}_{AB} + \\vec{v}_B",
            "label": "Tezliklarni qo‘shish"
          },
          {
            "latex": "v_{AB} = v_A + v_B",
            "label": "Qarama-qarshi harakat"
          },
          {
            "latex": "v_{AB} = |v_A - v_B|",
            "label": "Bir yo'nalishdagi harakat"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#3B82F6",
          "formula": "\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B",
          "paramA": {
            "key": "vA",
            "label": "A jism tezligi",
            "unit": "m/s",
            "min": -30,
            "max": 30,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "vB",
            "label": "B jism tezligi",
            "unit": "m/s",
            "min": -30,
            "max": 30,
            "step": 1,
            "value": -10
          }
        }
      },
      {
        "code": "1.7",
        "slug": "tezlik-vektori",
        "order": 7,
        "titleUz": "Tezlik vektori",
        "titleEn": "Velocity vector",
        "difficulty": "OSON",
        "summary": "Tezlikning komponentlari, moduli va yo'nalish burchagi.",
        "keywords": [
          "tezlik vektori",
          "komponentlar",
          "modul",
          "velocity vector",
          "proyeksiya"
        ],
        "theory": "Tezlik — vektor kattalik, ya'ni uni to'liq tavsiflash uchun son qiymatidan tashqari yo'nalishni ham ko'rsatish kerak. Tekislikdagi harakatda tezlik vektori ikkita o'zaro perpendikulyar komponentga ajratiladi.\n\nVektor moduli Pifagor teoremasi orqali topiladi, yo'nalish burchagi esa komponentlar nisbatining arktangensi bilan aniqlanadi. Aksincha, modul va burchak berilgan bo'lsa, komponentlarni kosinus va sinus orqali hisoblash mumkin.\n\nMuhim xususiyat: tezlik vektori har doim traektoriyaga urinma bo'ylab yo'naladi. Aynan shuning uchun aylanma harakatda tezlik moduli o'zgarmasa ham, tezlik vektori doimo o'zgarib turadi — bu esa tezlanish mavjudligini anglatadi.\n\nVektorlarni qo'shishda ularning komponentlari alohida-alohida qo'shiladi.\n\n### Hayotiy misol\nSilliq burilishda ketayotgan avtomobilning spidometri o'zgarmas qiymat ko'rsatadi, lekin tezlik vektori har lahzada yangi yo'nalishga ega bo'ladi.",
        "formulas": [
          {
            "latex": "|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}",
            "label": "Tezlik moduli"
          },
          {
            "latex": "\\theta = \\arctan\\frac{v_y}{v_x}",
            "label": "Yo'nalish burchagi"
          },
          {
            "latex": "v_x = v \\cos\\theta",
            "label": "Gorizontal komponent"
          },
          {
            "latex": "v_y = v \\sin\\theta",
            "label": "Vertikal komponent"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#3B82F6",
          "formula": "|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}",
          "paramA": {
            "key": "vx",
            "label": "vx komponent",
            "unit": "m/s",
            "min": -20,
            "max": 20,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "vy",
            "label": "vy komponent",
            "unit": "m/s",
            "min": -20,
            "max": 20,
            "step": 0.5,
            "value": 6
          }
        }
      },
      {
        "code": "1.8",
        "slug": "tezlanish-vektori",
        "order": 8,
        "titleUz": "Tezlanish vektori",
        "titleEn": "Acceleration vector",
        "difficulty": "QIYIN",
        "summary": "Tezlanishning normal va tangensial tashkil etuvchilari, egri chiziqli harakat.",
        "keywords": [
          "tezlanish vektori",
          "normal tezlanish",
          "tangensial",
          "egrilik radiusi"
        ],
        "theory": "Tezlanish tezlik vektorining o'zgarish tezligini bildiradi. Tezlik vektori ikki yo'l bilan o'zgarishi mumkin: moduli o'zgarishi yoki yo'nalishi o'zgarishi. Shunga mos ravishda tezlanish ikkita tashkil etuvchiga ajratiladi.\n\nTangensial tezlanish traektoriyaga urinma bo'ylab yo'nalgan va tezlik modulining o'zgarishiga javob beradi. Normal (markazga intiluvchi) tezlanish traektoriya egriligining markaziga qarab yo'nalgan va faqat yo'nalishni o'zgartiradi. To'liq tezlanish ularning vektor yig'indisiga teng.\n\nTo'g'ri chiziqli harakatda normal tashkil etuvchi nolga teng, tekis aylanma harakatda esa aksincha — tangensial tashkil etuvchi nolga teng bo'ladi va faqat markazga intiluvchi tezlanish qoladi.\n\n### Hayotiy misol\nPoyga avtomobili burilishga kirganda gazni bossa, u bir vaqtning o'zida ham tezlashadi, ham burilib boradi — ikkala tashkil etuvchi ham nolga teng emas.",
        "formulas": [
          {
            "latex": "\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t}",
            "label": "O'rtacha tezlanish"
          },
          {
            "latex": "a_n = \\frac{v^2}{r}",
            "label": "Normal tezlanish"
          },
          {
            "latex": "a_t = \\frac{dv}{dt}",
            "label": "Tangensial tezlanish"
          },
          {
            "latex": "a = \\sqrt{a_n^2 + a_t^2}",
            "label": "To'liq tezlanish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#3B82F6",
          "formula": "a_n = \\frac{v^2}{r}",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 1,
            "max": 40,
            "step": 1,
            "value": 15
          },
          "paramB": {
            "key": "r",
            "label": "Egrilik radiusi r",
            "unit": "m",
            "min": 2,
            "max": 100,
            "step": 1,
            "value": 25
          }
        }
      }
    ]
  },
  {
    "code": "2",
    "slug": "dinamika",
    "order": 2,
    "titleUz": "Dinamika",
    "titleEn": "Dynamics",
    "description": "Harakat sabablarini o'rganadigan bo'lim: kuchlar, massa, Nyuton qonunlari va ishqalanish.",
    "icon": "zap",
    "color": "#EF4444",
    "topics": [
      {
        "code": "2.1",
        "slug": "nyuton-birinchi-qonuni",
        "order": 1,
        "titleUz": "Nyutonning birinchi qonuni",
        "titleEn": "Newton's first law",
        "difficulty": "OSON",
        "summary": "Inersiya qonuni: tashqi kuch ta'sir qilmasa jism holatini saqlaydi.",
        "keywords": [
          "inersiya",
          "Nyuton",
          "inertial sanoq",
          "first law",
          "muvozanat"
        ],
        "theory": "Nyutonning birinchi qonuniga ko'ra, jismga boshqa jismlar ta'sir qilmasa yoki ta'sirlar bir-birini muvozanatlasa, jism tinch holatini yoki tekis to'g'ri chiziqli harakatini saqlaydi. Bu xossa inersiya deb ataladi.\n\nQonun kundalik tajribaga zid tuyulishi mumkin: itarilgan kitob stol ustida tez to'xtaydi. Sabab — unga ishqalanish kuchi ta'sir qiladi. Ishqalanishni kamaytirgan sari jism uzoqroq harakatlanadi, ideal holatda esa cheksiz harakatlanaveradi.\n\nInersiya o'lchovi — massa. Massasi katta jismning harakat holatini o'zgartirish qiyinroq. Muhim eslatma: bu qonun faqat inertial sanoq sistemalarida bajariladi, ya'ni tezlanish bilan harakatlanayotgan sistemada u buziladi.\n\n### Hayotiy misol\nAvtobus keskin tormozlaganda yo'lovchilar oldinga intiladi — tanalari avvalgi tezlikni saqlashga urinadi. Xavfsizlik kamari aynan shu inersiya ta'sirini to'xtatish uchun kerak.",
        "formulas": [
          {
            "latex": "\\sum \\vec{F} = 0 \\Rightarrow \\vec{v} = \\text{const}",
            "label": "Inersiya sharti"
          },
          {
            "latex": "\\vec{a} = 0",
            "label": "Tezlanish nolga teng"
          },
          {
            "latex": "p = m v = \\text{const}",
            "label": "Impuls saqlanadi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "\\sum \\vec{F} = 0",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "mu",
            "label": "Ishqalanish koeffitsiyenti μ",
            "unit": "",
            "min": 0,
            "max": 0.8,
            "step": 0.01,
            "value": 0
          }
        }
      },
      {
        "code": "2.2",
        "slug": "nyuton-ikkinchi-qonuni",
        "order": 2,
        "titleUz": "Nyutonning ikkinchi qonuni",
        "titleEn": "Newton's second law",
        "difficulty": "OSON",
        "summary": "Kuch, massa va tezlanish orasidagi asosiy bog'lanish: F = ma.",
        "keywords": [
          "F=ma",
          "kuch",
          "massa",
          "tezlanish",
          "newton",
          "free body diagram"
        ],
        "theory": "Nyutonning ikkinchi qonuni butun dinamikaning markazida turadi: jismga ta'sir etuvchi kuchlarning yig'indisi jism massasi bilan tezlanishining ko'paytmasiga teng. Tezlanish vektori har doim natijaviy kuch vektori bilan bir yo'nalishda bo'ladi.\n\nFormuladan ikki muhim xulosa chiqadi. Bir xil massaga ikki barobar katta kuch ta'sir qilsa, tezlanish ham ikki barobar ortadi. Bir xil kuch ta'sirida esa massasi ikki barobar katta jism ikki barobar kichik tezlanish oladi.\n\nMasalalarni yechishda avval kuchlar diagrammasi chiziladi: jismga ta'sir etuvchi barcha kuchlar vektor sifatida tasvirlanadi, so'ngra o'qlar bo'yicha proyeksiyalar yoziladi. Kuch nyutonda o'lchanadi: 1 N — bu 1 kg massaga 1 m/s² tezlanish beruvchi kuch.\n\n### Hayotiy misol\nBo'sh va yuk ortilgan yuk mashinasi bir xil dvigatel kuchida turlicha tezlanadi — massa ortgani sari tezlanish kamayadi.",
        "formulas": [
          {
            "latex": "\\vec{F} = m \\vec{a}",
            "label": "Asosiy tenglama"
          },
          {
            "latex": "a = \\frac{F}{m}",
            "label": "Tezlanish"
          },
          {
            "latex": "\\sum F_x = m a_x",
            "label": "x proyeksiya"
          },
          {
            "latex": "\\vec{F} = \\frac{d\\vec{p}}{dt}",
            "label": "Impuls orqali"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "a = \\frac{F}{m}",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 200,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "2.3",
        "slug": "nyuton-uchinchi-qonuni",
        "order": 3,
        "titleUz": "Nyutonning uchinchi qonuni",
        "titleEn": "Newton's third law",
        "difficulty": "ORTA",
        "summary": "Ta'sir va aks ta'sir kuchlari teng kattalikda, qarama-qarshi yo'nalishda bo'ladi.",
        "keywords": [
          "ta'sir",
          "aks ta’sir",
          "action reaction",
          "raketa",
          "juft kuchlar"
        ],
        "theory": "Har qanday ta'sir o'zaro ta'sirdir. Agar birinchi jism ikkinchisiga qandaydir kuch bilan ta'sir qilsa, ikkinchisi ham birinchisiga aynan shunday kattalikdagi, lekin qarama-qarshi yo'nalgan kuch bilan ta'sir qiladi.\n\nEng ko'p uchraydigan xato — bu ikki kuchni muvozanatlashuvchi kuchlar deb o'ylash. Ular hech qachon bir-birini muvozanatlamaydi, chunki turli jismlarga qo'yilgan. Muvozanat haqida gapirish uchun kuchlar bitta jismga qo'yilgan bo'lishi kerak.\n\nKuchlar teng bo'lsa-da, natijalari juda farq qilishi mumkin. Massalar har xil bo'lganda kichik massali jism ancha katta tezlanish oladi. Aynan shu prinsip reaktiv harakat asosida yotadi.\n\n### Hayotiy misol\nOdam yurganda oyog'i bilan yerni orqaga itaradi, yer esa uni oldinga itaradi. Raketa gazlarni pastga otadi va shu hisobga yuqoriga ko'tariladi.",
        "formulas": [
          {
            "latex": "\\vec{F}_{12} = -\\vec{F}_{21}",
            "label": "Ta'sir va aks ta'sir"
          },
          {
            "latex": "|F_{12}| = |F_{21}|",
            "label": "Kuchlar teng"
          },
          {
            "latex": "m_1 a_1 = m_2 a_2",
            "label": "Tezlanishlar nisbati"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "\\vec{F}_{12} = -\\vec{F}_{21}",
          "paramA": {
            "key": "m1",
            "label": "Birinchi jism massasi",
            "unit": "kg",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 10
          },
          "paramB": {
            "key": "m2",
            "label": "Ikkinchi jism massasi",
            "unit": "kg",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "2.4",
        "slug": "statik-ishqalanish",
        "order": 4,
        "titleUz": "Statik ishqalanish kuchi",
        "titleEn": "Static friction",
        "difficulty": "ORTA",
        "summary": "Tinch turgan jismni joyidan qo'zg'atishga qarshilik ko'rsatuvchi kuch.",
        "keywords": [
          "statik ishqalanish",
          "tinchlik ishqalanishi",
          "mu",
          "normal kuch"
        ],
        "theory": "Statik ishqalanish kuchi tinch turgan jismni sirt bo'ylab siljitishga qarshilik ko'rsatadi. Uning o'ziga xos xususiyati shundaki, u o'zgaruvchan kattalik: qo'yilgan tashqi kuch qancha bo'lsa, ishqalanish ham shuncha bo'ladi va jism joyida qoladi.\n\nLekin bu kuchning chegarasi bor. Maksimal qiymat normal bosim kuchi bilan statik ishqalanish koeffitsiyentining ko'paytmasiga teng. Tashqi kuch shu chegaradan oshgan zahoti jism siljiy boshlaydi va statik ishqalanish o'rnini kinetik ishqalanish egallaydi.\n\nIshqalanish koeffitsiyenti sirtlarning turiga bog'liq, tegib turgan yuzaning kattaligiga esa deyarli bog'liq emas. Gorizontal sirtda normal kuch og'irlik kuchiga teng bo'ladi.\n\n### Hayotiy misol\nOg'ir shkafni surishga urinayotganingizda avvaliga u umuman qimirlamaydi. Ma'lum bir kuchdan keyin u birdan siljiy boshlaydi — aynan shu paytda statik chegara oshib ketgan bo'ladi.",
        "formulas": [
          {
            "latex": "f_s \\le \\mu_s N",
            "label": "Statik ishqalanish sharti"
          },
          {
            "latex": "f_{s,max} = \\mu_s N",
            "label": "Maksimal qiymat"
          },
          {
            "latex": "N = m g",
            "label": "Gorizontal sirtda normal kuch"
          },
          {
            "latex": "\\mu_s > \\mu_k",
            "label": "Kinetik bilan taqqoslash"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "f_{s,max} = \\mu_s N",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "mus",
            "label": "Koeffitsiyent μs",
            "unit": "",
            "min": 0.05,
            "max": 1.2,
            "step": 0.01,
            "value": 0.5
          }
        }
      },
      {
        "code": "2.5",
        "slug": "kinetik-ishqalanish",
        "order": 5,
        "titleUz": "Kinetik ishqalanish kuchi",
        "titleEn": "Kinetic friction",
        "difficulty": "ORTA",
        "summary": "Harakatlanayotgan jismga ta'sir qiluvchi, tezlikka qarama-qarshi yo'nalgan kuch.",
        "keywords": [
          "kinetik ishqalanish",
          "sirpanish",
          "tormozlash masofasi",
          "kinetic friction"
        ],
        "theory": "Jism sirt bo'ylab sirpana boshlagach, unga kinetik ishqalanish kuchi ta'sir qiladi. Statik ishqalanishdan farqli o'laroq, bu kuch amalda o'zgarmas: u normal kuch bilan kinetik ishqalanish koeffitsiyentining ko'paytmasiga teng va tezlik kattaligiga deyarli bog'liq emas.\n\nKinetik ishqalanish koeffitsiyenti odatda statik koeffitsiyentdan kichik bo'ladi. Aynan shuning uchun og'ir predmetni joyidan qo'zg'atish uni surib borishdan qiyinroq.\n\nIshqalanish kuchi doimo tezlikka qarama-qarshi yo'nalgani uchun jismni sekinlashtiradi va uning kinetik energiyasini issiqlikka aylantiradi. Tormozlash masofasini hisoblashda tezlik kvadrati muhim rol o'ynaydi: tezlik ikki barobar ortsa, to'xtash masofasi to'rt barobar ortadi.\n\n### Hayotiy misol\nMuzli yo'lda avtomobilning tormozlash masofasi quruq asfaltdagidan bir necha barobar uzun bo'ladi, chunki muz uchun koeffitsiyent juda kichik.",
        "formulas": [
          {
            "latex": "f_k = \\mu_k N",
            "label": "Kinetik ishqalanish"
          },
          {
            "latex": "a = -\\mu_k g",
            "label": "Sekinlanish"
          },
          {
            "latex": "d = \\frac{v^2}{2 \\mu_k g}",
            "label": "To'xtash masofasi"
          },
          {
            "latex": "Q = f_k \\cdot s",
            "label": "Ajralgan issiqlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "d = \\frac{v^2}{2 \\mu_k g}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik",
            "unit": "m/s",
            "min": 1,
            "max": 40,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "muk",
            "label": "Koeffitsiyent μk",
            "unit": "",
            "min": 0.02,
            "max": 1,
            "step": 0.01,
            "value": 0.4
          }
        }
      },
      {
        "code": "2.6",
        "slug": "guk-qonuni",
        "order": 6,
        "titleUz": "Guk qonuni",
        "titleEn": "Hooke's law",
        "difficulty": "OSON",
        "summary": "Elastik deformatsiyada qaytaruvchi kuchning cho'zilishga proporsionalligi.",
        "keywords": [
          "Guk qonuni",
          "prujina",
          "bikrlik",
          "deformatsiya",
          "elastik kuch"
        ],
        "theory": "Guk qonuniga ko'ra, elastik deformatsiyada paydo bo'ladigan qaytaruvchi kuch deformatsiya kattaligiga to'g'ri proporsional va unga qarama-qarshi yo'nalgan. Formuladagi minus ishorasi aynan shu qarama-qarshilikni bildiradi: prujina cho'zilsa qisqarishga, siqilsa cho'zilishga intiladi.\n\nProporsionallik koeffitsiyenti bikrlik koeffitsiyenti deb ataladi va N/m da o'lchanadi. Bikrlik qanchalik katta bo'lsa, prujinani bir xil miqdorga cho'zish uchun shuncha ko'p kuch kerak bo'ladi.\n\nQonun faqat elastiklik chegarasigacha bajariladi. Deformatsiya juda katta bo'lsa, jism dastlabki shaklini tiklay olmaydi — plastik deformatsiya boshlanadi. Kuch-cho'zilish grafigi shu chegaragacha to'g'ri chiziq bo'ladi.\n\n### Hayotiy misol\nAvtomobil podveskasidagi prujinalar, mexanik tarozilar va ruchka ichidagi prujina — barchasi Guk qonuni asosida ishlaydi.",
        "formulas": [
          {
            "latex": "F = -k x",
            "label": "Qaytaruvchi kuch"
          },
          {
            "latex": "k = \\frac{F}{x}",
            "label": "Bikrlik koeffitsiyenti"
          },
          {
            "latex": "E_p = \\frac{k x^2}{2}",
            "label": "Potensial energiya"
          },
          {
            "latex": "x_0 = \\frac{m g}{k}",
            "label": "Statik cho‘zilish"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "F = -k x",
          "paramA": {
            "key": "k",
            "label": "Bikrlik k",
            "unit": "N/m",
            "min": 10,
            "max": 500,
            "step": 5,
            "value": 100
          },
          "paramB": {
            "key": "x",
            "label": "Cho'zilish x",
            "unit": "m",
            "min": -0.5,
            "max": 0.5,
            "step": 0.01,
            "value": 0.15
          }
        }
      },
      {
        "code": "2.7",
        "slug": "ogirlik-va-vazn",
        "order": 7,
        "titleUz": "Og'irlik va vazn",
        "titleEn": "Weight and apparent weight",
        "difficulty": "ORTA",
        "summary": "Massa, og'irlik kuchi va tayanchga bosim farqi; liftdagi vazn o'zgarishi.",
        "keywords": [
          "vazn",
          "ogirlik kuchi",
          "massa",
          "lift",
          "vaznsizlik",
          "apparent weight"
        ],
        "theory": "Massa jismning inersiya o'lchovi bo'lib, joyga bog'liq emas. Og'irlik kuchi esa Yer tortishishi natijasida paydo bo'ladi va erkin tushish tezlanishiga bog'liq. Shuning uchun Oyda massa o'zgarmaydi, lekin og'irlik olti barobar kamayadi.\n\nVazn — bu jismning tayanchga yoki osma ipga ko'rsatadigan bosim kuchi. Tinch holatda u og'irlik kuchiga teng, lekin tezlanish paydo bo'lishi bilan farq qila boshlaydi.\n\nLift yuqoriga tezlanish bilan ko'tarilsa vazn ortadi, pastga tezlanish bilan tushsa kamayadi. Agar lift erkin tushsa, tayanch reaksiyasi nolga aylanadi va to'liq vaznsizlik holati vujudga keladi. Kosmonavtlarning orbitada suzib yurishi ham aynan shu sabab bilan izohlanadi.\n\n### Hayotiy misol\nTez ko'tarilayotgan liftda tarozida turgan odam o'z og'irligidan kattaroq qiymatni ko'radi.",
        "formulas": [
          {
            "latex": "W = m g",
            "label": "Og'irlik kuchi"
          },
          {
            "latex": "N = m(g + a)",
            "label": "Yuqoriga tezlanishda vazn"
          },
          {
            "latex": "N = m(g - a)",
            "label": "Pastga tezlanishda vazn"
          },
          {
            "latex": "N = 0",
            "label": "Vaznsizlik (a = g)"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "N = m(g + a)",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 1,
            "max": 150,
            "step": 1,
            "value": 70
          },
          "paramB": {
            "key": "a",
            "label": "Lift tezlanishi a",
            "unit": "m/s²",
            "min": -9.8,
            "max": 9.8,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "2.8",
        "slug": "kuchlar-muvozanati",
        "order": 8,
        "titleUz": "Kuchlar muvozanati",
        "titleEn": "Equilibrium of forces",
        "difficulty": "ORTA",
        "summary": "Bir nuqtaga qo'yilgan kuchlar yig'indisi nolga teng bo'lish sharti.",
        "keywords": [
          "muvozanat",
          "natijaviy kuch",
          "kuch poligoni",
          "equilibrium"
        ],
        "theory": "Jism muvozanatda bo'lishi uchun unga qo'yilgan barcha kuchlarning vektor yig'indisi nolga teng bo'lishi kerak. Bu holda jism yo tinch turadi, yo tekis to'g'ri chiziqli harakatlanadi.\n\nAmalda muvozanat shartini tekshirishning ikki yo'li bor. Birinchisi — grafik usul: kuch vektorlarini ketma-ket qo'ysak, ular yopiq ko'pburchak hosil qilishi kerak. Ikkinchisi — analitik usul: kuchlarni koordinata o'qlariga proyeksiyalab, har bir o'q bo'yicha yig'indini nolga tenglashtirish.\n\nUch kuch muvozanatda bo'lganda ular albatta bir tekislikda yotadi va uchburchak hosil qiladi. Natijaviy kuchni muvozanatlovchi kuch unga teng, lekin qarama-qarshi yo'nalgan bo'ladi.\n\n### Hayotiy misol\nIkki ustunga tortilgan simda osilgan chiroq, ko'prik trosslari va arqon tortish o'yinidagi kuchlar — barchasi shu shart asosida hisoblanadi.",
        "formulas": [
          {
            "latex": "\\sum \\vec{F} = 0",
            "label": "Muvozanat sharti"
          },
          {
            "latex": "\\sum F_x = 0",
            "label": "x o‘qi bo‘yicha"
          },
          {
            "latex": "\\sum F_y = 0",
            "label": "y o‘qi bo‘yicha"
          },
          {
            "latex": "F_R = \\sqrt{F_x^2 + F_y^2}",
            "label": "Natijaviy kuch"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "\\sum \\vec{F} = 0",
          "paramA": {
            "key": "F1",
            "label": "Birinchi kuch F1",
            "unit": "N",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "angle",
            "label": "Orasidagi burchak",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 90
          }
        }
      }
    ]
  },
  {
    "code": "3",
    "slug": "ish-energiya-quvvat",
    "order": 3,
    "titleUz": "Ish, energiya va quvvat",
    "titleEn": "Work, energy and power",
    "description": "Mexanik ish, kinetik va potensial energiya, energiya saqlanish qonuni hamda quvvat tushunchasi.",
    "icon": "battery-charging",
    "color": "#F59E0B",
    "topics": [
      {
        "code": "3.1",
        "slug": "mexanik-ish",
        "order": 1,
        "titleUz": "Mexanik ish",
        "titleEn": "Mechanical work",
        "difficulty": "OSON",
        "summary": "Kuch va ko'chishning skalyar ko'paytmasi; musbat, manfiy va nol ish.",
        "keywords": [
          "ish",
          "joul",
          "kuch",
          "ko'chish",
          "work",
          "skalyar ko‘paytma"
        ],
        "theory": "Mexanik ish kuch jismni ko'chirganda bajariladi va kuch, ko'chish hamda ular orasidagi burchak kosinusining ko'paytmasiga teng. Ish skalyar kattalik bo'lib, joulda o'lchanadi.\n\nBurchakka qarab ish uch xil bo'ladi. Kuch ko'chish bilan bir yo'nalishda bo'lsa ish musbat: kuch jismga energiya beradi. Kuch qarama-qarshi yo'nalgan bo'lsa ish manfiy: ishqalanish kuchi odatda manfiy ish bajaradi. Kuch ko'chishga perpendikulyar bo'lsa ish nolga teng.\n\nShu sababli og'ir sumkani gorizontal yo'lda ko'tarib borganda og'irlik kuchi hech qanday ish bajarmaydi, chunki u pastga, ko'chish esa yon tomonga yo'nalgan.\n\nKuch o'zgaruvchan bo'lsa, ish kuch-ko'chish grafigi ostidagi yuza sifatida topiladi.\n\n### Hayotiy misol\nYukni ikkinchi qavatga ko'tarish uchun bajarilgan ish uni qaysi zina orqali ko'targaningizga bog'liq emas — faqat balandlik muhim.",
        "formulas": [
          {
            "latex": "W = F s \\cos\\theta",
            "label": "Mexanik ish"
          },
          {
            "latex": "W = \\vec{F} \\cdot \\vec{s}",
            "label": "Vektor ko‘rinishi"
          },
          {
            "latex": "W = \\Delta E_k",
            "label": "Ish-energiya teoremasi"
          },
          {
            "latex": "1\\ \\text{J} = 1\\ \\text{N} \\cdot \\text{m}",
            "label": "Birlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F59E0B",
          "formula": "W = F s \\cos\\theta",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 200,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "theta",
            "label": "Burchak θ",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 30
          }
        }
      },
      {
        "code": "3.2",
        "slug": "kinetik-energiya",
        "order": 2,
        "titleUz": "Kinetik energiya",
        "titleEn": "Kinetic energy",
        "difficulty": "OSON",
        "summary": "Harakat energiyasi va uning tezlik kvadratiga bog'liqligi.",
        "keywords": [
          "kinetik energiya",
          "harakat energiyasi",
          "tezlik kvadrati",
          "kinetic energy"
        ],
        "theory": "Kinetik energiya — jismning harakati tufayli ega bo'lgan energiyasi. U massaga to'g'ri proporsional va tezlik kvadratiga proporsional.\n\nTezlik kvadratiga bog'liqlik juda muhim amaliy oqibatlarga ega. Tezlik ikki barobar ortsa, kinetik energiya to'rt barobar ortadi; uch barobar ortsa — to'qqiz barobar. Aynan shu sabab yuqori tezlikdagi avtohalokatlar nomutanosib darajada xavfli bo'ladi.\n\nKinetik energiya har doim musbat yoki nolga teng, chunki tezlik kvadratga ko'tariladi. U skalyar kattalik: yo'nalishga bog'liq emas.\n\nIsh-energiya teoremasiga ko'ra, jismga bajarilgan to'liq ish uning kinetik energiyasi o'zgarishiga teng. Bu teorema ko'plab masalalarni Nyuton qonunlarisiz yechish imkonini beradi.\n\n### Hayotiy misol\nShahar ichida 60 km/soat o'rniga 80 km/soat tezlikda ketish kinetik energiyani deyarli ikki barobar oshiradi — tormozlash masofasi ham shunga mos ravishda uzayadi.",
        "formulas": [
          {
            "latex": "E_k = \\frac{m v^2}{2}",
            "label": "Kinetik energiya"
          },
          {
            "latex": "E_k = \\frac{p^2}{2m}",
            "label": "Impuls orqali"
          },
          {
            "latex": "W = \\Delta E_k = E_{k2} - E_{k1}",
            "label": "Ish-energiya teoremasi"
          },
          {
            "latex": "v = \\sqrt{\\frac{2 E_k}{m}}",
            "label": "Tezlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F59E0B",
          "formula": "E_k = \\frac{m v^2}{2}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 100,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 0,
            "max": 40,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "3.3",
        "slug": "gravitatsion-potensial-energiya",
        "order": 3,
        "titleUz": "Gravitatsion potensial energiya",
        "titleEn": "Gravitational potential energy",
        "difficulty": "OSON",
        "summary": "Yer sirtiga yaqin balandlikdagi jismning energiyasi: Ep = mgh.",
        "keywords": [
          "potensial energiya",
          "balandlik",
          "mgh",
          "nol sath",
          "potential energy"
        ],
        "theory": "Gravitatsion potensial energiya jismning tanlangan nol sathdan balandligi tufayli ega bo'lgan energiyasidir. Yer sirtiga yaqin masofalarda u massa, erkin tushish tezlanishi va balandlikning ko'paytmasiga teng.\n\nMuhim jihat: potensial energiyaning mutlaq qiymati emas, balki o'zgarishi ma'noga ega. Nol sathni ixtiyoriy tanlash mumkin — stol usti, pol yoki yer sathi. Nol sath ostida potensial energiya manfiy bo'ladi.\n\nOg'irlik kuchi konservativ kuch hisoblanadi: u bajargan ish faqat boshlang'ich va oxirgi balandliklarga bog'liq, yo'lning shakliga esa bog'liq emas. Shuning uchun jismni tik ko'tarish yoki uzun qiya yo'l bilan ko'tarish bir xil ish talab qiladi.\n\n### Hayotiy misol\nGidroelektr stansiyalar aynan shu energiyadan foydalanadi: to'g'ondagi suv balandlikdan tushib, potensial energiyasini turbinaning harakat energiyasiga aylantiradi.",
        "formulas": [
          {
            "latex": "E_p = m g h",
            "label": "Potensial energiya"
          },
          {
            "latex": "\\Delta E_p = m g \\Delta h",
            "label": "O'zgarishi"
          },
          {
            "latex": "W = -\\Delta E_p",
            "label": "Og'irlik kuchi ishi"
          },
          {
            "latex": "h = \\frac{E_p}{m g}",
            "label": "Balandlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F59E0B",
          "formula": "E_p = m g h",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 100,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "m",
            "min": 0,
            "max": 50,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "3.4",
        "slug": "elastik-potensial-energiya",
        "order": 4,
        "titleUz": "Elastik potensial energiya",
        "titleEn": "Elastic potential energy",
        "difficulty": "ORTA",
        "summary": "Deformatsiyalangan prujinada to'plangan energiya va uning kvadratik bog'liqligi.",
        "keywords": [
          "elastik energiya",
          "prujina",
          "deformatsiya",
          "bikrlik",
          "elastic energy"
        ],
        "theory": "Prujina cho'zilganda yoki siqilganda unda potensial energiya to'planadi. Bu energiya bikrlik koeffitsiyenti va deformatsiya kvadratining ko'paytmasining yarmiga teng.\n\nKvadratik bog'liqlik shuni anglatadiki, deformatsiyani ikki barobar oshirsak, to'plangan energiya to'rt barobar ortadi. Shuning uchun kamonni ikki barobar ko'proq tortish o'qqa to'rt barobar ko'p energiya beradi.\n\nEnergiya deformatsiya ishorasiga bog'liq emas: prujina 5 sm cho'zilganda ham, 5 sm siqilganda ham bir xil energiya saqlaydi, chunki kattalik kvadratga ko'tariladi.\n\nFormula Guk qonunidan kelib chiqadi: kuch-cho'zilish grafigi to'g'ri chiziq bo'lgani uchun uning ostidagi yuza uchburchak shaklida bo'ladi va aynan shu yuza bajarilgan ishni beradi.\n\n### Hayotiy misol\nBatut, poyabzal tagligi, avtomobil bamperi va mexanik soat prujinasi — barchasi energiyani vaqtincha saqlab, keyin qaytaradi.",
        "formulas": [
          {
            "latex": "E_p = \\frac{k x^2}{2}",
            "label": "Elastik energiya"
          },
          {
            "latex": "F = k x",
            "label": "Elastik kuch"
          },
          {
            "latex": "W = \\frac{k x^2}{2}",
            "label": "Deformatsiya ishi"
          },
          {
            "latex": "x = \\sqrt{\\frac{2 E_p}{k}}",
            "label": "Cho'zilish"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#F59E0B",
          "formula": "E_p = \\frac{k x^2}{2}",
          "paramA": {
            "key": "k",
            "label": "Bikrlik k",
            "unit": "N/m",
            "min": 10,
            "max": 800,
            "step": 10,
            "value": 200
          },
          "paramB": {
            "key": "x",
            "label": "Deformatsiya x",
            "unit": "m",
            "min": 0,
            "max": 0.5,
            "step": 0.01,
            "value": 0.2
          }
        }
      },
      {
        "code": "3.5",
        "slug": "energiya-saqlanish-qonuni",
        "order": 5,
        "titleUz": "Energiya saqlanish qonuni",
        "titleEn": "Conservation of energy",
        "difficulty": "ORTA",
        "summary": "To'liq mexanik energiyaning o'zgarmasligi va energiya turlarining bir-biriga o'tishi.",
        "keywords": [
          "saqlanish qonuni",
          "mexanik energiya",
          "mayatnik",
          "conservation"
        ],
        "theory": "Ishqalanish va boshqa dissipativ kuchlar bo'lmaganda jismning to'liq mexanik energiyasi — kinetik va potensial energiyalar yig'indisi — o'zgarmas bo'lib qoladi. Energiya yo'qolmaydi, faqat bir turdan ikkinchisiga aylanadi.\n\nMayatnik eng yaqqol misol. Eng chekka nuqtada tezlik nolga teng va butun energiya potensial ko'rinishda bo'ladi. Muvozanat holatidan o'tayotganda balandlik minimal, tezlik esa maksimal — energiya to'liq kinetikka aylanadi. Oraliq nuqtalarda ikkalasi ham mavjud, lekin yig'indi doim bir xil.\n\nReal sharoitda ishqalanish energiyaning bir qismini issiqlikka aylantiradi, shuning uchun tebranishlar asta-sekin so'nadi. Lekin energiya baribir yo'qolmaydi — u shunchaki mexanik bo'lmagan shaklga o'tadi.\n\n### Hayotiy misol\nAmerika gorkasida vagon eng yuqori nuqtadan boshlaydi va keyingi tepaliklar undan past bo'ladi, chunki energiyaning bir qismi ishqalanishga sarflanadi.",
        "formulas": [
          {
            "latex": "E = E_k + E_p = \\text{const}",
            "label": "To'liq energiya"
          },
          {
            "latex": "\\frac{m v_1^2}{2} + m g h_1 = \\frac{m v_2^2}{2} + m g h_2",
            "label": "Ikki nuqta uchun"
          },
          {
            "latex": "v = \\sqrt{2 g h}",
            "label": "Balandlikdan tushish tezligi"
          },
          {
            "latex": "\\Delta E = -F_{ishq} s",
            "label": "Ishqalanish bilan"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#F59E0B",
          "formula": "E_k + E_p = \\text{const}",
          "paramA": {
            "key": "h",
            "label": "Boshlang'ich balandlik",
            "unit": "m",
            "min": 0.5,
            "max": 30,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "3.6",
        "slug": "quvvat",
        "order": 6,
        "titleUz": "Quvvat",
        "titleEn": "Power",
        "difficulty": "OSON",
        "summary": "Ish bajarish tezligi, vatt birligi va samaradorlik.",
        "keywords": [
          "quvvat",
          "vatt",
          "samaradorlik",
          "ot kuchi",
          "power"
        ],
        "theory": "Quvvat ish bajarish tezligini ko'rsatadi va bajarilgan ishning shu ishga ketgan vaqtga nisbatiga teng. Vattda o'lchanadi: 1 vatt — bu 1 sekundda 1 joul ish bajarish.\n\nMuhim tushuncha: bir xil ishni turli quvvat bilan bajarish mumkin. Yukni ikkinchi qavatga bir daqiqada yoki o'n daqiqada ko'tarish bir xil ish talab qiladi, lekin quvvat o'n barobar farq qiladi.\n\nO'zgarmas tezlikda harakatda quvvatni kuch va tezlik ko'paytmasi orqali ham hisoblash mumkin. Bu formula avtomobil dvigateli uchun juda qulay: yuqori tezlikda havo qarshiligini yengish uchun ancha katta quvvat kerak bo'ladi.\n\nReal qurilmalarda foydali ish sarflangan ishdan doimo kichik. Ularning nisbati samaradorlikni beradi va u har doim yuz foizdan kam bo'ladi.\n\n### Hayotiy misol\n100 vattli lampa va 2000 vattli choynak bir xil vaqtda juda turlicha miqdorda energiya sarflaydi.",
        "formulas": [
          {
            "latex": "P = \\frac{W}{t}",
            "label": "Quvvat"
          },
          {
            "latex": "P = F v",
            "label": "Kuch va tezlik orqali"
          },
          {
            "latex": "\\eta = \\frac{P_{foydali}}{P_{sarflangan}}",
            "label": "Samaradorlik"
          },
          {
            "latex": "1\\ \\text{W} = 1\\ \\text{J/s}",
            "label": "Birlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F59E0B",
          "formula": "P = F v",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 2000,
            "step": 10,
            "value": 500
          },
          "paramB": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 0,
            "max": 40,
            "step": 0.5,
            "value": 15
          }
        }
      }
    ]
  },
  {
    "code": "4",
    "slug": "impuls-toqnashish",
    "order": 4,
    "titleUz": "Impuls va to'qnashish",
    "titleEn": "Momentum and collisions",
    "description": "Impuls, kuch impulsi, impuls saqlanish qonuni va turli xil to'qnashish turlari.",
    "icon": "circle-dot",
    "color": "#8B5CF6",
    "topics": [
      {
        "code": "4.1",
        "slug": "impuls-tushunchasi",
        "order": 1,
        "titleUz": "Impuls tushunchasi",
        "titleEn": "Momentum",
        "difficulty": "OSON",
        "summary": "Massa va tezlik ko'paytmasi sifatidagi vektor kattalik.",
        "keywords": [
          "impuls",
          "harakat miqdori",
          "momentum",
          "vektor",
          "kg m/s"
        ],
        "theory": "Impuls jismning harakat miqdorini tavsiflaydi va massa bilan tezlikning ko'paytmasiga teng. Bu vektor kattalik: yo'nalishi har doim tezlik yo'nalishi bilan bir xil bo'ladi.\n\nImpuls jismni to'xtatish qanchalik qiyinligini ko'rsatadi. Sekin harakatlanayotgan og'ir yuk mashinasi va tez uchayotgan yengil o'q bir xil impulsga ega bo'lishi mumkin — ikkalasini to'xtatish uchun ham bir xil kuch impulsi kerak bo'ladi.\n\nKinetik energiyadan farqli o'laroq, impuls yo'nalishni hisobga oladi. Qarama-qarshi yo'nalishda harakatlanayotgan bir xil ikki jismning umumiy impulsi nolga teng, lekin kinetik energiyasi noldan katta. Aynan shu farq to'qnashishlarni tahlil qilishda hal qiluvchi rol o'ynaydi.\n\nImpuls kilogramm-metr bo'lingan sekundda o'lchanadi.\n\n### Hayotiy misol\nFutbol to'pini to'xtatish oson, lekin xuddi shu tezlikda kelayotgan bouling sharini to'xtatish deyarli imkonsiz — massalar farqi impulsda aks etadi.",
        "formulas": [
          {
            "latex": "\\vec{p} = m \\vec{v}",
            "label": "Impuls"
          },
          {
            "latex": "p = \\sqrt{p_x^2 + p_y^2}",
            "label": "Impuls moduli"
          },
          {
            "latex": "E_k = \\frac{p^2}{2m}",
            "label": "Kinetik energiya bilan"
          },
          {
            "latex": "[p] = \\text{kg} \\cdot \\text{m/s}",
            "label": "Birlik"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#8B5CF6",
          "formula": "\\vec{p} = m \\vec{v}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 50,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": -30,
            "max": 30,
            "step": 0.5,
            "value": 12
          }
        }
      },
      {
        "code": "4.2",
        "slug": "kuch-impulsi",
        "order": 2,
        "titleUz": "Kuch impulsi",
        "titleEn": "Impulse of force",
        "difficulty": "ORTA",
        "summary": "Kuch va ta'sir vaqti ko'paytmasi hamda impuls o'zgarishi bilan bog'lanishi.",
        "keywords": [
          "kuch impulsi",
          "impulse",
          "ta'sir vaqti",
          "zarba",
          "xavfsizlik yostiqchasi"
        ],
        "theory": "Kuch impulsi kuchning ta'sir vaqti bilan ko'paytmasiga teng va u jism impulsining o'zgarishini beradi. Bu bog'lanish impuls o'zgarishi haqidagi teorema deb ataladi.\n\nTeoremaning amaliy ahamiyati juda katta. Impuls o'zgarishi qat'iy belgilangan bo'lsa, ta'sir vaqtini uzaytirish orqali kuchni kamaytirish mumkin. Aynan shu prinsip barcha zarbani yumshatuvchi qurilmalar asosida yotadi.\n\nKuch o'zgaruvchan bo'lganda kuch impulsi kuch-vaqt grafigi ostidagi yuza sifatida topiladi. Real zarbalarda kuch juda qisqa vaqt ichida keskin ortib, so'ng kamayadi — grafik o'tkir cho'qqi shaklida bo'ladi.\n\n### Hayotiy misol\nAvtomobil xavfsizlik yostiqchasi to'qnashuv vaqtini bir necha o'n barobar uzaytiradi va shu hisobga odamga ta'sir qiluvchi kuchni keskin kamaytiradi. Sportchi tushishda tizzasini bukishi ham xuddi shu maqsadga xizmat qiladi.",
        "formulas": [
          {
            "latex": "\\vec{J} = \\vec{F} \\Delta t",
            "label": "Kuch impulsi"
          },
          {
            "latex": "\\vec{J} = \\Delta \\vec{p}",
            "label": "Impuls o'zgarishi teoremasi"
          },
          {
            "latex": "F \\Delta t = m v_2 - m v_1",
            "label": "Kengaytirilgan ko‘rinish"
          },
          {
            "latex": "F_{ort} = \\frac{\\Delta p}{\\Delta t}",
            "label": "O'rtacha kuch"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "F \\Delta t = \\Delta p",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 5000,
            "step": 10,
            "value": 500
          },
          "paramB": {
            "key": "dt",
            "label": "Ta'sir vaqti Δt",
            "unit": "s",
            "min": 0.001,
            "max": 2,
            "step": 0.001,
            "value": 0.1
          }
        }
      },
      {
        "code": "4.3",
        "slug": "impuls-saqlanish-qonuni",
        "order": 3,
        "titleUz": "Impuls saqlanish qonuni",
        "titleEn": "Conservation of momentum",
        "difficulty": "ORTA",
        "summary": "Yopiq sistemada umumiy impulsning o'zgarmasligi.",
        "keywords": [
          "saqlanish qonuni",
          "yopiq sistema",
          "reaktiv harakat",
          "momentum conservation"
        ],
        "theory": "Tashqi kuchlar ta'sir qilmaydigan yoki ular bir-birini muvozanatlaydigan sistemada jismlarning umumiy impulsi o'zgarmas bo'lib qoladi. Bunday sistema yopiq sistema deb ataladi.\n\nQonun Nyutonning uchinchi qonunidan kelib chiqadi: sistema ichidagi jismlar bir-biriga teng va qarama-qarshi kuchlar bilan ta'sir qilgani uchun ularning impuls o'zgarishlari ham teng va qarama-qarshi bo'ladi, yig'indi esa o'zgarmaydi.\n\nImpuls vektor bo'lgani sababli saqlanish qonuni har bir koordinata o'qi bo'yicha alohida bajariladi. Ikki o'lchovli masalalarda gorizontal va vertikal tashkil etuvchilar mustaqil ravishda yoziladi.\n\nQonun to'qnashish, portlash va reaktiv harakat masalalarida ishlaydi, hatto o'zaro ta'sir kuchlari noma'lum bo'lganda ham.\n\n### Hayotiy misol\nMiltiqdan o'q uzilganda o'q oldinga, miltiq esa orqaga tepadi. Kosmik kemaning dvigatelsiz manevr qilishi ham shu qonun asosida.",
        "formulas": [
          {
            "latex": "\\sum \\vec{p}_{boshl} = \\sum \\vec{p}_{oxir}",
            "label": "Saqlanish qonuni"
          },
          {
            "latex": "m_1 v_1 + m_2 v_2 = m_1 v_1’ + m_2 v_2’",
            "label": "Ikki jism uchun"
          },
          {
            "latex": "\\sum p_x = \\text{const}",
            "label": "x o‘qi bo‘yicha"
          },
          {
            "latex": "0 = m_1 v_1 + m_2 v_2",
            "label": "Portlash (tinch holatdan)"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "\\sum \\vec{p} = \\text{const}",
          "paramA": {
            "key": "m1",
            "label": "Birinchi massa m1",
            "unit": "kg",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 2
          },
          "paramB": {
            "key": "m2",
            "label": "Ikkinchi massa m2",
            "unit": "kg",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 8
          }
        }
      },
      {
        "code": "4.4",
        "slug": "elastik-toqnashish",
        "order": 4,
        "titleUz": "Elastik to'qnashish",
        "titleEn": "Elastic collision",
        "difficulty": "QIYIN",
        "summary": "Ham impuls, ham kinetik energiya saqlanadigan to'qnashish turi.",
        "keywords": [
          "elastik toqnashish",
          "billiard",
          "restitution",
          "elastic collision"
        ],
        "theory": "Elastik to'qnashishda ham impuls, ham kinetik energiya to'liq saqlanadi. Bu ideallashtirilgan holat bo'lib, unda jismlar deformatsiyalanmaydi va issiqlik ajralmaydi.\n\nIkki tenglamani birga yechish orqali to'qnashishdan keyingi tezliklar uchun aniq formulalar olinadi. Natijalar juda qiziq. Massalar teng bo'lsa, jismlar tezliklarini bir-biriga almashtiradi: harakatdagi shar to'xtaydi, tinch turgani esa uning tezligi bilan uchib ketadi.\n\nYengil jism og'ir jismga urilsa, u deyarli o'z tezligi bilan orqaga qaytadi. Aksincha, og'ir jism yengiliga urilsa, deyarli sekinlashmaydi, yengil jism esa ikki barobar tezlik oladi.\n\nElastiklik koeffitsiyenti bunday to'qnashishda birga teng bo'ladi.\n\n### Hayotiy misol\nBilliard sharlari va Nyuton beshigi deb ataladigan sharchali qurilma elastik to'qnashishga eng yaqin misollar hisoblanadi.",
        "formulas": [
          {
            "latex": "m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2",
            "label": "Impuls saqlanishi"
          },
          {
            "latex": "\\frac{m_1 v_1^2}{2} + \\frac{m_2 v_2^2}{2} = \\frac{m_1 u_1^2}{2} + \\frac{m_2 u_2^2}{2}",
            "label": "Energiya saqlanishi"
          },
          {
            "latex": "u_1 = \\frac{(m_1 - m_2) v_1 + 2 m_2 v_2}{m_1 + m_2}",
            "label": "Birinchi jism tezligi"
          },
          {
            "latex": "e = 1",
            "label": "Elastiklik koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "e = 1",
          "paramA": {
            "key": "m1",
            "label": "Birinchi massa m1",
            "unit": "kg",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 4
          },
          "paramB": {
            "key": "v1",
            "label": "Birinchi tezlik v1",
            "unit": "m/s",
            "min": 0,
            "max": 20,
            "step": 0.5,
            "value": 8
          }
        }
      },
      {
        "code": "4.5",
        "slug": "noelastik-toqnashish",
        "order": 5,
        "titleUz": "Noelastik to'qnashish",
        "titleEn": "Perfectly inelastic collision",
        "difficulty": "ORTA",
        "summary": "Jismlar birikib ketadigan, kinetik energiyaning bir qismi yo'qoladigan to'qnashish.",
        "keywords": [
          "noelastik",
          "birikish",
          "energiya yoqolishi",
          "inelastic collision"
        ],
        "theory": "Mutlaqo noelastik to'qnashishda jismlar to'qnashgandan keyin birikib, birgalikda bir xil tezlik bilan harakatlanadi. Impuls saqlanish qonuni bu yerda ham bajariladi va u umumiy tezlikni topish uchun yetarli.\n\nKinetik energiya esa saqlanmaydi. Uning bir qismi jismlarning deformatsiyasiga, issiqlik ajralishiga va tovushga sarflanadi. Yo'qolgan energiyani boshlang'ich va oxirgi kinetik energiyalar ayirmasi sifatida hisoblash mumkin.\n\nMassalar teng va jismlar bir-biriga qarama-qarshi bir xil tezlikda kelsa, ular to'qnashgandan keyin butunlay to'xtaydi va butun kinetik energiya yo'qoladi. Bu impuls saqlanishiga zid emas, chunki umumiy impuls dastlab ham nolga teng edi.\n\nElastiklik koeffitsiyenti bunday to'qnashishda nolga teng.\n\n### Hayotiy misol\nLoyga botgan o'q, birikib ketgan ikki vagon va plastilin sharchalarining urilishi — barchasi noelastik to'qnashish.",
        "formulas": [
          {
            "latex": "m_1 v_1 + m_2 v_2 = (m_1 + m_2) u",
            "label": "Impuls saqlanishi"
          },
          {
            "latex": "u = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}",
            "label": "Umumiy tezlik"
          },
          {
            "latex": "\\Delta E_k = E_{k1} - E_{k2}",
            "label": "Yo'qolgan energiya"
          },
          {
            "latex": "e = 0",
            "label": "Elastiklik koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "u = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}",
          "paramA": {
            "key": "m1",
            "label": "Birinchi massa m1",
            "unit": "kg",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 3
          },
          "paramB": {
            "key": "v1",
            "label": "Birinchi tezlik v1",
            "unit": "m/s",
            "min": 0,
            "max": 20,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "4.6",
        "slug": "qisman-elastik-toqnashish",
        "order": 6,
        "titleUz": "Qisman elastik to'qnashish",
        "titleEn": "Partially elastic collision",
        "difficulty": "QIYIN",
        "summary": "Elastiklik koeffitsiyenti nol bilan bir orasida bo'lgan real to'qnashishlar.",
        "keywords": [
          "restitution",
          "elastiklik koeffitsiyenti",
          "sakrash balandligi",
          "real toqnashish"
        ],
        "theory": "Real hayotdagi to'qnashishlarning aksariyati na to'liq elastik, na to'liq noelastik bo'ladi. Ularni tavsiflash uchun elastiklik (restitutsiya) koeffitsiyenti kiritiladi — u to'qnashishdan keyingi va oldingi nisbiy tezliklar nisbatiga teng.\n\nKoeffitsiyent birga teng bo'lsa to'qnashish elastik, nolga teng bo'lsa mutlaqo noelastik. Oraliq qiymatlar qanchalik ko'p energiya yo'qolganini ko'rsatadi: koeffitsiyent kichraygan sari yo'qotish ortadi.\n\nKoeffitsiyentni o'lchashning eng oddiy usuli — to'pni ma'lum balandlikdan tashlab, sakrash balandligini o'lchash. Koeffitsiyent balandliklar nisbatining kvadrat ildiziga teng bo'ladi.\n\nKoeffitsiyent materialga bog'liq: po'lat va rezina uchun yuqori, plastilin va qum uchun juda past.\n\n### Hayotiy misol\nBasketbol to'pi taxminan 0,75 koeffitsiyentga ega — shuning uchun har sakrashda balandlik sezilarli kamayadi.",
        "formulas": [
          {
            "latex": "e = \\frac{u_2 - u_1}{v_1 - v_2}",
            "label": "Elastiklik koeffitsiyenti"
          },
          {
            "latex": "0 < e < 1",
            "label": "Qisman elastik shart"
          },
          {
            "latex": "e = \\sqrt{\\frac{h_2}{h_1}}",
            "label": "Sakrash balandligi orqali"
          },
          {
            "latex": "h_n = h_0 e^{2n}",
            "label": "n-sakrash balandligi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "e = \\sqrt{\\frac{h_2}{h_1}}",
          "paramA": {
            "key": "e",
            "label": "Koeffitsiyent e",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.01,
            "value": 0.75
          },
          "paramB": {
            "key": "h0",
            "label": "Boshlang'ich balandlik",
            "unit": "m",
            "min": 0.2,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "4.7",
        "slug": "ikki-olchovli-toqnashish",
        "order": 7,
        "titleUz": "Ikki o'lchovli to'qnashish",
        "titleEn": "Two-dimensional collision",
        "difficulty": "QIYIN",
        "summary": "Burchak ostidagi to'qnashishlar va impuls komponentlarining alohida saqlanishi.",
        "keywords": [
          "2D toqnashish",
          "burchakli urilish",
          "billiard",
          "komponentlar"
        ],
        "theory": "Jismlar bir to'g'ri chiziq bo'ylab emas, balki burchak ostida to'qnashsa, masala ikki o'lchovli bo'ladi. Impuls vektor kattalik bo'lgani uchun saqlanish qonuni har bir o'q bo'yicha alohida yoziladi: gorizontal komponentlar yig'indisi ham, vertikal komponentlar yig'indisi ham o'zgarmaydi.\n\nShunday qilib, ikkita mustaqil tenglama hosil bo'ladi. Elastik to'qnashishda ularga energiya saqlanish tenglamasi ham qo'shiladi.\n\nAlohida qiziq holat: bir xil massali ikki shardan biri tinch turganda elastik to'qnashsa, ular to'qnashishdan keyin har doim bir-biriga aniq to'g'ri burchak ostida uchib ketadi. Bu natija billiard o'yinchilariga yaxshi tanish.\n\nMasalalarni yechishda tezlik vektorlarini komponentlarga ajratish eng muhim qadam hisoblanadi.\n\n### Hayotiy misol\nBilliard sharlarining urilishi, atom yadrolarining sochilish tajribalari va yo'l chorrahasidagi avtomobil to'qnashuvi ekspertizasi.",
        "formulas": [
          {
            "latex": "m_1 v_{1x} + m_2 v_{2x} = m_1 u_{1x} + m_2 u_{2x}",
            "label": "x bo‘yicha saqlanish"
          },
          {
            "latex": "m_1 v_{1y} + m_2 v_{2y} = m_1 u_{1y} + m_2 u_{2y}",
            "label": "y bo‘yicha saqlanish"
          },
          {
            "latex": "v_x = v \\cos\\theta",
            "label": "Komponentga ajratish"
          },
          {
            "latex": "\\theta_1 + \\theta_2 = 90^\\circ",
            "label": "Teng massalar uchun"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#8B5CF6",
          "formula": "\\theta_1 + \\theta_2 = 90^\\circ",
          "paramA": {
            "key": "v1",
            "label": "Urilish tezligi v1",
            "unit": "m/s",
            "min": 1,
            "max": 20,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "theta",
            "label": "Urilish burchagi",
            "unit": "°",
            "min": 0,
            "max": 80,
            "step": 1,
            "value": 30
          }
        }
      }
    ]
  },
  {
    "code": "5",
    "slug": "aylanma-harakat",
    "order": 5,
    "titleUz": "Aylanma harakat",
    "titleEn": "Rotational motion",
    "description": "Markazga intiluvchi kuch, inersiya momenti, aylanma energiya va impuls momenti saqlanishi.",
    "icon": "refresh-cw",
    "color": "#06B6D4",
    "topics": [
      {
        "code": "5.1",
        "slug": "markazga-intiluvchi-kuch",
        "order": 1,
        "titleUz": "Markazga intiluvchi kuch",
        "titleEn": "Centripetal force",
        "difficulty": "ORTA",
        "summary": "Aylana bo'ylab harakatni saqlab turuvchi, markazga yo'nalgan kuch.",
        "keywords": [
          "markazga intiluvchi",
          "centripetal",
          "aylana",
          "burilish",
          "ip taranglik"
        ],
        "theory": "Jism aylana bo'ylab harakatlanishi uchun unga markazga yo'nalgan kuch ta'sir qilishi shart. Bu kuch tezlik modulini o'zgartirmaydi, faqat uning yo'nalishini uzluksiz burib turadi.\n\nMarkazga intiluvchi kuch alohida tabiatga ega kuch emas — u har doim mavjud kuchlardan biri yoki ularning natijasi bo'ladi. Ipga bog'langan sharda bu ipning taranglik kuchi, burilishdagi avtomobilda ishqalanish kuchi, sun'iy yo'ldoshda esa tortishish kuchi.\n\nKuch tezlik kvadratiga proporsional: tezlik ikki barobar ortsa, kerakli kuch to'rt barobar ortadi. Radius kattalashsa esa kuch kamayadi. Aynan shu sabab keskin burilishlarni sekin bosib o'tish kerak.\n\nKerakli kuch yetishmasa, jism aylana bo'ylab qola olmaydi va urinma bo'ylab uchib chiqadi.\n\n### Hayotiy misol\nMuzli yo'lda burilishda ishqalanish yetishmasa avtomobil to'g'riga sirg'alib ketadi — bu markazga intiluvchi kuchning yetishmasligi.",
        "formulas": [
          {
            "latex": "F_c = \\frac{m v^2}{r}",
            "label": "Markazga intiluvchi kuch"
          },
          {
            "latex": "F_c = m \\omega^2 r",
            "label": "Burchak tezligi orqali"
          },
          {
            "latex": "a_c = \\frac{v^2}{r}",
            "label": "Markazga intiluvchi tezlanish"
          },
          {
            "latex": "v = \\sqrt{\\mu g r}",
            "label": "Burilishdagi maksimal tezlik"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "F_c = \\frac{m v^2}{r}",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 1,
            "max": 30,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "r",
            "label": "Radius r",
            "unit": "m",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "5.2",
        "slug": "markazdan-qochuvchi-kuch",
        "order": 2,
        "titleUz": "Markazdan qochuvchi kuch",
        "titleEn": "Centrifugal force",
        "difficulty": "ORTA",
        "summary": "Aylanuvchi sanoq sistemasida paydo bo'ladigan soxta (inersiya) kuchi.",
        "keywords": [
          "markazdan qochuvchi",
          "centrifugal",
          "soxta kuch",
          "noinertial sistema"
        ],
        "theory": "Markazdan qochuvchi kuch faqat aylanuvchi sanoq sistemasida kuzatiladi va soxta yoki inersiya kuchi deb ataladi. Uni hosil qiluvchi biror jism yo'q, shuning uchun unga aks ta'sir kuchi ham mavjud emas.\n\nTashqi kuzatuvchi uchun manzara boshqacha: u faqat markazga intiluvchi kuchni ko'radi va yo'lovchining tanasi inersiya tufayli to'g'ri chiziq bo'ylab harakatlanishga urinayotganini tushuntiradi. Ikkala tavsif ham to'g'ri, shunchaki turli sanoq sistemalarida.\n\nBu kuch kattaligi bo'yicha markazga intiluvchi kuchga teng, lekin markazdan tashqariga yo'nalgan.\n\nYer aylanishi tufayli yuzaga keladigan Koriolis effekti ham xuddi shunday soxta kuch bo'lib, siklonlarning aylanish yo'nalishini belgilaydi.\n\n### Hayotiy misol\nMarkazdan qochuvchi kuch tibbiyot laboratoriyalarida qon tarkibini ajratuvchi sentrifugalarda va kir yuvish mashinasining suv siqish rejimida ishlatiladi.",
        "formulas": [
          {
            "latex": "F_{cf} = m \\omega^2 r",
            "label": "Markazdan qochuvchi kuch"
          },
          {
            "latex": "F_{cf} = \\frac{m v^2}{r}",
            "label": "Tezlik orqali"
          },
          {
            "latex": "\\vec{F}_{cf} = -\\vec{F}_c",
            "label": "Markazga intiluvchi bilan"
          },
          {
            "latex": "F_{Cor} = 2 m v \\omega",
            "label": "Koriolis kuchi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "F_{cf} = m \\omega^2 r",
          "paramA": {
            "key": "omega",
            "label": "Burchak tezligi ω",
            "unit": "rad/s",
            "min": 0,
            "max": 30,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "r",
            "label": "Radius r",
            "unit": "m",
            "min": 0.05,
            "max": 3,
            "step": 0.05,
            "value": 0.3
          }
        }
      },
      {
        "code": "5.3",
        "slug": "inersiya-momenti",
        "order": 3,
        "titleUz": "Inersiya momenti",
        "titleEn": "Moment of inertia",
        "difficulty": "QIYIN",
        "summary": "Aylanma harakatdagi inersiya o'lchovi va massa taqsimotiga bog'liqligi.",
        "keywords": [
          "inersiya momenti",
          "moment of inertia",
          "massa taqsimoti",
          "Shteyner teoremasi"
        ],
        "theory": "Inersiya momenti aylanma harakatda massaning o'ynagan rolini bajaradi: u jismning aylanish holatini o'zgartirishga qarshiligini ko'rsatadi. Lekin oddiy massadan farqli o'laroq, u massaning aylanish o'qiga nisbatan qanday taqsimlanganiga ham bog'liq.\n\nHar bir zarrachaning hissasi uning massasi va o'qgacha bo'lgan masofa kvadratining ko'paytmasiga teng. Masofa kvadratga ko'tarilgani uchun o'qdan uzoqdagi massa juda katta ta'sir ko'rsatadi.\n\nShu sababli bir xil massali disk va halqa turlicha inersiya momentiga ega: halqada butun massa chetda joylashgani uchun uning momenti ikki barobar katta.\n\nShteyner teoremasi o'q massa markazidan siljiganda inersiya momentini hisoblash imkonini beradi.\n\n### Hayotiy misol\nBir xil massali to'liq va ichi bo'sh silindr qiyalikdan pastga dumalatilsa, to'liq silindr har doim oldinroq yetib keladi.",
        "formulas": [
          {
            "latex": "I = \\sum m_i r_i^2",
            "label": "Nuqtaviy massalar uchun"
          },
          {
            "latex": "I = \\frac{m R^2}{2}",
            "label": "Bir jinsli disk"
          },
          {
            "latex": "I = m R^2",
            "label": "Yupqa halqa"
          },
          {
            "latex": "I = I_c + m d^2",
            "label": "Shteyner teoremasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "I = \\sum m_i r_i^2",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "r",
            "label": "Radius r",
            "unit": "m",
            "min": 0.1,
            "max": 3,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "5.4",
        "slug": "aylanma-kinetik-energiya",
        "order": 4,
        "titleUz": "Aylanma kinetik energiya",
        "titleEn": "Rotational kinetic energy",
        "difficulty": "ORTA",
        "summary": "Aylanayotgan jismning energiyasi va dumalash harakatidagi to'liq energiya.",
        "keywords": [
          "aylanma energiya",
          "dumalash",
          "flywheel",
          "rotational energy"
        ],
        "theory": "Aylanayotgan jism harakat energiyasiga ega bo'ladi, garchi uning massa markazi joyidan qimirlamasa ham. Bu energiya inersiya momenti va burchak tezligi kvadrati orqali ifodalanadi va to'g'ri chiziqli harakat formulasi bilan to'liq o'xshash tuzilishga ega.\n\nJism ham siljib, ham aylanayotgan bo'lsa — masalan, dumalayotgan sharda — to'liq kinetik energiya ikki qismdan iborat bo'ladi: massa markazining ilgarilanma harakat energiyasi va massa markazi atrofidagi aylanish energiyasi.\n\nAynan shu sabab qiyalikdan dumalab tushayotgan jismlar sirg'anib tushayotganlarga qaraganda sekinroq harakatlanadi: potensial energiyaning bir qismi aylanishga sarflanadi.\n\nInersiya momenti kichik bo'lgan jismlar tezroq dumalaydi.\n\n### Hayotiy misol\nZamonaviy energiya saqlagichlarda katta massali maxovik juda tez aylantiriladi va shu tarzda energiya to'planadi.",
        "formulas": [
          {
            "latex": "E_k = \\frac{I \\omega^2}{2}",
            "label": "Aylanma energiya"
          },
          {
            "latex": "E = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}",
            "label": "To'liq energiya (dumalash)"
          },
          {
            "latex": "v = \\omega R",
            "label": "Sirg‘anmasdan dumalash sharti"
          },
          {
            "latex": "E_k = \\frac{L^2}{2 I}",
            "label": "Impuls momenti orqali"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "E_k = \\frac{I \\omega^2}{2}",
          "paramA": {
            "key": "I",
            "label": "Inersiya momenti I",
            "unit": "kg·m²",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "omega",
            "label": "Burchak tezligi ω",
            "unit": "rad/s",
            "min": 0,
            "max": 50,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "5.5",
        "slug": "impuls-momenti",
        "order": 5,
        "titleUz": "Impuls momenti",
        "titleEn": "Angular momentum",
        "difficulty": "QIYIN",
        "summary": "Aylanma harakatning impulsi va uning vektor yo'nalishi.",
        "keywords": [
          "impuls momenti",
          "angular momentum",
          "o'ng qo'l qoidasi",
          "vektor ko‘paytma"
        ],
        "theory": "Impuls momenti aylanma harakat uchun impulsning analogi hisoblanadi. Qattiq jism uchun u inersiya momenti va burchak tezligining ko'paytmasiga teng.\n\nNuqtaviy massa uchun impuls momenti radius-vektor va impulsning vektor ko'paytmasi sifatida aniqlanadi. Bu shuni anglatadiki, to'g'ri chiziq bo'ylab harakatlanayotgan jism ham tanlangan nuqtaga nisbatan nolga teng bo'lmagan impuls momentiga ega bo'lishi mumkin.\n\nImpuls momenti vektor kattalik bo'lib, uning yo'nalishi o'ng qo'l qoidasi bilan aniqlanadi: barmoqlar aylanish yo'nalishi bo'ylab bukilsa, bosh barmoq vektor yo'nalishini ko'rsatadi. Bu vektor aylanish o'qi bo'ylab yotadi.\n\nTashqi kuch momenti impuls momentini o'zgartiradi — bu Nyutonning ikkinchi qonunining aylanma analogidir.\n\n### Hayotiy misol\nVelosipedning aylanayotgan g'ildiraklari impuls momentiga ega va aynan shu narsa velosipedni tik holatda ushlab turishga yordam beradi.",
        "formulas": [
          {
            "latex": "\\vec{L} = I \\vec{\\omega}",
            "label": "Qattiq jism uchun"
          },
          {
            "latex": "\\vec{L} = \\vec{r} \\times \\vec{p}",
            "label": "Nuqtaviy massa uchun"
          },
          {
            "latex": "L = m v r \\sin\\theta",
            "label": "Skalyar ko‘rinish"
          },
          {
            "latex": "\\vec{M} = \\frac{d\\vec{L}}{dt}",
            "label": "Kuch momenti bilan"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "\\vec{L} = I \\vec{\\omega}",
          "paramA": {
            "key": "I",
            "label": "Inersiya momenti I",
            "unit": "kg·m²",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 3
          },
          "paramB": {
            "key": "omega",
            "label": "Burchak tezligi ω",
            "unit": "rad/s",
            "min": 0,
            "max": 40,
            "step": 0.5,
            "value": 6
          }
        }
      },
      {
        "code": "5.6",
        "slug": "impuls-momenti-saqlanishi",
        "order": 6,
        "titleUz": "Impuls momenti saqlanishi",
        "titleEn": "Conservation of angular momentum",
        "difficulty": "ORTA",
        "summary": "Tashqi moment bo'lmaganda impuls momentining o'zgarmasligi.",
        "keywords": [
          "saqlanish",
          "figurali uchish",
          "skater",
          "pulsar",
          "angular momentum"
        ],
        "theory": "Sistemaga tashqi kuch momenti ta'sir qilmasa, uning impuls momenti o'zgarmas bo'lib qoladi. Bu esa juda qiziq oqibatga olib keladi: inersiya momenti kamaysa, burchak tezligi shunga mos ravishda ortishi kerak.\n\nEng mashhur namoyish — figurali uchuvchi sportchi. U qo'llarini yozib aylana boshlaydi, so'ng qo'llarini tanasiga yig'adi. Massa o'qqa yaqinlashgani uchun inersiya momenti keskin kamayadi va aylanish sezilarli tezlashadi.\n\nQiziq jihat: kinetik energiya bu jarayonda saqlanmaydi, u ortadi. Chunki sportchi qo'llarini yig'ish uchun mushak ishini bajaradi va shu ish energiyaga aylanadi.\n\nQonun kosmik masshtabda ham ishlaydi.\n\n### Hayotiy misol\nYulduz o'z og'irligi ostida siqilganda aylanishi millionlab marta tezlashadi — natijada sekundiga o'nlab marta aylanadigan pulsarlar hosil bo'ladi.",
        "formulas": [
          {
            "latex": "L = I \\omega = \\text{const}",
            "label": "Saqlanish qonuni"
          },
          {
            "latex": "I_1 \\omega_1 = I_2 \\omega_2",
            "label": "Ikki holat uchun"
          },
          {
            "latex": "\\omega_2 = \\omega_1 \\frac{I_1}{I_2}",
            "label": "Yangi burchak tezligi"
          },
          {
            "latex": "\\sum \\vec{M} = 0",
            "label": "Saqlanish sharti"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "I_1 \\omega_1 = I_2 \\omega_2",
          "paramA": {
            "key": "I1",
            "label": "Boshlang'ich I1",
            "unit": "kg·m²",
            "min": 0.5,
            "max": 20,
            "step": 0.1,
            "value": 6
          },
          "paramB": {
            "key": "I2",
            "label": "Yangi I2",
            "unit": "kg·m²",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "5.7",
        "slug": "giroskop-effekti",
        "order": 7,
        "titleUz": "Giroskop effekti",
        "titleEn": "Gyroscopic effect",
        "difficulty": "QIYIN",
        "summary": "Tez aylanuvchi jismning barqarorligi va pretsessiya harakati.",
        "keywords": [
          "giroskop",
          "pretsessiya",
          "barqarorlik",
          "navigatsiya",
          "gyroscope"
        ],
        "theory": "Tez aylanayotgan jism o'z aylanish o'qining yo'nalishini saqlashga intiladi. Bu xossa giroskop effekti deb ataladi va impuls momentining vektor tabiatidan kelib chiqadi.\n\nBunday jismga tashqi kuch momenti ta'sir qilsa, u kutilganidek yiqilmaydi. Buning o'rniga aylanish o'qi kuch momentiga perpendikulyar yo'nalishda asta-sekin buriladi. Bu harakat pretsessiya deb ataladi.\n\nPretsessiya tezligi kuch momentiga to'g'ri, impuls momentiga esa teskari proporsional. Ya'ni jism qanchalik tez aylansa, uning o'qi shunchalik sekin buriladi va barqarorlik shunchalik yuqori bo'ladi.\n\nGiroskop tashqi orientirlarsiz yo'nalishni aniqlash imkonini bergani uchun navigatsiyada keng qo'llaniladi.\n\n### Hayotiy misol\nAylanayotgan pirildoq (volchok) tik holatda qoladi va o'qi sekin doira chizadi. Xuddi shu prinsip samolyot avtopiloti va smartfondagi giroskop sensorida ishlatiladi.",
        "formulas": [
          {
            "latex": "\\Omega = \\frac{M}{I \\omega}",
            "label": "Pretsessiya tezligi"
          },
          {
            "latex": "M = m g d",
            "label": "Kuch momenti"
          },
          {
            "latex": "\\vec{M} = \\frac{d\\vec{L}}{dt}",
            "label": "Asosiy tenglama"
          },
          {
            "latex": "L = I \\omega",
            "label": "Impuls momenti"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#06B6D4",
          "formula": "\\Omega = \\frac{M}{I \\omega}",
          "paramA": {
            "key": "omega",
            "label": "Aylanish tezligi ω",
            "unit": "rad/s",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "M",
            "label": "Kuch momenti M",
            "unit": "N·m",
            "min": 0,
            "max": 20,
            "step": 0.1,
            "value": 2
          }
        }
      }
    ]
  },
  {
    "code": "6",
    "slug": "tebranish-tolqinlar",
    "order": 6,
    "titleUz": "Tebranish va to'lqinlar",
    "titleEn": "Oscillations and waves",
    "description": "Garmonik tebranishlar, mayatniklar, so'nish va rezonans hamda to'lqin hodisalari.",
    "icon": "audio-waveform",
    "color": "#10B981",
    "topics": [
      {
        "code": "6.1",
        "slug": "matematik-mayatnik",
        "order": 1,
        "titleUz": "Matematik mayatnik",
        "titleEn": "Simple pendulum",
        "difficulty": "OSON",
        "summary": "Ipga osilgan nuqtaviy massa tebranishi va davrning uzunlikka bog'liqligi.",
        "keywords": [
          "mayatnik",
          "davr",
          "tebranish",
          "pendulum",
          "garmonik"
        ],
        "theory": "Matematik mayatnik — cho'zilmaydigan yengil ipga osilgan nuqtaviy massadan iborat ideallashtirilgan model. Muvozanat holatidan chiqarilganda og'irlik kuchining urinma tashkil etuvchisi uni qaytarishga intiladi va tebranish vujudga keladi.\n\nKichik burchaklarda (taxminan 15 gradusgacha) tebranish garmonik hisoblanadi va davr juda sodda formula bilan ifodalanadi. Undagi eng hayratlanarli jihat — davr massaga umuman bog'liq emas. Og'ir va yengil yuk bir xil uzunlikdagi ipda bir xil davr bilan tebranadi.\n\nDavr faqat ip uzunligi va erkin tushish tezlanishiga bog'liq. Uzunlik to'rt barobar oshsa, davr ikki barobar ortadi. Oyda esa xuddi shu mayatnik ancha sekin tebranadi.\n\nKatta burchaklarda formula xatolik bera boshlaydi.\n\n### Hayotiy misol\nMayatnikli devor soatlari aynan shu qonuniyatga asoslangan. Mayatnik uzunligini o'zgartirib, soatning yurishini sozlash mumkin.",
        "formulas": [
          {
            "latex": "T = 2\\pi \\sqrt{\\frac{l}{g}}",
            "label": "Tebranish davri"
          },
          {
            "latex": "\\omega = \\sqrt{\\frac{g}{l}}",
            "label": "Siklik chastota"
          },
          {
            "latex": "f = \\frac{1}{T}",
            "label": "Chastota"
          },
          {
            "latex": "\\theta = \\theta_0 \\cos(\\omega t)",
            "label": "Harakat tenglamasi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "T = 2\\pi \\sqrt{\\frac{l}{g}}",
          "paramA": {
            "key": "l",
            "label": "Ip uzunligi l",
            "unit": "m",
            "min": 0.1,
            "max": 5,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "g",
            "label": "Tezlanish g",
            "unit": "m/s²",
            "min": 1.6,
            "max": 25,
            "step": 0.1,
            "value": 9.8
          }
        }
      },
      {
        "code": "6.2",
        "slug": "fizik-mayatnik",
        "order": 2,
        "titleUz": "Fizik mayatnik",
        "titleEn": "Physical pendulum",
        "difficulty": "QIYIN",
        "summary": "Real o'lchamli jismning osilgan nuqta atrofidagi tebranishi.",
        "keywords": [
          "fizik mayatnik",
          "inersiya momenti",
          "keltirilgan uzunlik",
          "compound pendulum"
        ],
        "theory": "Fizik mayatnik — massasi butun hajm bo'ylab taqsimlangan real jism bo'lib, u massa markazidan yuqoridagi nuqta atrofida tebranadi. Matematik mayatnikdan farqli o'laroq, bu yerda jismning inersiya momentini hisobga olish kerak.\n\nDavr inersiya momenti, massa va osilgan nuqtadan massa markazigacha bo'lgan masofaga bog'liq bo'ladi. Formulani matematik mayatnik ko'rinishiga keltirish uchun keltirilgan uzunlik tushunchasi kiritiladi — bu shu davr bilan tebranadigan matematik mayatnikning uzunligi.\n\nQiziq xususiyat: osilgan nuqtani surganda davr avval kamayadi, so'ng ortadi. Massa markazida osilgan jism umuman tebranmaydi, chunki qaytaruvchi moment nolga aylanadi.\n\nHar bir jism uchun davr minimal bo'ladigan optimal osish nuqtasi mavjud.\n\n### Hayotiy misol\nBeysbol tayoqchasi yoki mixga osilgan chizg'ich ham fizik mayatnik hisoblanadi. Sportda tayoqchaning tebranish xususiyati zarba kuchiga bevosita ta'sir qiladi.",
        "formulas": [
          {
            "latex": "T = 2\\pi \\sqrt{\\frac{I}{m g d}}",
            "label": "Tebranish davri"
          },
          {
            "latex": "l_{kelt} = \\frac{I}{m d}",
            "label": "Keltirilgan uzunlik"
          },
          {
            "latex": "I = I_c + m d^2",
            "label": "Shteyner teoremasi"
          },
          {
            "latex": "M = -m g d \\sin\\theta",
            "label": "Qaytaruvchi moment"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "T = 2\\pi \\sqrt{\\frac{I}{m g d}}",
          "paramA": {
            "key": "I",
            "label": "Inersiya momenti I",
            "unit": "kg·m²",
            "min": 0.05,
            "max": 10,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "d",
            "label": "Markazgacha masofa d",
            "unit": "m",
            "min": 0.05,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "6.3",
        "slug": "prujina-massa-gorizontal",
        "order": 3,
        "titleUz": "Prujina-massa tizimi (gorizontal)",
        "titleEn": "Horizontal spring-mass system",
        "difficulty": "ORTA",
        "summary": "Garmonik tebranishning eng sof modeli va uning tenglamalari.",
        "keywords": [
          "prujina",
          "garmonik tebranish",
          "amplituda",
          "faza",
          "SHM"
        ],
        "theory": "Silliq gorizontal sirtda prujinaga ulangan yuk garmonik tebranishning eng sof modelini beradi. Qaytaruvchi kuch siljishga to'g'ri proporsional va unga qarama-qarshi yo'nalgan — bu esa aynan garmonik tebranish sharti.\n\nTebranish davri massa va bikrlikka bog'liq bo'lib, amplitudaga umuman bog'liq emas. Yukni ko'proq chetga tortsangiz, u uzoqroq masofani bosib o'tadi, lekin shu bilan birga tezroq harakatlanadi — natijada davr o'zgarmaydi.\n\nSiljish vaqtga kosinus qonuni bo'yicha o'zgaradi. Amplituda maksimal siljishni, faza esa boshlang'ich holatni belgilaydi. Tezlik muvozanat nuqtasida maksimal, chekka nuqtalarda esa nolga teng. Tezlanish aksincha — chekka nuqtalarda maksimal bo'ladi.\n\n### Hayotiy misol\nAvtomobil podveskasi, mexanik tarozilar va ko'plab tebranish sensorlari shu model asosida hisoblanadi.",
        "formulas": [
          {
            "latex": "x = A \\cos(\\omega t + \\varphi)",
            "label": "Harakat tenglamasi"
          },
          {
            "latex": "T = 2\\pi \\sqrt{\\frac{m}{k}}",
            "label": "Tebranish davri"
          },
          {
            "latex": "\\omega = \\sqrt{\\frac{k}{m}}",
            "label": "Siklik chastota"
          },
          {
            "latex": "v_{max} = A \\omega",
            "label": "Maksimal tezlik"
          },
          {
            "latex": "a = -\\omega^2 x",
            "label": "Tezlanish"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "T = 2\\pi \\sqrt{\\frac{m}{k}}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "k",
            "label": "Bikrlik k",
            "unit": "N/m",
            "min": 5,
            "max": 500,
            "step": 5,
            "value": 100
          }
        }
      },
      {
        "code": "6.4",
        "slug": "prujina-massa-vertikal",
        "order": 4,
        "titleUz": "Prujina-massa tizimi (vertikal)",
        "titleEn": "Vertical spring-mass system",
        "difficulty": "ORTA",
        "summary": "Og'irlik kuchining muvozanat holatiga ta'siri va davrning o'zgarmasligi.",
        "keywords": [
          "vertikal prujina",
          "muvozanat holati",
          "statik cho‘zilish",
          "tebranish"
        ],
        "theory": "Prujinaga vertikal osilgan yuk og'irlik kuchi ta'sirida prujinani ma'lum miqdorga cho'zadi va yangi muvozanat holati vujudga keladi. Bu holatda elastik kuch og'irlik kuchini to'liq muvozanatlaydi.\n\nEng muhim natija shundaki, yuk shu yangi muvozanat holati atrofida tebranganda davr gorizontal holatdagi bilan bir xil bo'lib qoladi. Og'irlik kuchi faqat muvozanat markazini pastga suradi, lekin tebranish xarakterini o'zgartirmaydi.\n\nBu natija hisob-kitoblarni sezilarli soddalashtiradi: og'irlik kuchini butunlay hisobdan chiqarib, koordinatani yangi muvozanat holatidan boshlab o'lchash kifoya.\n\nStatik cho'zilishni o'lchash orqali prujina bikrligini aniqlash ham mumkin.\n\n### Hayotiy misol\nBungee-jumping, do'kondagi osma tarozi va lift trosslarining tebranishi — barchasi vertikal prujina modeli bilan tavsiflanadi.",
        "formulas": [
          {
            "latex": "x_0 = \\frac{m g}{k}",
            "label": "Statik cho‘zilish"
          },
          {
            "latex": "T = 2\\pi \\sqrt{\\frac{m}{k}}",
            "label": "Davr (gorizontal bilan bir xil)"
          },
          {
            "latex": "T = 2\\pi \\sqrt{\\frac{x_0}{g}}",
            "label": "Cho‘zilish orqali"
          },
          {
            "latex": "k x_0 = m g",
            "label": "Muvozanat sharti"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "x_0 = \\frac{m g}{k}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "k",
            "label": "Bikrlik k",
            "unit": "N/m",
            "min": 5,
            "max": 500,
            "step": 5,
            "value": 50
          }
        }
      },
      {
        "code": "6.5",
        "slug": "sonuvchi-tebranish",
        "order": 5,
        "titleUz": "So'nuvchi tebranish",
        "titleEn": "Damped oscillation",
        "difficulty": "QIYIN",
        "summary": "Ishqalanish ta'sirida amplitudaning eksponensial kamayishi.",
        "keywords": [
          "sonuvchi tebranish",
          "damping",
          "amplituda kamayishi",
          "kritik sonish"
        ],
        "theory": "Real sharoitda tebranishga har doim qarshilik kuchlari ta'sir qiladi va amplituda asta-sekin kamayadi. Bunday tebranish so'nuvchi deb ataladi.\n\nQarshilik kuchi tezlikka proporsional bo'lganda amplituda eksponensial qonun bo'yicha kamayadi. So'nish koeffitsiyenti bu jarayonning tezligini belgilaydi.\n\nSo'nishning uch xil rejimi mavjud. Kuchsiz so'nishda jism amplitudasi kamayib boruvchi tebranishlarni davom ettiradi. Kuchli so'nishda tebranish umuman bo'lmaydi — jism muvozanat holatiga sekin qaytadi. Kritik so'nishda esa jism eng qisqa vaqtda tebranmasdan muvozanatga keladi.\n\nSifat faktori sistemaning qanchalik kam energiya yo'qotishini ko'rsatadi.\n\n### Hayotiy misol\nAvtomobil amortizatori aynan kritik so'nishga yaqin sozlanadi: g'ildirak chuqurdan o'tgach darhol muvozanatga qaytadi va ortiqcha tebranmaydi.",
        "formulas": [
          {
            "latex": "x = A e^{-\\gamma t} \\cos(\\omega t + \\varphi)",
            "label": "Harakat tenglamasi"
          },
          {
            "latex": "A(t) = A_0 e^{-\\gamma t}",
            "label": "Amplituda kamayishi"
          },
          {
            "latex": "\\omega = \\sqrt{\\omega_0^2 - \\gamma^2}",
            "label": "So‘nuvchi chastota"
          },
          {
            "latex": "Q = \\frac{\\omega_0}{2\\gamma}",
            "label": "Sifat faktori"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "A(t) = A_0 e^{-\\gamma t}",
          "paramA": {
            "key": "gamma",
            "label": "So'nish koeffitsiyenti γ",
            "unit": "1/s",
            "min": 0,
            "max": 3,
            "step": 0.05,
            "value": 0.3
          },
          "paramB": {
            "key": "omega0",
            "label": "Xususiy chastota ω0",
            "unit": "rad/s",
            "min": 0.5,
            "max": 20,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "6.6",
        "slug": "majburiy-tebranish",
        "order": 6,
        "titleUz": "Majburiy tebranish",
        "titleEn": "Forced oscillation",
        "difficulty": "QIYIN",
        "summary": "Tashqi davriy kuch ta'siridagi tebranish va turg'un rejim.",
        "keywords": [
          "majburiy tebranish",
          "haydovchi chastota",
          "steady state",
          "faza kechikishi"
        ],
        "theory": "Tebranuvchi sistemaga tashqi davriy kuch ta'sir qilsa, majburiy tebranish vujudga keladi. Bunday tebranish ikki bosqichdan iborat bo'ladi.\n\nBoshida o'tkinchi jarayon kuzatiladi: sistemaning xususiy tebranishlari tashqi kuch tebranishlari bilan qo'shilib, murakkab manzara hosil qiladi. Xususiy tebranishlar so'nib bo'lgach, turg'un rejim o'rnatiladi.\n\nTurg'un rejimda sistema aniq tashqi kuch chastotasi bilan tebranadi — o'z xususiy chastotasi bilan emas. Lekin amplituda ikkala chastotaning nisbatiga bog'liq bo'ladi va ular bir-biriga yaqinlashganda keskin ortadi.\n\nSistema tebranishlari tashqi kuchdan faza bo'yicha kechikadi. Bu kechikish chastotaga qarab noldan 180 gradusgacha o'zgaradi.\n\n### Hayotiy misol\nRadiopriyomnikni sozlash aynan shu hodisaga asoslangan: kontur chastotasi kerakli stansiya chastotasiga moslashtiriladi.",
        "formulas": [
          {
            "latex": "F = F_0 \\cos(\\omega_e t)",
            "label": "Tashqi kuch"
          },
          {
            "latex": "A = \\frac{F_0 / m}{\\sqrt{(\\omega_0^2 - \\omega_e^2)^2 + 4\\gamma^2 \\omega_e^2}}",
            "label": "Turg‘un amplituda"
          },
          {
            "latex": "\\tan\\varphi = \\frac{2 \\gamma \\omega_e}{\\omega_0^2 - \\omega_e^2}",
            "label": "Faza kechikishi"
          },
          {
            "latex": "x = A \\cos(\\omega_e t - \\varphi)",
            "label": "Turg‘un rejim"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\omega_e / \\omega_0",
          "paramA": {
            "key": "omegaE",
            "label": "Tashqi kuch chastotasi ωe",
            "unit": "rad/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 4
          },
          "paramB": {
            "key": "omega0",
            "label": "Xususiy chastota ω0",
            "unit": "rad/s",
            "min": 0.5,
            "max": 20,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "6.7",
        "slug": "rezonans",
        "order": 7,
        "titleUz": "Rezonans hodisasi",
        "titleEn": "Resonance",
        "difficulty": "ORTA",
        "summary": "Chastotalar mos kelganda amplitudaning keskin ortishi.",
        "keywords": [
          "rezonans",
          "rezonans egri chizigi",
          "Takoma",
          "sifat faktori"
        ],
        "theory": "Tashqi kuch chastotasi sistemaning xususiy chastotasiga yaqinlashganda tebranish amplitudasi keskin ortadi. Bu hodisa rezonans deb ataladi.\n\nRezonansning sababi oddiy: tashqi kuch har safar to'g'ri paytda, tebranish yo'nalishi bo'yicha ta'sir qiladi va sistemaga energiya uzatib boraveradi. Xuddi arg'imchoqni har turtishda to'g'ri paytda itargandek.\n\nAmplitudaning qanchalik oshishi so'nishga bog'liq. So'nish kuchsiz bo'lsa (sifat faktori yuqori), rezonans cho'qqisi tor va juda baland bo'ladi. So'nish kuchli bo'lsa, cho'qqi keng va past bo'ladi.\n\nRezonans foydali bo'lishi ham, xavfli bo'lishi ham mumkin. Inshootlar loyihalanganda ularning xususiy chastotasi mumkin bo'lgan tashqi ta'sirlardan uzoqroq bo'lishi ta'minlanadi.\n\n### Hayotiy misol\nAskarlar ko'prikdan o'tganda qadam tashlashni to'xtatadi, chunki bir maromdagi qadam rezonans keltirib chiqarishi mumkin.",
        "formulas": [
          {
            "latex": "\\omega_e \\approx \\omega_0",
            "label": "Rezonans sharti"
          },
          {
            "latex": "\\omega_{rez} = \\sqrt{\\omega_0^2 - 2\\gamma^2}",
            "label": "Aniq rezonans chastotasi"
          },
          {
            "latex": "A_{max} = \\frac{F_0}{2 m \\gamma \\omega_0}",
            "label": "Maksimal amplituda"
          },
          {
            "latex": "Q = \\frac{\\omega_0}{\\Delta\\omega}",
            "label": "Sifat faktori"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\omega_e \\approx \\omega_0",
          "paramA": {
            "key": "omegaE",
            "label": "Tashqi kuch chastotasi ωe",
            "unit": "rad/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "Q",
            "label": "Sifat faktori Q",
            "unit": "",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "6.8",
        "slug": "garmonik-tolqin",
        "order": 8,
        "titleUz": "Garmonik to'lqin",
        "titleEn": "Harmonic wave",
        "difficulty": "ORTA",
        "summary": "To'lqin tenglamasi, to'lqin uzunligi va faza tezligi.",
        "keywords": [
          "tolqin",
          "tolqin uzunligi",
          "faza tezligi",
          "tolqin soni",
          "harmonic wave"
        ],
        "theory": "To'lqin — tebranishning muhitda tarqalishi. Muhim jihat shundaki, to'lqin energiya uzatadi, lekin moddani ko'chirmaydi: muhit zarrachalari faqat o'z muvozanat holati atrofida tebranadi.\n\nGarmonik to'lqin tenglamasi ikki o'zgaruvchiga bog'liq: koordinata va vaqt. Ma'lum bir nuqtani kuzatsak, u vaqt bo'yicha garmonik tebranadi. Ma'lum bir lahzani suratga olsak, fazoda sinusoida ko'ramiz.\n\nTo'lqin uzunligi bir davr ichida to'lqin bosib o'tadigan masofaga teng. Faza tezligi to'lqin uzunligi va chastota ko'paytmasi orqali topiladi.\n\nMuhim eslatma: to'lqin tezligi muhitning xossalariga bog'liq, chastota esa manbaga bog'liq. Shuning uchun to'lqin bir muhitdan boshqasiga o'tganda chastota o'zgarmaydi, to'lqin uzunligi esa o'zgaradi.\n\n### Hayotiy misol\nTovush havoda 340 m/s, suvda esa to'rt barobar tezroq tarqaladi — shuning uchun suv ostida ovoz boshqacha eshitiladi.",
        "formulas": [
          {
            "latex": "y = A \\sin(k x - \\omega t + \\varphi)",
            "label": "To'lqin tenglamasi"
          },
          {
            "latex": "\\lambda = \\frac{2\\pi}{k}",
            "label": "To'lqin uzunligi"
          },
          {
            "latex": "v = \\frac{\\omega}{k} = \\lambda f",
            "label": "Faza tezligi"
          },
          {
            "latex": "k = \\frac{2\\pi}{\\lambda}",
            "label": "To'lqin soni"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "v = \\lambda f",
          "paramA": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "m",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "f",
            "label": "Chastota f",
            "unit": "Hz",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "6.9",
        "slug": "tolqin-xususiyatlari",
        "order": 9,
        "titleUz": "To'lqin xususiyatlari",
        "titleEn": "Wave properties",
        "difficulty": "OSON",
        "summary": "Ko'ndalang va bo'ylama to'lqinlar, asosiy parametrlar va energiya uzatish.",
        "keywords": [
          "kondalang tolqin",
          "boylama tolqin",
          "transversal",
          "longitudinal",
          "energiya"
        ],
        "theory": "To'lqinlar zarrachalar tebranish yo'nalishiga qarab ikki turga bo'linadi. Ko'ndalang to'lqinda zarrachalar to'lqin tarqalish yo'nalishiga perpendikulyar tebranadi. Bo'ylama to'lqinda esa tebranish tarqalish yo'nalishi bo'ylab sodir bo'ladi va muhitda siqilish hamda siyraklashish sohalari hosil bo'ladi.\n\nMuhim farq: bo'ylama to'lqinlar barcha muhitlarda tarqaladi, ko'ndalang to'lqinlar esa asosan qattiq jismlarda. Suyuqlik va gaz siljish deformatsiyasiga qarshilik ko'rsatmaydi.\n\nTo'lqinning asosiy parametrlari — amplituda, davr, chastota, to'lqin uzunligi va tezlik. To'lqin uzatadigan energiya amplituda kvadratiga proporsional: amplitudani ikki barobar oshirish energiyani to'rt barobar oshiradi.\n\n### Hayotiy misol\nZilzila paytida avval tez bo'ylama to'lqinlar, keyin sekinroq ko'ndalang to'lqinlar yetib keladi. Ular orasidagi vaqt farqi orqali epimarkazgacha masofa aniqlanadi.",
        "formulas": [
          {
            "latex": "v = \\lambda f",
            "label": "Asosiy bog‘lanish"
          },
          {
            "latex": "T = \\frac{1}{f}",
            "label": "Davr va chastota"
          },
          {
            "latex": "E \\sim A^2",
            "label": "Energiya"
          },
          {
            "latex": "I = \\frac{P}{S}",
            "label": "Intensivlik"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "v = \\lambda f",
          "paramA": {
            "key": "A",
            "label": "Amplituda A",
            "unit": "m",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "f",
            "label": "Chastota f",
            "unit": "Hz",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "6.10",
        "slug": "tolqin-interferensiyasi",
        "order": 10,
        "titleUz": "To'lqin interferensiyasi",
        "titleEn": "Wave interference",
        "difficulty": "QIYIN",
        "summary": "Ikki to'lqinning qo'shilishi, kuchayish va so'nish sohalari.",
        "keywords": [
          "interferensiya",
          "superpozitsiya",
          "yol farqi",
          "konstruktiv",
          "destruktiv"
        ],
        "theory": "Bir nuqtaga bir vaqtda bir necha to'lqin yetib kelsa, natijaviy siljish ularning algebraik yig'indisiga teng bo'ladi. Bu superpozitsiya prinsipi deb ataladi.\n\nIkki to'lqin bir xil fazada uchrashsa, ular bir-birini kuchaytiradi va amplituda ortadi — bu konstruktiv interferensiya. Qarama-qarshi fazada uchrashsa, bir-birini so'ndiradi va amplituda kamayadi yoki butunlay nolga aylanadi — bu destruktiv interferensiya.\n\nQaysi holat yuz berishi yo'l farqiga bog'liq. Yo'l farqi to'lqin uzunligining butun soniga teng bo'lsa kuchayish, yarim to'lqin uzunligining toq soniga teng bo'lsa so'nish kuzatiladi.\n\nBarqaror interferensiya manzarasi faqat kogerent, ya'ni bir xil chastotali va doimiy faza farqiga ega to'lqinlarda hosil bo'ladi.\n\n### Hayotiy misol\nShovqinni bostiruvchi naushniklar tashqi shovqinga aynan qarama-qarshi fazadagi tovush to'lqinini qo'shib, uni so'ndiradi.",
        "formulas": [
          {
            "latex": "y = y_1 + y_2",
            "label": "Superpozitsiya prinsipi"
          },
          {
            "latex": "\\delta = m \\lambda",
            "label": "Maksimum sharti"
          },
          {
            "latex": "\\delta = \\left(m + \\tfrac{1}{2}\\right) \\lambda",
            "label": "Minimum sharti"
          },
          {
            "latex": "\\Delta \\varphi = \\frac{2\\pi \\delta}{\\lambda}",
            "label": "Faza farqi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\delta = m \\lambda",
          "paramA": {
            "key": "phase",
            "label": "Faza farqi",
            "unit": "°",
            "min": 0,
            "max": 360,
            "step": 5,
            "value": 0
          },
          "paramB": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "m",
            "min": 0.2,
            "max": 5,
            "step": 0.1,
            "value": 1.5
          }
        }
      },
      {
        "code": "6.11",
        "slug": "turgun-tolqin",
        "order": 11,
        "titleUz": "Turg'un to'lqin",
        "titleEn": "Standing wave",
        "difficulty": "QIYIN",
        "summary": "Qaytgan to'lqin interferensiyasi, tugunlar va bo'rtiqlar.",
        "keywords": [
          "turgun tolqin",
          "tugun",
          "bortiq",
          "garmonika",
          "standing wave",
          "tor"
        ],
        "theory": "Bir xil chastotali ikki to'lqin qarama-qarshi yo'nalishda tarqalganda turg'un to'lqin hosil bo'ladi. Odatda bu tushayotgan to'lqin va chegaradan qaytgan to'lqinning qo'shilishi natijasida yuzaga keladi.\n\nTurg'un to'lqinda energiya uzatilmaydi. Uning o'rniga fazoda qo'zg'almas nuqtalar paydo bo'ladi. Tugunlarda amplituda doimo nolga teng, bo'rtiqlarda esa maksimal. Qo'shni tugunlar orasidagi masofa yarim to'lqin uzunligiga teng.\n\nIkki uchi mahkamlangan torda faqat aniq chastotalarga ega to'lqinlar mavjud bo'la oladi, chunki uchlarda albatta tugun bo'lishi kerak. Shu tarzda garmonik modlar to'plami hosil bo'ladi: asosiy ton va uning karrali chastotalari.\n\nTovushning tembri aynan shu garmonikalarning nisbati bilan belgilanadi.\n\n### Hayotiy misol\nGitara torini bosib qisqartirganda uzunlik kamayadi va chastota ortadi — shu tarzda turli notalar olinadi.",
        "formulas": [
          {
            "latex": "y = 2A \\sin(k x) \\cos(\\omega t)",
            "label": "Turg'un to'lqin tenglamasi"
          },
          {
            "latex": "x_{tugun} = \\frac{n \\lambda}{2}",
            "label": "Tugunlar"
          },
          {
            "latex": "x_{bortiq} = \\frac{(2n+1)\\lambda}{4}",
            "label": "Bo‘rtiqlar"
          },
          {
            "latex": "f_n = \\frac{n v}{2 L}",
            "label": "Garmonik chastotalar"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "f_n = \\frac{n v}{2 L}",
          "paramA": {
            "key": "L",
            "label": "Tor uzunligi L",
            "unit": "m",
            "min": 0.2,
            "max": 3,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "n",
            "label": "Garmonika raqami n",
            "unit": "",
            "min": 1,
            "max": 8,
            "step": 1,
            "value": 3
          }
        }
      }
    ]
  },
  {
    "code": "7",
    "slug": "gravitatsiya",
    "order": 7,
    "titleUz": "Gravitatsiya",
    "titleEn": "Gravitation",
    "description": "Umumiy tortishish qonuni, gravitatsion maydon, kosmik tezliklar va Kepler qonunlari.",
    "icon": "orbit",
    "color": "#6366F1",
    "topics": [
      {
        "code": "7.1",
        "slug": "umumiy-gravitatsiya-qonuni",
        "order": 1,
        "titleUz": "Umumiy gravitatsiya qonuni",
        "titleEn": "Law of universal gravitation",
        "difficulty": "ORTA",
        "summary": "Ikki massa orasidagi tortishish kuchi va uning masofaga bog'liqligi.",
        "keywords": [
          "tortishish",
          "Nyuton",
          "gravitatsiya konstantasi",
          "teskari kvadrat qonuni"
        ],
        "theory": "Nyutonning umumiy tortishish qonuniga ko'ra, koinotdagi har qanday ikki jism bir-birini o'zaro tortadi. Kuch massalar ko'paytmasiga to'g'ri, ular orasidagi masofa kvadratiga esa teskari proporsional.\n\nTeskari kvadrat bog'liqligi juda tez susayishni anglatadi: masofa ikki barobar ortsa kuch to'rt barobar, uch barobar ortsa to'qqiz barobar kamayadi. Lekin u hech qachon nolga aylanmaydi — tortishish cheksiz masofagacha ta'sir qiladi.\n\nGravitatsiya konstantasi juda kichik son bo'lgani uchun oddiy jismlar orasidagi tortishish sezilmaydi. Kuch faqat massalardan biri sayyora kabi ulkan bo'lgandagina seziladi.\n\nQonun sferik jismlar uchun ham ishlaydi: bunda masofa markazlar orasida o'lchanadi.\n\n### Hayotiy misol\nXuddi shu qonun olmaning yerga tushishini ham, Oyning Yer atrofida aylanishini ham tushuntiradi. Nyutonning buyuk kashfiyoti aynan shu birlikni ko'ra bilishida edi.",
        "formulas": [
          {
            "latex": "F = G \\frac{m_1 m_2}{r^2}",
            "label": "Tortishish kuchi"
          },
          {
            "latex": "G = 6{,}674 \\times 10^{-11}\\ \\text{N}\\cdot\\text{m}^2/\\text{kg}^2",
            "label": "Gravitatsiya konstantasi"
          },
          {
            "latex": "g = \\frac{G M}{R^2}",
            "label": "Sirtdagi tezlanish"
          },
          {
            "latex": "F \\sim \\frac{1}{r^2}",
            "label": "Teskari kvadrat qonuni"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "F = G \\frac{m_1 m_2}{r^2}",
          "paramA": {
            "key": "m1",
            "label": "Birinchi massa",
            "unit": "×10²⁴ kg",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 6
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "×10⁶ m",
            "min": 1,
            "max": 400,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "7.2",
        "slug": "gravitatsion-maydon",
        "order": 2,
        "titleUz": "Gravitatsion maydon",
        "titleEn": "Gravitational field",
        "difficulty": "ORTA",
        "summary": "Maydon kuchlanganligi, maydon chiziqlari va superpozitsiya prinsipi.",
        "keywords": [
          "maydon",
          "kuchlanganlik",
          "maydon chiziqlari",
          "superpozitsiya"
        ],
        "theory": "Gravitatsion maydon massa atrofidagi fazoning shunday holatiki, unga kiritilgan har qanday boshqa massaga kuch ta'sir qiladi. Maydonning kuch xarakteristikasi kuchlanganlik deb ataladi va birlik massaga ta'sir qiluvchi kuchga teng.\n\nKuchlanganlik son qiymati bo'yicha erkin tushish tezlanishi bilan bir xil bo'ladi. Yer sirtida u taxminan 9,8 birlikka teng, balandlikka ko'tarilgan sari kamayadi.\n\nMaydon chiziqlari har doim massa tomon radial yo'nalgan, chunki gravitatsiya faqat tortish kuchidir — elektr maydonidan farqli o'laroq itarish mavjud emas.\n\nBir necha massa bo'lganda ularning maydonlari vektor sifatida qo'shiladi. Shu tarzda Yer va Oy orasida maydonlar bir-birini muvozanatlaydigan nuqta topiladi.\n\n### Hayotiy misol\nSun'iy yo'ldoshlar orbitasi hisoblanganda Yer maydonining notekisligi ham hisobga olinadi, chunki Yer ideal shar emas.",
        "formulas": [
          {
            "latex": "g = \\frac{G M}{r^2}",
            "label": "Maydon kuchlanganligi"
          },
          {
            "latex": "\\vec{g} = \\frac{\\vec{F}}{m}",
            "label": "Ta'rif"
          },
          {
            "latex": "\\vec{g} = \\sum \\vec{g}_i",
            "label": "Superpozitsiya"
          },
          {
            "latex": "g_h = \\frac{G M}{(R + h)^2}",
            "label": "Balandlikda"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "g = \\frac{G M}{r^2}",
          "paramA": {
            "key": "M",
            "label": "Sayyora massasi",
            "unit": "×10²⁴ kg",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5.97
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "×10⁶ m",
            "min": 1,
            "max": 100,
            "step": 0.5,
            "value": 6.37
          }
        }
      },
      {
        "code": "7.3",
        "slug": "gravitatsion-potensial-energiya-umumiy",
        "order": 3,
        "titleUz": "Gravitatsion potensial energiya (umumiy holat)",
        "titleEn": "Gravitational potential energy",
        "difficulty": "QIYIN",
        "summary": "Manfiy potensial energiya, bog'lanish energiyasi va potensial o'ra.",
        "keywords": [
          "potensial energiya",
          "manfiy energiya",
          "boglanish energiyasi",
          "potensial ora"
        ],
        "theory": "Katta masofalarda potensial energiya oddiy mgh formulasi bilan hisoblanmaydi, chunki tortishish kuchi masofa bilan o'zgaradi. Umumiy holatda u manfiy qiymatga ega bo'ladi.\n\nManfiy ishora g'alati tuyulishi mumkin, lekin uning ma'nosi oddiy: nol sath sifatida cheksiz uzoqlik tanlanadi. Jismlar bir-biriga yaqinlashgani sari energiya kamayadi, ya'ni manfiyroq bo'ladi.\n\nPotensial energiyaning modul qiymati bog'lanish energiyasini beradi — jismni gravitatsion ta'sirdan butunlay ozod qilish uchun kerak bo'ladigan energiya.\n\nTo'liq energiya manfiy bo'lsa, jism bog'langan orbitada qoladi. Nol yoki musbat bo'lsa, u tortishish maydonidan chiqib keta oladi. Aynan shu shart qochish tezligini aniqlaydi.\n\n### Hayotiy misol\nYerga yaqin masofalarda umumiy formula mgh ga aylanadi — maktabda o'rganiladigan sodda formula shundan kelib chiqadi.",
        "formulas": [
          {
            "latex": "U = -\\frac{G m_1 m_2}{r}",
            "label": "Potensial energiya"
          },
          {
            "latex": "E = \\frac{m v^2}{2} - \\frac{G M m}{r}",
            "label": "To'liq energiya"
          },
          {
            "latex": "E < 0",
            "label": "Bog‘langan orbita sharti"
          },
          {
            "latex": "E_{bog} = \\frac{G M m}{r}",
            "label": "Bog‘lanish energiyasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "U = -\\frac{G M m}{r}",
          "paramA": {
            "key": "m",
            "label": "Jism massasi",
            "unit": "kg",
            "min": 1,
            "max": 5000,
            "step": 10,
            "value": 1000
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "×10⁶ m",
            "min": 6.4,
            "max": 400,
            "step": 1,
            "value": 42
          }
        }
      },
      {
        "code": "7.4",
        "slug": "birinchi-kosmik-tezlik",
        "order": 4,
        "titleUz": "Birinchi kosmik tezlik",
        "titleEn": "First cosmic velocity",
        "difficulty": "ORTA",
        "summary": "Doiraviy orbitada aylanish uchun zarur bo'lgan minimal tezlik.",
        "keywords": [
          "kosmik tezlik",
          "orbital tezlik",
          "sun’iy yoldosh",
          "orbital velocity"
        ],
        "theory": "Sun'iy yo'ldosh sayyora atrofida doiraviy orbitada aylanishi uchun tortishish kuchi aynan markazga intiluvchi kuch rolini bajarishi kerak. Shu shartdan orbital tezlik formulasi kelib chiqadi.\n\nDiqqatga sazovor jihat: tezlik yo'ldosh massasiga umuman bog'liq emas. Kichkina sensor ham, ulkan kosmik stansiya ham bir xil balandlikda bir xil tezlik bilan harakatlanadi.\n\nYer sirtiga yaqin orbita uchun bu tezlik taxminan 7,9 km/s ni tashkil qiladi. Orbita balandligi ortgan sari kerakli tezlik kamayadi, chunki tortishish susayadi. Shu bilan birga aylanish davri uzayadi.\n\nOrbitadagi jism aslida doimo Yerga tushib boradi, lekin Yer sirti ham xuddi shunday tezlikda undan qochib egiladi.\n\n### Hayotiy misol\nXalqaro kosmik stansiya taxminan 400 km balandlikda 7,7 km/s tezlik bilan uchadi va bir aylanishga 90 daqiqa sarflaydi.",
        "formulas": [
          {
            "latex": "v_1 = \\sqrt{\\frac{G M}{R}}",
            "label": "Birinchi kosmik tezlik"
          },
          {
            "latex": "v_1 = \\sqrt{g R}",
            "label": "Sirtga yaqin orbita"
          },
          {
            "latex": "\\frac{G M m}{R^2} = \\frac{m v^2}{R}",
            "label": "Kelib chiqish sharti"
          },
          {
            "latex": "T = \\frac{2\\pi R}{v}",
            "label": "Aylanish davri"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "v_1 = \\sqrt{\\frac{G M}{R}}",
          "paramA": {
            "key": "M",
            "label": "Sayyora massasi",
            "unit": "×10²⁴ kg",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5.97
          },
          "paramB": {
            "key": "R",
            "label": "Orbita radiusi",
            "unit": "×10⁶ m",
            "min": 1,
            "max": 60,
            "step": 0.1,
            "value": 6.77
          }
        }
      },
      {
        "code": "7.5",
        "slug": "ikkinchi-kosmik-tezlik",
        "order": 5,
        "titleUz": "Ikkinchi kosmik tezlik",
        "titleEn": "Escape velocity",
        "difficulty": "ORTA",
        "summary": "Sayyora tortishishidan butunlay qochish uchun kerakli tezlik.",
        "keywords": [
          "qochish tezligi",
          "escape velocity",
          "qora tuynuk",
          "parabolik traektoriya"
        ],
        "theory": "Qochish tezligi — jismni sayyora tortishish maydonidan butunlay ozod qilish uchun kerak bo'ladigan minimal boshlang'ich tezlik. U energiya saqlanish qonunidan topiladi: kinetik energiya bog'lanish energiyasidan kam bo'lmasligi kerak.\n\nQochish tezligi orbital tezlikdan aniq ikki ildizi barobar katta. Yer uchun u taxminan 11,2 km/s ni tashkil qiladi.\n\nBu tezlikka erishgan jism cheksiz uzoqlashib ketadi va tezligi nolga intiladi. Traektoriyasi parabola shaklida bo'ladi.\n\nQochish tezligi ham jism massasiga bog'liq emas, faqat sayyora massasi va radiusiga bog'liq. Agar jism shunchalik zich bo'lsaki, qochish tezligi yorug'lik tezligidan oshib ketsa, u qora tuynukka aylanadi.\n\n### Hayotiy misol\nOyda qochish tezligi atigi 2,4 km/s — shuning uchun u atmosferasini ushlab qola olmagan, gaz molekulalari fazoga tarqalib ketgan.",
        "formulas": [
          {
            "latex": "v_2 = \\sqrt{\\frac{2 G M}{R}}",
            "label": "Qochish tezligi"
          },
          {
            "latex": "v_2 = v_1 \\sqrt{2}",
            "label": "Orbital tezlik bilan"
          },
          {
            "latex": "\\frac{m v^2}{2} - \\frac{G M m}{R} = 0",
            "label": "Energiya sharti"
          },
          {
            "latex": "v_2 = \\sqrt{2 g R}",
            "label": "Sirt tezlanishi orqali"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "v_2 = \\sqrt{\\frac{2 G M}{R}}",
          "paramA": {
            "key": "M",
            "label": "Sayyora massasi",
            "unit": "×10²⁴ kg",
            "min": 0.05,
            "max": 2000,
            "step": 0.05,
            "value": 5.97
          },
          "paramB": {
            "key": "R",
            "label": "Sayyora radiusi",
            "unit": "×10⁶ m",
            "min": 0.5,
            "max": 80,
            "step": 0.1,
            "value": 6.37
          }
        }
      },
      {
        "code": "7.6",
        "slug": "kepler-birinchi-qonuni",
        "order": 6,
        "titleUz": "Kepler birinchi qonuni",
        "titleEn": "Kepler's first law",
        "difficulty": "ORTA",
        "summary": "Sayyoralarning elliptik orbitalari va ekssentriklik parametri.",
        "keywords": [
          "Kepler",
          "ellips",
          "fokus",
          "ekssentriklik",
          "perigeliy",
          "afeliy"
        ],
        "theory": "Kepler birinchi qonuniga ko'ra, har bir sayyora Quyosh atrofida ellips bo'ylab harakatlanadi va Quyosh ellipsning fokuslaridan birida joylashadi. Ikkinchi fokusda esa hech narsa yo'q.\n\nEllipsning cho'zinqiligini ekssentriklik ko'rsatadi. U nolga teng bo'lsa orbita aylana, birga yaqinlashgan sari ellips cho'ziladi.\n\nQuyoshga eng yaqin nuqta perigeliy, eng uzoq nuqta afeliy deb ataladi. Quyoshdan shu ikki nuqtagacha bo'lgan masofalar yig'indisi katta yarim o'qning ikki barobariga teng.\n\nYer orbitasining ekssentrikligi juda kichik — atigi 0,017. Shuning uchun uning orbitasi deyarli aylana va fasllar almashinuvi masofaga emas, balki Yer o'qining og'ishiga bog'liq.\n\nKometalar esa juda cho'zinqi orbitalarga ega.\n\n### Hayotiy misol\nGalleya kometasining ekssentrikligi 0,97 ga yaqin — u Quyoshga yaqinlashib, so'ng Neptun orbitasidan ham uzoqlashib ketadi va 76 yilda bir marta qaytadi.",
        "formulas": [
          {
            "latex": "e = \\frac{c}{a}",
            "label": "Ekssentriklik"
          },
          {
            "latex": "r_{min} = a(1 - e)",
            "label": "Perigeliy masofasi"
          },
          {
            "latex": "r_{max} = a(1 + e)",
            "label": "Afeliy masofasi"
          },
          {
            "latex": "b = a\\sqrt{1 - e^2}",
            "label": "Kichik yarim o‘q"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "e = \\frac{c}{a}",
          "paramA": {
            "key": "a",
            "label": "Katta yarim o‘q a",
            "unit": "a.b.",
            "min": 0.3,
            "max": 30,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "e",
            "label": "Ekssentriklik e",
            "unit": "",
            "min": 0,
            "max": 0.95,
            "step": 0.01,
            "value": 0.2
          }
        }
      },
      {
        "code": "7.7",
        "slug": "kepler-ikkinchi-qonuni",
        "order": 7,
        "titleUz": "Kepler ikkinchi qonuni",
        "titleEn": "Kepler's second law",
        "difficulty": "ORTA",
        "summary": "Radius-vektor teng vaqtlarda teng yuzalarni chizishi.",
        "keywords": [
          "Kepler",
          "maydonlar qonuni",
          "sektor tezligi",
          "impuls momenti"
        ],
        "theory": "Sayyorani Quyosh bilan tutashtiruvchi radius-vektor teng vaqt oraliqlarida teng yuzalarni chizib o'tadi. Bu qonun maydonlar qonuni deb ham ataladi.\n\nUndan muhim xulosa kelib chiqadi: sayyora Quyoshga yaqinlashganda tezroq, uzoqlashganda esa sekinroq harakatlanadi. Perigeliyda radius-vektor qisqa bo'lgani uchun bir xil yuzani chizish uchun sayyora ko'proq burchakni bosib o'tishi kerak.\n\nQonunning chuqur sababi — impuls momenti saqlanishi. Tortishish kuchi doimo Quyoshga yo'nalgan, ya'ni markaziy kuch bo'lgani uchun uning momenti nolga teng va impuls momenti o'zgarmaydi.\n\nShu sababli bu qonun faqat sayyoralar uchun emas, har qanday markaziy kuch maydonidagi harakat uchun o'rinli.\n\n### Hayotiy misol\nYer yanvarda Quyoshga eng yaqin bo'ladi va shu davrda tezroq harakatlanadi. Shuning uchun shimoliy yarimsharda qish yozdan bir necha kun qisqaroq.",
        "formulas": [
          {
            "latex": "\\frac{dA}{dt} = \\text{const}",
            "label": "Sektor tezligi"
          },
          {
            "latex": "L = m r^2 \\dot{\\theta} = \\text{const}",
            "label": "Impuls momenti"
          },
          {
            "latex": "v_1 r_1 = v_2 r_2",
            "label": "Perigeliy va afeliy uchun"
          },
          {
            "latex": "\\frac{dA}{dt} = \\frac{L}{2m}",
            "label": "Impuls momenti orqali"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "\\frac{dA}{dt} = \\text{const}",
          "paramA": {
            "key": "e",
            "label": "Ekssentriklik e",
            "unit": "",
            "min": 0,
            "max": 0.9,
            "step": 0.01,
            "value": 0.5
          },
          "paramB": {
            "key": "a",
            "label": "Katta yarim o‘q a",
            "unit": "a.b.",
            "min": 0.3,
            "max": 10,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "7.8",
        "slug": "kepler-uchinchi-qonuni",
        "order": 8,
        "titleUz": "Kepler uchinchi qonuni",
        "titleEn": "Kepler's third law",
        "difficulty": "QIYIN",
        "summary": "Aylanish davri kvadratining katta yarim o'q kubiga proporsionalligi.",
        "keywords": [
          "Kepler",
          "garmonik qonun",
          "davr",
          "yarim oq",
          "orbital period"
        ],
        "theory": "Kepler uchinchi qonuni sayyoralarning aylanish davrini ularning Quyoshdan uzoqligi bilan bog'laydi: davr kvadrati katta yarim o'q kubiga proporsional.\n\nBu shuni anglatadiki, uzoqroq sayyoralar nafaqat uzunroq yo'l bosadi, balki sekinroq ham harakatlanadi. Natijada davr juda tez ortadi. Masalan, Quyoshdan to'rt barobar uzoq sayyoraning davri sakkiz barobar uzun bo'ladi.\n\nProporsionallik koeffitsiyenti faqat markaziy jism massasiga bog'liq. Aynan shu xususiyat astronomiyaning eng kuchli o'lchov vositalaridan biriga aylangan: yo'ldoshning davri va orbita radiusini o'lchab, sayyora yoki yulduz massasini hisoblash mumkin.\n\nXuddi shu usul bilan qora tuynuklar massasi ham aniqlanadi.\n\n### Hayotiy misol\nYupiterning yo'ldoshlarini kuzatib, uning massasi Yernikidan 318 barobar katta ekanligi aniqlangan.",
        "formulas": [
          {
            "latex": "T^2 \\sim a^3",
            "label": "Garmonik qonun"
          },
          {
            "latex": "\\frac{T^2}{a^3} = \\frac{4\\pi^2}{G M}",
            "label": "To'liq ko'rinish"
          },
          {
            "latex": "\\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3}",
            "label": "Ikki sayyora uchun"
          },
          {
            "latex": "M = \\frac{4\\pi^2 a^3}{G T^2}",
            "label": "Massani aniqlash"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "T^2 = \\frac{4\\pi^2 a^3}{G M}",
          "paramA": {
            "key": "a",
            "label": "Katta yarim o‘q a",
            "unit": "a.b.",
            "min": 0.2,
            "max": 40,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "M",
            "label": "Yulduz massasi",
            "unit": "M☉",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "7.9",
        "slug": "geostatsionar-orbita",
        "order": 9,
        "titleUz": "Geostatsionar orbita",
        "titleEn": "Geostationary orbit",
        "difficulty": "ORTA",
        "summary": "Yer bilan sinxron aylanuvchi, osmonda qo'zg'almas ko'rinadigan orbita.",
        "keywords": [
          "geostatsionar",
          "aloqa yoldoshi",
          "sinxron orbita",
          "35786 km"
        ],
        "theory": "Geostatsionar orbita — aylanish davri Yerning o'z o'qi atrofida aylanish davriga teng bo'lgan maxsus orbita. Bunday yo'ldosh yer yuzidagi kuzatuvchi uchun osmonda qimirlamay turgandek ko'rinadi.\n\nBu shartni bajarish uchun uch talab bir vaqtda bajarilishi kerak. Davr aynan bir sutkaga teng bo'lishi, orbita ekvator tekisligida yotishi va aylana shaklida bo'lishi lozim.\n\nKepler uchinchi qonunidan orbita radiusi hisoblanadi va natijada Yer markazidan taxminan 42 200 km, ya'ni sirtdan 35 786 km balandlik olinadi.\n\nShu balandlikdagi bitta yo'ldosh Yer yuzasining deyarli uchdan bir qismini qamrab oladi. Uchta yo'ldosh butun sayyorani qoplashga yetadi.\n\n### Hayotiy misol\nSun'iy yo'ldosh televideniyesi antennalari bir marta sozlanadi va keyin hech qachon burilmaydi — chunki yo'ldosh osmonda qimirlamaydi.",
        "formulas": [
          {
            "latex": "T = 23\\ \\text{soat}\\ 56\\ \\text{daqiqa}",
            "label": "Sutka davri"
          },
          {
            "latex": "r = \\sqrt[3]{\\frac{G M T^2}{4\\pi^2}}",
            "label": "Orbita radiusi"
          },
          {
            "latex": "h = r - R_{Yer} \\approx 35\\,786\\ \\text{km}",
            "label": "Balandlik"
          },
          {
            "latex": "v \\approx 3{,}07\\ \\text{km/s}",
            "label": "Orbital tezlik"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "r = \\sqrt[3]{\\frac{G M T^2}{4\\pi^2}}",
          "paramA": {
            "key": "T",
            "label": "Aylanish davri T",
            "unit": "soat",
            "min": 1,
            "max": 72,
            "step": 0.5,
            "value": 24
          },
          "paramB": {
            "key": "M",
            "label": "Sayyora massasi",
            "unit": "×10²⁴ kg",
            "min": 0.1,
            "max": 2000,
            "step": 0.1,
            "value": 5.97
          }
        }
      },
      {
        "code": "7.10",
        "slug": "tidal-kuchlar",
        "order": 10,
        "titleUz": "Tidal kuchlar",
        "titleEn": "Tidal forces",
        "difficulty": "QIYIN",
        "summary": "Gravitatsiya gradiyenti, ko'tarilish-qaytish hodisasi va Rosh chegarasi.",
        "keywords": [
          "tidal kuch",
          "qalqish",
          "suv kotarilishi",
          "Rosh chegarasi",
          "Oy"
        ],
        "theory": "Tidal kuchlar tortishish kuchining o'zi emas, balki uning jismning turli qismlarida farq qilishi natijasida vujudga keladi. Yerning Oyga yaqin tomoni uzoq tomoniga qaraganda kuchliroq tortiladi.\n\nNatijada Yer bir oz cho'ziladi va okean suvi ikki tomonda ko'tariladi: Oyga qaragan va unga qarama-qarshi tomonda. Yer o'z o'qi atrofida aylangani uchun har bir joyda sutkada ikki marta suv ko'tariladi.\n\nTidal kuch masofa kubiga teskari proporsional, ya'ni oddiy tortishishdan ham tezroq susayadi. Shuning uchun Quyosh Oydan ancha massiv bo'lsa-da, uning ta'siri ikki barobar kamroq.\n\nRosh chegarasi — jism tidal kuchlar ta'sirida parchalanib ketadigan kritik masofa.\n\n### Hayotiy misol\nSaturn halqalari, ehtimol, Rosh chegarasidan ichkariga kirib parchalanib ketgan yo'ldoshning qoldiqlaridan iborat.",
        "formulas": [
          {
            "latex": "\\Delta F = \\frac{2 G M m \\Delta r}{r^3}",
            "label": "Tidal kuch"
          },
          {
            "latex": "\\Delta F \\sim \\frac{1}{r^3}",
            "label": "Masofaga bog‘liqlik"
          },
          {
            "latex": "d = 2{,}44 R \\left(\\frac{\\rho_M}{\\rho_m}\\right)^{1/3}",
            "label": "Rosh chegarasi"
          },
          {
            "latex": "T_{qalqish} = 12\\ \\text{soat}\\ 25\\ \\text{daqiqa}",
            "label": "Qalqish davri"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "\\Delta F = \\frac{2 G M m \\Delta r}{r^3}",
          "paramA": {
            "key": "r",
            "label": "Masofa r",
            "unit": "×10⁶ m",
            "min": 10,
            "max": 800,
            "step": 5,
            "value": 384
          },
          "paramB": {
            "key": "dr",
            "label": "Jism radiusi Δr",
            "unit": "×10⁶ m",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 6.37
          }
        }
      }
    ]
  },
  {
    "code": "8",
    "slug": "statika",
    "order": 8,
    "titleUz": "Statika",
    "titleEn": "Statics",
    "description": "Muvozanat shartlari, kuch momenti, og'irlik markazi, barqarorlik va oddiy mexanizmlar.",
    "icon": "scale",
    "color": "#78716C",
    "topics": [
      {
        "code": "8.1",
        "slug": "nuqtaviy-kuchlar-muvozanati",
        "order": 1,
        "titleUz": "Nuqtaga qo'llangan kuchlar muvozanati",
        "titleEn": "Equilibrium of concurrent forces",
        "difficulty": "OSON",
        "summary": "Bir nuqtada kesishuvchi kuchlar uchun muvozanat sharti va kuch poligoni.",
        "keywords": [
          "muvozanat",
          "kuch poligoni",
          "proyeksiya",
          "concurrent forces"
        ],
        "theory": "Barcha kuchlar bitta nuqtada kesishsa, muvozanat uchun faqat bitta shart yetarli: kuchlarning vektor yig'indisi nolga teng bo'lishi kerak. Aylanish imkoniyati yo'q, shuning uchun momentlar sharti kerak emas.\n\nAmalda ikki usul qo'llaniladi. Grafik usulda kuch vektorlari ketma-ket qo'yiladi va ular yopiq ko'pburchak hosil qilishi kerak. Agar ko'pburchak yopilmasa, qolgan tomon natijaviy kuchni ko'rsatadi.\n\nAnalitik usulda kuchlar koordinata o'qlariga proyeksiyalanadi va har bir o'q bo'yicha yig'indi nolga tenglashtiriladi. Bu ikkita tenglama beradi va shu orqali ikkita noma'lum topiladi.\n\nMuvozanatlovchi kuch natijaviy kuchga teng, lekin qarama-qarshi yo'nalgan bo'ladi.\n\n### Hayotiy misol\nIkki ustun orasiga tortilgan simda osilgan chiroq. Sim qanchalik gorizontal tortilsa, undagi taranglik shunchalik katta bo'ladi — shuning uchun simni mutlaqo tekis tortib bo'lmaydi.",
        "formulas": [
          {
            "latex": "\\sum \\vec{F} = 0",
            "label": "Muvozanat sharti"
          },
          {
            "latex": "\\sum F_x = 0",
            "label": "x o‘qi bo‘yicha"
          },
          {
            "latex": "\\sum F_y = 0",
            "label": "y o‘qi bo‘yicha"
          },
          {
            "latex": "\\frac{F_1}{\\sin\\alpha_1} = \\frac{F_2}{\\sin\\alpha_2}",
            "label": "Lami teoremasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "\\sum \\vec{F} = 0",
          "paramA": {
            "key": "F1",
            "label": "Kuch F1",
            "unit": "N",
            "min": 0,
            "max": 200,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "alpha",
            "label": "Burchak α",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 60
          }
        }
      },
      {
        "code": "8.2",
        "slug": "parallel-kuchlar-muvozanati",
        "order": 2,
        "titleUz": "Parallel kuchlar muvozanati",
        "titleEn": "Equilibrium of parallel forces",
        "difficulty": "ORTA",
        "summary": "Parallel kuchlar tizimida ikki muvozanat sharti va natijaviy kuchning joyi.",
        "keywords": [
          "parallel kuchlar",
          "natijaviy kuch",
          "juft kuch",
          "moment"
        ],
        "theory": "Kuchlar bir-biriga parallel bo'lganda ikkita muvozanat sharti kerak bo'ladi: kuchlar yig'indisi va momentlar yig'indisi ham nolga teng bo'lishi lozim. Faqat birinchi shart bajarilsa, jism siljimaydi, lekin aylanishi mumkin.\n\nBir yo'nalishdagi parallel kuchlarning natijaviy kuchi ularning yig'indisiga teng va kuchlar orasidagi masofani teskari nisbatda bo'ladigan nuqtadan o'tadi. Katta kuchga yaqinroq joyda.\n\nAlohida holat — juft kuch: teng kattalikdagi, qarama-qarshi yo'nalgan ikki parallel kuch. Ularning yig'indisi nolga teng, lekin momenti nolga teng emas. Shuning uchun juft kuch jismni siljitmaydi, faqat aylantiradi.\n\nJuft kuch momenti tanlangan nuqtaga bog'liq emas.\n\n### Hayotiy misol\nAvtomobil rulini ikki qo'l bilan burash — bu tipik juft kuch. Rul markazga siljimaydi, faqat aylanadi.",
        "formulas": [
          {
            "latex": "\\sum F = 0",
            "label": "Kuchlar sharti"
          },
          {
            "latex": "\\sum M = 0",
            "label": "Momentlar sharti"
          },
          {
            "latex": "R = F_1 + F_2",
            "label": "Natijaviy kuch"
          },
          {
            "latex": "\\frac{F_1}{F_2} = \\frac{d_2}{d_1}",
            "label": "Masofalar nisbati"
          },
          {
            "latex": "M = F d",
            "label": "Juft kuch momenti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "\\frac{F_1}{F_2} = \\frac{d_2}{d_1}",
          "paramA": {
            "key": "F1",
            "label": "Kuch F1",
            "unit": "N",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "F2",
            "label": "Kuch F2",
            "unit": "N",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "8.3",
        "slug": "moment-tushunchasi",
        "order": 3,
        "titleUz": "Moment (torque) tushunchasi",
        "titleEn": "Torque",
        "difficulty": "ORTA",
        "summary": "Kuchning aylantiruvchi ta'siri, moment qo'li va o'ng qo'l qoidasi.",
        "keywords": [
          "moment",
          "torque",
          "moment qoli",
          "aylantirish",
          "vektor kopaytma"
        ],
        "theory": "Kuch momenti kuchning jismni aylantirish qobiliyatini o'lchaydi. U kuch, aylanish o'qigacha bo'lgan masofa va ular orasidagi burchak sinusining ko'paytmasiga teng.\n\nMoment qo'li — aylanish o'qidan kuch ta'sir chizig'igacha bo'lgan eng qisqa, ya'ni perpendikulyar masofa. Moment qo'li qanchalik uzun bo'lsa, bir xil kuch shuncha katta moment beradi.\n\nKuch aylanish o'qi tomon yo'nalgan bo'lsa, moment nolga teng bo'ladi. Maksimal moment esa kuch radiusga perpendikulyar bo'lganda olinadi.\n\nMoment vektor kattalik hisoblanadi va yo'nalishi o'ng qo'l qoidasi bilan aniqlanadi. Soat mili yo'nalishiga qarshi momentlar odatda musbat deb olinadi.\n\nMoment nyuton-metrda o'lchanadi.\n\n### Hayotiy misol\nEshik tutqichi menteshadan eng uzoqqa o'rnatiladi. Menteshaga yaqin joyni itarib eshikni ochish ancha qiyin — moment qo'li qisqa.",
        "formulas": [
          {
            "latex": "\\vec{M} = \\vec{r} \\times \\vec{F}",
            "label": "Moment vektori"
          },
          {
            "latex": "M = r F \\sin\\theta",
            "label": "Skalyar ko‘rinish"
          },
          {
            "latex": "M = F d",
            "label": "Moment qo‘li orqali"
          },
          {
            "latex": "[M] = \\text{N} \\cdot \\text{m}",
            "label": "Birlik"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "M = r F \\sin\\theta",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 200,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "theta",
            "label": "Burchak θ",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 90
          }
        }
      },
      {
        "code": "8.4",
        "slug": "momentlar-muvozanati",
        "order": 4,
        "titleUz": "Momentlar muvozanati",
        "titleEn": "Rotational equilibrium",
        "difficulty": "ORTA",
        "summary": "Aylanma muvozanat sharti va tayanch nuqtasini tanlash.",
        "keywords": [
          "momentlar muvozanati",
          "richag",
          "tayanch nuqta",
          "rotational equilibrium"
        ],
        "theory": "Jism aylanmasligi uchun unga qo'yilgan barcha kuchlarning momentlari yig'indisi nolga teng bo'lishi kerak. Soat mili yo'nalishidagi momentlar unga qarshi yo'nalgan momentlarni to'liq muvozanatlashi lozim.\n\nMuhim amaliy qulaylik: jism muvozanatda bo'lsa, momentlarni istalgan nuqtaga nisbatan hisoblash mumkin va natija bir xil bo'ladi. Shuning uchun tayanch nuqtasi sifatida noma'lum kuchlardan biri qo'yilgan nuqtani tanlash ma'qul — shunda o'sha kuchning momenti nolga aylanadi va tenglama soddalashadi.\n\nTo'liq muvozanat uchun ikkala shart ham bajarilishi kerak: kuchlar yig'indisi ham, momentlar yig'indisi ham nolga teng bo'lsin.\n\nBu usul balka, ko'prik va kran hisoblarida asosiy vosita hisoblanadi.\n\n### Hayotiy misol\nArg'imchoqda og'ir odam tayanchga yaqinroq, yengil odam esa uzoqroq o'tirsa muvozanat saqlanadi.",
        "formulas": [
          {
            "latex": "\\sum M = 0",
            "label": "Aylanma muvozanat"
          },
          {
            "latex": "\\sum M_{soat} = \\sum M_{qarshi}",
            "label": "Kengaytirilgan ko‘rinish"
          },
          {
            "latex": "F_1 d_1 = F_2 d_2",
            "label": "Ikki kuch uchun"
          },
          {
            "latex": "\\sum \\vec{F} = 0",
            "label": "To'liq muvozanatning ikkinchi sharti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "F_1 d_1 = F_2 d_2",
          "paramA": {
            "key": "F1",
            "label": "Kuch F1",
            "unit": "N",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "d1",
            "label": "Masofa d1",
            "unit": "m",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "8.5",
        "slug": "richag-turlari",
        "order": 5,
        "titleUz": "Richag turlari",
        "titleEn": "Types of levers",
        "difficulty": "OSON",
        "summary": "Uch turdagi richag va mexanik foyda tushunchasi.",
        "keywords": [
          "richag",
          "mexanik foyda",
          "tayanch",
          "lever",
          "oddiy mexanizm"
        ],
        "theory": "Richag — tayanch nuqta atrofida aylanuvchi qattiq sterjen. Tayanch, yuk va kuchning o'zaro joylashuviga qarab uch turga bo'linadi.\n\nBirinchi turda tayanch o'rtada joylashadi. Bunday richag kuchdan ham, tezlikdan ham yutish mumkin — bu tayanchning qayerda ekaniga bog'liq. Qaychi va lom shu turga kiradi.\n\nIkkinchi turda yuk o'rtada bo'ladi. Bunday richag har doim kuchdan yutadi, chunki kuch qo'li yuk qo'lidan uzun. Bir g'ildirakli qo'l arava (zambilg'altak) va yong'oq chaqqich misol bo'ladi.\n\nUchinchi turda kuch o'rtada qo'yiladi. Bunday richag kuchdan yutqazadi, lekin harakat tezligi va masofasidan yutadi. Inson bilagi va pinset shunday ishlaydi.\n\nOltin qoida: hech qanday mexanizm ishdan yuta olmaydi.\n\n### Hayotiy misol\nBilak mushagi tirsakka juda yaqin birikkan, shuning uchun 5 kg yukni ushlash uchun mushak taxminan 35 kg ga teng kuch hosil qilishi kerak.",
        "formulas": [
          {
            "latex": "F_1 d_1 = F_2 d_2",
            "label": "Richag qoidasi"
          },
          {
            "latex": "MA = \\frac{F_{yuk}}{F_{kuch}}",
            "label": "Mexanik foyda"
          },
          {
            "latex": "MA = \\frac{d_{kuch}}{d_{yuk}}",
            "label": "Masofalar orqali"
          },
          {
            "latex": "\\eta = \\frac{A_{foydali}}{A_{sarflangan}}",
            "label": "Foydali ish koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "MA = \\frac{d_{kuch}}{d_{yuk}}",
          "paramA": {
            "key": "dEffort",
            "label": "Kuch qo‘li",
            "unit": "m",
            "min": 0.1,
            "max": 3,
            "step": 0.05,
            "value": 1.5
          },
          "paramB": {
            "key": "dLoad",
            "label": "Yuk qo‘li",
            "unit": "m",
            "min": 0.05,
            "max": 3,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "8.6",
        "slug": "ogirlik-markazi",
        "order": 6,
        "titleUz": "Og'irlik markazi",
        "titleEn": "Center of gravity",
        "difficulty": "ORTA",
        "summary": "Og'irlik kuchining qo'yilish nuqtasi va uni aniqlash usullari.",
        "keywords": [
          "ogirlik markazi",
          "massa markazi",
          "muvozanat nuqtasi",
          "simmetriya"
        ],
        "theory": "Og'irlik markazi — jismning barcha qismlariga ta'sir qiluvchi og'irlik kuchlarining natijaviy kuchi qo'yilgan nuqta. Bir jinsli maydonda u massa markazi bilan ustma-ust tushadi.\n\nSimmetrik jismlarda og'irlik markazi simmetriya markazida yotadi. Murakkab jismlar uchun uni tarkibiy qismlarga ajratib, har birining massasi va koordinatasi orqali hisoblash mumkin.\n\nMuhim jihat: og'irlik markazi jismning ichida bo'lishi shart emas. Halqa, taqa yoki bumerangda u moddadan tashqarida joylashadi.\n\nTajribada uni aniqlash oson: jismni turli nuqtalardan osib, har safar shovun chizig'ini chizish kifoya. Chiziqlarning kesishgan nuqtasi og'irlik markazini beradi.\n\n### Hayotiy misol\nBalandlikka sakrash sportchisi tanasini shunday egadiki, og'irlik markazi to'siq ostidan o'tadi, tanasi esa ustidan oshib o'tadi.",
        "formulas": [
          {
            "latex": "x_c = \\frac{\\sum m_i x_i}{\\sum m_i}",
            "label": "x koordinatasi"
          },
          {
            "latex": "y_c = \\frac{\\sum m_i y_i}{\\sum m_i}",
            "label": "y koordinatasi"
          },
          {
            "latex": "\\vec{r}_c = \\frac{\\sum m_i \\vec{r}_i}{M}",
            "label": "Vektor ko‘rinishi"
          },
          {
            "latex": "W = M g",
            "label": "Natijaviy og'irlik"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "x_c = \\frac{\\sum m_i x_i}{\\sum m_i}",
          "paramA": {
            "key": "m1",
            "label": "Birinchi massa",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "m2",
            "label": "Ikkinchi massa",
            "unit": "kg",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 30
          }
        }
      },
      {
        "code": "8.7",
        "slug": "barqarorlik-shartlari",
        "order": 7,
        "titleUz": "Barqarorlik shartlari",
        "titleEn": "Stability conditions",
        "difficulty": "ORTA",
        "summary": "Barqaror, beqaror va befarq muvozanat hamda ag'darilish sharti.",
        "keywords": [
          "barqarorlik",
          "tayanch yuzasi",
          "agdarilish",
          "kritik burchak",
          "stability"
        ],
        "theory": "Muvozanat uch xil bo'ladi. Barqaror muvozanatda jism biroz chetlatilsa, o'z holiga qaytadi — chunki og'irlik markazi ko'tariladi. Beqaror muvozanatda esa kichik turtki ham jismni butunlay chetga chiqaradi. Befarq muvozanatda jism yangi holatida qoladi.\n\nYerda turgan jismning ag'darilmasligi uchun og'irlik markazidan tushirilgan shovun chizig'i tayanch yuzasi ichidan o'tishi kerak. Chiziq chegaradan chiqqan zahoti jism ag'dariladi.\n\nShundan ikki muhim xulosa kelib chiqadi: tayanch yuzasi qanchalik keng va og'irlik markazi qanchalik past bo'lsa, jism shunchalik barqaror.\n\nKritik og'ish burchagi tayanch kengligi va balandlik nisbatiga bog'liq.\n\n### Hayotiy misol\nPoyga avtomobillari juda past va keng qilib yasaladi. Yuk ortilgan baland furgon esa burilishda ag'darilib ketishi mumkin.",
        "formulas": [
          {
            "latex": "\\Delta E_p > 0",
            "label": "Barqaror muvozanat"
          },
          {
            "latex": "\\Delta E_p < 0",
            "label": "Beqaror muvozanat"
          },
          {
            "latex": "\\tan\\theta_{kr} = \\frac{d}{h}",
            "label": "Kritik burchak"
          },
          {
            "latex": "M_{qaytaruvchi} > M_{agdaruvchi}",
            "label": "Barqarorlik sharti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "\\tan\\theta_{kr} = \\frac{d}{h}",
          "paramA": {
            "key": "d",
            "label": "Tayanch yarim kengligi",
            "unit": "m",
            "min": 0.1,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "h",
            "label": "Markaz balandligi",
            "unit": "m",
            "min": 0.1,
            "max": 3,
            "step": 0.05,
            "value": 1
          }
        }
      },
      {
        "code": "8.8",
        "slug": "blok-sistemalari",
        "order": 8,
        "titleUz": "Blok sistemalari",
        "titleEn": "Pulley systems",
        "difficulty": "ORTA",
        "summary": "Qo'zg'almas va qo'zg'aluvchan bloklar hamda polispast mexanik foydasi.",
        "keywords": [
          "blok",
          "polispast",
          "mexanik foyda",
          "arqon",
          "pulley"
        ],
        "theory": "Qo'zg'almas blok o'z o'qi atrofida aylanadi, lekin joyidan siljimaydi. U kuchdan yutish bermaydi, faqat kuch yo'nalishini o'zgartiradi. Bu ham katta qulaylik: yuqoriga ko'tarish o'rniga pastga tortish mumkin bo'ladi.\n\nQo'zg'aluvchan blok yuk bilan birga ko'tariladi. U kuchni ikki barobar kamaytiradi, chunki yuk ikkita arqon tarmog'iga taqsimlanadi. Lekin arqonni ikki barobar uzunroq tortish kerak bo'ladi.\n\nPolispast bir necha blokni birlashtiradi va mexanik foyda yukni ko'tarib turgan arqon tarmoqlari soniga teng bo'ladi.\n\nMexanikaning oltin qoidasi bu yerda ham amal qiladi: kuchdan qancha yutsak, masofadan shuncha yutqazamiz. Bajarilgan ish o'zgarmaydi.\n\n### Hayotiy misol\nQurilish kranlari, lift mexanizmlari va yelkanli kemalarning arqon tizimlari polispast asosida ishlaydi.",
        "formulas": [
          {
            "latex": "MA = 1",
            "label": "Qo'zg'almas blok"
          },
          {
            "latex": "MA = 2",
            "label": "Qo'zg'aluvchan blok"
          },
          {
            "latex": "MA = n",
            "label": "Polispast (n tarmoq)"
          },
          {
            "latex": "F = \\frac{m g}{n}",
            "label": "Kerakli kuch"
          },
          {
            "latex": "s = n h",
            "label": "Arqon uzunligi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "F = \\frac{m g}{n}",
          "paramA": {
            "key": "m",
            "label": "Yuk massasi m",
            "unit": "kg",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "n",
            "label": "Tarmoqlar soni n",
            "unit": "",
            "min": 1,
            "max": 8,
            "step": 1,
            "value": 4
          }
        }
      },
      {
        "code": "8.9",
        "slug": "qiyalik",
        "order": 9,
        "titleUz": "Qiyalik (inclined plane)",
        "titleEn": "Inclined plane",
        "difficulty": "ORTA",
        "summary": "Og'irlik kuchining tashkil etuvchilari va qiyalikning mexanik foydasi.",
        "keywords": [
          "qiyalik",
          "komponentlar",
          "normal kuch",
          "sirpanish burchagi",
          "inclined plane"
        ],
        "theory": "Qiyalikda turgan jismning og'irlik kuchi ikkita tashkil etuvchiga ajratiladi. Sirtga parallel tashkil etuvchi jismni pastga sirg'antirishga intiladi, perpendikulyar tashkil etuvchi esa sirtga bosadi va normal reaksiya kuchini belgilaydi.\n\nBurchak ortgan sari sirg'antiruvchi tashkil etuvchi ortadi, bosuvchi tashkil etuvchi esa kamayadi. Shu sababli tik qiyalikda jismni ushlab turish qiyinroq.\n\nJism sirg'anmasligi uchun ishqalanish kuchi sirg'antiruvchi tashkil etuvchidan kam bo'lmasligi kerak. Bu shartdan sirg'anish burchagi kelib chiqadi: uning tangensi ishqalanish koeffitsiyentiga teng bo'ladi.\n\nQiyalik oddiy mexanizm sifatida kuchdan yutish beradi: burchak qanchalik kichik bo'lsa, ko'tarish uchun shunchalik kam kuch kerak, lekin yo'l uzayadi.\n\n### Hayotiy misol\nNogironlar aravachasi uchun pandus qanchalik uzun bo'lsa, ko'tarilish shunchalik oson bo'ladi.",
        "formulas": [
          {
            "latex": "F_{\\parallel} = m g \\sin\\theta",
            "label": "Sirg‘antiruvchi tashkil etuvchi"
          },
          {
            "latex": "N = m g \\cos\\theta",
            "label": "Normal kuch"
          },
          {
            "latex": "\\tan\\theta = \\mu",
            "label": "Sirg‘anish burchagi"
          },
          {
            "latex": "MA = \\frac{1}{\\sin\\theta}",
            "label": "Mexanik foyda"
          },
          {
            "latex": "a = g(\\sin\\theta - \\mu\\cos\\theta)",
            "label": "Tezlanish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "F_{\\parallel} = m g \\sin\\theta",
          "paramA": {
            "key": "theta",
            "label": "Qiyalik burchagi θ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "8.10",
        "slug": "vint-mexanizmi",
        "order": 10,
        "titleUz": "Vint mexanizmi",
        "titleEn": "Screw mechanism",
        "difficulty": "QIYIN",
        "summary": "Vintning spiral qiyalik sifatidagi tabiati va katta mexanik foydasi.",
        "keywords": [
          "vint",
          "qadam",
          "spiral qiyalik",
          "domkrat",
          "self-locking"
        ],
        "theory": "Vint aslida silindr atrofiga o'ralgan qiyalikdir. Qadam — vintning bir to'liq aylanishida o'tadigan masofa, ya'ni qo'shni o'ramlar orasidagi oraliq.\n\nBir aylanishda qo'l dastaning uzunligiga mos aylana bo'ylab uzun yo'l bosadi, vint esa atigi bir qadamga siljiydi. Mexanik foyda aynan shu ikki masofa nisbatiga teng va u juda katta bo'lishi mumkin — bir necha yuzga yetadi.\n\nVintning muhim xususiyati — o'z-o'zidan qulflanish. Ishqalanish burchagi qiyalik burchagidan katta bo'lsa, yuk vintni orqaga aylantira olmaydi. Shuning uchun domkrat ostidagi avtomobil o'z og'irligi bilan pastga tushmaydi.\n\nBu foydali xususiyat uchun to'lov — past foydali ish koeffitsiyenti. Energiyaning katta qismi ishqalanishga sarflanadi.\n\n### Hayotiy misol\nAvtomobil domkrati, tiskilar va suv quvurlaridagi ventil — barchasi vint mexanizmiga asoslangan.",
        "formulas": [
          {
            "latex": "MA = \\frac{2\\pi r}{p}",
            "label": "Mexanik foyda"
          },
          {
            "latex": "F = \\frac{m g p}{2\\pi r}",
            "label": "Kerakli kuch"
          },
          {
            "latex": "M = F r",
            "label": "Aylantiruvchi moment"
          },
          {
            "latex": "\\tan\\alpha = \\frac{p}{2\\pi r}",
            "label": "Spiral burchagi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "MA = \\frac{2\\pi r}{p}",
          "paramA": {
            "key": "r",
            "label": "Dasta uzunligi r",
            "unit": "m",
            "min": 0.05,
            "max": 1,
            "step": 0.01,
            "value": 0.3
          },
          "paramB": {
            "key": "p",
            "label": "Vint qadami p",
            "unit": "mm",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 3
          }
        }
      }
    ]
  },
  {
    "code": "9",
    "slug": "suyuqlik-mexanikasi",
    "order": 9,
    "titleUz": "Suyuqlik mexanikasi",
    "titleEn": "Fluid mechanics",
    "description": "Zichlik, bosim, Arximed va Paskal qonunlari, Bernulli tenglamasi va oqim turlari.",
    "icon": "droplets",
    "color": "#0EA5E9",
    "topics": [
      {
        "code": "9.1",
        "slug": "zichlik",
        "order": 1,
        "titleUz": "Zichlik va solishtirma og'irlik",
        "titleEn": "Density and specific gravity",
        "difficulty": "OSON",
        "summary": "Massaning hajmga nisbati va materiallarni taqqoslash usuli.",
        "keywords": [
          "zichlik",
          "hajm",
          "massa",
          "solishtirma ogirlik",
          "density"
        ],
        "theory": "Zichlik moddaning massasi va hajmi nisbatiga teng bo'lib, birlik hajmdagi modda miqdorini ko'rsatadi. Xalqaro birliklar tizimida u kilogramm bo'lingan kub metrda o'lchanadi.\n\nZichlik moddaning o'ziga xos xususiyati hisoblanadi va uni aniqlashda ishlatiladi. Suvning zichligi taxminan 1000, temirniki 7800, oltinniki esa 19 300 birlikni tashkil qiladi.\n\nSolishtirma og'irlik — birlik hajmdagi moddaning og'irligi: u zichlik va erkin tushish tezlanishi ko'paytmasiga teng va nyuton bo'lingan kub metrda o'lchanadi. Moddaning zichligini suv zichligiga bo'lsak, nisbiy zichlik chiqadi. U o'lchamsiz son bo'lgani uchun turli birliklar tizimida bir xil qiymatga ega bo'ladi.\n\nZichlik haroratga bog'liq: isitilganda moddalar kengayadi va zichligi kamayadi. Suvning noodatiy xossasi bor — u 4 daraja Selsiyda eng zich holatda bo'ladi, muzlaganda esa kengayadi. Aynan shuning uchun muz suv yuzasida qalqib yuradi.\n\n### Hayotiy misol\n1 kg paxta va 1 kg temir bir xil massaga ega, lekin paxta juda katta hajmni egallaydi.",
        "formulas": [
          {
            "latex": "\\rho = \\frac{m}{V}",
            "label": "Zichlik"
          },
          {
            "latex": "m = \\rho V",
            "label": "Massa"
          },
          {
            "latex": "\\gamma = \\rho g",
            "label": "Solishtirma og'irlik"
          },
          {
            "latex": "d = \\frac{\\rho}{\\rho_{suv}}",
            "label": "Nisbiy zichlik"
          },
          {
            "latex": "\\rho_{suv} = 1000\\ \\text{kg/m}^3",
            "label": "Suv zichligi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "\\rho = \\frac{m}{V}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 100,
            "step": 0.1,
            "value": 10
          },
          "paramB": {
            "key": "V",
            "label": "Hajm V",
            "unit": "m³",
            "min": 0.001,
            "max": 0.1,
            "step": 0.001,
            "value": 0.01
          }
        }
      },
      {
        "code": "9.2",
        "slug": "gidrostatik-bosim",
        "order": 2,
        "titleUz": "Gidrostatik bosim",
        "titleEn": "Hydrostatic pressure",
        "difficulty": "OSON",
        "summary": "Suyuqlik ustunining bosimi va uning chuqurlikka bog'liqligi.",
        "keywords": [
          "bosim",
          "chuqurlik",
          "atmosfera bosimi",
          "manometr",
          "paskal"
        ],
        "theory": "Suyuqlik ichidagi bosim uning og'irligi tufayli vujudga keladi va zichlik, erkin tushish tezlanishi hamda chuqurlikning ko'paytmasiga teng.\n\nBosim chuqurlik bilan chiziqli ortadi. Suvda har 10 metr chuqurlikda bosim taxminan bir atmosferaga ortadi. Muhim jihat: bosim faqat chuqurlikka bog'liq, idishning shakli yoki suyuqlik miqdoriga bog'liq emas.\n\nBosim barcha yo'nalishlarda bir xil ta'sir qiladi va sirtga har doim perpendikulyar yo'naladi.\n\nAmalda ikki xil bosim ishlatiladi. Mutlaq bosim atmosfera bosimini ham o'z ichiga oladi, manometrik bosim esa faqat atmosferadan ortiqchasini ko'rsatadi. G'ildirak manometri aynan ikkinchisini o'lchaydi.\n\n### Hayotiy misol\nG'avvoslar chuqurlikka sekin tushadi va sekin ko'tariladi, chunki keskin bosim o'zgarishi jiddiy kasallikka olib keladi.",
        "formulas": [
          {
            "latex": "P = \\rho g h",
            "label": "Gidrostatik bosim"
          },
          {
            "latex": "P_{mutlaq} = P_0 + \\rho g h",
            "label": "Mutlaq bosim"
          },
          {
            "latex": "P_0 \\approx 101\\,325\\ \\text{Pa}",
            "label": "Atmosfera bosimi"
          },
          {
            "latex": "P = \\frac{F}{S}",
            "label": "Bosim ta'rifi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "P = \\rho g h",
          "paramA": {
            "key": "h",
            "label": "Chuqurlik h",
            "unit": "m",
            "min": 0,
            "max": 50,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "rho",
            "label": "Zichlik ρ",
            "unit": "kg/m³",
            "min": 500,
            "max": 14000,
            "step": 50,
            "value": 1000
          }
        }
      },
      {
        "code": "9.3",
        "slug": "pascal-qonuni",
        "order": 3,
        "titleUz": "Paskal qonuni",
        "titleEn": "Pascal's law",
        "difficulty": "ORTA",
        "summary": "Bosimning suyuqlik bo'ylab o'zgarmasdan uzatilishi va gidravlik press.",
        "keywords": [
          "Paskal",
          "gidravlik press",
          "bosim uzatish",
          "tormoz tizimi"
        ],
        "theory": "Paskal qonuniga ko'ra, suyuqlikka ko'rsatilgan tashqi bosim uning barcha nuqtalariga o'zgarmasdan, bir xil kattalikda uzatiladi. Bu suyuqliklarning amalda siqilmasligi natijasidir.\n\nQonun gidravlik mashinalar asosida yotadi. Kichik yuzali porshenga kichik kuch qo'yilsa, suyuqlikda ma'lum bosim hosil bo'ladi. Bu bosim katta yuzali porshenga uzatilganda juda katta kuch beradi, chunki kuch yuzaga proporsional.\n\nYuzalar nisbati mexanik foydani belgilaydi. Yuzalar farqi yuz barobar bo'lsa, kuch ham yuz barobar ortadi.\n\nLekin energiya bu yerda ham bekorga paydo bo'lmaydi: katta porshen kichik porshenga qaraganda ancha kam masofaga siljiydi.\n\n### Hayotiy misol\nAvtomobil tormoz tizimida pedalga bosilgan kuch suyuqlik orqali to'rt g'ildirakka uzatiladi va bir necha barobar kuchaytiriladi.",
        "formulas": [
          {
            "latex": "\\frac{F_1}{A_1} = \\frac{F_2}{A_2}",
            "label": "Paskal qonuni"
          },
          {
            "latex": "F_2 = F_1 \\frac{A_2}{A_1}",
            "label": "Kuch kuchaytirish"
          },
          {
            "latex": "MA = \\frac{A_2}{A_1}",
            "label": "Mexanik foyda"
          },
          {
            "latex": "A_1 h_1 = A_2 h_2",
            "label": "Hajm saqlanishi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F_2 = F_1 \\frac{A_2}{A_1}",
          "paramA": {
            "key": "F1",
            "label": "Kichik porshen kuchi",
            "unit": "N",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "ratio",
            "label": "Yuzalar nisbati",
            "unit": "×",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "9.4",
        "slug": "ulanuvchi-idishlar",
        "order": 4,
        "titleUz": "Ulanuvchi idishlar",
        "titleEn": "Communicating vessels",
        "difficulty": "OSON",
        "summary": "Ulangan idishlarda suyuqlik sathining tenglashishi.",
        "keywords": [
          "ulanuvchi idishlar",
          "sath",
          "suv sathi",
          "gidrostatik muvozanat"
        ],
        "theory": "Bir-biri bilan tutashtirilgan idishlarda bir xil bir jinsli suyuqlik quyilsa, uning sathi barcha idishlarda bir xil balandlikda o'rnashadi. Idishlarning shakli, kengligi va og'ish burchagi bunga ta'sir qilmaydi.\n\nSabab oddiy: agar sathlar teng bo'lmasa, tutashgan joyda bosimlar farqi paydo bo'ladi va suyuqlik bosim katta tomondan kichik tomonga oqadi. Oqim faqat sathlar tenglashgandagina to'xtaydi.\n\nTurli zichlikdagi aralashmaydigan suyuqliklar quyilsa, manzara o'zgaradi. Bu holda sathlar teng bo'lmaydi: yengil suyuqlik ustuni balandroq turadi. Ularning balandliklari zichliklarga teskari proporsional bo'ladi.\n\n### Hayotiy misol\nQurilishda ishlatiladigan suvli daraja shu prinsipga asoslangan — u uzoq masofadagi ikki nuqtaning bir sathda ekanini aniq ko'rsatadi. Choynak jo'mragi ham xuddi shunday ishlaydi.",
        "formulas": [
          {
            "latex": "h_1 = h_2",
            "label": "Bir xil suyuqlik uchun"
          },
          {
            "latex": "\\rho_1 h_1 = \\rho_2 h_2",
            "label": "Turli suyuqliklar uchun"
          },
          {
            "latex": "P_1 = P_2",
            "label": "Bosimlar tengligi"
          },
          {
            "latex": "\\frac{h_1}{h_2} = \\frac{\\rho_2}{\\rho_1}",
            "label": "Balandliklar nisbati"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "\\rho_1 h_1 = \\rho_2 h_2",
          "paramA": {
            "key": "rho1",
            "label": "Birinchi suyuqlik ρ1",
            "unit": "kg/m³",
            "min": 500,
            "max": 2000,
            "step": 10,
            "value": 1000
          },
          "paramB": {
            "key": "rho2",
            "label": "Ikkinchi suyuqlik ρ2",
            "unit": "kg/m³",
            "min": 500,
            "max": 14000,
            "step": 10,
            "value": 800
          }
        }
      },
      {
        "code": "9.5",
        "slug": "arximed-qonuni",
        "order": 5,
        "titleUz": "Arximed qonuni",
        "titleEn": "Archimedes' principle",
        "difficulty": "ORTA",
        "summary": "Suyuqlikka botirilgan jismga ta'sir qiluvchi itaruvchi kuch.",
        "keywords": [
          "Arximed",
          "itaruvchi kuch",
          "siqib chiqarilgan hajm",
          "buoyancy"
        ],
        "theory": "Suyuqlikka botirilgan jismga yuqoriga yo'nalgan itaruvchi kuch ta'sir qiladi. Bu kuch jism siqib chiqargan suyuqlikning og'irligiga teng.\n\nKuchning kelib chiqishi bosim farqidan. Jismning pastki yuzasi yuqori yuzasiga qaraganda chuqurroqda joylashgani uchun undagi bosim kattaroq bo'ladi. Shu farq yuqoriga yo'nalgan natijaviy kuchni beradi.\n\nItaruvchi kuch faqat suyuqlik zichligi va botgan hajmga bog'liq. Jismning o'z zichligi yoki nimadan yasalgani ahamiyatsiz: bir xil hajmdagi po'lat va yog'och bo'lak to'liq botganda bir xil itaruvchi kuch oladi.\n\nShu sababli suvdagi jism yengilroq tuyuladi — bu ko'rinma og'irlik.\n\n### Hayotiy misol\nPo'latdan yasalgan ulkan kema suvda qalqib yuradi, chunki uning ichi bo'sh va u juda katta hajmdagi suvni siqib chiqaradi.",
        "formulas": [
          {
            "latex": "F_A = \\rho_s g V_{bot}",
            "label": "Itaruvchi kuch"
          },
          {
            "latex": "F_A = m_{siqib} g",
            "label": "Siqib chiqarilgan og‘irlik"
          },
          {
            "latex": "W_{kor} = m g - F_A",
            "label": "Ko'rinma og'irlik"
          },
          {
            "latex": "V_{bot} = \\frac{F_A}{\\rho_s g}",
            "label": "Botgan hajm"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F_A = \\rho_s g V",
          "paramA": {
            "key": "V",
            "label": "Botgan hajm V",
            "unit": "m³",
            "min": 0.001,
            "max": 0.5,
            "step": 0.001,
            "value": 0.05
          },
          "paramB": {
            "key": "rho",
            "label": "Suyuqlik zichligi ρ",
            "unit": "kg/m³",
            "min": 500,
            "max": 14000,
            "step": 50,
            "value": 1000
          }
        }
      },
      {
        "code": "9.6",
        "slug": "suzish-va-chokish",
        "order": 6,
        "titleUz": "Suzish va cho'kish shartlari",
        "titleEn": "Floating and sinking",
        "difficulty": "ORTA",
        "summary": "Zichliklar taqqoslash orqali jismning suyuqlikdagi holatini aniqlash.",
        "keywords": [
          "suzish",
          "chokish",
          "zichlik taqqoslash",
          "neytral",
          "floating"
        ],
        "theory": "Jismning suyuqlikdagi taqdiri ikki kuch nisbati bilan hal bo'ladi: pastga yo'nalgan og'irlik kuchi va yuqoriga yo'nalgan itaruvchi kuch. Ularni taqqoslash zichliklarni taqqoslashga keltiriladi.\n\nJism zichligi suyuqlik zichligidan kichik bo'lsa, u yuzaga qalqib chiqadi va qisman botgan holda muvozanatlashadi. Bunda botgan hajm shunday bo'ladiki, siqib chiqarilgan suyuqlik og'irligi jism og'irligiga aynan teng bo'lsin.\n\nJism zichligi kattaroq bo'lsa, u cho'kadi. Zichliklar teng bo'lganda esa jism suyuqlikning istalgan chuqurligida muvozanatda qoladi — bu neytral suzish deb ataladi.\n\nSuzuvchi jismning qancha qismi suv ostida qolishi zichliklar nisbati bilan aniqlanadi.\n\n### Hayotiy misol\nMuzning zichligi suvnikidan taxminan 10 foizga kichik — shuning uchun aysbergning atigi o'ndan bir qismi suv ustida ko'rinadi.",
        "formulas": [
          {
            "latex": "\\rho_j < \\rho_s",
            "label": "Suzish sharti"
          },
          {
            "latex": "\\rho_j > \\rho_s",
            "label": "Cho'kish sharti"
          },
          {
            "latex": "\\rho_j = \\rho_s",
            "label": "Neytral suzish"
          },
          {
            "latex": "\\frac{V_{bot}}{V} = \\frac{\\rho_j}{\\rho_s}",
            "label": "Botgan qism ulushi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "\\frac{V_{bot}}{V} = \\frac{\\rho_j}{\\rho_s}",
          "paramA": {
            "key": "rhoObj",
            "label": "Jism zichligi",
            "unit": "kg/m³",
            "min": 100,
            "max": 3000,
            "step": 10,
            "value": 900
          },
          "paramB": {
            "key": "rhoFluid",
            "label": "Suyuqlik zichligi",
            "unit": "kg/m³",
            "min": 500,
            "max": 2000,
            "step": 10,
            "value": 1000
          }
        }
      },
      {
        "code": "9.7",
        "slug": "gidrostatik-paradoks",
        "order": 7,
        "titleUz": "Gidrostatik paradoks",
        "titleEn": "Hydrostatic paradox",
        "difficulty": "ORTA",
        "summary": "Idish tubidagi bosimning idish shakliga bog'liq emasligi.",
        "keywords": [
          "paradoks",
          "idish shakli",
          "tub bosimi",
          "suv ustuni"
        ],
        "theory": "Turli shakldagi idishlarga bir xil balandlikda suyuqlik quyilsa, ularning tubidagi bosim bir xil bo'ladi — garchi idishlardagi suyuqlik miqdori bir necha barobar farq qilsa ham. Bu hodisa gidrostatik paradoks deb ataladi.\n\nParadoks faqat birinchi qarashda g'alati tuyuladi. Bosim faqat balandlikka bog'liq, chunki suyuqlik og'irligi bilan birga idish devorlarining reaksiya kuchi ham ishtirok etadi.\n\nKengayib boruvchi idishda devorlar suyuqlik og'irligining bir qismini o'z zimmasiga oladi. Torayib boruvchi idishda esa aksincha, devorlar suyuqlikni pastga bosadi va tubdagi bosim ustundagi suyuqlik og'irligidan katta bo'lib chiqadi.\n\nTubga ta'sir qiluvchi to'liq kuch esa bosim va tub yuzasi ko'paytmasiga teng bo'ladi.\n\n### Hayotiy misol\nSuv minorasi juda tor bo'lishi mumkin, lekin quvurdagi bosim faqat uning balandligiga bog'liq — hajmiga emas.",
        "formulas": [
          {
            "latex": "P = \\rho g h",
            "label": "Faqat balandlikka bog‘liq"
          },
          {
            "latex": "F = P S = \\rho g h S",
            "label": "Tubga bosim kuchi"
          },
          {
            "latex": "F \\ne m g",
            "label": "Kuch og‘irlikka teng emas"
          },
          {
            "latex": "P \\ne f(V)",
            "label": "Hajmga bog‘liq emas"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "P = \\rho g h",
          "paramA": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "m",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "S",
            "label": "Tub yuzasi S",
            "unit": "m²",
            "min": 0.01,
            "max": 2,
            "step": 0.01,
            "value": 0.2
          }
        }
      },
      {
        "code": "9.8",
        "slug": "bernulli-tenglamasi",
        "order": 8,
        "titleUz": "Bernulli tenglamasi",
        "titleEn": "Bernoulli's equation",
        "difficulty": "QIYIN",
        "summary": "Oqayotgan suyuqlik uchun energiya saqlanish qonuni.",
        "keywords": [
          "Bernulli",
          "oqim",
          "bosim",
          "energiya saqlanish",
          "kotaruvchi kuch"
        ],
        "theory": "Bernulli tenglamasi oqayotgan suyuqlik uchun energiya saqlanish qonunining ifodasidir. Unga ko'ra oqim chizig'i bo'ylab uch had yig'indisi o'zgarmas qoladi: statik bosim, dinamik bosim va gidrostatik bosim.\n\nEng muhim xulosa: tezlik ortsa bosim kamayadi. Bu ko'pchilikning intuitiv tasavvuriga zid tuyuladi, lekin energiya nuqtai nazaridan mantiqiy — kinetik energiya ortishi uchun bosim energiyasi kamayishi kerak.\n\nTenglama ideal suyuqlik uchun keltirib chiqarilgan: siqilmaydigan, yopishqoq bo'lmagan va laminar oqim uchun. Real sharoitda ishqalanish tufayli energiyaning bir qismi yo'qoladi.\n\nShunga qaramay tenglama aviatsiya, quvur hisoblari va o'lchov asboblarida keng qo'llaniladi.\n\n### Hayotiy misol\nSamolyot qanotining ustki tomoni qavariq bo'lgani uchun havo u yerdan tezroq oqadi, bosim kamayadi va ko'taruvchi kuch hosil bo'ladi.",
        "formulas": [
          {
            "latex": "P + \\frac{\\rho v^2}{2} + \\rho g h = \\text{const}",
            "label": "Bernulli tenglamasi"
          },
          {
            "latex": "P_1 + \\frac{\\rho v_1^2}{2} = P_2 + \\frac{\\rho v_2^2}{2}",
            "label": "Gorizontal quvur uchun"
          },
          {
            "latex": "A_1 v_1 = A_2 v_2",
            "label": "Uzluksizlik tenglamasi"
          },
          {
            "latex": "P_{din} = \\frac{\\rho v^2}{2}",
            "label": "Dinamik bosim"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "P + \\frac{\\rho v^2}{2} = \\text{const}",
          "paramA": {
            "key": "v",
            "label": "Oqim tezligi v",
            "unit": "m/s",
            "min": 0,
            "max": 50,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "rho",
            "label": "Zichlik ρ",
            "unit": "kg/m³",
            "min": 1,
            "max": 2000,
            "step": 1,
            "value": 1000
          }
        }
      },
      {
        "code": "9.9",
        "slug": "venturi-effekti",
        "order": 9,
        "titleUz": "Venturi effekti",
        "titleEn": "Venturi effect",
        "difficulty": "QIYIN",
        "summary": "Quvur torayganda tezlikning ortishi va bosimning kamayishi.",
        "keywords": [
          "Venturi",
          "quvur torayishi",
          "uzluksizlik",
          "oqim olchash"
        ],
        "theory": "Quvur kesimi torayganda suyuqlik tezligi ortadi, chunki bir xil hajm kichikroq kesimdan o'tishi kerak. Bu uzluksizlik tenglamasidan kelib chiqadi: kesim yuzasi va tezlik ko'paytmasi o'zgarmas qoladi.\n\nBernulli tenglamasiga ko'ra tezlik ortgan joyda bosim kamayadi. Natijada tor qismda bosim keng qismdagidan past bo'ladi — bu Venturi effekti.\n\nEffekt amaliy o'lchovlarda keng ishlatiladi. Ikki kesimdagi bosim farqini o'lchab, oqim tezligini va sarfini aniq hisoblash mumkin. Shu prinsipda ishlaydigan qurilma Venturi hisoblagichi deb ataladi.\n\nBosimning pasayishi shu darajada bo'lishi mumkinki, u boshqa suyuqlikni so'rib olishga yetadi. Karbyurator va purkagichlar aynan shunday ishlaydi.\n\n### Hayotiy misol\nSuv jo'mragiga qo'yiladigan purkagich, tibbiy ingalyator va yong'in o'chirish shlangidagi ko'pik aralashtirgich — barchasi Venturi effektidan foydalanadi.",
        "formulas": [
          {
            "latex": "A_1 v_1 = A_2 v_2",
            "label": "Uzluksizlik"
          },
          {
            "latex": "P_1 - P_2 = \\frac{\\rho (v_2^2 - v_1^2)}{2}",
            "label": "Bosim farqi"
          },
          {
            "latex": "v_2 = v_1 \\frac{A_1}{A_2}",
            "label": "Tor qismdagi tezlik"
          },
          {
            "latex": "Q = A v",
            "label": "Hajmiy sarf"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "A_1 v_1 = A_2 v_2",
          "paramA": {
            "key": "v1",
            "label": "Kirish tezligi v1",
            "unit": "m/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "ratio",
            "label": "Kesimlar nisbati A1/A2",
            "unit": "×",
            "min": 1,
            "max": 10,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "9.10",
        "slug": "torricelli-qonuni",
        "order": 10,
        "titleUz": "Torricelli qonuni",
        "titleEn": "Torricelli's law",
        "difficulty": "ORTA",
        "summary": "Idish teshigidan oqib chiqayotgan suyuqlik tezligi.",
        "keywords": [
          "Torricelli",
          "oqib chiqish",
          "teshik",
          "erkin tushish",
          "jet"
        ],
        "theory": "Idish devoridagi teshikdan oqib chiqayotgan suyuqlik tezligi faqat teshik ustidagi suyuqlik ustunining balandligiga bog'liq. Formula erkin tushish tezligi formulasi bilan aynan bir xil.\n\nBu tasodif emas: suyuqlikning yuqori qatlamdan teshikkacha bo'lgan potensial energiyasi kinetik energiyaga aylanadi, xuddi shu balandlikdan tushayotgan jismdagi kabi.\n\nDiqqatga sazovor jihat: tezlik suyuqlik zichligiga bog'liq emas. Suv ham, simob ham bir xil balandlikdan bir xil tezlik bilan otilib chiqadi.\n\nIdish bo'shab borgani sari sath pasayadi va oqish tezligi kamayadi. Shuning uchun jarayon notekis boradi.\n\nYon devordagi teshikdan otilgan oqim parabola bo'ylab uchadi.\n\n### Hayotiy misol\nSuv baki teshilganda avval kuchli oqim otiladi, keyin sath pasaygani sari oqim zaiflashib boradi.",
        "formulas": [
          {
            "latex": "v = \\sqrt{2 g h}",
            "label": "Oqib chiqish tezligi"
          },
          {
            "latex": "Q = A \\sqrt{2 g h}",
            "label": "Hajmiy sarf"
          },
          {
            "latex": "R = 2\\sqrt{h H}",
            "label": "Oqim uchish masofasi"
          },
          {
            "latex": "v \\ne f(\\rho)",
            "label": "Zichlikka bog‘liq emas"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "v = \\sqrt{2 g h}",
          "paramA": {
            "key": "h",
            "label": "Suyuqlik balandligi h",
            "unit": "m",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "A",
            "label": "Teshik yuzasi A",
            "unit": "cm²",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "9.11",
        "slug": "yopishqoqlik",
        "order": 11,
        "titleUz": "Yopishqoqlik (viscosity)",
        "titleEn": "Viscosity",
        "difficulty": "QIYIN",
        "summary": "Suyuqlik qatlamlari orasidagi ichki ishqalanish va Stoks qonuni.",
        "keywords": [
          "yopishqoqlik",
          "ichki ishqalanish",
          "Stoks",
          "chegaraviy tezlik"
        ],
        "theory": "Yopishqoqlik suyuqlik qatlamlari orasidagi ichki ishqalanishni tavsiflaydi. U qatlamlarning bir-biriga nisbatan siljishiga qarshilik ko'rsatadi.\n\nQuvurda oqayotgan suyuqlikning devorga tegib turgan qatlami amalda qimirlamaydi, markazdagi qatlam esa eng tez harakatlanadi. Natijada tezlik profili parabola shaklida bo'ladi.\n\nYopishqoqlik haroratga kuchli bog'liq. Suyuqliklarda harorat ortishi bilan u keskin kamayadi, gazlarda esa aksincha ortadi.\n\nYopishqoq muhitda tushayotgan sharga Stoks kuchi ta'sir qiladi. Bu kuch tezlik bilan ortib boradi va ma'lum paytda og'irlik kuchini muvozanatlaydi — shundan keyin jism o'zgarmas chegaraviy tezlik bilan tushadi.\n\n### Hayotiy misol\nSovuq havoda motor moyi quyuqlashadi va dvigatelni ishga tushirish qiyinlashadi. Parashyut ham chegaraviy tezlik prinsipiga asoslangan.",
        "formulas": [
          {
            "latex": "F = \\eta A \\frac{dv}{dy}",
            "label": "Nyuton ishqalanish qonuni"
          },
          {
            "latex": "F_S = 6\\pi \\eta r v",
            "label": "Stoks kuchi"
          },
          {
            "latex": "v_{ch} = \\frac{2 r^2 (\\rho_j - \\rho_s) g}{9 \\eta}",
            "label": "Chegaraviy tezlik"
          },
          {
            "latex": "Re = \\frac{\\rho v L}{\\eta}",
            "label": "Reynolds soni"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F_S = 6\\pi \\eta r v",
          "paramA": {
            "key": "eta",
            "label": "Yopishqoqlik η",
            "unit": "Pa·s",
            "min": 0.001,
            "max": 2,
            "step": 0.001,
            "value": 1.4
          },
          "paramB": {
            "key": "r",
            "label": "Shar radiusi r",
            "unit": "mm",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "9.12",
        "slug": "laminar-turbulent-oqim",
        "order": 12,
        "titleUz": "Laminar va turbulent oqim",
        "titleEn": "Laminar and turbulent flow",
        "difficulty": "QIYIN",
        "summary": "Ikki oqim rejimi va ularni ajratuvchi Reynolds soni.",
        "keywords": [
          "laminar",
          "turbulent",
          "Reynolds",
          "oqim rejimi",
          "girdob"
        ],
        "theory": "Suyuqlik oqimi ikki xil rejimda bo'lishi mumkin. Laminar oqimda qatlamlar bir-biriga aralashmasdan, tartibli ravishda parallel siljiydi. Turbulent oqimda esa girdoblar paydo bo'ladi va zarrachalar tartibsiz harakatlanadi.\n\nQaysi rejim yuzaga kelishini Reynolds soni belgilaydi. U inersiya kuchlarining yopishqoqlik kuchlariga nisbatini ko'rsatuvchi o'lchamsiz kattalik.\n\nQuvurdagi oqim uchun Reynolds soni 2300 dan kichik bo'lsa oqim laminar, 4000 dan katta bo'lsa turbulent hisoblanadi. Oraliq qiymatlarda o'tish rejimi kuzatiladi.\n\nTurbulent oqimda energiya yo'qotishlari ancha katta bo'ladi, chunki girdoblar hosil qilish qo'shimcha energiya talab qiladi. Shuning uchun energiyani tejash kerak bo'lgan joyda oqim imkon qadar laminar saqlanadi.\n\n### Hayotiy misol\nJo'mrakni sekin ochsangiz suv silliq va shaffof oqadi. Kuchli ochilganda oqim oqarib, tartibsiz shovqinli holatga o'tadi.",
        "formulas": [
          {
            "latex": "Re = \\frac{\\rho v D}{\\eta}",
            "label": "Reynolds soni"
          },
          {
            "latex": "Re < 2300",
            "label": "Laminar oqim"
          },
          {
            "latex": "Re > 4000",
            "label": "Turbulent oqim"
          },
          {
            "latex": "Q = \\frac{\\pi R^4 \\Delta P}{8 \\eta L}",
            "label": "Puazeyl formulasi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "Re = \\frac{\\rho v D}{\\eta}",
          "paramA": {
            "key": "v",
            "label": "Oqim tezligi v",
            "unit": "m/s",
            "min": 0.01,
            "max": 10,
            "step": 0.01,
            "value": 1
          },
          "paramB": {
            "key": "D",
            "label": "Quvur diametri D",
            "unit": "m",
            "min": 0.005,
            "max": 1,
            "step": 0.005,
            "value": 0.05
          }
        }
      }
    ]
  },
  {
    "code": "10",
    "slug": "termodinamika",
    "order": 10,
    "titleUz": "Termodinamika",
    "titleEn": "Thermodynamics",
    "description": "Temperatura, ideal gaz, izojarayonlar, ichki energiya va termodinamika qonunlari.",
    "icon": "thermometer",
    "color": "#F97316",
    "topics": [
      {
        "code": "10.1",
        "slug": "temperatura-va-issiqlik",
        "order": 1,
        "titleUz": "Temperatura va issiqlik miqdori",
        "titleEn": "Temperature and heat",
        "difficulty": "OSON",
        "summary": "Temperatura molekulalar harakati o'lchovi, issiqlik esa uzatilayotgan energiya.",
        "keywords": [
          "temperatura",
          "issiqlik",
          "Kelvin",
          "Selsiy",
          "issiqlik sigimi"
        ],
        "theory": "Temperatura moddadagi molekulalarning tartibsiz harakati qanchalik jadal ekanini ko'rsatadi. U issiqlikning o'zi emas — issiqlik bu bir jismdan ikkinchisiga uzatilayotgan energiya.\n\nFarqni tushunish muhim. Bir stakan qaynoq suv va bir vanna iliq suvni olaylik: stakandagi temperatura yuqoriroq, lekin vannadagi umumiy issiqlik energiyasi ancha ko'p, chunki modda miqdori katta.\n\nFizikada Kelvin shkalasi ishlatiladi. Uning noli — mutlaq nol, ya'ni molekulalar harakati to'xtaydigan nazariy chegara. Selsiy shkalasi bilan bog'lanish oddiy: qiymatga 273,15 qo'shiladi.\n\nJismni isitish uchun kerak bo'ladigan issiqlik massa, solishtirma issiqlik sig'imi va temperatura o'zgarishiga bog'liq.\n\n### Hayotiy misol\nSuvning solishtirma issiqlik sig'imi juda katta — shu sabab dengiz bo'yidagi shaharlarda harorat keskin o'zgarmaydi.",
        "formulas": [
          {
            "latex": "T_K = t_C + 273{,}15",
            "label": "Kelvin va Selsiy"
          },
          {
            "latex": "Q = c m \\Delta T",
            "label": "Issiqlik miqdori"
          },
          {
            "latex": "c = \\frac{Q}{m \\Delta T}",
            "label": "Solishtirma issiqlik sig‘imi"
          },
          {
            "latex": "T = 0\\ \\text{K} = -273{,}15\\ ^\\circ\\text{C}",
            "label": "Mutlaq nol"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = c m \\Delta T",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 50,
            "max": 900,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "m",
            "label": "Modda miqdori",
            "unit": "mol",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "10.2",
        "slug": "ideal-gaz-holat-tenglamasi",
        "order": 2,
        "titleUz": "Ideal gaz holat tenglamasi",
        "titleEn": "Ideal gas law",
        "difficulty": "ORTA",
        "summary": "Bosim, hajm, temperatura va modda miqdorini bog'lovchi asosiy tenglama.",
        "keywords": [
          "ideal gaz",
          "Mendeleyev-Klapeyron",
          "bosim",
          "hajm",
          "universal gaz doimiysi"
        ],
        "theory": "Ideal gaz — molekulalari o'lchamsiz deb qaraladigan va bir-biri bilan faqat to'qnashuv orqali ta'sirlashadigan model. Real gazlar past bosim va yuqori temperaturada shu modelga juda yaqin bo'ladi.\n\nMendeleyev-Klapeyron tenglamasi gazning to'rt kattaligini bir formulada bog'laydi: bosim, hajm, modda miqdori va temperatura. Undagi universal gaz doimiysi barcha gazlar uchun bir xil.\n\nTenglamadan muhim xulosalar chiqadi. Temperatura o'zgarmasa, bosim va hajm ko'paytmasi doimiy qoladi. Hajm o'zgarmasa, bosim temperaturaga to'g'ri proporsional bo'ladi.\n\nTemperatura albatta Kelvinda olinishi kerak — Selsiy bilan hisoblash butunlay noto'g'ri natija beradi.\n\n### Hayotiy misol\nYozda avtomobil g'ildiragidagi bosim ortadi: havo qiziydi, hajm esa deyarli o'zgarmaydi.",
        "formulas": [
          {
            "latex": "pV = \\nu R T",
            "label": "Holat tenglamasi"
          },
          {
            "latex": "R = 8{,}31\\ \\text{J/(mol·K)}",
            "label": "Universal gaz doimiysi"
          },
          {
            "latex": "\\nu = \\frac{m}{M}",
            "label": "Modda miqdori"
          },
          {
            "latex": "\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}",
            "label": "Birlashgan gaz qonuni"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "pV = \\nu R T",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 100,
            "max": 800,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "V",
            "label": "Hajm V",
            "unit": "l",
            "min": 1,
            "max": 50,
            "step": 1,
            "value": 22
          }
        }
      },
      {
        "code": "10.3",
        "slug": "izojarayonlar",
        "order": 3,
        "titleUz": "Izojarayonlar",
        "titleEn": "Isoprocesses",
        "difficulty": "ORTA",
        "summary": "Bitta parametr o'zgarmas qoladigan uch xil gaz jarayoni.",
        "keywords": [
          "izotermik",
          "izobarik",
          "izoxorik",
          "Boyl-Mariott",
          "Sharl",
          "Gey-Lyussak"
        ],
        "theory": "Gaz jarayonlarini o'rganishda bitta parametrni qotirib qo'yish qulay. Shunday uchta klassik jarayon bor.\n\nIzotermik jarayonda temperatura o'zgarmaydi. Boyl-Mariott qonuniga ko'ra bosim va hajm ko'paytmasi doimiy: hajmni ikki barobar kamaytirsak, bosim ikki barobar ortadi. Grafikda bu giperbola.\n\nIzobarik jarayonda bosim o'zgarmaydi va hajm temperaturaga to'g'ri proporsional bo'ladi. Bu Gey-Lyussak qonuni.\n\nIzoxorik jarayonda hajm qotirilgan, bosim esa temperaturaga proporsional o'sadi — Sharl qonuni. Bunda gaz ish bajarmaydi, chunki hajm o'zgarmaydi.\n\n### Hayotiy misol\nShprits teshigini barmoq bilan berkitib porshenni bossangiz, izotermik siqilishni his qilasiz: hajm kamayadi, qarshilik ortadi.",
        "formulas": [
          {
            "latex": "pV = \\text{const}",
            "label": "Izotermik (T = const)"
          },
          {
            "latex": "\\frac{V}{T} = \\text{const}",
            "label": "Izobarik (p = const)"
          },
          {
            "latex": "\\frac{p}{T} = \\text{const}",
            "label": "Izoxorik (V = const)"
          },
          {
            "latex": "A = p \\Delta V",
            "label": "Izobarik jarayonda ish"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "pV = \\text{const}",
          "paramA": {
            "key": "V",
            "label": "Hajm V",
            "unit": "l",
            "min": 2,
            "max": 40,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 150,
            "max": 700,
            "step": 10,
            "value": 300
          }
        }
      },
      {
        "code": "10.4",
        "slug": "molekulyar-kinetik-nazariya",
        "order": 4,
        "titleUz": "Molekulyar-kinetik nazariya",
        "titleEn": "Kinetic theory of gases",
        "difficulty": "QIYIN",
        "summary": "Bosim va temperaturani molekulalar harakati orqali tushuntirish.",
        "keywords": [
          "MKN",
          "ortacha kinetik energiya",
          "Bolsman doimiysi",
          "molekula tezligi"
        ],
        "theory": "Molekulyar-kinetik nazariya makroskopik kattaliklarni — bosim va temperaturani — molekulalar harakati orqali tushuntiradi.\n\nGaz bosimi molekulalarning idish devoriga urilishidan hosil bo'ladi. Har bir urilish kichik impuls beradi, milliardlab urilish esa doimiy bosim taassurotini yaratadi. Shuning uchun bosim molekulalar konsentratsiyasiga va ularning o'rtacha kinetik energiyasiga bog'liq.\n\nEng chuqur xulosa: temperatura aynan molekulalarning o'rtacha kinetik energiyasi o'lchovi. Bu bog'lanishdagi koeffitsiyent Bolsman doimiysi deb ataladi.\n\nBundan molekulalarning o'rtacha tezligini hisoblash mumkin. Xona temperaturasida havo molekulalari sekundiga taxminan 500 metr tezlik bilan harakatlanadi.\n\n### Hayotiy misol\nAtir hidi xonaga darhol tarqalmaydi, garchi molekulalar juda tez harakatlansa ham — ular boshqa molekulalar bilan doimiy to'qnashib, zigzag yo'l bosadi.",
        "formulas": [
          {
            "latex": "p = \\frac{1}{3} n m_0 \\overline{v^2}",
            "label": "MKN asosiy tenglamasi"
          },
          {
            "latex": "\\overline{E_k} = \\frac{3}{2} k T",
            "label": "O'rtacha kinetik energiya"
          },
          {
            "latex": "k = 1{,}38 \\times 10^{-23}\\ \\text{J/K}",
            "label": "Bolsman doimiysi"
          },
          {
            "latex": "v_{kv} = \\sqrt{\\frac{3kT}{m_0}}",
            "label": "O‘rtacha kvadratik tezlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\overline{E_k} = \\frac{3}{2} k T",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 50,
            "max": 1000,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "n",
            "label": "Konsentratsiya",
            "unit": "×10²⁵ m⁻³",
            "min": 0.5,
            "max": 10,
            "step": 0.5,
            "value": 2.5
          }
        }
      },
      {
        "code": "10.5",
        "slug": "ichki-energiya",
        "order": 5,
        "titleUz": "Ichki energiya",
        "titleEn": "Internal energy",
        "difficulty": "ORTA",
        "summary": "Jism molekulalarining to'liq energiyasi va uni o'zgartirish yo'llari.",
        "keywords": [
          "ichki energiya",
          "ish",
          "issiqlik uzatish",
          "ideal gaz"
        ],
        "theory": "Ichki energiya — jismdagi barcha molekulalarning kinetik energiyasi va ularning o'zaro ta'sir potensial energiyasi yig'indisi. Jismning butun holda harakati yoki balandligi bunga kirmaydi.\n\nIdeal gazda molekulalar o'zaro ta'sirlashmaydi deb qaralgani uchun potensial qism yo'qoladi. Natijada ichki energiya faqat temperaturaga va modda miqdoriga bog'liq bo'lib qoladi — hajm yoki bosimga emas.\n\nIchki energiyani ikki yo'l bilan o'zgartirish mumkin: issiqlik uzatish orqali yoki ish bajarish orqali. Ikkalasi ham bir xil natijaga olib keladi.\n\nAynan shu ikkinchi yo'l qiziq: gazni tez siqsangiz, unga issiqlik bermasangiz ham u qiziydi.\n\n### Hayotiy misol\nVelosiped nasosining pastki qismi ishlatgandan keyin qiziydi — siqilayotgan havoning ichki energiyasi bajarilgan ish hisobiga ortadi.",
        "formulas": [
          {
            "latex": "U = \\frac{3}{2} \\nu R T",
            "label": "Bir atomli ideal gaz"
          },
          {
            "latex": "\\Delta U = Q + A_{tashqi}",
            "label": "O'zgarish yo'llari"
          },
          {
            "latex": "U \\ne f(V)",
            "label": "Ideal gazda hajmga bog‘liq emas"
          },
          {
            "latex": "\\Delta U = \\frac{3}{2} \\nu R \\Delta T",
            "label": "Temperatura o'zgarishida"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "U = \\frac{3}{2} \\nu R T",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 100,
            "max": 900,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "nu",
            "label": "Modda miqdori",
            "unit": "mol",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "10.6",
        "slug": "termodinamika-birinchi-qonuni",
        "order": 6,
        "titleUz": "Termodinamikaning birinchi qonuni",
        "titleEn": "First law of thermodynamics",
        "difficulty": "ORTA",
        "summary": "Issiqlik, ish va ichki energiya o'rtasidagi energiya saqlanish qonuni.",
        "keywords": [
          "birinchi qonun",
          "issiqlik",
          "ish",
          "adiabatik",
          "energiya saqlanish"
        ],
        "theory": "Termodinamikaning birinchi qonuni — energiya saqlanish qonunining issiqlik hodisalari uchun ifodasi. Gazga berilgan issiqlik ikki narsaga sarflanadi: ichki energiyani oshirishga va tashqi jismlar ustida ish bajarishga.\n\nIshoralar muhim. Gaz kengaysa, u ish bajaradi va bu ish musbat. Gaz siqilsa, ish uning ustida bajariladi va ishora manfiy bo'ladi.\n\nHar bir izojarayonda qonun soddalashadi. Izoxorik jarayonda hajm o'zgarmagani uchun ish nolga teng — butun issiqlik ichki energiyaga ketadi. Izotermik jarayonda ichki energiya o'zgarmaydi, ya'ni butun issiqlik ishga aylanadi.\n\nAdiabatik jarayonda issiqlik almashinuvi yo'q va ish faqat ichki energiya hisobiga bajariladi.\n\n### Hayotiy misol\nBirinchi qonun birinchi tur abadiy dvigatel imkonsizligini isbotlaydi: energiyani yo'qdan yaratib bo'lmaydi.",
        "formulas": [
          {
            "latex": "Q = \\Delta U + A",
            "label": "Birinchi qonun"
          },
          {
            "latex": "A = p \\Delta V",
            "label": "Gazning ishi"
          },
          {
            "latex": "Q = \\Delta U",
            "label": "Izoxorik (A = 0)"
          },
          {
            "latex": "Q = A",
            "label": "Izotermik (ΔU = 0)"
          },
          {
            "latex": "\\Delta U = -A",
            "label": "Adiabatik (Q = 0)"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = \\Delta U + A",
          "paramA": {
            "key": "Q",
            "label": "Berilgan issiqlik Q",
            "unit": "J",
            "min": 0,
            "max": 5000,
            "step": 50,
            "value": 1000
          },
          "paramB": {
            "key": "dV",
            "label": "Hajm o‘zgarishi",
            "unit": "l",
            "min": -10,
            "max": 10,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "10.7",
        "slug": "agregat-holat-ozgarishi",
        "order": 7,
        "titleUz": "Agregat holat o'zgarishi",
        "titleEn": "Phase transitions",
        "difficulty": "ORTA",
        "summary": "Erish, qotish, bug'lanish va kondensatsiya hamda solishtirma issiqliklar.",
        "keywords": [
          "erish",
          "buglanish",
          "solishtirma issiqlik",
          "faza",
          "qaynash"
        ],
        "theory": "Modda qattiq, suyuq va gaz holatlarida bo'lishi mumkin. Bir holatdan ikkinchisiga o'tish uchun energiya kerak, lekin qiziq jihati shundaki, o'tish paytida temperatura o'zgarmaydi.\n\nSabab oddiy: berilayotgan energiya molekulalar tezligini oshirishga emas, ular orasidagi bog'lanishlarni uzishga sarflanadi. Muz nolda erishni boshlaydi va butun muz erib bo'lgunicha temperatura nolda qoladi.\n\nErish uchun kerak bo'ladigan energiya solishtirma erish issiqligi bilan, bug'lanish uchun kerak bo'ladigani esa solishtirma bug'lanish issiqligi bilan hisoblanadi.\n\nSuvning bug'lanish issiqligi juda katta — erish issiqligidan qariyb yetti barobar ko'p.\n\n### Hayotiy misol\nTerlash tanani sovutadi, chunki bug'lanayotgan suv teridan katta miqdorda energiya olib ketadi.",
        "formulas": [
          {
            "latex": "Q = \\lambda m",
            "label": "Erish issiqligi"
          },
          {
            "latex": "Q = L m",
            "label": "Bug'lanish issiqligi"
          },
          {
            "latex": "Q = c m \\Delta T",
            "label": "Isitish issiqligi"
          },
          {
            "latex": "\\lambda_{muz} = 3{,}3 \\times 10^5\\ \\text{J/kg}",
            "label": "Muz uchun"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = \\lambda m",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "°C",
            "min": -50,
            "max": 150,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "10.8",
        "slug": "issiqlik-uzatish-turlari",
        "order": 8,
        "titleUz": "Issiqlik uzatish turlari",
        "titleEn": "Heat transfer",
        "difficulty": "OSON",
        "summary": "Issiqlik o'tkazuvchanlik, konveksiya va nurlanish.",
        "keywords": [
          "otkazuvchanlik",
          "konveksiya",
          "nurlanish",
          "termos",
          "izolyatsiya"
        ],
        "theory": "Issiqlik uch xil yo'l bilan uzatiladi va odatda uchalasi bir vaqtda ishlaydi.\n\nIssiqlik o'tkazuvchanlikda energiya molekuladan molekulaga to'qnashuv orqali beriladi, moddaning o'zi ko'chmaydi. Metallar bunda juda yaxshi, gazlar esa juda yomon. Aynan shu sabab jun kiyim iliq: uning tolalari orasidagi havo issiqlikni deyarli o'tkazmaydi.\n\nKonveksiyada isigan suyuqlik yoki gaz yengillashib ko'tariladi, sovuqi esa pastga tushadi. Shu tarzda oqim hosil bo'ladi va issiqlik modda bilan birga ko'chadi.\n\nNurlanish esa muhitni umuman talab qilmaydi — Quyosh issiqligi bizga bo'shliq orqali yetib keladi.\n\n### Hayotiy misol\nTermos uchala yo'lni ham to'sadi: qo'sh devor orasidagi vakuum o'tkazuvchanlik va konveksiyani, kumushrang qoplama esa nurlanishni to'xtatadi.",
        "formulas": [
          {
            "latex": "Q = \\frac{\\lambda S \\Delta T \\, t}{d}",
            "label": "Issiqlik o‘tkazuvchanlik"
          },
          {
            "latex": "P = \\sigma \\varepsilon S T^4",
            "label": "Stefan-Bolsman qonuni"
          },
          {
            "latex": "\\sigma = 5{,}67 \\times 10^{-8}",
            "label": "Stefan-Bolsman doimiysi"
          },
          {
            "latex": "Q = c m \\Delta T",
            "label": "Yutilgan issiqlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "P = \\sigma \\varepsilon S T^4",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 200,
            "max": 1500,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "S",
            "label": "Yuza S",
            "unit": "m²",
            "min": 0.01,
            "max": 5,
            "step": 0.01,
            "value": 1
          }
        }
      },
      {
        "code": "10.9",
        "slug": "issiqlik-dvigateli",
        "order": 9,
        "titleUz": "Issiqlik dvigateli va FIK",
        "titleEn": "Heat engines and efficiency",
        "difficulty": "ORTA",
        "summary": "Issiqlikni ishga aylantiruvchi mashinalar va ularning samaradorligi.",
        "keywords": [
          "issiqlik dvigateli",
          "FIK",
          "isitgich",
          "sovutgich",
          "ish jismi"
        ],
        "theory": "Issiqlik dvigateli issiqlik energiyasini mexanik ishga aylantiradi. Har qanday bunday mashinada uch qism bo'ladi: isitgich, ish jismi va sovutgich.\n\nIsh jismi isitgichdan issiqlik oladi, uning bir qismini ishga aylantiradi, qolganini esa sovutgichga beradi. Sovutgichsiz dvigatel ishlay olmaydi — bu shunchaki texnik kamchilik emas, balki tabiat qonuni.\n\nFoydali ish koeffitsiyenti bajarilgan ishning isitgichdan olingan issiqlikka nisbatiga teng. U hech qachon birga yetmaydi, chunki issiqlikning bir qismi majburan sovutgichga ketadi.\n\nReal dvigatellarda FIK yanada past: ishqalanish va issiqlik yo'qotishlari qo'shiladi.\n\n### Hayotiy misol\nZamonaviy benzinli dvigatelning FIK'i taxminan 25-30 foiz — yoqilg'i energiyasining qolgan qismi issiqlik sifatida tarqaladi.",
        "formulas": [
          {
            "latex": "\\eta = \\frac{A}{Q_1}",
            "label": "Foydali ish koeffitsiyenti"
          },
          {
            "latex": "A = Q_1 - Q_2",
            "label": "Bajarilgan ish"
          },
          {
            "latex": "\\eta = \\frac{Q_1 - Q_2}{Q_1}",
            "label": "Kengaytirilgan ko‘rinish"
          },
          {
            "latex": "\\eta < 1",
            "label": "Har doim birdan kichik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\eta = \\frac{Q_1 - Q_2}{Q_1}",
          "paramA": {
            "key": "Q1",
            "label": "Isitgich issiqligi",
            "unit": "J",
            "min": 100,
            "max": 10000,
            "step": 100,
            "value": 3000
          },
          "paramB": {
            "key": "Q2",
            "label": "Sovutgichga",
            "unit": "J",
            "min": 0,
            "max": 9000,
            "step": 100,
            "value": 2000
          }
        }
      },
      {
        "code": "10.10",
        "slug": "karno-sikli",
        "order": 10,
        "titleUz": "Karno sikli",
        "titleEn": "Carnot cycle",
        "difficulty": "QIYIN",
        "summary": "Nazariy jihatdan eng samarali issiqlik sikli va uning FIK chegarasi.",
        "keywords": [
          "Karno",
          "ideal sikl",
          "maksimal FIK",
          "adiabatik",
          "izotermik"
        ],
        "theory": "Karno sikli to'rt bosqichdan iborat ideal jarayon: izotermik kengayish, adiabatik kengayish, izotermik siqilish va adiabatik siqilish.\n\nUning ahamiyati amaliy emas, balki nazariy. Karno isbotladiki, berilgan ikki temperatura orasida ishlaydigan hech qanday dvigatel Karno siklidan samaraliroq bo'la olmaydi.\n\nMaksimal FIK faqat isitgich va sovutgich temperaturalariga bog'liq — ish jismining turi, mashinaning tuzilishi umuman ahamiyatsiz.\n\nFormuladan muhim xulosa chiqadi: FIK'ni oshirish uchun isitgich temperaturasini ko'tarish yoki sovutgichnikini pasaytirish kerak. Sovutgich temperaturasi atrof-muhit bilan chegaralangani uchun amalda birinchi yo'l tanlanadi.\n\n### Hayotiy misol\nIssiqlik elektr stansiyalarida bug' temperaturasi 550 darajagacha ko'tariladi — aynan shu Karno chegarasini yuqoriga surish uchun.",
        "formulas": [
          {
            "latex": "\\eta_{max} = \\frac{T_1 - T_2}{T_1}",
            "label": "Karno FIK"
          },
          {
            "latex": "\\eta_{max} = 1 - \\frac{T_2}{T_1}",
            "label": "Muqobil ko‘rinish"
          },
          {
            "latex": "\\eta \\le \\eta_{max}",
            "label": "Karno teoremasi"
          },
          {
            "latex": "\\frac{Q_1}{T_1} = \\frac{Q_2}{T_2}",
            "label": "Ideal siklda"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\eta_{max} = 1 - \\frac{T_2}{T_1}",
          "paramA": {
            "key": "T1",
            "label": "Isitgich T₁",
            "unit": "K",
            "min": 300,
            "max": 1200,
            "step": 10,
            "value": 800
          },
          "paramB": {
            "key": "T2",
            "label": "Sovutgich T₂",
            "unit": "K",
            "min": 200,
            "max": 600,
            "step": 10,
            "value": 300
          }
        }
      },
      {
        "code": "10.11",
        "slug": "termodinamika-ikkinchi-qonuni",
        "order": 11,
        "titleUz": "Termodinamikaning ikkinchi qonuni",
        "titleEn": "Second law of thermodynamics",
        "difficulty": "QIYIN",
        "summary": "Jarayonlarning yo'nalishi va entropiya tushunchasi.",
        "keywords": [
          "ikkinchi qonun",
          "entropiya",
          "qaytmas jarayon",
          "tartibsizlik"
        ],
        "theory": "Birinchi qonun energiya saqlanishini aytadi, lekin jarayon qaysi tomonga borishini aytmaydi. Ikkinchi qonun aynan shu bo'shliqni to'ldiradi.\n\nKlauzius ta'rifiga ko'ra, issiqlik o'z-o'zidan sovuq jismdan issiq jismga o'tmaydi. Sovutgich buni qila oladi, lekin faqat tashqaridan energiya sarflab.\n\nKelvin ta'rifi boshqacha: butun issiqlikni qoldiqsiz ishga aylantiradigan davriy mashina yaratib bo'lmaydi. Ya'ni ikkinchi tur abadiy dvigatel ham imkonsiz.\n\nEntropiya tizim tartibsizligini o'lchaydi. Yopiq tizimda u kamaymaydi — jarayonlar tartibsizlik ortadigan tomonga boradi. Aynan shu vaqtning yo'nalishini belgilaydi.\n\n### Hayotiy misol\nChoy o'z-o'zidan sovuydi, lekin sovigan choy o'z-o'zidan qaytadan qizimaydi. Energiya saqlangan bo'lardi, lekin entropiya kamayardi.",
        "formulas": [
          {
            "latex": "\\Delta S \\ge 0",
            "label": "Yopiq tizimda entropiya"
          },
          {
            "latex": "\\Delta S = \\frac{Q}{T}",
            "label": "Entropiya o‘zgarishi"
          },
          {
            "latex": "S = k \\ln W",
            "label": "Bolsman formulasi"
          },
          {
            "latex": "\\eta < 1",
            "label": "Kelvin ta’rifi natijasi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\Delta S = \\frac{Q}{T}",
          "paramA": {
            "key": "Q",
            "label": "Issiqlik Q",
            "unit": "J",
            "min": 0,
            "max": 5000,
            "step": 50,
            "value": 1000
          },
          "paramB": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 100,
            "max": 900,
            "step": 10,
            "value": 300
          }
        }
      },
      {
        "code": "10.12",
        "slug": "namlik-va-buglanish",
        "order": 12,
        "titleUz": "Havo namligi va bug'lanish",
        "titleEn": "Humidity and evaporation",
        "difficulty": "ORTA",
        "summary": "Mutlaq va nisbiy namlik, shudring nuqtasi.",
        "keywords": [
          "namlik",
          "shudring nuqtasi",
          "toyingan bug",
          "psixrometr"
        ],
        "theory": "Havodagi suv bug'i miqdori namlik bilan tavsiflanadi. Mutlaq namlik bir kub metr havodagi bug' massasini ko'rsatadi, lekin amalda nisbiy namlik ancha foydali.\n\nNisbiy namlik havodagi bug' bosimining shu temperaturadagi to'yingan bug' bosimiga nisbati. U foizda ifodalanadi va odamning issiqni qanday his qilishini bevosita belgilaydi.\n\nMuhim jihat: to'yingan bug' bosimi temperaturaga kuchli bog'liq. Havo sovisa, to'yinish chegarasi pasayadi va bir paytda nisbiy namlik yuz foizga yetadi. Shu temperatura shudring nuqtasi deb ataladi — undan pastda bug' suyuqlikka aylana boshlaydi.\n\n### Hayotiy misol\nSovuq shishaning tashqi yuzasida tomchi paydo bo'ladi: shisha yonidagi havo shudring nuqtasidan pastga soviydi.",
        "formulas": [
          {
            "latex": "\\varphi = \\frac{\\rho}{\\rho_0} \\times 100\\%",
            "label": "Nisbiy namlik"
          },
          {
            "latex": "\\varphi = \\frac{p}{p_0} \\times 100\\%",
            "label": "Bosim orqali"
          },
          {
            "latex": "\\rho = \\frac{m}{V}",
            "label": "Mutlaq namlik"
          },
          {
            "latex": "\\varphi = 100\\%",
            "label": "Shudring nuqtasi sharti"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\varphi = \\frac{p}{p_0} \\times 100\\%",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "°C",
            "min": -10,
            "max": 45,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "phi",
            "label": "Nisbiy namlik",
            "unit": "%",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 50
          }
        }
      }
    ]
  },
  {
    "code": "11",
    "slug": "elektr-va-magnetizm",
    "order": 11,
    "titleUz": "Elektr va magnetizm",
    "titleEn": "Electricity and magnetism",
    "description": "Zaryadlar, elektr maydoni, tok qonunlari, magnit maydoni va elektromagnit induksiya.",
    "icon": "plug-zap",
    "color": "#DB2777",
    "topics": [
      {
        "code": "11.1",
        "slug": "kulon-qonuni",
        "order": 1,
        "titleUz": "Elektr zaryadi va Kulon qonuni",
        "titleEn": "Electric charge and Coulomb's law",
        "difficulty": "ORTA",
        "summary": "Ikki nuqtaviy zaryad orasidagi o'zaro ta'sir kuchi.",
        "keywords": [
          "zaryad",
          "Kulon",
          "kulon qonuni",
          "elektrlanish",
          "dielektrik"
        ],
        "theory": "Elektr zaryadi moddaning elektromagnit ta'sirlashuvdagi xossasi. U ikki xil bo'ladi: musbat va manfiy. Bir xil zaryadlar itariladi, turli xillari tortiladi.\n\nKulon qonuni ikki nuqtaviy zaryad orasidagi kuchni beradi. Tuzilishi Nyutonning tortishish qonuniga juda o'xshash: kuch zaryadlar ko'paytmasiga to'g'ri, masofa kvadratiga teskari proporsional.\n\nLekin ikki muhim farq bor. Birinchidan, elektr kuchi tortish ham, itarish ham bo'lishi mumkin. Ikkinchidan, u tortishish kuchidan beqiyos kuchli — ikki proton orasida elektr itarish gravitatsion tortishishdan 10³⁶ barobar katta.\n\nZaryadlar dielektrik muhitda joylashsa, kuch muhitning dielektrik singdiruvchanligi hisobiga kamayadi.\n\n### Hayotiy misol\nSochni taroq bilan tarasangiz zaryadlanadi va tolalar bir-biridan qochadi — bir xil ishorali zaryadlar itariladi.",
        "formulas": [
          {
            "latex": "F = k \\frac{|q_1 q_2|}{r^2}",
            "label": "Kulon qonuni"
          },
          {
            "latex": "k = 9 \\times 10^9\\ \\text{N·m}^2/\\text{C}^2",
            "label": "Kulon doimiysi"
          },
          {
            "latex": "F = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0\\varepsilon r^2}",
            "label": "Muhitda"
          },
          {
            "latex": "q = n e",
            "label": "Zaryad diskretligi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "F = k \\frac{|q_1 q_2|}{r^2}",
          "paramA": {
            "key": "q",
            "label": "Zaryad q",
            "unit": "nC",
            "min": 1,
            "max": 50,
            "step": 1,
            "value": 10
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "cm",
            "min": 1,
            "max": 50,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "11.2",
        "slug": "elektr-maydoni",
        "order": 2,
        "titleUz": "Elektr maydoni",
        "titleEn": "Electric field",
        "difficulty": "ORTA",
        "summary": "Maydon kuchlanganligi, maydon chiziqlari va superpozitsiya.",
        "keywords": [
          "elektr maydoni",
          "kuchlanganlik",
          "maydon chiziqlari",
          "superpozitsiya"
        ],
        "theory": "Zaryad atrofidagi fazo o'zgaradi: unga kiritilgan boshqa zaryadga kuch ta'sir qila boshlaydi. Bu fazoning holati elektr maydoni deb ataladi.\n\nMaydonning kuch xarakteristikasi kuchlanganlik bo'lib, birlik musbat zaryadga ta'sir qiluvchi kuchga teng. U vektor kattalik: musbat zaryad atrofida undan tashqariga, manfiy zaryad atrofida esa unga tomon yo'nalgan.\n\nMaydon chiziqlari maydonni ko'rsatishning qulay usuli. Ular hech qachon kesishmaydi, musbat zaryaddan boshlanib manfiyda tugaydi. Chiziqlar qanchalik zich bo'lsa, maydon shunchalik kuchli.\n\nBir necha zaryad bo'lsa, ularning maydonlari vektor sifatida qo'shiladi — bu superpozitsiya prinsipi.\n\n### Hayotiy misol\nMomaqaldiroq paytida bulut va yer orasida juda kuchli maydon paydo bo'ladi; havo teshilib, chaqmoq uriladi.",
        "formulas": [
          {
            "latex": "\\vec{E} = \\frac{\\vec{F}}{q}",
            "label": "Kuchlanganlik ta’rifi"
          },
          {
            "latex": "E = k \\frac{|q|}{r^2}",
            "label": "Nuqtaviy zaryad maydoni"
          },
          {
            "latex": "\\vec{E} = \\sum \\vec{E}_i",
            "label": "Superpozitsiya"
          },
          {
            "latex": "F = qE",
            "label": "Maydondagi kuch"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "E = k \\frac{|q|}{r^2}",
          "paramA": {
            "key": "q",
            "label": "Zaryad q",
            "unit": "nC",
            "min": 1,
            "max": 40,
            "step": 1,
            "value": 12
          },
          "paramB": {
            "key": "d",
            "label": "Zaryadlar orasi",
            "unit": "cm",
            "min": 2,
            "max": 30,
            "step": 1,
            "value": 12
          }
        }
      },
      {
        "code": "11.3",
        "slug": "elektr-potensiali",
        "order": 3,
        "titleUz": "Potensial va kuchlanish",
        "titleEn": "Electric potential and voltage",
        "difficulty": "ORTA",
        "summary": "Maydonning energetik xarakteristikasi va ikki nuqta orasidagi kuchlanish.",
        "keywords": [
          "potensial",
          "kuchlanish",
          "volt",
          "ekvipotensial",
          "maydon ishi"
        ],
        "theory": "Kuchlanganlik maydonni kuch orqali tavsiflaydi, potensial esa energiya orqali. Nuqtadagi potensial birlik musbat zaryadning shu nuqtadagi potensial energiyasiga teng.\n\nIkki nuqta orasidagi potensiallar farqi kuchlanish deb ataladi va voltda o'lchanadi. Aynan kuchlanish amalda ishlatiladi, chunki potensialning mutlaq qiymati tanlangan nol sathga bog'liq.\n\nElektr maydonining ishi faqat boshlang'ich va oxirgi nuqtalarga bog'liq, yo'lning shakliga esa bog'liq emas. Ya'ni elektrostatik maydon ham konservativ.\n\nEkvipotensial sirtlar — potensiali bir xil nuqtalar to'plami. Ular har doim maydon chiziqlariga perpendikulyar bo'ladi va bunday sirt bo'ylab ko'chirishda ish bajarilmaydi.\n\n### Hayotiy misol\nRozetkadagi 220 volt — bu ikki teshik orasidagi potensiallar farqi, alohida bitta simning \"o'z\" potensiali emas.",
        "formulas": [
          {
            "latex": "\\varphi = \\frac{W_p}{q}",
            "label": "Potensial"
          },
          {
            "latex": "U = \\varphi_1 - \\varphi_2",
            "label": "Kuchlanish"
          },
          {
            "latex": "A = qU",
            "label": "Maydon ishi"
          },
          {
            "latex": "E = \\frac{U}{d}",
            "label": "Bir jinsli maydonda"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "E = \\frac{U}{d}",
          "paramA": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "V",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "d",
            "label": "Masofa d",
            "unit": "cm",
            "min": 1,
            "max": 30,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "11.4",
        "slug": "kondensatorlar",
        "order": 4,
        "titleUz": "Kondensatorlar",
        "titleEn": "Capacitors",
        "difficulty": "ORTA",
        "summary": "Sig'im, yassi kondensator va to'plangan energiya.",
        "keywords": [
          "kondensator",
          "sigim",
          "farad",
          "dielektrik",
          "zaryad toplash"
        ],
        "theory": "Kondensator zaryad va energiya to'plash uchun mo'ljallangan qurilma. Eng sodda ko'rinishi — dielektrik bilan ajratilgan ikki o'tkazuvchi plastina.\n\nSig'im to'plangan zaryadning plastinalar orasidagi kuchlanishga nisbatiga teng va faradda o'lchanadi. Farad juda katta birlik, shuning uchun amalda mikro- va pikofaradlar ishlatiladi.\n\nYassi kondensator sig'imi plastinalar yuzasiga to'g'ri, ular orasidagi masofaga teskari proporsional. Orasiga dielektrik qo'yilsa, sig'im uning singdiruvchanligi barobar ortadi.\n\nKondensatordagi energiya maydon ichida saqlanadi va zaryadni juda tez chiqarish mumkin — batareya bunday qila olmaydi.\n\n### Hayotiy misol\nFotoapparat chaqnog'i kondensatorda energiya to'playdi va uni bir necha millisekundda chiqaradi.",
        "formulas": [
          {
            "latex": "C = \\frac{q}{U}",
            "label": "Sig‘im"
          },
          {
            "latex": "C = \\frac{\\varepsilon\\varepsilon_0 S}{d}",
            "label": "Yassi kondensator"
          },
          {
            "latex": "W = \\frac{C U^2}{2}",
            "label": "To‘plangan energiya"
          },
          {
            "latex": "W = \\frac{q^2}{2C}",
            "label": "Zaryad orqali"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "W = \\frac{C U^2}{2}",
          "paramA": {
            "key": "C",
            "label": "Sig‘im C",
            "unit": "μF",
            "min": 1,
            "max": 1000,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "V",
            "min": 1,
            "max": 400,
            "step": 1,
            "value": 12
          }
        }
      },
      {
        "code": "11.5",
        "slug": "elektr-toki",
        "order": 5,
        "titleUz": "Elektr toki va tok kuchi",
        "titleEn": "Electric current",
        "difficulty": "OSON",
        "summary": "Zaryadlarning tartibli harakati va uni o'lchash.",
        "keywords": [
          "tok",
          "tok kuchi",
          "amper",
          "zaryad",
          "otkazgich"
        ],
        "theory": "Elektr toki — erkin zaryadlangan zarrachalarning tartibli harakati. Metallarda bu erkin elektronlar, elektrolitlarda esa ionlar.\n\nTok kuchi ko'ndalang kesim orqali vaqt birligida o'tgan zaryadga teng va amperda o'lchanadi. Bir amper — sekundiga bir kulon.\n\nQiziq jihat: elektronlarning o'rtacha siljish tezligi juda kichik, soatiga bir necha metr. Lekin chiroq kalit bosilishi bilan yonadi, chunki elektr maydoni butun sim bo'ylab deyarli yorug'lik tezligida tarqaladi va hamma joydagi elektronlar bir vaqtda qo'zg'aladi.\n\nTarixiy sabab bilan tok yo'nalishi musbat zaryadlar harakati tomoni deb qabul qilingan, garchi metalda elektronlar teskari tomonga harakatlansa ham.\n\n### Hayotiy misol\nSuv quvuridagi oqimga o'xshatish qulay: tok kuchi — sekundiga o'tayotgan suv miqdori.",
        "formulas": [
          {
            "latex": "I = \\frac{q}{t}",
            "label": "Tok kuchi"
          },
          {
            "latex": "q = I t",
            "label": "O'tgan zaryad"
          },
          {
            "latex": "I = q n S v",
            "label": "Mikroskopik ko‘rinish"
          },
          {
            "latex": "1\\ \\text{A} = 1\\ \\text{C/s}",
            "label": "Birlik"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I = \\frac{q}{t}",
          "paramA": {
            "key": "q",
            "label": "Zaryad q",
            "unit": "C",
            "min": 0.1,
            "max": 50,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "t",
            "label": "Vaqt t",
            "unit": "s",
            "min": 0.1,
            "max": 60,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "11.6",
        "slug": "om-qonuni",
        "order": 6,
        "titleUz": "Om qonuni",
        "titleEn": "Ohm's law",
        "difficulty": "OSON",
        "summary": "Tok kuchi, kuchlanish va qarshilik orasidagi asosiy bog'lanish.",
        "keywords": [
          "Om qonuni",
          "qarshilik",
          "om",
          "kuchlanish",
          "volt-amper"
        ],
        "theory": "Om qonuniga ko'ra, o'tkazgich uchastkasidagi tok kuchi kuchlanishga to'g'ri, qarshilikka teskari proporsional.\n\nQarshilik o'tkazgichning tokka qarshilik ko'rsatish xossasi bo'lib, omda o'lchanadi. U o'tkazgich uzunligiga to'g'ri, ko'ndalang kesim yuzasiga teskari proporsional. Materialning o'zi solishtirma qarshilik bilan tavsiflanadi.\n\nMetallarda qarshilik temperatura ortishi bilan ortadi: iliq atomlar kuchliroq tebranib, elektronlar yo'lini ko'proq to'sadi.\n\nOm qonuni barcha moddalar uchun emas, faqat metall va elektrolitlar kabi chiziqli elementlar uchun o'rinli. Yarimo'tkazgich diodda volt-amper tavsifi umuman chiziqli emas.\n\n### Hayotiy misol\nUzun uzaytirgichda chiroq biroz xira yonadi: simning qarshiligi uzunlik bilan ortadi va kuchlanishning bir qismi unda yo'qoladi.",
        "formulas": [
          {
            "latex": "I = \\frac{U}{R}",
            "label": "Om qonuni"
          },
          {
            "latex": "R = \\frac{\\rho l}{S}",
            "label": "O'tkazgich qarshiligi"
          },
          {
            "latex": "R = R_0 (1 + \\alpha \\Delta T)",
            "label": "Temperatura bog‘liqligi"
          },
          {
            "latex": "I = \\frac{\\varepsilon}{R + r}",
            "label": "To‘liq zanjir uchun"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I = \\frac{U}{R}",
          "paramA": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "V",
            "min": 1,
            "max": 240,
            "step": 1,
            "value": 12
          },
          "paramB": {
            "key": "R",
            "label": "Qarshilik R",
            "unit": "Ω",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "11.7",
        "slug": "ketma-ket-va-parallel-ulanish",
        "order": 7,
        "titleUz": "Ketma-ket va parallel ulanish",
        "titleEn": "Series and parallel circuits",
        "difficulty": "ORTA",
        "summary": "Qarshiliklarni ulash usullari va umumiy qarshilik.",
        "keywords": [
          "ketma-ket",
          "parallel",
          "umumiy qarshilik",
          "zanjir",
          "tok taqsimoti"
        ],
        "theory": "Ketma-ket ulanishda elementlar bittadan keyin ikkinchisi joylashadi va tok ular orqali bir xil o'tadi. Kuchlanish esa qarshiliklarga proporsional taqsimlanadi, umumiy qarshilik oddiy yig'indiga teng.\n\nParallel ulanishda barcha elementlar bir xil kuchlanish ostida bo'ladi, tok esa ular orasida taqsimlanadi. Umumiy qarshilikning teskari qiymati alohida qarshiliklarning teskari qiymatlari yig'indisiga teng.\n\nMuhim natija: parallel ulaganda umumiy qarshilik eng kichik qarshilikdan ham kichik bo'ladi, chunki tokka qo'shimcha yo'l ochiladi.\n\nAynan shu sabab uydagi rozetkalar parallel ulanadi: har bir qurilma bir xil 220 volt oladi va biri o'chsa boshqalari ishlayveradi.\n\n### Hayotiy misol\nEski archa girlandalarida lampalar ketma-ket ulangan edi — bittasi kuysa, butun gulchambar o'chardi.",
        "formulas": [
          {
            "latex": "R = R_1 + R_2 + \\ldots",
            "label": "Ketma-ket"
          },
          {
            "latex": "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}",
            "label": "Parallel"
          },
          {
            "latex": "I = I_1 = I_2",
            "label": "Ketma-ketda tok"
          },
          {
            "latex": "U = U_1 = U_2",
            "label": "Parallelda kuchlanish"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}",
          "paramA": {
            "key": "R1",
            "label": "Qarshilik R₁",
            "unit": "Ω",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "R2",
            "label": "Qarshilik R₂",
            "unit": "Ω",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 30
          }
        }
      },
      {
        "code": "11.8",
        "slug": "tok-ishi-va-quvvati",
        "order": 8,
        "titleUz": "Tok ishi va quvvati",
        "titleEn": "Electric power and Joule heating",
        "difficulty": "OSON",
        "summary": "Elektr energiyasining ishga aylanishi va Joul-Lens qonuni.",
        "keywords": [
          "tok quvvati",
          "Joul-Lens",
          "elektr energiya",
          "kilovatt-soat"
        ],
        "theory": "Elektr toki ish bajaradi: chiroqni yoritadi, dvigatelni aylantiradi, isitgichni qizdiradi. Bajarilgan ish kuchlanish, tok kuchi va vaqt ko'paytmasiga teng.\n\nQuvvat ish bajarish tezligini ko'rsatadi va kuchlanish bilan tok kuchining ko'paytmasiga teng. Om qonunidan foydalanib uni faqat tok yoki faqat kuchlanish orqali ham yozish mumkin.\n\nJoul-Lens qonuniga ko'ra, o'tkazgichda ajralgan issiqlik tok kuchi kvadratiga proporsional. Aynan shu sabab yuqori kuchlanishli elektr uzatish liniyalari ishlatiladi: bir xil quvvatda kuchlanish qanchalik yuqori bo'lsa, tok shunchalik kichik va yo'qotish shuncha kam bo'ladi.\n\nKommunal hisob-kitobda kilovatt-soat ishlatiladi — bu quvvat emas, energiya birligi.\n\n### Hayotiy misol\n2000 vattli choynak 6 daqiqada taxminan 0,2 kVt·soat energiya sarflaydi.",
        "formulas": [
          {
            "latex": "A = U I t",
            "label": "Tok ishi"
          },
          {
            "latex": "P = U I",
            "label": "Quvvat"
          },
          {
            "latex": "P = I^2 R = \\frac{U^2}{R}",
            "label": "Muqobil ko‘rinishlar"
          },
          {
            "latex": "Q = I^2 R t",
            "label": "Joul-Lens qonuni"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "P = U I",
          "paramA": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "V",
            "min": 1,
            "max": 240,
            "step": 1,
            "value": 220
          },
          "paramB": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "11.9",
        "slug": "magnit-maydoni",
        "order": 9,
        "titleUz": "Magnit maydoni",
        "titleEn": "Magnetic field",
        "difficulty": "ORTA",
        "summary": "Tok atrofidagi magnit maydoni va induksiya vektori.",
        "keywords": [
          "magnit maydoni",
          "induksiya",
          "tesla",
          "burgichoq qoidasi",
          "solenoid"
        ],
        "theory": "Magnit maydoni harakatlanuvchi zaryadlar, ya'ni tok atrofida hosil bo'ladi. Tinch turgan zaryad faqat elektr maydoni beradi, harakatlangani esa magnit maydonini ham.\n\nMaydonning kuch xarakteristikasi magnit induksiyasi bo'lib, teslada o'lchanadi. U vektor kattalik.\n\nMaydon yo'nalishini parma yoki o'ng qo'l qoidasi bilan aniqlash mumkin: o'ng qo'l bosh barmog'i tok yo'nalishini ko'rsatsa, qolgan barmoqlar maydon chiziqlari yo'nalishini beradi.\n\nMuhim farq: magnit maydon chiziqlari yopiq, ularning boshi ham, oxiri ham yo'q. Elektr maydonidan farqli o'laroq alohida magnit qutbi mavjud emas — magnitni bo'lsangiz, ikkita to'liq magnit hosil bo'ladi.\n\nSolenoid ichida maydon deyarli bir jinsli bo'ladi.\n\n### Hayotiy misol\nKompas strelkasi Yerning magnit maydoni bo'ylab yo'naladi. Yer aslida ulkan magnit.",
        "formulas": [
          {
            "latex": "B = \\frac{\\mu_0 I}{2\\pi r}",
            "label": "To‘g‘ri tok maydoni"
          },
          {
            "latex": "B = \\mu_0 n I",
            "label": "Solenoid ichida"
          },
          {
            "latex": "\\mu_0 = 4\\pi \\times 10^{-7}",
            "label": "Magnit doimiysi"
          },
          {
            "latex": "\\Phi = B S \\cos\\alpha",
            "label": "Magnit oqimi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "B = \\frac{\\mu_0 I}{2\\pi r}",
          "paramA": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0.1,
            "max": 50,
            "step": 0.1,
            "value": 10
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "cm",
            "min": 1,
            "max": 50,
            "step": 1,
            "value": 5
          }
        }
      },
      {
        "code": "11.10",
        "slug": "amper-kuchi",
        "order": 10,
        "titleUz": "Amper kuchi",
        "titleEn": "Ampere force",
        "difficulty": "ORTA",
        "summary": "Magnit maydonidagi tokli o'tkazgichga ta'sir qiluvchi kuch.",
        "keywords": [
          "Amper kuchi",
          "chap qol qoidasi",
          "elektr dvigatel",
          "ramka"
        ],
        "theory": "Magnit maydoniga joylashtirilgan tokli o'tkazgichga kuch ta'sir qiladi. U Amper kuchi deb ataladi va tok kuchi, o'tkazgich uzunligi, magnit induksiyasi hamda ular orasidagi burchak sinusiga bog'liq.\n\nKuch yo'nalishi chap qo'l qoidasi bilan aniqlanadi: maydon chiziqlari kaftga kirsa, to'rt barmoq tok yo'nalishini ko'rsatsa, katta barmoq kuch yo'nalishini beradi.\n\nMuhim jihat: kuch har doim o'tkazgichga ham, maydonga ham perpendikulyar. O'tkazgich maydon bo'ylab joylashsa, kuch nolga aylanadi.\n\nMagnit maydonidagi tokli ramkaga juft kuch ta'sir qiladi va uni aylantiradi. Aynan shu elektr dvigatelining asosi.\n\n### Hayotiy misol\nHar qanday elektr dvigatel — mikserdan tortib elektromobilgacha — Amper kuchi hisobiga aylanadi.",
        "formulas": [
          {
            "latex": "F = B I l \\sin\\alpha",
            "label": "Amper kuchi"
          },
          {
            "latex": "F = B I l",
            "label": "Perpendikulyar holatda"
          },
          {
            "latex": "M = B I S \\sin\\alpha",
            "label": "Ramkaga moment"
          },
          {
            "latex": "F = 0",
            "label": "Tok maydon bo‘ylab bo‘lsa"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "F = B I l \\sin\\alpha",
          "paramA": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0.1,
            "max": 30,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "alpha",
            "label": "Burchak α",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 1,
            "value": 90
          }
        }
      },
      {
        "code": "11.11",
        "slug": "lorens-kuchi",
        "order": 11,
        "titleUz": "Lorens kuchi",
        "titleEn": "Lorentz force",
        "difficulty": "QIYIN",
        "summary": "Magnit maydonida harakatlanayotgan zaryadga ta'sir qiluvchi kuch.",
        "keywords": [
          "Lorens kuchi",
          "zaryad harakati",
          "siklotron",
          "aylana traektoriya"
        ],
        "theory": "Magnit maydonida harakatlanayotgan alohida zaryadga Lorens kuchi ta'sir qiladi. U zaryad, tezlik, magnit induksiyasi va ular orasidagi burchak sinusiga proporsional.\n\nEng muhim xossa: Lorens kuchi har doim tezlikka perpendikulyar. Demak u hech qachon ish bajarmaydi va zaryad tezligini o'zgartira olmaydi — faqat yo'nalishini buradi.\n\nNatijada zaryad maydonga perpendikulyar kirsa, aylana bo'ylab harakatlanadi. Aylana radiusi zaryad impulsiga to'g'ri, maydon induksiyasiga teskari proporsional.\n\nAgar tezlik maydon bilan burchak hosil qilsa, traektoriya spiral shaklida bo'ladi.\n\n### Hayotiy misol\nQuyoshdan kelgan zaryadlangan zarrachalar Yerning magnit maydoni bilan buriladi va qutblarga yo'naladi — shimoliy shafaq shundan.",
        "formulas": [
          {
            "latex": "F = |q| v B \\sin\\alpha",
            "label": "Lorens kuchi"
          },
          {
            "latex": "r = \\frac{m v}{|q| B}",
            "label": "Aylana radiusi"
          },
          {
            "latex": "T = \\frac{2\\pi m}{|q| B}",
            "label": "Aylanish davri"
          },
          {
            "latex": "A = 0",
            "label": "Ish bajarmaydi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "r = \\frac{m v}{|q| B}",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "×10⁶ m/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "B",
            "label": "Induksiya B",
            "unit": "mT",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "11.12",
        "slug": "elektromagnit-induksiya",
        "order": 12,
        "titleUz": "Elektromagnit induksiya",
        "titleEn": "Electromagnetic induction",
        "difficulty": "QIYIN",
        "summary": "O'zgaruvchan magnit oqimidan tok hosil bo'lishi va Lens qoidasi.",
        "keywords": [
          "induksiya",
          "Faradey",
          "Lens qoidasi",
          "magnit oqimi",
          "generator"
        ],
        "theory": "Faradey kashf qildiki, kontur orqali o'tayotgan magnit oqimi o'zgarsa, unda elektr yurituvchi kuch paydo bo'ladi. Bu elektromagnit induksiya hodisasi.\n\nMuhim shart — aynan o'zgarish. Qo'zg'almas magnit yonidagi qo'zg'almas g'altakda hech qanday tok bo'lmaydi, magnitni qimirlatish bilanoq tok paydo bo'ladi.\n\nInduksiya EYK magnit oqimining o'zgarish tezligiga teng. Formuladagi minus ishorasi Lens qoidasini ifodalaydi: induksion tok o'zini vujudga keltirgan sababga qarshilik ko'rsatadigan tomonga yo'naladi.\n\nLens qoidasi aslida energiya saqlanish qonunining ko'rinishi. Aks holda magnitni surish o'z-o'zidan tezlashib, energiya yo'qdan paydo bo'lardi.\n\n### Hayotiy misol\nBarcha elektr stansiyalarida generator shu prinsipda ishlaydi: magnit maydonida g'altak aylanadi va tok hosil bo'ladi.",
        "formulas": [
          {
            "latex": "\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t}",
            "label": "Faradey qonuni"
          },
          {
            "latex": "\\Phi = B S \\cos\\alpha",
            "label": "Magnit oqimi"
          },
          {
            "latex": "\\varepsilon = B l v",
            "label": "Harakatlanuvchi o‘tkazgichda"
          },
          {
            "latex": "\\varepsilon = -N \\frac{\\Delta\\Phi}{\\Delta t}",
            "label": "N o‘ramli g‘altakda"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varepsilon = B l v",
          "paramA": {
            "key": "B",
            "label": "Induksiya B",
            "unit": "mT",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 2
          }
        }
      }
    ]
  },
  {
    "code": "12",
    "slug": "optika",
    "order": 12,
    "titleUz": "Optika",
    "titleEn": "Optics",
    "description": "Yorug'likning qaytishi va sinishi, ko'zgular, linzalar hamda to'lqin xossalari.",
    "icon": "lightbulb",
    "color": "#14B8A6",
    "topics": [
      {
        "code": "12.1",
        "slug": "yoruglikning-togri-chiziqli-tarqalishi",
        "order": 1,
        "titleUz": "Yorug'likning to'g'ri chiziqli tarqalishi",
        "titleEn": "Rectilinear propagation of light",
        "difficulty": "OSON",
        "summary": "Nur tushunchasi, soya va yarim soya hosil bo'lishi.",
        "keywords": [
          "nur",
          "soya",
          "yarim soya",
          "tutilish",
          "yorugllik tezligi"
        ],
        "theory": "Bir jinsli muhitda yorug'lik to'g'ri chiziq bo'ylab tarqaladi. Shu sodda tasdiqdan geometrik optikaning butun binosi qurilgan.\n\nNur — yorug'lik tarqalish yo'nalishini ko'rsatuvchi chiziq. Bu matematik model: aslida yorug'lik to'lqin, lekin to'siqlar to'lqin uzunligidan ancha katta bo'lganda nur tasavvuri juda aniq natija beradi.\n\nNuqtaviy manba jism ortida aniq chegarali soya hosil qiladi. Manba o'lchamli bo'lsa, soya atrofida yarim soya paydo bo'ladi — u yerga yorug'likning bir qismi yetib boradi.\n\nYorug'lik tezligi vakuumda sekundiga 300 000 kilometrga yaqin va bu tabiatdagi eng katta tezlik.\n\n### Hayotiy misol\nQuyosh tutilishi aynan shu hodisa: Oy soyasi Yer yuzasiga tushadi. To'liq tutilish soya ichida, qisman tutilish yarim soyada kuzatiladi.",
        "formulas": [
          {
            "latex": "c = 3 \\times 10^8\\ \\text{m/s}",
            "label": "Yorug'lik tezligi"
          },
          {
            "latex": "v = \\frac{c}{n}",
            "label": "Muhitdagi tezlik"
          },
          {
            "latex": "\\frac{H}{h} = \\frac{L}{l}",
            "label": "Soya o‘lchami"
          },
          {
            "latex": "t = \\frac{L}{c}",
            "label": "Tarqalish vaqti"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "v = \\frac{c}{n}",
          "paramA": {
            "key": "alpha",
            "label": "Tushish burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko‘rsatkichi",
            "unit": "",
            "min": 1,
            "max": 2.4,
            "step": 0.05,
            "value": 1.5
          }
        }
      },
      {
        "code": "12.2",
        "slug": "yoruglikning-qaytishi",
        "order": 2,
        "titleUz": "Yorug'likning qaytish qonuni",
        "titleEn": "Law of reflection",
        "difficulty": "OSON",
        "summary": "Tushish va qaytish burchaklarining tengligi hamda yassi ko'zgu.",
        "keywords": [
          "qaytish",
          "kozgu",
          "tushish burchagi",
          "mavhum tasvir"
        ],
        "theory": "Yorug'lik sirtga tushganda undan qaytadi. Qaytish qonuni ikki qismdan iborat: tushuvchi nur, qaytgan nur va normal bir tekislikda yotadi, hamda qaytish burchagi tushish burchagiga teng.\n\nBurchaklar har doim normalga nisbatan o'lchanadi — sirtning o'ziga nisbatan emas. Bu boshlang'ich xato tez-tez uchraydi.\n\nSirt silliq bo'lsa, parallel nurlar parallel holda qaytadi va aks ettirish oynadagidek aniq bo'ladi. Sirt g'adir-budur bo'lsa, nurlar turli tomonga sochiladi — shu sabab devorda o'z aksingizni ko'rmaysiz.\n\nYassi ko'zgu mavhum tasvir beradi: u ko'zgu ortida, jismgacha bo'lgan masofada va jism bilan bir xil o'lchamda joylashadi.\n\n### Hayotiy misol\nKo'zgudagi aksingiz o'ng va chapni almashtirgandek ko'rinadi, lekin aslida ko'zgu oldinni orqaga aylantiradi.",
        "formulas": [
          {
            "latex": "\\alpha = \\beta",
            "label": "Qaytish qonuni"
          },
          {
            "latex": "d_{tasvir} = d_{jism}",
            "label": "Yassi ko‘zguda masofa"
          },
          {
            "latex": "H_{tasvir} = H_{jism}",
            "label": "Tasvir o‘lchami"
          },
          {
            "latex": "\\Gamma = 1",
            "label": "Chiziqli kattalashtirish"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\alpha = \\beta",
          "paramA": {
            "key": "alpha",
            "label": "Tushish burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 45
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko‘rsatkichi",
            "unit": "",
            "min": 1,
            "max": 2.4,
            "step": 0.05,
            "value": 1
          }
        }
      },
      {
        "code": "12.3",
        "slug": "yoruglikning-sinishi",
        "order": 3,
        "titleUz": "Yorug'likning sinish qonuni",
        "titleEn": "Refraction and Snell law",
        "difficulty": "ORTA",
        "summary": "Snellius qonuni va sindirish ko'rsatkichi.",
        "keywords": [
          "sinish",
          "Snellius",
          "sindirish korsatkichi",
          "optik zichlik"
        ],
        "theory": "Yorug'lik bir muhitdan boshqasiga o'tganda o'z yo'nalishini o'zgartiradi. Sabab — turli muhitlarda tarqalish tezligining farqi.\n\nSnellius qonuniga ko'ra, tushish va sinish burchaklari sinuslarining nisbati o'zgarmas va muhitlarning sindirish ko'rsatkichlari nisbatiga teng.\n\nOptik zichroq muhitga o'tganda nur normalga yaqinlashadi, kamroq zich muhitga o'tganda esa undan uzoqlashadi. Suvning sindirish ko'rsatkichi taxminan 1,33, oynaniki 1,5, olmosniki esa 2,42.\n\nSindirish ko'rsatkichi vakuumdagi va muhitdagi yorug'lik tezliklari nisbatiga teng, shuning uchun u har doim birdan katta.\n\nNur chegaraga tik tushsa, ya'ni tushish burchagi nolga teng bo'lsa, u umuman sinmaydi va yo'nalishini o'zgartirmaydi. Faqat tezligi o'zgaradi.\n\nYana bir muhim jihat: sinishda chastota o'zgarmaydi, chunki u manbaga bog'liq. O'zgaradigan narsa — tezlik va to'lqin uzunligi. Shuning uchun suv ostida ham qizil nur qizil bo'lib qolaveradi.\n\n### Hayotiy misol\nSuvga tushirilgan qoshiq singandek ko'rinadi. Hovuz ham aslida ko'ringanidan chuqurroq — shuning uchun chuqurlikni ko'z bilan chamalash xavfli.",
        "formulas": [
          {
            "latex": "\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{n_2}{n_1}",
            "label": "Snellius qonuni"
          },
          {
            "latex": "n = \\frac{c}{v}",
            "label": "Sindirish ko‘rsatkichi"
          },
          {
            "latex": "n_1 \\sin\\alpha = n_2 \\sin\\beta",
            "label": "Simmetrik ko‘rinish"
          },
          {
            "latex": "n_{suv} \\approx 1{,}33",
            "label": "Suv uchun"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "n_1 \\sin\\alpha = n_2 \\sin\\beta",
          "paramA": {
            "key": "alpha",
            "label": "Tushish burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko‘rsatkichi n₂",
            "unit": "",
            "min": 1,
            "max": 2.4,
            "step": 0.05,
            "value": 1.33
          }
        }
      },
      {
        "code": "12.4",
        "slug": "toliq-ichki-qaytish",
        "order": 4,
        "titleUz": "To'liq ichki qaytish",
        "titleEn": "Total internal reflection",
        "difficulty": "ORTA",
        "summary": "Chegaraviy burchak va optik tolalar ishlash prinsipi.",
        "keywords": [
          "toliq ichki qaytish",
          "chegaraviy burchak",
          "optik tola",
          "olmos"
        ],
        "theory": "Yorug'lik optik zichroq muhitdan kamroq zich muhitga o'tayotganda sinish burchagi tushish burchagidan katta bo'ladi. Tushish burchagini oshirib borsak, bir paytda sinish burchagi to'qson darajaga yetadi.\n\nShu holatga mos tushish burchagi chegaraviy burchak deb ataladi. Undan katta burchaklarda yorug'lik umuman sinmaydi — hammasi qaytib ketadi. Bu to'liq ichki qaytish.\n\nChegaraviy burchak muhitlar sindirish ko'rsatkichlariga bog'liq. Suv-havo chegarasi uchun u taxminan 49 daraja, oyna-havo uchun 42 daraja.\n\nOlmosda chegaraviy burchak juda kichik — atigi 24 daraja. Shuning uchun unga tushgan yorug'lik ichida ko'p marta qaytadi va tosh yaltiraydi.\n\n### Hayotiy misol\nOptik tolali aloqa shu hodisaga asoslangan: yorug'lik tola ichida minglab marta qaytib, yuzlab kilometrga deyarli yo'qotishsiz yetib boradi.",
        "formulas": [
          {
            "latex": "\\sin\\alpha_0 = \\frac{n_2}{n_1}",
            "label": "Chegaraviy burchak"
          },
          {
            "latex": "\\alpha > \\alpha_0",
            "label": "To'liq qaytish sharti"
          },
          {
            "latex": "n_1 > n_2",
            "label": "Zarur shart"
          },
          {
            "latex": "\\alpha_0 \\approx 49^\\circ",
            "label": "Suv-havo uchun"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\sin\\alpha_0 = \\frac{n_2}{n_1}",
          "paramA": {
            "key": "alpha",
            "label": "Tushish burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko‘rsatkichi",
            "unit": "",
            "min": 1,
            "max": 2.4,
            "step": 0.05,
            "value": 1.1
          }
        }
      },
      {
        "code": "12.5",
        "slug": "linzalar",
        "order": 5,
        "titleUz": "Linzalar",
        "titleEn": "Lenses",
        "difficulty": "ORTA",
        "summary": "Yig'uvchi va sochuvchi linzalar, fokus masofasi va optik kuch.",
        "keywords": [
          "linza",
          "fokus",
          "optik kuch",
          "dioptriya",
          "yiguvchi",
          "sochuvchi"
        ],
        "theory": "Linza — ikki sferik sirt bilan chegaralangan shaffof jism. Ikki turi bor: o'rtasi qalin yig'uvchi linza va o'rtasi yupqa sochuvchi linza.\n\nYig'uvchi linzaga parallel tushgan nurlar bir nuqtada — fokusda kesishadi. Sochuvchi linzada esa nurlar tarqalib ketadi va ularning davomi mavhum fokusda kesishadi.\n\nOptik kuch fokus masofasiga teskari kattalik bo'lib, dioptriyada o'lchanadi. Yig'uvchi linza uchun u musbat, sochuvchi uchun manfiy.\n\nKo'zoynak tanlashda aynan shu qiymat ishlatiladi: uzoqni ko'ra olmaydiganlarga manfiy, yaqinni ko'ra olmaydiganlarga musbat linza beriladi.\n\nLinza qanchalik qavariq bo'lsa, fokus masofasi shunchalik qisqa va optik kuchi shunchalik katta bo'ladi. Fokus masofasi linza materialining sindirish ko'rsatkichiga ham bog'liq: shisha o'rniga olmos ishlatilsa, xuddi shu shakldagi linza ancha kuchliroq bo'lardi.\n\nLinzada uchta xarakterli nur bor va ular tasvirni yasashda ishlatiladi: optik markazdan sinmasdan o'tuvchi nur, bosh optik o'qqa parallel kelib fokusdan o'tuvchi nur va fokusdan kelib o'qqa parallel chiquvchi nur.\n\n### Hayotiy misol\nLupa — oddiy yig'uvchi linza. Uni quyoshga tutsangiz, nurlar fokusda to'planib qog'ozni yondiradi.",
        "formulas": [
          {
            "latex": "D = \\frac{1}{F}",
            "label": "Optik kuch"
          },
          {
            "latex": "[D] = \\text{dptr}",
            "label": "Dioptriya"
          },
          {
            "latex": "D > 0",
            "label": "Yig‘uvchi linza"
          },
          {
            "latex": "D < 0",
            "label": "Sochuvchi linza"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "D = \\frac{1}{F}",
          "paramA": {
            "key": "alpha",
            "label": "Nur burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 10
          },
          "paramB": {
            "key": "n",
            "label": "Linza materiali n",
            "unit": "",
            "min": 1.3,
            "max": 2,
            "step": 0.05,
            "value": 1.5
          }
        }
      },
      {
        "code": "12.6",
        "slug": "linza-formulasi",
        "order": 6,
        "titleUz": "Linza formulasi va tasvir",
        "titleEn": "Thin lens equation",
        "difficulty": "QIYIN",
        "summary": "Jism va tasvir masofalari, kattalashtirish, haqiqiy va mavhum tasvir.",
        "keywords": [
          "linza formulasi",
          "tasvir",
          "kattalashtirish",
          "haqiqiy tasvir",
          "mavhum"
        ],
        "theory": "Yupqa linza formulasi jism masofasi, tasvir masofasi va fokus masofasini bog'laydi. Ularning teskari qiymatlari orasidagi bog'lanish juda ixcham.\n\nTasvir turi jismning fokusga nisbatan joylashuviga bog'liq. Jism ikkilangan fokusdan uzoqda bo'lsa, tasvir haqiqiy, teskari va kichraytirilgan bo'ladi — fotoapparat shunday ishlaydi.\n\nJism fokus va ikkilangan fokus orasida bo'lsa, tasvir haqiqiy, teskari va kattalashtirilgan bo'ladi. Proyektor aynan shu rejimda.\n\nJism fokusdan yaqinroq bo'lsa, tasvir mavhum, to'g'ri va kattalashtirilgan bo'ladi. Bu lupa rejimi.\n\nChiziqli kattalashtirish tasvir va jism masofalari nisbatiga teng.\n\n### Hayotiy misol\nKo'z ham linza: gavhar shaklini o'zgartirib fokus masofasini sozlaydi va turli uzoqlikdagi narsalarni aniq ko'rsatadi.",
        "formulas": [
          {
            "latex": "\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}",
            "label": "Linza formulasi"
          },
          {
            "latex": "\\Gamma = \\frac{f}{d}",
            "label": "Chiziqli kattalashtirish"
          },
          {
            "latex": "\\Gamma = \\frac{H}{h}",
            "label": "O‘lchamlar orqali"
          },
          {
            "latex": "d > 2F",
            "label": "Kichraytirilgan haqiqiy tasvir"
          },
          {
            "latex": "d < F",
            "label": "Kattalashtirilgan mavhum tasvir"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}",
          "paramA": {
            "key": "d",
            "label": "Jism masofasi d",
            "unit": "cm",
            "min": 2,
            "max": 100,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "F",
            "label": "Fokus masofasi F",
            "unit": "cm",
            "min": 2,
            "max": 50,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "12.7",
        "slug": "yoruglik-dispersiyasi",
        "order": 7,
        "titleUz": "Yorug'lik dispersiyasi",
        "titleEn": "Dispersion of light",
        "difficulty": "ORTA",
        "summary": "Oq yorug'likning spektrga ajralishi va rangin kamalak.",
        "keywords": [
          "dispersiya",
          "spektr",
          "prizma",
          "kamalak",
          "tolqin uzunligi"
        ],
        "theory": "Sindirish ko'rsatkichi yorug'lik to'lqin uzunligiga bog'liq. Aynan shu bog'liqlik dispersiya deb ataladi.\n\nBinafsha yorug'lik uchun sindirish ko'rsatkichi qizilnikidan kattaroq, shuning uchun prizmada binafsha nur kuchliroq buriladi. Natijada oq yorug'lik yetti xil rangga ajraladi.\n\nNyuton buni tajribada isbotladi: prizmadan chiqqan spektrni ikkinchi prizma orqali o'tkazib, yana oq yorug'lik oldi. Demak, ranglar prizmada paydo bo'lmaydi — ular oq yorug'lik ichida allaqachon bor edi.\n\nHar bir rangga o'z to'lqin uzunligi mos keladi: qizil taxminan 700 nanometr, binafsha esa 400 nanometr atrofida.\n\n### Hayotiy misol\nKamalak — havodagi suv tomchilarida sodir bo'ladigan dispersiya va ichki qaytishning birgalikdagi natijasi.",
        "formulas": [
          {
            "latex": "n = f(\\lambda)",
            "label": "Dispersiya"
          },
          {
            "latex": "n_{binafsha} > n_{qizil}",
            "label": "Burilish farqi"
          },
          {
            "latex": "\\lambda_{qizil} \\approx 700\\ \\text{nm}",
            "label": "Qizil chegara"
          },
          {
            "latex": "\\lambda_{binafsha} \\approx 400\\ \\text{nm}",
            "label": "Binafsha chegara"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "n = f(\\lambda)",
          "paramA": {
            "key": "alpha",
            "label": "Tushish burchagi",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 35
          },
          "paramB": {
            "key": "n",
            "label": "Prizma n",
            "unit": "",
            "min": 1.3,
            "max": 2,
            "step": 0.01,
            "value": 1.52
          }
        }
      },
      {
        "code": "12.8",
        "slug": "yoruglik-interferensiyasi",
        "order": 8,
        "titleUz": "Yorug'lik interferensiyasi",
        "titleEn": "Interference of light",
        "difficulty": "QIYIN",
        "summary": "Yung tajribasi, yo'l farqi va yupqa pardalardagi ranglar.",
        "keywords": [
          "interferensiya",
          "Yung",
          "yol farqi",
          "kogerentlik",
          "yupqa parda"
        ],
        "theory": "Interferensiya yorug'likning to'lqin tabiatini eng aniq isbotlaydi. Ikki kogerent to'lqin qo'shilganda ekranda yorug' va qorong'i yo'llar navbatlashadi.\n\nYung tajribasida yorug'lik ikki yupqa tirqishdan o'tkaziladi. Agar yorug'lik zarrachalar oqimi bo'lganda, ekranda ikkita yorug' chiziq ko'rinardi. Aslida esa ko'plab chiziqlar paydo bo'ladi.\n\nQaysi joyda yorug' chiziq bo'lishi yo'l farqiga bog'liq. Yo'l farqi butun sondagi to'lqin uzunligiga teng bo'lsa maksimum, yarim to'lqin uzunligining toq soniga teng bo'lsa minimum kuzatiladi.\n\nKogerentlik shart: to'lqinlar bir xil chastotali va doimiy faza farqiga ega bo'lishi kerak.\n\n### Hayotiy misol\nSuvdagi neft pardasi va sovun pufagining rangin tovlanishi — yupqa pardalardagi interferensiya.",
        "formulas": [
          {
            "latex": "\\Delta = m\\lambda",
            "label": "Maksimum sharti"
          },
          {
            "latex": "\\Delta = \\left(m + \\tfrac{1}{2}\\right)\\lambda",
            "label": "Minimum sharti"
          },
          {
            "latex": "\\Delta x = \\frac{\\lambda L}{d}",
            "label": "Yo‘llar orasidagi masofa"
          },
          {
            "latex": "\\Delta = \\frac{x d}{L}",
            "label": "Yo‘l farqi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#14B8A6",
          "formula": "\\Delta x = \\frac{\\lambda L}{d}",
          "paramA": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 380,
            "max": 750,
            "step": 5,
            "value": 550
          },
          "paramB": {
            "key": "d",
            "label": "Tirqishlar orasi d",
            "unit": "μm",
            "min": 10,
            "max": 500,
            "step": 5,
            "value": 100
          }
        }
      },
      {
        "code": "12.9",
        "slug": "yoruglik-difraksiyasi",
        "order": 9,
        "titleUz": "Yorug'lik difraksiyasi",
        "titleEn": "Diffraction of light",
        "difficulty": "QIYIN",
        "summary": "To'siq chetida yorug'likning egilishi va difraksion panjara.",
        "keywords": [
          "difraksiya",
          "panjara",
          "tosiq",
          "Gyuygens",
          "spektr"
        ],
        "theory": "Difraksiya — yorug'likning to'siq chetida egilib, geometrik soya sohasiga kirishi. Bu ham to'lqin xossasi.\n\nEffekt to'siq o'lchami to'lqin uzunligiga yaqinlashganda seziladi. Yorug'lik to'lqin uzunligi juda kichik bo'lgani uchun kundalik hayotda difraksiya deyarli ko'rinmaydi — shuning uchun soyalar aniq chegarali.\n\nDifraksion panjara — ko'plab parallel tirqishlar. Undan o'tgan yorug'lik aniq burchaklarda maksimumlar beradi va bu burchaklar to'lqin uzunligiga bog'liq.\n\nShu sabab panjara spektral asbob sifatida ishlatiladi: u oq yorug'likni prizmadan ham aniqroq spektrga ajratadi.\n\n### Hayotiy misol\nCD diskining rangin tovlanishi — uning yuzasidagi mikroskopik yo'llar difraksion panjara vazifasini bajaradi.",
        "formulas": [
          {
            "latex": "d \\sin\\varphi = m\\lambda",
            "label": "Panjara formulasi"
          },
          {
            "latex": "d = \\frac{1}{N}",
            "label": "Panjara doimiysi"
          },
          {
            "latex": "m = 0, \\pm 1, \\pm 2 \\ldots",
            "label": "Maksimum tartibi"
          },
          {
            "latex": "\\lambda = \\frac{d \\sin\\varphi}{m}",
            "label": "To'lqin uzunligini topish"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#14B8A6",
          "formula": "d \\sin\\varphi = m\\lambda",
          "paramA": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 380,
            "max": 750,
            "step": 5,
            "value": 600
          },
          "paramB": {
            "key": "N",
            "label": "Panjara zichligi",
            "unit": "1/mm",
            "min": 100,
            "max": 1200,
            "step": 10,
            "value": 500
          }
        }
      },
      {
        "code": "12.10",
        "slug": "yoruglik-polarizatsiyasi",
        "order": 10,
        "titleUz": "Yorug'lik polarizatsiyasi",
        "titleEn": "Polarisation of light",
        "difficulty": "QIYIN",
        "summary": "Ko'ndalang to'lqin isboti, polyarizator va Malyus qonuni.",
        "keywords": [
          "polarizatsiya",
          "Malyus",
          "polyarizator",
          "kondalang tolqin"
        ],
        "theory": "Yorug'lik ko'ndalang elektromagnit to'lqin: elektr maydoni tarqalish yo'nalishiga perpendikulyar tebranadi. Oddiy yorug'likda bu tebranishlar barcha yo'nalishlarda tartibsiz sodir bo'ladi.\n\nPolyarizator faqat bitta yo'nalishdagi tebranishlarni o'tkazadi. Undan chiqqan yorug'lik chiziqli polarizatsiyalangan bo'ladi va intensivligi ikki barobar kamayadi.\n\nIkkinchi polyarizator qo'yilsa, o'tgan yorug'lik intensivligi ular orasidagi burchak kosinusi kvadratiga proporsional bo'ladi — bu Malyus qonuni. Burchak to'qson daraja bo'lsa, yorug'lik butunlay to'xtaydi.\n\nPolarizatsiya hodisasi yorug'lik bo'ylama emas, ko'ndalang to'lqin ekanini isbotlaydi: tovush kabi bo'ylama to'lqinni polarizatsiyalab bo'lmaydi.\n\n### Hayotiy misol\nPolarizatsion ko'zoynak suv va asfaltdan qaytgan yorqin nurni to'sadi, chunki bunday nur asosan polarizatsiyalangan bo'ladi.",
        "formulas": [
          {
            "latex": "I = I_0 \\cos^2\\varphi",
            "label": "Malyus qonuni"
          },
          {
            "latex": "I_1 = \\frac{I_0}{2}",
            "label": "Birinchi polyarizatordan keyin"
          },
          {
            "latex": "\\varphi = 90^\\circ \\Rightarrow I = 0",
            "label": "To‘liq to‘sish"
          },
          {
            "latex": "\\tan\\alpha_B = n",
            "label": "Bryuster burchagi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#14B8A6",
          "formula": "I = I_0 \\cos^2\\varphi",
          "paramA": {
            "key": "phi",
            "label": "Burchak φ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 1,
            "value": 45
          },
          "paramB": {
            "key": "I0",
            "label": "Boshlang‘ich intensivlik",
            "unit": "W/m²",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 50
          }
        }
      }
    ]
  },
  {
    "code": "13",
    "slug": "atom-va-yadro-fizikasi",
    "order": 13,
    "titleUz": "Atom va yadro fizikasi",
    "titleEn": "Atomic and nuclear physics",
    "description": "Fotoeffekt, kvantlar, Bor modeli, radioaktivlik va yadro reaksiyalari.",
    "icon": "atom",
    "color": "#65A30D",
    "topics": [
      {
        "code": "13.1",
        "slug": "yoruglik-kvantlari",
        "order": 1,
        "titleUz": "Yorug'lik kvantlari",
        "titleEn": "Light quanta",
        "difficulty": "ORTA",
        "summary": "Foton energiyasi, Plank doimiysi va yorug'likning ikkiyoqlama tabiati.",
        "keywords": [
          "foton",
          "kvant",
          "Plank doimiysi",
          "energiya",
          "ikkiyoqlama tabiat"
        ],
        "theory": "Yorug'lik uzluksiz oqim emas — u alohida porsiyalar, kvantlar ko'rinishida uzatiladi. Har bir kvant foton deb ataladi.\n\nFoton energiyasi chastotaga to'g'ri proporsional. Proporsionallik koeffitsiyenti Plank doimiysi bo'lib, u butun kvant fizikasining asosiy sonlaridan biri.\n\nDemak, binafsha yorug'lik fotoni qizil yorug'lik fotonidan energetikroq. Bu oddiy tasdiq ko'plab hodisalarni tushuntiradi — nima uchun ultrabinafsha nur terini kuydiradi, oddiy qizil chiroq esa yo'q.\n\nFoton massaga ega emas, lekin impulsi bor va har doim yorug'lik tezligi bilan harakatlanadi.\n\nYorug'lik ham to'lqin, ham zarracha xossalarini namoyon qiladi. Bu ziddiyat emas — shunchaki klassik tasavvurlarimiz mikrodunyoga to'liq mos kelmaydi.\n\n### Hayotiy misol\nQuyoshda qorayish ultrabinafsha fotonlar hisobiga: ularning har biri teri molekulasini o'zgartirishga yetarli energiyaga ega.",
        "formulas": [
          {
            "latex": "E = h\\nu",
            "label": "Foton energiyasi"
          },
          {
            "latex": "h = 6{,}63 \\times 10^{-34}\\ \\text{J·s}",
            "label": "Plank doimiysi"
          },
          {
            "latex": "E = \\frac{hc}{\\lambda}",
            "label": "To'lqin uzunligi orqali"
          },
          {
            "latex": "p = \\frac{h}{\\lambda}",
            "label": "Foton impulsi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "E = \\frac{hc}{\\lambda}",
          "paramA": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 100,
            "max": 1000,
            "step": 10,
            "value": 500
          },
          "paramB": {
            "key": "N",
            "label": "Fotonlar oqimi",
            "unit": "×10¹⁵ 1/s",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "13.2",
        "slug": "fotoeffekt",
        "order": 2,
        "titleUz": "Fotoeffekt",
        "titleEn": "Photoelectric effect",
        "difficulty": "QIYIN",
        "summary": "Yorug'lik ta'sirida elektronlarning uchib chiqishi va Eynshteyn tenglamasi.",
        "keywords": [
          "fotoeffekt",
          "Eynshteyn",
          "chiqish ishi",
          "qizil chegara",
          "fotoelement"
        ],
        "theory": "Metall sirtiga yorug'lik tushganda undan elektronlar uchib chiqadi. Bu hodisa klassik to'lqin nazariyasiga zid natijalar berdi.\n\nTajriba shuni ko'rsatdiki, elektronlarning maksimal kinetik energiyasi yorug'lik yorqinligiga umuman bog'liq emas — faqat chastotaga bog'liq. Yorqinlikni oshirsak, elektronlar soni ortadi, tezligi esa o'zgarmaydi.\n\nBundan ham g'alati narsa: chastota ma'lum chegaradan past bo'lsa, qanchalik yorqin nur tushirsangiz ham hech qanday elektron chiqmaydi.\n\nEynshteyn buni kvantlar bilan tushuntirdi. Har bir elektron bitta fotonni yutadi. Foton energiyasining bir qismi metalldan chiqish ishiga sarflanadi, qolgani kinetik energiyaga aylanadi. Foton energiyasi chiqish ishidan kam bo'lsa, elektron umuman chiqa olmaydi.\n\n### Hayotiy misol\nQuyosh batareyalari va avtomatik eshiklardagi fotoelementlar shu hodisaga asoslangan.",
        "formulas": [
          {
            "latex": "h\\nu = A_{chiqish} + \\frac{m v^2}{2}",
            "label": "Eynshteyn tenglamasi"
          },
          {
            "latex": "\\nu_0 = \\frac{A_{chiqish}}{h}",
            "label": "Qizil chegara chastotasi"
          },
          {
            "latex": "\\lambda_0 = \\frac{hc}{A_{chiqish}}",
            "label": "Qizil chegara"
          },
          {
            "latex": "E_{k,max} = h\\nu - A",
            "label": "Maksimal kinetik energiya"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "h\\nu = A + E_k",
          "paramA": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 100,
            "max": 800,
            "step": 10,
            "value": 400
          },
          "paramB": {
            "key": "A",
            "label": "Chiqish ishi A",
            "unit": "eV",
            "min": 1,
            "max": 6,
            "step": 0.1,
            "value": 2.3
          }
        }
      },
      {
        "code": "13.3",
        "slug": "bor-atom-modeli",
        "order": 3,
        "titleUz": "Bor atom modeli",
        "titleEn": "Bohr model of the atom",
        "difficulty": "QIYIN",
        "summary": "Statsionar orbitalar, energetik sathlar va kvant sakrashlar.",
        "keywords": [
          "Bor",
          "atom modeli",
          "statsionar orbita",
          "energetik sath",
          "vodorod"
        ],
        "theory": "Klassik fizikaga ko'ra, yadro atrofida aylanayotgan elektron nurlanib energiya yo'qotishi va yadroga tushishi kerak edi. Lekin atomlar barqaror.\n\nBor ikki postulat kiritdi. Birinchisi: elektron faqat aniq orbitalarda harakatlana oladi va bu statsionar holatlarda umuman nurlanmaydi. Ikkinchisi: nurlanish faqat bir orbitadan boshqasiga sakraganda sodir bo'ladi.\n\nChiqarilgan foton energiyasi ikki sath energiyalari ayirmasiga teng. Aynan shu sabab atomlar uzluksiz emas, chiziqli spektr beradi.\n\nVodorod atomi uchun energetik sathlar formulasi juda sodda: energiya bosh kvant sonining kvadratiga teskari proporsional. Asosiy holat energiyasi manfiy 13,6 elektron-volt.\n\nModel faqat vodorod uchun aniq ishlaydi, lekin kvant fizikasi tomon birinchi qadam bo'ldi.\n\n### Hayotiy misol\nNeon lampalarning rangi aynan shu sakrashlar bilan belgilanadi — har bir gaz o'z spektriga ega.",
        "formulas": [
          {
            "latex": "h\\nu = E_n - E_m",
            "label": "Bor ikkinchi postulati"
          },
          {
            "latex": "E_n = -\\frac{13{,}6}{n^2}\\ \\text{eV}",
            "label": "Vodorod sathlari"
          },
          {
            "latex": "m v r = n \\frac{h}{2\\pi}",
            "label": "Kvantlanish sharti"
          },
          {
            "latex": "n = 1, 2, 3 \\ldots",
            "label": "Bosh kvant soni"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "E_n = -\\frac{13{,}6}{n^2}",
          "paramA": {
            "key": "n",
            "label": "Kvant soni n",
            "unit": "",
            "min": 1,
            "max": 7,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "Z",
            "label": "Yadro zaryadi Z",
            "unit": "",
            "min": 1,
            "max": 10,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "13.4",
        "slug": "atom-spektrlari",
        "order": 4,
        "titleUz": "Atom spektrlari",
        "titleEn": "Atomic spectra",
        "difficulty": "ORTA",
        "summary": "Chiqarish va yutish spektrlari hamda spektral tahlil.",
        "keywords": [
          "spektr",
          "spektral tahlil",
          "Balmer",
          "yutish",
          "chiqarish"
        ],
        "theory": "Har bir kimyoviy element o'ziga xos spektr beradi. Bu spektr elementning barmoq izi kabi — takrorlanmaydi.\n\nChiqarish spektri qizdirilgan gazdan olinadi: qorong'i fonda yorug' chiziqlar ko'rinadi. Yutish spektri esa aksincha — uzluksiz spektr gaz orqali o'tkazilsa, aynan o'sha joylarda qorong'i chiziqlar paydo bo'ladi.\n\nQiziq muvofiqlik: element qaysi chastotalarni chiqara olsa, aynan o'shalarni yutadi ham.\n\nVodorod uchun ko'rinuvchi sohadagi chiziqlar Balmer seriyasini tashkil qiladi.\n\nSpektral tahlil astronomiyaning eng kuchli vositasi. Yulduzga borib namuna olib bo'lmaydi, lekin uning spektri tarkibini aniq aytib beradi. Geliy avval Quyosh spektrida topilib, keyin Yerdan izlab topilgan.\n\n### Hayotiy misol\nKo'chalardagi natriy lampalari sariq nur beradi — bu natriyning xarakterli spektral chizig'i.",
        "formulas": [
          {
            "latex": "\\frac{1}{\\lambda} = R\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)",
            "label": "Balmer-Ridberg formulasi"
          },
          {
            "latex": "R = 1{,}097 \\times 10^7\\ \\text{m}^{-1}",
            "label": "Ridberg doimiysi"
          },
          {
            "latex": "m = 2",
            "label": "Balmer seriyasi"
          },
          {
            "latex": "h\\nu = E_n - E_m",
            "label": "Chiziq energiyasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "\\frac{1}{\\lambda} = R\\left(\\frac{1}{4} - \\frac{1}{n^2}\\right)",
          "paramA": {
            "key": "n",
            "label": "Yuqori sath n",
            "unit": "",
            "min": 3,
            "max": 10,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "m",
            "label": "Quyi sath m",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "13.5",
        "slug": "de-broyl-tolqinlari",
        "order": 5,
        "titleUz": "De-Broyl to'lqinlari",
        "titleEn": "De Broglie waves",
        "difficulty": "QIYIN",
        "summary": "Zarrachalarning to'lqin xossalari va korpuskulyar-to'lqin dualizmi.",
        "keywords": [
          "de-Broyl",
          "dualizm",
          "elektron difraksiyasi",
          "tolqin uzunligi"
        ],
        "theory": "Agar yorug'lik zarracha xossalarini ko'rsata olsa, zarrachalar to'lqin xossalarini ko'rsata olmaydimi? De-Broyl aynan shu savolni berdi.\n\nUning gipotezasiga ko'ra, har qanday harakatlanuvchi zarracha bilan to'lqin bog'langan. To'lqin uzunligi Plank doimiysining zarracha impulsiga nisbatiga teng.\n\nGipoteza tez orada tasdiqlandi: elektronlar kristallda difraksiya bergani aniqlandi, xuddi rentgen nurlari kabi.\n\nNima uchun kundalik hayotda buni sezmaymiz? Formulaga tennis to'pini qo'ysak, to'lqin uzunligi atom o'lchamidan ham kichik chiqadi. Massa qanchalik katta bo'lsa, to'lqin xossalari shunchalik ko'rinmas bo'ladi.\n\nElektron uchun esa to'lqin uzunligi atom o'lchami tartibida — shuning uchun mikrodunyoda bu hal qiluvchi.\n\n### Hayotiy misol\nElektron mikroskop shu prinsipda ishlaydi: elektronning to'lqin uzunligi yorug'likdan minglab marta kichik, shuning uchun ancha mayda detallarni ko'rsatadi.",
        "formulas": [
          {
            "latex": "\\lambda = \\frac{h}{p}",
            "label": "De-Broyl to‘lqin uzunligi"
          },
          {
            "latex": "\\lambda = \\frac{h}{m v}",
            "label": "Kengaytirilgan ko‘rinish"
          },
          {
            "latex": "\\lambda = \\frac{h}{\\sqrt{2mE_k}}",
            "label": "Energiya orqali"
          },
          {
            "latex": "\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}",
            "label": "Geyzenberg noaniqligi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "\\lambda = \\frac{h}{m v}",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "×10⁶ m/s",
            "min": 0.1,
            "max": 30,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "m",
            "label": "Massa (elektron)",
            "unit": "×mₑ",
            "min": 1,
            "max": 2000,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "13.6",
        "slug": "atom-yadrosi",
        "order": 6,
        "titleUz": "Atom yadrosi tuzilishi",
        "titleEn": "Structure of the nucleus",
        "difficulty": "ORTA",
        "summary": "Protonlar, neytronlar, izotoplar va yadro kuchlari.",
        "keywords": [
          "yadro",
          "proton",
          "neytron",
          "izotop",
          "yadro kuchlari",
          "nuklon"
        ],
        "theory": "Atom yadrosi protonlar va neytronlardan iborat. Ular umumiy nom bilan nuklonlar deb ataladi.\n\nProtonlar soni elementni belgilaydi va tartib raqamiga teng. Nuklonlarning umumiy soni massa soni deb ataladi. Neytronlar soni esa ularning ayirmasiga teng.\n\nBir xil protonli, lekin har xil neytronli yadrolar izotoplar deyiladi. Ularning kimyoviy xossalari deyarli bir xil, yadro xossalari esa keskin farq qiladi. Vodorodning uch izotopi bor: oddiy vodorod, deyteriy va tritiy.\n\nYadro ichida protonlar bir-birini juda kuchli itaradi. Yadro parchalanib ketmasligi uchun undan ham kuchli tortishish kerak — bu yadro kuchlari. Ular tabiatdagi eng kuchli o'zaro ta'sir, lekin juda qisqa masofada ishlaydi.\n\n### Hayotiy misol\nUglerod-14 izotopi arxeologiyada yosh aniqlash uchun ishlatiladi.",
        "formulas": [
          {
            "latex": "A = Z + N",
            "label": "Massa soni"
          },
          {
            "latex": "^{A}_{Z}X",
            "label": "Yadro belgilanishi"
          },
          {
            "latex": "r = r_0 A^{1/3}",
            "label": "Yadro radiusi"
          },
          {
            "latex": "r_0 = 1{,}2 \\times 10^{-15}\\ \\text{m}",
            "label": "Doimiy"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "A = Z + N",
          "paramA": {
            "key": "Z",
            "label": "Protonlar Z",
            "unit": "",
            "min": 1,
            "max": 92,
            "step": 1,
            "value": 6
          },
          "paramB": {
            "key": "N",
            "label": "Neytronlar N",
            "unit": "",
            "min": 0,
            "max": 146,
            "step": 1,
            "value": 6
          }
        }
      },
      {
        "code": "13.7",
        "slug": "boglanish-energiyasi",
        "order": 7,
        "titleUz": "Yadro bog'lanish energiyasi",
        "titleEn": "Nuclear binding energy",
        "difficulty": "QIYIN",
        "summary": "Massa defekti va nuklonga to'g'ri keladigan bog'lanish energiyasi.",
        "keywords": [
          "boglanish energiyasi",
          "massa defekti",
          "E=mc2",
          "yadro barqarorligi"
        ],
        "theory": "Yadro massasi uni tashkil etuvchi nuklonlar massalari yig'indisidan kichik. Bu farq massa defekti deb ataladi.\n\nYo'qolgan massa energiyaga aylangan. Eynshteyn formulasi bo'yicha hisoblansa, bu juda katta energiya chiqadi — aynan u nuklonlarni yadroda ushlab turadi.\n\nNuklonga to'g'ri keladigan bog'lanish energiyasi yadro barqarorligini ko'rsatadi. Uning massa soniga bog'liqlik grafigi qiziq shaklga ega: avval tez ko'tariladi, temir atrofida maksimumga yetadi, keyin sekin pasayadi.\n\nShu grafik yadro energetikasining butun mantiqini beradi. Yengil yadrolar qo'shilsa (sintez) yoki og'ir yadrolar bo'linsa (bo'linish), ikkala holda ham temirga yaqinlashadi va energiya ajraladi.\n\n### Hayotiy misol\nQuyosh energiyasi vodorod yadrolarining geliyga qo'shilishidan chiqadi — sekundiga millionlab tonna massa energiyaga aylanadi.",
        "formulas": [
          {
            "latex": "\\Delta m = Z m_p + N m_n - m_{yadro}",
            "label": "Massa defekti"
          },
          {
            "latex": "E_{bog} = \\Delta m \\cdot c^2",
            "label": "Bog'lanish energiyasi"
          },
          {
            "latex": "\\varepsilon = \\frac{E_{bog}}{A}",
            "label": "Nuklonga energiya"
          },
          {
            "latex": "\\varepsilon_{max} \\approx 8{,}8\\ \\text{MeV}",
            "label": "Temir uchun maksimum"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "E = \\Delta m c^2",
          "paramA": {
            "key": "A",
            "label": "Massa soni A",
            "unit": "",
            "min": 1,
            "max": 238,
            "step": 1,
            "value": 56
          },
          "paramB": {
            "key": "dm",
            "label": "Massa defekti",
            "unit": "a.m.b.",
            "min": 0.01,
            "max": 2,
            "step": 0.01,
            "value": 0.5
          }
        }
      },
      {
        "code": "13.8",
        "slug": "radioaktivlik",
        "order": 8,
        "titleUz": "Radioaktivlik",
        "titleEn": "Radioactivity",
        "difficulty": "ORTA",
        "summary": "Alfa, beta va gamma nurlanish hamda siljish qoidalari.",
        "keywords": [
          "radioaktivlik",
          "alfa",
          "beta",
          "gamma",
          "yemirilish",
          "siljish qoidasi"
        ],
        "theory": "Ba'zi yadrolar beqaror bo'lib, o'z-o'zidan boshqa yadrolarga aylanadi va nurlanish chiqaradi. Bu radioaktivlik.\n\nUch xil nurlanish bor. Alfa zarracha — geliy yadrosi, ya'ni ikki proton va ikki neytron. U og'ir va zaryadli, shuning uchun havoda bir necha santimetr yurib to'xtaydi, oddiy qog'oz ham uni to'sadi.\n\nBeta zarracha — elektron. U yadrodagi neytron protonga aylanganda tug'iladi. O'tuvchanligi ancha yuqori, alyuminiy varaq kerak bo'ladi.\n\nGamma nurlanish — juda qisqa to'lqinli elektromagnit nurlanish. Zaryadsiz, massasiz va eng o'tuvchan: uni to'sish uchun qalin qo'rg'oshin kerak.\n\nSiljish qoidalari yangi element qaysi bo'lishini aytadi.\n\n### Hayotiy misol\nTutun datchiklarida ameritsiy-241 ning alfa nurlanishi ishlatiladi — tutun kirsa, tok o'zgaradi va signal beriladi.",
        "formulas": [
          {
            "latex": "^{A}_{Z}X \\to\\, ^{A-4}_{Z-2}Y + ^{4}_{2}He",
            "label": "Alfa yemirilish"
          },
          {
            "latex": "^{A}_{Z}X \\to\\, ^{A}_{Z+1}Y + e^-",
            "label": "Beta yemirilish"
          },
          {
            "latex": "\\gamma",
            "label": "Gamma: A va Z o‘zgarmaydi"
          },
          {
            "latex": "A = \\lambda N",
            "label": "Faollik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "A = \\lambda N",
          "paramA": {
            "key": "N",
            "label": "Yadrolar soni",
            "unit": "×10¹⁸",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "lambda",
            "label": "Yemirilish doimiysi",
            "unit": "×10⁻⁶ 1/s",
            "min": 0.1,
            "max": 20,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "13.9",
        "slug": "yarim-yemirilish-davri",
        "order": 9,
        "titleUz": "Yarim yemirilish davri",
        "titleEn": "Half-life",
        "difficulty": "ORTA",
        "summary": "Radioaktiv yemirilish qonuni va yosh aniqlash.",
        "keywords": [
          "yarim yemirilish",
          "yemirilish qonuni",
          "radiouglerod",
          "eksponensial"
        ],
        "theory": "Yarim yemirilish davri — dastlabki yadrolarning yarmi yemirilishi uchun ketadigan vaqt. Bu har bir izotop uchun o'zgarmas kattalik.\n\nMuhim jihat: bu vaqt temperatura, bosim yoki kimyoviy bog'lanishga umuman bog'liq emas. Radioaktiv yemirilishga tashqaridan ta'sir qilib bo'lmaydi.\n\nQolgan yadrolar soni eksponensial kamayadi. Bir davrdan keyin yarmi, ikki davrdan keyin choragi, uch davrdan keyin sakkizdan biri qoladi. Nazariy jihatdan u hech qachon aniq nolga yetmaydi.\n\nYarim yemirilish davrlari juda keng diapazonda: ba'zi izotoplar uchun mikrosekundlar, uran-238 uchun esa 4,5 milliard yil.\n\nO'zgarmaslik xossasi vaqt o'lchash imkonini beradi.\n\n### Hayotiy misol\nRadiouglerod usuli: tirik organizmda uglerod-14 nisbati doimiy, o'lgandan keyin esa 5730 yillik davr bilan kamaya boradi. Qolgan miqdorga qarab yosh aniqlanadi.",
        "formulas": [
          {
            "latex": "N = N_0 \\cdot 2^{-t/T}",
            "label": "Yemirilish qonuni"
          },
          {
            "latex": "N = N_0 e^{-\\lambda t}",
            "label": "Eksponensial ko‘rinish"
          },
          {
            "latex": "T = \\frac{\\ln 2}{\\lambda}",
            "label": "Yarim yemirilish davri"
          },
          {
            "latex": "T_{\\text{C-14}} = 5730\\ \\text{yil}",
            "label": "Uglerod-14 uchun"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "N = N_0 \\cdot 2^{-t/T}",
          "paramA": {
            "key": "T",
            "label": "Yarim yemirilish davri",
            "unit": "yil",
            "min": 1,
            "max": 10000,
            "step": 10,
            "value": 5730
          },
          "paramB": {
            "key": "t",
            "label": "O‘tgan vaqt t",
            "unit": "yil",
            "min": 0,
            "max": 30000,
            "step": 100,
            "value": 5730
          }
        }
      },
      {
        "code": "13.10",
        "slug": "yadro-reaksiyalari",
        "order": 10,
        "titleUz": "Yadro reaksiyalari",
        "titleEn": "Nuclear reactions",
        "difficulty": "QIYIN",
        "summary": "Bo'linish, sintez va zanjir reaksiya.",
        "keywords": [
          "yadro reaksiyasi",
          "bolinish",
          "sintez",
          "zanjir reaksiya",
          "reaktor"
        ],
        "theory": "Yadro reaksiyasida bir yadro boshqasiga aylanadi. Kimyoviy reaksiyadan farqli o'laroq, bu yerda elementning o'zi o'zgaradi va energiya millionlab marta ko'p ajraladi.\n\nHar qanday reaksiyada ikki narsa saqlanadi: zaryad soni va massa soni. Shu ikki shart yordamida noma'lum zarrachani topish mumkin.\n\nOg'ir yadrolarning bo'linishi neytron ta'sirida sodir bo'ladi. Uran-235 neytron yutib ikkiga bo'linadi va yana bir necha neytron chiqaradi. Ular yangi bo'linishlarni keltirib chiqarsa, zanjir reaksiya boshlanadi.\n\nReaktorda bu jarayon boshqariladi: ortiqcha neytronlar yutiladi va reaksiya barqaror ushlab turiladi.\n\nSintez esa yengil yadrolarning qo'shilishi. U ancha ko'p energiya beradi, lekin millionlab daraja temperatura talab qiladi.\n\n### Hayotiy misol\nAtom elektr stansiyalarida bo'linish ishlatiladi. Sintezni Yerda boshqarish hali hal etilmagan — ITER loyihasi shu ustida ishlamoqda.",
        "formulas": [
          {
            "latex": "\\sum Z = \\text{const}",
            "label": "Zaryad saqlanishi"
          },
          {
            "latex": "\\sum A = \\text{const}",
            "label": "Massa soni saqlanishi"
          },
          {
            "latex": "Q = \\Delta m \\cdot c^2",
            "label": "Reaksiya energiyasi"
          },
          {
            "latex": "^{235}U + n \\to X + Y + 2{,}5n",
            "label": "Uran bo'linishi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "Q = \\Delta m c^2",
          "paramA": {
            "key": "k",
            "label": "Ko‘payish koeffitsiyenti",
            "unit": "",
            "min": 0.5,
            "max": 2,
            "step": 0.01,
            "value": 1
          },
          "paramB": {
            "key": "N",
            "label": "Boshlang‘ich yadrolar",
            "unit": "×10¹⁸",
            "min": 1,
            "max": 50,
            "step": 1,
            "value": 10
          }
        }
      }
    ]
  }
];
