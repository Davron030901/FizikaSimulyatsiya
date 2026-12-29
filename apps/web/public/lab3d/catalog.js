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
      },
      {
        "code": "1.9",
        "slug": "erkin-tushish",
        "order": 9,
        "titleUz": "Erkin tushish",
        "titleEn": "Free fall",
        "difficulty": "OSON",
        "summary": "Faqat og'irlik kuchi ta'sirida tushish: tezlik va yo'l massaga bog'liq emas.",
        "keywords": [
          "erkin tushish",
          "og'irlik kuchi tezlanishi",
          "Galiley",
          "vakuum",
          "free fall"
        ],
        "theory": "Erkin tushish — jismning faqat og'irlik kuchi ta'siridagi harakati. Havo qarshiligi bo'lmasa, barcha jismlar bir joyda bir xil tezlanish bilan tushadi: og'ir temir shar ham, yengil pat ham yerga bir vaqtda yetadi.\n\nSababi oddiy. Massasi katta jismni Yer kuchliroq tortadi, lekin uni tezlatish ham shuncha marta qiyinroq. Bu ikki ta'sir bir-birini aniq qoplaydi va massa formuladan qisqarib ketadi.\n\nTinch holatdan tushgan jism teng vaqt oraliqlarida 1 : 3 : 5 : 7 nisbatdagi masofalarni bosadi. Tushish vaqti balandlikning kvadrat ildiziga proporsional: balandlik to'rt marta ortsa, vaqt faqat ikki marta ortadi.\n\nErkin tushish tezlanishi sayyoraga bog'liq: Yerda 9,8, Oyda 1,6, Yupiterda taxminan 25 m/s².\n\n### Hayotiy misol\n1971-yilda Oyda astronavt Devid Skott bolg'a va patni bir vaqtda qo'yib yubordi. Havo yo'q joyda ikkisi ham Oy sirtiga bir paytda tushdi.",
        "formulas": [
          {
            "latex": "h = \\frac{g t^2}{2}",
            "label": "Bosib o'tilgan balandlik"
          },
          {
            "latex": "t = \\sqrt{\\frac{2h}{g}}",
            "label": "Tushish vaqti"
          },
          {
            "latex": "v = \\sqrt{2gh}",
            "label": "Yerga urilish tezligi"
          },
          {
            "latex": "v = g t",
            "label": "Oniy tezlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "h = \\frac{g t^2}{2}",
          "paramA": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "m",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 45
          },
          "paramB": {
            "key": "g",
            "label": "Erkin tushish tezlanishi g",
            "unit": "m/s²",
            "min": 1.6,
            "max": 25,
            "step": 0.1,
            "value": 9.8
          }
        }
      },
      {
        "code": "1.10",
        "slug": "yuqoriga-tik-otilgan-jism",
        "order": 10,
        "titleUz": "Yuqoriga tik otilgan jism",
        "titleEn": "Vertical throw",
        "difficulty": "OSON",
        "summary": "Jism yuqoriga sekinlanib ko'tariladi, to'xtaydi va tezlanib qaytib tushadi.",
        "keywords": [
          "tik otish",
          "maksimal balandlik",
          "ko'tarilish vaqti",
          "simmetriya",
          "vertical motion"
        ],
        "theory": "Yuqoriga tik otilgan jismga uchish davomida faqat og'irlik kuchi ta'sir qiladi. Shuning uchun uning tezlanishi ko'tarilishda ham, eng yuqori nuqtada ham, tushishda ham bir xil: pastga yo'nalgan g.\n\nKo'tarilishda tezlik har sekundda 9,8 m/s ga kamayadi va eng yuqori nuqtada nolga teng bo'ladi. Shu nuqtada tezlik nol, ammo **tezlanish nol emas** — aks holda jism havoda osilib qolardi.\n\nHarakat simmetrik. Otilgan sathga qaytganda tezlik moduli boshlang'ich tezlikka teng, ko'tarilish va shu sathgacha tushish vaqtlari ham teng. Maksimal balandlik boshlang'ich tezlikning kvadratiga proporsional: ikki marta tez otilgan jism to'rt marta balandroqqa chiqadi.\n\n### Hayotiy misol\nKoptokni 10 m/s tezlik bilan tepaga otsangiz, u qo'lingizdan taxminan 5 metr yuqoriga ko'tariladi va 2 sekunddan keyin qaytib keladi. Favvora suvi ham xuddi shu qonun bilan ko'tarilib tushadi.",
        "formulas": [
          {
            "latex": "v = v_0 - g t",
            "label": "Oniy tezlik"
          },
          {
            "latex": "y = h_0 + v_0 t - \\frac{g t^2}{2}",
            "label": "Balandlik"
          },
          {
            "latex": "H = h_0 + \\frac{v_0^2}{2g}",
            "label": "Maksimal balandlik"
          },
          {
            "latex": "t_k = \\frac{v_0}{g}",
            "label": "Ko'tarilish vaqti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "H = h_0 + \\frac{v_0^2}{2g}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik v0",
            "unit": "m/s",
            "min": 1,
            "max": 40,
            "step": 0.5,
            "value": 15
          },
          "paramB": {
            "key": "h0",
            "label": "Otish balandligi h0",
            "unit": "m",
            "min": 0,
            "max": 20,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "1.11",
        "slug": "aylana-boylab-tekis-harakat",
        "order": 11,
        "titleUz": "Aylana bo'ylab tekis harakat",
        "titleEn": "Uniform circular motion",
        "difficulty": "OSON",
        "summary": "Tezlik moduli o'zgarmaydi, yo'nalishi esa uzluksiz o'zgaradi: davr, chastota va chiziqli tezlik.",
        "keywords": [
          "aylanish davri",
          "chastota",
          "chiziqli tezlik",
          "charxpalak",
          "circular motion"
        ],
        "theory": "Aylana bo'ylab tekis harakatda jism teng vaqtlarda teng yoylarni bosadi. Uning tezligi kattaligi bo'yicha o'zgarmaydi, lekin yo'nalishi har lahzada burilib turadi: tezlik vektori doim aylanaga urinma bo'ladi.\n\nTo'liq bir aylanishga ketgan vaqt **davr**, bir sekunddagi aylanishlar soni **chastota** deyiladi. Ular bir-biriga teskari kattaliklar.\n\nTezlik yo'nalishi o'zgargani uchun harakat tezlanishga ega. Bu tezlanish markazga yo'nalgan bo'lib, normal yoki markazga intilma tezlanish deb ataladi. Demak, «tekis» so'zi bu yerda tezlanish yo'qligini anglatmaydi.\n\nBir jismning markazdan uzoqroq nuqtalari bir xil davrda uzunroq yo'l bosadi, ya'ni ularning chiziqli tezligi katta, burchak tezligi esa bir xil bo'ladi.\n\n### Hayotiy misol\nCharxpalakdagi barcha kabinalar bir xil davr bilan aylanadi. Radiusi 20 m, davri 60 s bo'lgan charxpalakda kabina taxminan 2 m/s tezlik bilan, ya'ni tez yurgan odamdek harakatlanadi.",
        "formulas": [
          {
            "latex": "v = \\frac{2\\pi r}{T}",
            "label": "Chiziqli tezlik"
          },
          {
            "latex": "\\nu = \\frac{1}{T}",
            "label": "Aylanish chastotasi"
          },
          {
            "latex": "\\omega = \\frac{2\\pi}{T}",
            "label": "Burchak tezlik"
          },
          {
            "latex": "a_n = \\frac{v^2}{r} = \\frac{4\\pi^2 r}{T^2}",
            "label": "Normal tezlanish"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#3B82F6",
          "formula": "v = \\frac{2\\pi r}{T}",
          "paramA": {
            "key": "r",
            "label": "Radius r",
            "unit": "m",
            "min": 1,
            "max": 60,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "T",
            "label": "Aylanish davri T",
            "unit": "s",
            "min": 2,
            "max": 120,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "1.12",
        "slug": "harakat-grafiklari",
        "order": 12,
        "titleUz": "Harakat grafiklari",
        "titleEn": "Motion graphs",
        "difficulty": "ORTA",
        "summary": "Koordinata, tezlik va tezlanishning vaqtga bog'lanishi: bitta harakatning uchta grafigi.",
        "keywords": [
          "grafik",
          "koordinata",
          "qiyalik",
          "grafik ostidagi yuza",
          "motion graph"
        ],
        "theory": "Bitta harakatni uchta grafik bilan tasvirlash mumkin: koordinata x(t), tezlik v(t) va tezlanish a(t). Ular mustaqil emas — har biri keyingisini aniqlaydi.\n\nKoordinata grafigining **qiyaligi** tezlikni beradi: grafik tik ko'tarilsa, jism tez harakatlanadi, gorizontal bo'lsa, tinch turadi. Tezlik grafigining qiyaligi esa tezlanishga teng.\n\nTeskari yo'nalishda **yuza** ishlaydi. Tezlik grafigi ostidagi yuza ko'chishga, tezlanish grafigi ostidagi yuza tezlik o'zgarishiga teng. Vaqt o'qidan pastdagi yuza manfiy hisoblanadi.\n\nO'zgarmas tezlanishda a(t) gorizontal chiziq, v(t) og'ma to'g'ri chiziq, x(t) esa parabola bo'ladi. Parabolaning uchi jism to'xtab, orqaga qaytgan paytga to'g'ri keladi: aynan shu paytda v(t) grafigi nolni kesib o'tadi.\n\n### Hayotiy misol\nAvtomobil taxografi tezlik grafigini yozib boradi. Grafik ostidagi yuzadan bosib o'tilgan yo'l, keskin tushgan joylaridan esa qattiq tormozlash bilinadi.",
        "formulas": [
          {
            "latex": "x = v_0 t + \\frac{a t^2}{2}",
            "label": "Koordinata grafigi — parabola"
          },
          {
            "latex": "v = v_0 + a t",
            "label": "Tezlik grafigi — to'g'ri chiziq"
          },
          {
            "latex": "v = \\frac{\\Delta x}{\\Delta t}",
            "label": "x(t) grafigining qiyaligi"
          },
          {
            "latex": "t_0 = -\\frac{v_0}{a}",
            "label": "To'xtash payti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "x = v_0 t + \\frac{a t^2}{2}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik v0",
            "unit": "m/s",
            "min": -10,
            "max": 10,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "a",
            "label": "Tezlanish a",
            "unit": "m/s²",
            "min": -4,
            "max": 4,
            "step": 0.1,
            "value": -1.5
          }
        }
      },
      {
        "code": "1.13",
        "slug": "koriolis-effekti",
        "order": 13,
        "titleUz": "Koriolis effekti",
        "titleEn": "Coriolis effect",
        "difficulty": "QIYIN",
        "summary": "Aylanayotgan platformada to'g'ri uchayotgan jism yo'lidan burilgandek ko'rinadi.",
        "keywords": [
          "Koriolis",
          "aylanuvchi sanoq sistemasi",
          "inersiya kuchi",
          "siklon",
          "Coriolis"
        ],
        "theory": "Aylanayotgan platformada turgan kuzatuvchi uchun erkin uchayotgan shar to'g'ri yo'ldan chetga buriladi. Tashqaridan qaragan odam esa sharning to'g'ri chiziq bo'ylab ketayotganini, platforma uning ostida burilayotganini ko'radi.\n\nAylanuvchi sanoq sistemasida shu burilishni tushuntirish uchun **Koriolis kuchi** kiritiladi. U inersiya kuchi: uni boshqa jism hosil qilmaydi, u faqat sanoq sistemasi aylangani uchun paydo bo'ladi.\n\nKoriolis tezlanishi burchak tezlikka va jismning platformaga nisbatan tezligiga proporsional hamda tezlikka perpendikulyar. Shu sababli u tezlik modulini o'zgartirmaydi, faqat yo'nalishni buradi. Platforma soat miliga teskari aylansa, jism o'ngga og'adi.\n\nYer sekin aylangani uchun effekt kundalik masofalarda sezilmaydi, lekin yuzlab kilometrlarda hal qiluvchi bo'ladi.\n\n### Hayotiy misol\nShimoliy yarimsharda shamollar o'ngga og'adi, shuning uchun siklonlar soat miliga teskari aylanadi. Janubiy yarimsharda esa hammasi aksincha. Vannadagi suv girdobi bunga aloqador emas: unda effekt juda kichik.",
        "formulas": [
          {
            "latex": "a_K = 2 \\omega v",
            "label": "Koriolis tezlanishi (v aylanish o'qiga tik)"
          },
          {
            "latex": "\\vec{F}_K = -2m\\, \\vec{\\omega} \\times \\vec{v}",
            "label": "Koriolis kuchi"
          },
          {
            "latex": "s = \\omega R \\cdot \\frac{R}{v}",
            "label": "Platforma chetidagi og'ish yoyi"
          },
          {
            "latex": "t = \\frac{R}{v}",
            "label": "Chetga yetish vaqti"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#3B82F6",
          "formula": "a_K = 2 \\omega v",
          "paramA": {
            "key": "omega",
            "label": "Burchak tezlik ω",
            "unit": "rad/s",
            "min": 0,
            "max": 3,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "v",
            "label": "Shar tezligi v",
            "unit": "m/s",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "1.14",
        "slug": "moddiy-nuqta",
        "order": 14,
        "titleUz": "Moddiy nuqta",
        "titleEn": "Point Mass",
        "difficulty": "OSON",
        "summary": "Poyezdni nuqta deb olsa bo'ladimi? Hammasi yo'lning uzunligiga bog'liq: ko'prikni uzaytirib, xato qanday yo'qolishini ko'ring.",
        "keywords": [
          "moddiy nuqta",
          "mexanik harakat",
          "kinematika",
          "o'lcham",
          "model",
          "point mass"
        ],
        "theory": "**Moddiy nuqta** — o'lchami va shakli berilgan masalada ahamiyatsiz bo'lgan jism. Uning butun massasi bitta nuqtada to'plangan deb olinadi, harakati esa bitta koordinata bilan ifodalanadi. Bu haqiqiy jism emas, fizik model.\n\nBir jismning o'zi bir masalada nuqta, boshqasida nuqta emas. 200 metrli poyezd 400 metrli ko'prikdan o'tayotganda uning uzunligini tashlab yuborsak, vaqtni uchdan birga kam topamiz. O'sha poyezd 20 km yo'l bosganda esa xato 1 % dan oshmaydi: endi u **moddiy nuqta**.\n\nAylanayotgan yoki deformatsiyalanayotgan jismni nuqta deb bo'lmaydi, chunki uning qismlari turlicha harakatlanadi. Ilgarilanma harakatda barcha nuqtalar bir xil yo'l bosadi, shuning uchun bitta nuqtani kuzatish yetarli.\n\n### Hayotiy misol\nXaritadagi navigator mashinangizni nuqta qilib ko'rsatadi va bu yo'lni hisoblash uchun yetarli. Garajga orqaga yurib kirayotganda esa nuqta modeli yaramaydi: endi har bir santimetr muhim.",
        "formulas": [
          {
            "latex": "\\Delta = \\frac{L}{S + L}",
            "label": "Nuqta modelining nisbiy xatosi"
          },
          {
            "latex": "t = \\frac{S}{v}",
            "label": "Nuqta uchun o'tish vaqti"
          },
          {
            "latex": "t = \\frac{S + L}{v}",
            "label": "O'lchami hisobga olingan vaqt"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "\\Delta = \\frac{L}{S + L}",
          "paramA": {
            "key": "S",
            "label": "Ko'prik uzunligi S",
            "unit": "m",
            "min": 20,
            "max": 20000,
            "step": 10,
            "value": 400
          },
          "paramB": {
            "key": "n",
            "label": "Jism: 1 — odam, 2 — avtomobil, 3 — poyezd",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 3
          }
        }
      },
      {
        "code": "1.15",
        "slug": "trayektoriya",
        "order": 15,
        "titleUz": "Trayektoriya",
        "titleEn": "Trajectory",
        "difficulty": "ORTA",
        "summary": "G'ildirakdagi bitta nuqta yo'ldagi odam uchun sakrab-sakrab, aravadagi odam uchun esa aylana chizib boradi.",
        "keywords": [
          "trayektoriya",
          "sikloida",
          "sanoq sistemasi",
          "g'ildirak",
          "nisbiylik",
          "trajectory"
        ],
        "theory": "**Trayektoriya** — jism harakati davomida fazoda chizadigan chiziq. U to'g'ri yoki egri bo'lishi mumkin va harakat turini belgilaydi: to'g'ri chiziqli yoki egri chiziqli.\n\nTrayektoriyaning shakli **sanoq sistemasiga** bog'liq. Aravadagi odam uchun g'ildirak chetidagi nuqta oddiy aylana chizadi. Yo'l chetida turgan odam uchun aylanishga ilgarilanma harakat qo'shiladi va nuqta **sikloida** chizadi. Bu egri chiziqning bitta yoyi roppa-rosa 8R ga teng.\n\nNuqta yerga tekkan paytda uning yo'ldagi kuzatuvchiga nisbatan tezligi nolga teng, eng yuqorida esa aravacha tezligidan ikki marta katta. Shuning uchun suratda g'ildirakning pastki kegaylari aniq, yuqorigilari yoyilib chiqadi.\n\n### Hayotiy misol\nPoyezd g'ildiragining gardishi relsdan pastga tushib turadi (ρ > R). Undagi nuqta har aylanishda bir lahza orqaga yuradi: poyezd oldinga uchib ketayotganda ham uning ba'zi nuqtalari orqaga harakatlanadi.",
        "formulas": [
          {
            "latex": "x = v t - \\rho \\sin \\omega t",
            "label": "Nuqtaning gorizontal koordinatasi"
          },
          {
            "latex": "y = R - \\rho \\cos \\omega t",
            "label": "Nuqtaning balandligi"
          },
          {
            "latex": "\\omega = \\frac{v}{R}",
            "label": "Sirpanmasdan dumalash sharti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "x = v t - \\rho \\sin \\omega t",
          "paramA": {
            "key": "k",
            "label": "Nuqtaning markazdan uzoqligi ρ/R",
            "unit": "",
            "min": 0,
            "max": 1.4,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "v",
            "label": "Aravacha tezligi v",
            "unit": "m/s",
            "min": 0.2,
            "max": 3,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "1.16",
        "slug": "yol-va-kochish",
        "order": 16,
        "titleUz": "Yo'l va ko'chish",
        "titleEn": "Distance and Displacement",
        "difficulty": "OSON",
        "summary": "Sportchi stadionni aylanib, boshlagan joyiga qaytdi. Yo'l bosildi, ko'chish esa nol: nega shunday?",
        "keywords": [
          "yo'l",
          "ko'chish",
          "vektor",
          "skalyar kattalik",
          "stadion",
          "distance and displacement"
        ],
        "theory": "**Yo'l** — trayektoriya uzunligi. U skalyar kattalik, faqat ortadi va hech qachon manfiy bo'lmaydi. **Ko'chish** — harakatning boshlanish nuqtasidan oxirgi nuqtasiga yo'nalgan vektor. Unga jism qanday egri-bugri yurgani emas, faqat ikki nuqtaning o'rni ta'sir qiladi.\n\nAylana bo'ylab yarim aylanishda yo'l πR, ko'chish esa 2R ga teng va bu eng katta ko'chish. To'liq aylanishda yo'l 2πR ga yetadi, ko'chish yana **nolga** qaytadi.\n\nKo'chishning moduli yo'lga faqat bitta holda teng: jism to'g'ri chiziq bo'ylab bir tomonga harakatlansa. Qolgan barcha hollarda u yo'ldan kichik.\n\n### Hayotiy misol\nTaksi hisoblagichi yo'lni, xaritadagi «to'g'ri chiziq bo'yicha masofa» esa ko'chishni ko'rsatadi. Uydan ishga va orqaga borib kelgan haydovchi kun oxirida nol ko'chish bilan ham to'liq bakni sarflab qo'yadi.",
        "formulas": [
          {
            "latex": "|\\Delta \\vec{r}| = 2 R |\\sin \\pi n|",
            "label": "Aylana bo'ylab ko'chish moduli"
          },
          {
            "latex": "s = 2 \\pi R n",
            "label": "Bosib o'tilgan yo'l"
          },
          {
            "latex": "|\\Delta \\vec{r}| \\le s",
            "label": "Ko'chish yo'ldan katta bo'lolmaydi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "|\\Delta \\vec{r}| = 2 R |\\sin \\pi n|",
          "paramA": {
            "key": "n",
            "label": "Bosilgan davralar n",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 0.01,
            "value": 0.3
          },
          "paramB": {
            "key": "R",
            "label": "Yo'lak radiusi R",
            "unit": "m",
            "min": 5,
            "max": 100,
            "step": 1,
            "value": 60
          }
        }
      },
      {
        "code": "1.17",
        "slug": "gorizontal-otilgan-jism",
        "order": 17,
        "titleUz": "Gorizontal otilgan jism harakati",
        "titleEn": "Horizontally Launched Projectile",
        "difficulty": "ORTA",
        "summary": "Biri otildi, ikkinchisi shunchaki tashlandi. Qaysi shar yerga oldin tushadi? Javob ko'pchilikni hayratga soladi.",
        "keywords": [
          "gorizontal otish",
          "parabola",
          "erkin tushish",
          "uchish uzoqligi",
          "mustaqil harakatlar",
          "horizontally launched projectile"
        ],
        "theory": "Gorizontal otilgan jism bir vaqtda ikkita **mustaqil** harakatda qatnashadi. Gorizontal yo'nalishda unga kuch ta'sir qilmaydi, shuning uchun v₀ tezligi o'zgarmaydi. Vertikal yo'nalishda esa u oddiy erkin tushadi: v_y = gt.\n\nShu ikki harakat qo'shilib **parabola** hosil qiladi. Uchish vaqti faqat balandlik va g ga bog'liq, otish tezligiga bog'liq emas. Shuning uchun to'pdan otilgan shar ham, xuddi shu paytda tashlab yuborilgan shar ham yerga **bir vaqtda** tushadi.\n\nTezlik oshirilsa, jism shu vaqt ichida uzoqroqqa uchib ulguradi: uzoqlik v₀ ga to'g'ri proporsional, balandlikka esa faqat uning kvadrat ildizi orqali bog'liq.\n\n### Hayotiy misol\nYordam yukini tashlayotgan samolyot nishon ustiga yetmasdan oldin yukni qo'yib yuboradi. 500 m balandda 60 m/s tezlik bilan uchayotgan samolyot buni nishonga taxminan 600 m qolganda qilishi kerak.",
        "formulas": [
          {
            "latex": "L = v_0 \\sqrt{\\frac{2 h}{g}}",
            "label": "Uchish uzoqligi"
          },
          {
            "latex": "t = \\sqrt{\\frac{2 h}{g}}",
            "label": "Uchish vaqti"
          },
          {
            "latex": "v = \\sqrt{v_0^2 + 2 g h}",
            "label": "Yerga urilish tezligi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#3B82F6",
          "formula": "L = v_0 \\sqrt{\\frac{2 h}{g}}",
          "paramA": {
            "key": "v0",
            "label": "Boshlang'ich tezlik v₀",
            "unit": "m/s",
            "min": 0,
            "max": 40,
            "step": 0.5,
            "value": 12
          },
          "paramB": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "m",
            "min": 1,
            "max": 100,
            "step": 0.5,
            "value": 20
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
      },
      {
        "code": "2.9",
        "slug": "havo-qarshiligi-va-chegaraviy-tezlik",
        "order": 9,
        "titleUz": "Havo qarshiligi va chegaraviy tezlik",
        "titleEn": "Air drag and terminal velocity",
        "difficulty": "ORTA",
        "summary": "Tezlik ortgan sari havo qarshiligi ham ortadi va og'irlik kuchiga tenglashganda tushish tekis bo'ladi.",
        "keywords": [
          "havo qarshiligi",
          "chegaraviy tezlik",
          "parashyut",
          "qarshilik koeffitsiyenti",
          "terminal velocity"
        ],
        "theory": "Havoda tushayotgan jismga pastga og'irlik kuchi, yuqoriga havo qarshiligi ta'sir qiladi. Katta tezliklarda qarshilik kuchi tezlikning **kvadratiga** proporsional.\n\nTushishning boshida tezlik kichik, qarshilik ham kichik va jism deyarli erkin tushadi. Tezlik ortgan sari qarshilik kuchayadi, tezlanish esa kamayadi. Qarshilik og'irlik kuchiga tenglashganda tezlanish nolga aylanadi va jism o'zgarmas tezlik bilan tushadi. Bu tezlik **chegaraviy tezlik** deyiladi.\n\nChegaraviy tezlik massaning kvadrat ildiziga to'g'ri, ko'ndalang yuzaning kvadrat ildiziga teskari proporsional. Shuning uchun havoda og'ir va ixcham jism yengil va yoyiq jismdan tezroq tushadi.\n\n### Hayotiy misol\nParashyutchi ochilmagan parashyut bilan taxminan 50–60 m/s tezlikda tushadi. Yuzasi 40–50 m² li gumbaz ochilgach, chegaraviy tezlik 5–6 m/s gacha kamayadi — bu bir yarim metrdan sakragandek qo'nish degani.",
        "formulas": [
          {
            "latex": "F_q = \\frac{C \\rho S v^2}{2}",
            "label": "Havo qarshiligi kuchi"
          },
          {
            "latex": "v_{ch} = \\sqrt{\\frac{2 m g}{C \\rho S}}",
            "label": "Chegaraviy tezlik"
          },
          {
            "latex": "m a = m g - F_q",
            "label": "Harakat tenglamasi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "v_{ch} = \\sqrt{\\frac{2 m g}{C \\rho S}}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 40,
            "max": 150,
            "step": 1,
            "value": 80
          },
          "paramB": {
            "key": "S",
            "label": "Ko'ndalang yuza S",
            "unit": "m²",
            "min": 0.5,
            "max": 60,
            "step": 0.5,
            "value": 0.5
          }
        }
      },
      {
        "code": "2.10",
        "slug": "liftdagi-vazn-va-vaznsizlik",
        "order": 10,
        "titleUz": "Liftdagi vazn va vaznsizlik",
        "titleEn": "Weight in an elevator and weightlessness",
        "difficulty": "ORTA",
        "summary": "Lift tezlansa vazn ortadi, tormozlansa kamayadi, erkin tushsa yo'qoladi.",
        "keywords": [
          "vazn",
          "vaznsizlik",
          "yuklanish",
          "lift",
          "weightlessness"
        ],
        "theory": "Vazn — jismning tayanchga yoki osmaga ta'sir kuchi. U og'irlik kuchidan farq qiladi: og'irlik kuchi har doim mg, vazn esa tayanch qanday harakatlanayotganiga bog'liq.\n\nLift yuqoriga qo'zg'alayotganda tezlanish yuqoriga yo'nalgan va vazn mg dan katta bo'ladi. O'zgarmas tezlikda, u qanchalik katta bo'lmasin, vazn mg ga teng. Yuqoridagi qavat oldida tormozlanganda tezlanish pastga yo'naladi va vazn kamayadi.\n\nTezlanish pastga yo'nalib, g ga tenglashsa, tayanch jismga umuman ta'sir qilmaydi: **vaznsizlik** boshlanadi. Bunda og'irlik kuchi yo'qolmaydi, u jism va tayanchni birgalikda, bir xil tezlanish bilan harakatlantiradi.\n\n### Hayotiy misol\nOrbitadagi kosmonavtlar vaznsiz, garchi u yerda og'irlik kuchi Yerdagining 90 foizicha bo'lsa ham. Stansiya va uning ichidagilar Yer atrofida birga «tushib» yuradi, shuning uchun hech narsa polga bosmaydi.",
        "formulas": [
          {
            "latex": "P = m(g + a)",
            "label": "Tezlanish yuqoriga"
          },
          {
            "latex": "P = m(g - a)",
            "label": "Tezlanish pastga"
          },
          {
            "latex": "a = g \\Rightarrow P = 0",
            "label": "Vaznsizlik sharti"
          },
          {
            "latex": "n = \\frac{P}{mg}",
            "label": "Yuklanish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "P = m(g + a)",
          "paramA": {
            "key": "m",
            "label": "Yuk massasi m",
            "unit": "kg",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "a",
            "label": "Tezlanish moduli a",
            "unit": "m/s²",
            "min": 0.2,
            "max": 9.8,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "2.11",
        "slug": "atvud-mashinasi",
        "order": 11,
        "titleUz": "Atvud mashinasi",
        "titleEn": "Atwood machine",
        "difficulty": "ORTA",
        "summary": "Blok orqali o'tgan ipga osilgan ikki yuk: tezlanish massalar farqiga bog'liq.",
        "keywords": [
          "Atvud mashinasi",
          "ip tarangligi",
          "blok",
          "ikki yuk",
          "Atwood"
        ],
        "theory": "Atvud mashinasi — qo'zg'almas blokdan o'tkazilgan ip va uning uchlariga osilgan ikki yukdan iborat qurilma. Uni 1784-yilda ingliz fizigi Jorj Atvud Nyutonning ikkinchi qonunini tekshirish uchun yaratgan.\n\nIp cho'zilmasa, ikkala yuk bir xil modulli tezlanish bilan harakatlanadi: og'iri pastga, yengili yuqoriga. Harakatni massalar **farqi**ga ta'sir qiluvchi og'irlik kuchi yuzaga keltiradi, inersiyani esa ikkala massa **yig'indisi** belgilaydi.\n\nMassalar teng bo'lsa, tezlanish nolga teng va sistema tinch turadi yoki tekis harakatlanadi. Farq kichik bo'lsa, tezlanish ham kichik bo'ladi — erkin tushishni «sekinlashtirib» o'lchash mumkin.\n\nIp tarangligi har doim ikki yukning og'irliklari orasida bo'ladi: yengil yuknikidan katta, og'ir yuknikidan kichik.\n\n### Hayotiy misol\nLift kabinasi og'ir posangi bilan muvozanatlanadi. Dvigatel butun kabinani emas, faqat kabina va posangi orasidagi farqni ko'taradi, shuning uchun energiya ancha tejaladi.",
        "formulas": [
          {
            "latex": "a = g \\frac{m_2 - m_1}{m_1 + m_2}",
            "label": "Yuklar tezlanishi"
          },
          {
            "latex": "T = \\frac{2 m_1 m_2 g}{m_1 + m_2}",
            "label": "Ip tarangligi"
          },
          {
            "latex": "m_2 g - T = m_2 a",
            "label": "Pastga tushuvchi yuk uchun"
          },
          {
            "latex": "T - m_1 g = m_1 a",
            "label": "Ko'tariluvchi yuk uchun"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "a = g \\frac{m_2 - m_1}{m_1 + m_2}",
          "paramA": {
            "key": "m2",
            "label": "Ikkinchi yuk m2",
            "unit": "kg",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 3
          },
          "paramB": {
            "key": "m1",
            "label": "Birinchi yuk m1",
            "unit": "kg",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "2.12",
        "slug": "avtomobilning-burilishdagi-harakati",
        "order": 12,
        "titleUz": "Avtomobilning burilishdagi harakati",
        "titleEn": "Car on a curve",
        "difficulty": "ORTA",
        "summary": "Burilishda markazga intiluvchi kuchni ishqalanish va yo'l qiyaligi beradi.",
        "keywords": [
          "burilish",
          "ishqalanish",
          "yo'l qiyaligi",
          "xavfsiz tezlik",
          "banked curve"
        ],
        "theory": "Avtomobil burilishda aylana yoyi bo'ylab harakatlanadi, demak unga markazga yo'nalgan kuch kerak. Gorizontal yo'lda bu kuchni faqat shinalarning yo'l bilan ishqalanishi beradi.\n\nKerakli kuch tezlik **kvadratiga** proporsional: tezlik ikki marta ortsa, kuch to'rt marta ortadi. Ishqalanish esa cheklangan. Tezlik chegaradan oshsa, ishqalanish yetmay qoladi va avtomobil burilishning tashqi tomoniga sirpanib chiqadi. Mashhur «markazdan qochuvchi kuch» avtomobilni itarmaydi — u shunchaki to'g'ri ketishda davom etadi.\n\nYo'l qiyaroq qilib qurilsa, tayanch reaksiyasining gorizontal qismi ham markazga tortadi va xavfsiz tezlik ortadi. Maxsus bitta tezlikda ishqalanish umuman kerak bo'lmaydi.\n\nChegaraviy tezlik avtomobil massasiga bog'liq emas.\n\n### Hayotiy misol\nQuruq asfaltda ishqalanish koeffitsiyenti 0,7–0,8, muzda esa 0,1 atrofida. Shuning uchun muzlagan burilishda xavfsiz tezlik quruq yo'ldagidan qariyb uch marta kichik.",
        "formulas": [
          {
            "latex": "F_m = \\frac{m v^2}{r}",
            "label": "Markazga intiluvchi kuch"
          },
          {
            "latex": "v_{max} = \\sqrt{\\mu g r}",
            "label": "Gorizontal yo'ldagi chegaraviy tezlik"
          },
          {
            "latex": "v_{max} = \\sqrt{g r \\frac{\\mu + \\tan\\theta}{1 - \\mu \\tan\\theta}}",
            "label": "Qiya yo'ldagi chegaraviy tezlik"
          },
          {
            "latex": "\\tan\\theta_0 = \\frac{v^2}{g r}",
            "label": "Ishqalanish kerak bo'lmaydigan qiyalik"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#EF4444",
          "formula": "v_{max} = \\sqrt{\\mu g r}",
          "paramA": {
            "key": "v",
            "label": "Tezlik v",
            "unit": "m/s",
            "min": 1,
            "max": 50,
            "step": 0.5,
            "value": 15
          },
          "paramB": {
            "key": "r",
            "label": "Burilish radiusi r",
            "unit": "m",
            "min": 10,
            "max": 200,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "2.13",
        "slug": "massa",
        "order": 13,
        "titleUz": "Massa va inertlik",
        "titleEn": "Mass and Inertia",
        "difficulty": "ORTA",
        "summary": "Oyda tarozi yengilroq ko'rsatadi, lekin tosh baribir o'sha tosh. Massani og'irliksiz, tebranish orqali o'lchang.",
        "keywords": [
          "massa",
          "inertlik",
          "inersion tarozi",
          "og'irlik",
          "vazn",
          "mass and inertia"
        ],
        "theory": "**Massa** ikki xil namoyon bo'ladi. Birinchidan, u inertlik o'lchovi: massasi katta jismning tezligini o'zgartirish qiyinroq. Ikkinchidan, massa jismning sayyoraga qanchalik kuchli tortilishini belgilaydi.\n\nPrujinali dinamometr **og'irlik kuchini** o'lchaydi, shuning uchun Oyda u olti marta kam ko'rsatadi, vaznsizlikda esa umuman ishlamaydi. **Inersion tarozi** boshqacha: tosh gorizontal prujinalarda tebranadi va davri faqat massaga hamda bikrlikka bog'liq. Sayyorani almashtirsangiz ham davr o'zgarmaydi.\n\nMassaning birligi — kilogramm, u skalyar kattalik va joyga bog'liq emas. Jismlar birlashtirilsa, massalari qo'shiladi.\n\n### Hayotiy misol\nXalqaro kosmik stansiyada oddiy tarozi nolni ko'rsatadi. Kosmonavtlar o'z massasini prujinali kreslo yordamida o'lchaydi: kreslo qancha sekin tebransa, massa shuncha katta.",
        "formulas": [
          {
            "latex": "T = 2 \\pi \\sqrt{\\frac{m}{k}}",
            "label": "Inersion tarozining davri"
          },
          {
            "latex": "m = k \\left( \\frac{T}{2 \\pi} \\right)^2",
            "label": "Davrdan topilgan massa"
          },
          {
            "latex": "P = m g",
            "label": "Og'irlik kuchi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#EF4444",
          "formula": "T = 2 \\pi \\sqrt{\\frac{m}{k}}",
          "paramA": {
            "key": "m",
            "label": "Tosh massasi m",
            "unit": "kg",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "g",
            "label": "Erkin tushish tezlanishi g",
            "unit": "m/s²",
            "min": 0,
            "max": 24.8,
            "step": 0.1,
            "value": 9.8
          }
        }
      },
      {
        "code": "2.14",
        "slug": "tayanch-reaksiya-kuchi",
        "order": 14,
        "titleUz": "Tayanch reaksiya kuchi",
        "titleEn": "Normal Force",
        "difficulty": "ORTA",
        "summary": "Stol qutini qanday kuch bilan itaradi? Taxtani qiyalating, qutini bosing yoki ko'taring: tayanch har safar boshqacha javob beradi.",
        "keywords": [
          "tayanch reaksiyasi",
          "normal kuch",
          "qiya tekislik",
          "og'irlik kuchi",
          "bosim kuchi",
          "normal force"
        ],
        "theory": "Tayanch reaksiya kuchi — sirtning unga tegib turgan jismga ko'rsatadigan **itarish kuchi**. U har doim sirtga tik yo'nalgan va N harfi bilan belgilanadi. Uning sababi elastiklik: stol ko'zga ko'rinmas darajada egiladi va jismni orqaga itaradi.\n\nKo'pchilik N har doim mg ga teng deb o'ylaydi. Bu faqat gorizontal sirtda, boshqa tik kuch bo'lmaganda to'g'ri. Qiya taxtada N = mg·cos α, qutini ustidan bossak ortadi, arqon bilan ko'tarsak **kamayadi**.\n\nN hech qachon manfiy bo'lmaydi: sirt faqat itaradi, torta olmaydi. Reaksiya nolga tushgan lahzada jism tayanchdan ajraladi. Ishqalanish kuchi ham aynan N ga bog'liq.\n\n### Hayotiy misol\nOg'ir shkafni surishda bir kishi uni sal ko'tarib tursa, ish ancha yengillashadi: tayanch reaksiyasi va u bilan birga ishqalanish kamayadi. Poyga mashinasining antiqanoti esa aksincha, mashinani yo'lga bosib, N ni oshiradi.",
        "formulas": [
          {
            "latex": "N = m g \\cos \\alpha + F",
            "label": "Tayanch reaksiya kuchi"
          },
          {
            "latex": "F_{\\parallel} = m g \\sin \\alpha",
            "label": "Og'irlikning taxta bo'ylab qismi"
          },
          {
            "latex": "\\mu_{min} = \\frac{m g \\sin \\alpha}{N}",
            "label": "Sirpanmaslik sharti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#EF4444",
          "formula": "N = m g \\cos \\alpha + F",
          "paramA": {
            "key": "m",
            "label": "Quti massasi m",
            "unit": "kg",
            "min": 1,
            "max": 50,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "a",
            "label": "Taxta burchagi α",
            "unit": "°",
            "min": 0,
            "max": 60,
            "step": 1,
            "value": 0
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
      },
      {
        "code": "3.7",
        "slug": "foydali-ish-koeffitsiyenti",
        "order": 7,
        "titleUz": "Foydali ish koeffitsiyenti (FIK)",
        "titleEn": "Mechanical Efficiency",
        "difficulty": "ORTA",
        "summary": "Yukni qiya taxta bo'ylab chiqarish osonroq, lekin ishning bir qismi ishqalanishga ketadi. Qanchasi foydali bo'ldi?",
        "keywords": [
          "FIK",
          "foydali ish",
          "sarflangan ish",
          "ishqalanish",
          "qiya tekislik",
          "mechanical efficiency"
        ],
        "theory": "Har qanday mexanizmda sarflangan ishning faqat bir qismi maqsadga xizmat qiladi. Yukni supaga chiqarishda **foydali ish** A_f = mgh ga teng: yuk shuncha energiya oldi. **Sarflangan ish** A_s = Fl esa kattaroq, chunki ishqalanishni ham yengish kerak. Ularning nisbati **foydali ish koeffitsiyenti** (FIK) deyiladi.\n\nFIK hech qachon 100 % dan oshmaydi. Aks holda mexanizm energiyani yo'qdan bor qilgan bo'lardi. Yo'qolgan qismi izsiz ketmaydi: u issiqlikka aylanadi, taxta va yuk qiziydi.\n\nQiziq tomoni: FIK yukning massasiga bog'liq emas, faqat burchak va ishqalanishga bog'liq. Tik taxtaning FIK kattaroq, lekin **tortish kuchi ham katta**: yengillik bilan tejamkorlik orasida tanlash kerak.\n\n### Hayotiy misol\nYuk tashuvchilar taxta ustiga g'altak yoki g'ildirakli aravacha qo'yadi. Dumalash ishqalanishi sirpanishnikidan o'nlab marta kichik, shuning uchun FIK 40 % dan 90 % ga ko'tariladi.",
        "formulas": [
          {
            "latex": "\\eta = \\frac{A_f}{A_s} \\cdot 100\\%",
            "label": "Foydali ish koeffitsiyenti"
          },
          {
            "latex": "A_f = m g h",
            "label": "Foydali ish"
          },
          {
            "latex": "\\eta = \\frac{\\tan \\alpha}{\\tan \\alpha + \\mu}",
            "label": "Qiya tekislik FIK"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F59E0B",
          "formula": "\\eta = \\frac{A_f}{A_s} \\cdot 100\\%",
          "paramA": {
            "key": "a",
            "label": "Taxta burchagi α",
            "unit": "°",
            "min": 18,
            "max": 60,
            "step": 1,
            "value": 25
          },
          "paramB": {
            "key": "mu",
            "label": "Ishqalanish koeffitsiyenti μ",
            "unit": "",
            "min": 0,
            "max": 0.8,
            "step": 0.01,
            "value": 0.3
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
      },
      {
        "code": "4.8",
        "slug": "reaktiv-harakat-va-raketa",
        "order": 8,
        "titleUz": "Reaktiv harakat va raketa",
        "titleEn": "Jet propulsion and rockets",
        "difficulty": "QIYIN",
        "summary": "Raketa gazni orqaga otib tezlashadi: Siolkovskiy formulasi.",
        "keywords": [
          "reaktiv harakat",
          "raketa",
          "Siolkovskiy",
          "tortish kuchi",
          "rocket equation"
        ],
        "theory": "Raketa o'zidan orqaga katta tezlikda gaz otadi. Impuls saqlanish qonuniga ko'ra gaz olgan impulsga teng, lekin qarama-qarshi impulsni raketaning o'zi oladi. Itarilish uchun atrofda havo kerak emas, shuning uchun raketa bo'shliqda ham tezlashadi.\n\nYoqilg'i yongan sari raketa yengillashadi va xuddi shu tortish kuchi uni tobora kattaroq tezlanish bilan tezlatadi. Shu sababli oxirgi tezlik yoqilg'i massasiga chiziqli emas, **logarifmik** bog'langan. Bu bog'lanishni Konstantin Siolkovskiy topgan.\n\nFormuladan ikki xulosa chiqadi: gazning chiqish tezligini oshirish juda foydali, yoqilg'ini ko'paytirish esa borgan sari kam samara beradi. Orbitaga chiqish uchun raketa massasining taxminan 90 foizi yoqilg'i bo'lishi kerak. Shu qiyinchilikni yengish uchun raketalar **pog'onali** qilib quriladi.\n\n### Hayotiy misol\nShishirilgan sharni qo'yib yuborsangiz, u havoni orqaga otib, xona bo'ylab uchadi. Kalmar ham suvni oqim qilib otib, xuddi shunday suzadi.",
        "formulas": [
          {
            "latex": "\\Delta v = u \\ln \\frac{m_0}{m}",
            "label": "Siolkovskiy formulasi"
          },
          {
            "latex": "F = u \\frac{\\Delta m}{\\Delta t}",
            "label": "Reaktiv tortish kuchi"
          },
          {
            "latex": "m v = m_g u",
            "label": "Impuls saqlanishi (kichik portsiya uchun)"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "\\Delta v = u \\ln \\frac{m_0}{m}",
          "paramA": {
            "key": "u",
            "label": "Gaz chiqish tezligi u",
            "unit": "m/s",
            "min": 500,
            "max": 4500,
            "step": 50,
            "value": 3000
          },
          "paramB": {
            "key": "k",
            "label": "Massalar nisbati m0/m",
            "unit": "",
            "min": 1.1,
            "max": 20,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "4.9",
        "slug": "nyuton-beshigi",
        "order": 9,
        "titleUz": "Nyuton beshigi",
        "titleEn": "Newton's cradle",
        "difficulty": "OSON",
        "summary": "Nechta shar urilsa, qarshi tomondan shuncha shar ko'tariladi: impuls va energiya birga saqlanadi.",
        "keywords": [
          "Nyuton beshigi",
          "elastik zarba",
          "impuls",
          "energiya",
          "Newton's cradle"
        ],
        "theory": "Nyuton beshigi — bir qatorga osilgan, bir-biriga tegib turgan bir xil po'lat sharlar. Chetdagi sharni ko'tarib qo'yib yuborsangiz, u qatorga uriladi va to'xtaydi, qarshi tomondagi shar esa xuddi shunday balandlikka ko'tariladi. O'rtadagilar deyarli qimirlamaydi.\n\nNega bitta shar urilganda ikkita shar yarim tezlik bilan uchib chiqmaydi? Bunda impuls saqlanardi, lekin kinetik energiya ikki marta kamayib qolardi. Elastik zarbada **impuls va kinetik energiya birga** saqlanishi kerak. Ikkala shart faqat urilgan sharlar soni chiqqan sharlar soniga teng bo'lganda bajariladi.\n\nZarba qator bo'ylab siqilish to'lqini ko'rinishida juda tez uzatiladi. Haqiqiy asbobda har zarbada energiyaning kichik qismi tovush va issiqlikka aylanadi, shuning uchun tebranish asta-sekin so'nadi.\n\n### Hayotiy misol\nBilyardda to'g'ri urilgan oq shar to'xtab, oldidagi shar uning tezligi bilan ketadi. Temir yo'lda manyovr paytida turtki vagonlar qatoridan xuddi shunday uzatiladi.",
        "formulas": [
          {
            "latex": "n m v = n' m v'",
            "label": "Impuls saqlanishi"
          },
          {
            "latex": "\\frac{n m v^2}{2} = \\frac{n' m v'^2}{2}",
            "label": "Kinetik energiya saqlanishi"
          },
          {
            "latex": "v = \\sqrt{2 g l (1 - \\cos\\alpha)}",
            "label": "Urilish tezligi"
          },
          {
            "latex": "n' = n",
            "label": "Ikkala shartning yechimi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "v = \\sqrt{2 g l (1 - \\cos\\alpha)}",
          "paramA": {
            "key": "alpha",
            "label": "Og'dirish burchagi α",
            "unit": "°",
            "min": 5,
            "max": 60,
            "step": 1,
            "value": 35
          },
          "paramB": {
            "key": "n",
            "label": "Ko'tarilgan sharlar soni n",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "4.10",
        "slug": "ballistik-mayatnik",
        "order": 10,
        "titleUz": "Ballistik mayatnik",
        "titleEn": "Ballistic pendulum",
        "difficulty": "ORTA",
        "summary": "O'q tezligini mayatnik ko'tarilgan balandlikdan topish usuli.",
        "keywords": [
          "ballistik mayatnik",
          "noelastik zarba",
          "o'q tezligi",
          "impuls saqlanishi",
          "ballistic pendulum"
        ],
        "theory": "Ballistik mayatnik — o'q tezligini soat va chizg'ichsiz deyarli bir zarbada o'lchash usuli. O'q ipga osilgan og'ir yog'och bo'lakka kirib qoladi va ular birga ko'tariladi. Ko'tarilish balandligidan o'q tezligi topiladi.\n\nMasalaning nozik joyi — har bosqichda boshqa qonun ishlashi. **Zarba paytida** impuls saqlanadi, mexanik energiya esa saqlanmaydi: uning 99 foizidan ko'pi yog'ochni teshish va qizdirishga ketadi. **Zarbadan keyin** aksincha, o'q kirgan bo'lak ko'tarilayotganda mexanik energiya saqlanadi.\n\nAgar energiya saqlanish qonunini butun jarayonga qo'llasangiz, tezlik o'nlab marta noto'g'ri chiqadi. Bu fizikada eng ko'p uchraydigan xatolardan biri.\n\n### Hayotiy misol\nIngliz muhandisi Benjamin Robins 1742-yilda shu usul bilan miltiq o'qi tezligini birinchi marta aniq o'lchagan. Bugun elektron datchiklar bor, lekin tajriba universitet laboratoriyalarida hali ham bajariladi.",
        "formulas": [
          {
            "latex": "m v = (m + M) V",
            "label": "Zarba: impuls saqlanadi"
          },
          {
            "latex": "\\frac{(m+M)V^2}{2} = (m+M) g h",
            "label": "Ko'tarilish: energiya saqlanadi"
          },
          {
            "latex": "v = \\frac{m + M}{m} \\sqrt{2 g h}",
            "label": "O'q tezligi"
          },
          {
            "latex": "\\frac{Q}{E_k} = \\frac{M}{m + M}",
            "label": "Issiqlikka aylangan ulush"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#8B5CF6",
          "formula": "v = \\frac{m + M}{m} \\sqrt{2 g h}",
          "paramA": {
            "key": "v",
            "label": "O'q tezligi v",
            "unit": "m/s",
            "min": 50,
            "max": 800,
            "step": 10,
            "value": 400
          },
          "paramB": {
            "key": "m",
            "label": "O'q massasi m",
            "unit": "g",
            "min": 1,
            "max": 20,
            "step": 0.5,
            "value": 9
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
      },
      {
        "code": "5.8",
        "slug": "qiyalikdan-dumalash",
        "order": 8,
        "titleUz": "Qiyalikdan dumalash",
        "titleEn": "Rolling down an incline",
        "difficulty": "ORTA",
        "summary": "Dumalovchi jism sirpanuvchidan sekinroq tushadi: energiyaning bir qismi aylanishga ketadi.",
        "keywords": [
          "dumalash",
          "inersiya momenti",
          "aylanish energiyasi",
          "qiyalik",
          "rolling"
        ],
        "theory": "Jism qiyalikdan sirpanmasdan dumalaganda uning potensial energiyasi ikki xil harakatga taqsimlanadi: ilgarilanma va aylanma. Aylanishga ketgan ulush qancha katta bo'lsa, jism shuncha sekin tushadi.\n\nUlush massaga ham, radiusga ham bog'liq emas, faqat **shaklga** bog'liq. Uni shakl koeffitsiyenti ifodalaydi: shar uchun 0,4, disk uchun 0,5, halqa uchun 1. Shuning uchun poygada shar diskni, disk esa halqani doim ortda qoldiradi. Ishqalanishsiz sirpanuvchi jism hammasidan tez.\n\nDumalashni ishqalanish kuchi ta'minlaydi, ammo sirpanish bo'lmagani uchun u energiyani issiqlikka aylantirmaydi. Qiyalik juda tik bo'lib, ishqalanish yetmasa, jism dumalash o'rniga qisman sirpana boshlaydi.\n\n### Hayotiy misol\nBir xil ikki bankadan biriga suyuq sho'rva, ikkinchisiga quyuq pyure solib qiyalikdan dumalating. Suyuqlik banka bilan birga aylanmaydi, shuning uchun sho'rvali banka oldinroq yetib keladi.",
        "formulas": [
          {
            "latex": "a = \\frac{g \\sin\\theta}{1 + \\beta}",
            "label": "Dumalashdagi tezlanish"
          },
          {
            "latex": "I = \\beta m r^2",
            "label": "Inersiya momenti"
          },
          {
            "latex": "m g h = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}",
            "label": "Energiya saqlanishi"
          },
          {
            "latex": "\\mu \\ge \\frac{\\beta}{1 + \\beta} \\tan\\theta",
            "label": "Sirpanmaslik sharti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#06B6D4",
          "formula": "a = \\frac{g \\sin\\theta}{1 + \\beta}",
          "paramA": {
            "key": "theta",
            "label": "Qiyalik burchagi θ",
            "unit": "°",
            "min": 2,
            "max": 45,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "beta",
            "label": "Shakl koeffitsiyenti β",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "5.9",
        "slug": "maksvell-mayatnigi",
        "order": 9,
        "titleUz": "Maksvell mayatnigi",
        "titleEn": "Maxwell's wheel",
        "difficulty": "QIYIN",
        "summary": "Ipga o'ralgan disk juda sekin tushib, yana ko'tariladi: energiya aylanishga o'tadi.",
        "keywords": [
          "Maksvell mayatnigi",
          "yo-yo",
          "aylanma energiya",
          "ip tarangligi",
          "Maxwell wheel"
        ],
        "theory": "Maksvell mayatnigi — ingichka o'qqa kiydirilgan og'ir disk. O'qqa ip o'raladi va disk qo'yib yuboriladi: u ipdan yozilib tushadi, pastga yetgach esa inersiya bilan ipni qayta o'rab, yuqoriga ko'tariladi.\n\nDisk erkin tushgan jismga qaraganda o'nlab marta sekin harakatlanadi. Sababi shuki, o'q ingichka bo'lgani uchun kichik ilgarilanma tezlikka juda katta burchak tezlik mos keladi va potensial energiyaning deyarli hammasi **aylanma harakatga** o'tadi.\n\nTezlanish disk radiusining o'q radiusiga nisbatiga bog'liq. Nisbat qancha katta bo'lsa, tushish shuncha sekin. Ip tarangligi og'irlik kuchidan ozgina kichik va tushishda ham, ko'tarilishda ham bir xil: ikkala holda tezlanish pastga yo'nalgan.\n\n### Hayotiy misol\nYo-yo o'yinchog'i aynan Maksvell mayatnigidir. O'yinchi har safar ipni ozgina tortib, havo qarshiligi va ishqalanishga ketgan energiyani qaytaradi, shuning uchun u to'xtamaydi.",
        "formulas": [
          {
            "latex": "a = \\frac{g}{1 + \\frac{I}{m r^2}}",
            "label": "Tushish tezlanishi"
          },
          {
            "latex": "I = \\frac{m R^2}{2}",
            "label": "Disk inersiya momenti"
          },
          {
            "latex": "T = m (g - a)",
            "label": "Ip tarangligi"
          },
          {
            "latex": "m g h = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}",
            "label": "Energiya saqlanishi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#06B6D4",
          "formula": "a = \\frac{g}{1 + \\frac{I}{m r^2}}",
          "paramA": {
            "key": "r",
            "label": "O'q radiusi r",
            "unit": "mm",
            "min": 2,
            "max": 20,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "R",
            "label": "Disk radiusi R",
            "unit": "cm",
            "min": 3,
            "max": 15,
            "step": 0.5,
            "value": 6
          }
        }
      },
      {
        "code": "5.10",
        "slug": "oberbek-mayatnigi",
        "order": 10,
        "titleUz": "Oberbek mayatnigi",
        "titleEn": "Oberbeck Pendulum",
        "difficulty": "ORTA",
        "summary": "Yukchalar o'qdan uzoqlashsa, krestovina og'irlashmasa ham sekinroq aylanadi: aylanma harakatning asosiy qonuni tajribada.",
        "keywords": [
          "Oberbek mayatnigi",
          "inersiya momenti",
          "kuch momenti",
          "krestovina",
          "burchak tezlanish",
          "Oberbeck pendulum"
        ],
        "theory": "Oberbek mayatnigi aylanma harakat qonunlarini tekshiradigan asbob. Gorizontal o'qqa shkiv va xochsimon to'rt sterjen (krestovina) mahkamlangan, sterjenlarda esa to'rtta bir xil yukcha suriladi. Shkivga o'ralgan ip uchiga yuk osiladi: u pastga tushib, krestovinani aylantiradi.\n\nAylanma harakatda massaning o'rnini **inersiya momenti** egallaydi. Yukchalar o'qdan uzoqlashsa, ularning massasi o'zgarmasa ham inersiya momenti masofa kvadratiga mutanosib ortadi va krestovina sekinroq tezlashadi. Kuchning o'rnini **kuch momenti** egallaydi: shkiv radiusi katta bo'lsa, o'sha yukning o'zi kuchliroq buradi.\n\nYuk tezlanish bilan tushgani uchun ipning tarangligi uning og'irligidan biroz kichik. Tajribada tushish balandligi h va vaqti t o'lchanadi, tezlanish a = 2h/t² dan topiladi, so'ng burchak tezlanish ε = a/r va inersiya momenti hisoblanadi.\n\n### Hayotiy misol\nFigurali uchuvchi qo'llarini yig'sa tez, yoysa sekin aylanadi: massa o'qqa yaqinlashganda inersiya momenti kamayadi. Muhandislar maxovik, avtomobil g'ildiragi va dron parragining inersiya momentini ham shu usulga o'xshab, tushayotgan yuk yordamida o'lchaydi.",
        "formulas": [
          {
            "latex": "M = I \\varepsilon",
            "label": "Aylanma harakatning asosiy tenglamasi"
          },
          {
            "latex": "I = I_0 + 4 m_0 R^2",
            "label": "Krestovinaning inersiya momenti"
          },
          {
            "latex": "T = m (g - a)",
            "label": "Ip tarangligi"
          },
          {
            "latex": "a = \\frac{2 h}{t^2}",
            "label": "Tushish vaqtidan topilgan tezlanish"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#06B6D4",
          "formula": "I = I_0 + 4 m_0 R^2",
          "paramA": {
            "key": "m",
            "label": "Yuk massasi m",
            "unit": "kg",
            "min": 0.1,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "R",
            "label": "Yukchalarning o'qdan masofasi R",
            "unit": "cm",
            "min": 5,
            "max": 25,
            "step": 0.5,
            "value": 16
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
      },
      {
        "code": "6.12",
        "slug": "boglangan-mayatniklar",
        "order": 12,
        "titleUz": "Bog'langan mayatniklar",
        "titleEn": "Coupled pendulums",
        "difficulty": "QIYIN",
        "summary": "Prujina bilan bog'langan ikki mayatnik energiyani navbatma-navbat bir-biriga uzatadi.",
        "keywords": [
          "bog'langan tebranish",
          "energiya uzatilishi",
          "normal modalar",
          "bienie",
          "coupled oscillators"
        ],
        "theory": "Ikki bir xil mayatnik kuchsiz prujina bilan bog'langan. Birini og'dirib qo'yib yuborsangiz, u asta-sekin to'xtaydi, ikkinchisi esa tebranib ketadi. Keyin hammasi teskari takrorlanadi: energiya u tomondan bu tomonga ko'chib yuradi.\n\nSistemaning ikkita alohida, «sof» tebranish turi bor — ular **normal modalar** deyiladi. Birinchisida mayatniklar birga tebranadi, prujina cho'zilmaydi va chastota yakka mayatniknikiga teng. Ikkinchisida ular qarama-qarshi tebranadi, prujina yordam beradi va chastota yuqoriroq bo'ladi.\n\nBitta mayatnikni og'dirish ikkala modani teng qo'zg'atadi. Chastotalari ozgina farq qilgani uchun ularning yig'indisi navbatma-navbat kuchayib va susayib turadi. Prujina qattiqroq bo'lsa, energiya tezroq ko'chadi.\n\n### Hayotiy misol\nMolekuladagi atomlar ham prujina bilan bog'langandek tebranadi va energiyani bir-biriga uzatadi. Bitta ipga osilgan ikki arg'imchoqdan birini uchirsangiz, birozdan keyin ikkinchisi ham tebrana boshlaydi.",
        "formulas": [
          {
            "latex": "\\omega_1 = \\sqrt{\\frac{g}{l}}",
            "label": "Birga tebranish (sinfaz moda)"
          },
          {
            "latex": "\\omega_2 = \\sqrt{\\frac{g}{l} + \\frac{2k}{m}}",
            "label": "Qarama-qarshi tebranish"
          },
          {
            "latex": "x_1 = A \\cos\\frac{\\omega_2 - \\omega_1}{2}t \\cdot \\cos\\frac{\\omega_1 + \\omega_2}{2}t",
            "label": "Birinchi mayatnik"
          },
          {
            "latex": "\\tau = \\frac{\\pi}{\\omega_2 - \\omega_1}",
            "label": "Energiya to'liq ko'chadigan vaqt"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\omega_1 = \\sqrt{\\frac{g}{l}}",
          "paramA": {
            "key": "l",
            "label": "Mayatnik uzunligi l",
            "unit": "m",
            "min": 0.3,
            "max": 3,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "k",
            "label": "Prujina bikrligi k",
            "unit": "N/m",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "6.13",
        "slug": "qosh-mayatnik-va-xaos",
        "order": 13,
        "titleUz": "Qo'sh mayatnik va xaos",
        "titleEn": "Double pendulum and chaos",
        "difficulty": "QIYIN",
        "summary": "Boshlang'ich burchakdagi 0,1° farq bir necha sekundda butunlay boshqa harakatga olib keladi.",
        "keywords": [
          "xaos",
          "qo'sh mayatnik",
          "boshlang'ich shart",
          "kapalak effekti",
          "double pendulum"
        ],
        "theory": "Qo'sh mayatnik — bir mayatnik uchiga osilgan ikkinchi mayatnik. Tuzilishi juda sodda, harakat qonunlari ham aniq, lekin katta burchaklarda uning harakatini uzoq muddatga oldindan aytib bo'lmaydi.\n\nSahnada ikkita qo'sh mayatnik deyarli bir xil holatdan boshlaydi: farq bor-yo'g'i 0,1°. Dastlab ular birga harakatlanadi, keyin yo'llari keskin ajraladi. Bunday hodisa **deterministik xaos** deyiladi: tasodif yo'q, ammo kichik xato vaqt o'tishi bilan eksponensial o'sadi.\n\nKichik burchaklarda xaos yo'qoladi va harakat ikki oddiy tebranishning yig'indisiga aylanadi. Demak, xaos energiya yetarlicha katta bo'lgandagina paydo bo'ladi.\n\nHarakat qanchalik chalkash ko'rinmasin, ishqalanish bo'lmasa, to'liq mexanik energiya saqlanadi.\n\n### Hayotiy misol\nOb-havo ham xaotik sistema. Shuning uchun uch kunlik prognoz ishonchli, bir oylik aniq prognoz esa superkompyuterda ham imkonsiz: o'lchashdagi mayda xatolar juda tez kattalashadi.",
        "formulas": [
          {
            "latex": "\\delta(t) \\approx \\delta_0 e^{\\lambda t}",
            "label": "Farqning o'sishi (Lyapunov)"
          },
          {
            "latex": "E = E_k + E_p",
            "label": "Saqlanadigan to'liq energiya"
          },
          {
            "latex": "E_p = m g l (3 - 2\\cos\\theta_1 - \\cos\\theta_2)",
            "label": "Potensial energiya (teng massa va uzunlik)"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#10B981",
          "formula": "E_p = m g l (3 - 2\\cos\\theta_1 - \\cos\\theta_2)",
          "paramA": {
            "key": "th1",
            "label": "Birinchi burchak θ1",
            "unit": "°",
            "min": 5,
            "max": 175,
            "step": 1,
            "value": 120
          },
          "paramB": {
            "key": "th2",
            "label": "Ikkinchi burchak θ2",
            "unit": "°",
            "min": -175,
            "max": 175,
            "step": 1,
            "value": 150
          }
        }
      },
      {
        "code": "6.14",
        "slug": "lissaju-shakllari",
        "order": 14,
        "titleUz": "Lissaju shakllari",
        "titleEn": "Lissajous figures",
        "difficulty": "ORTA",
        "summary": "Ikki o'zaro perpendikulyar tebranish qo'shilganda chiziladigan yopiq egri chiziqlar.",
        "keywords": [
          "Lissaju",
          "tebranishlarni qo'shish",
          "ossillograf",
          "faza",
          "Lissajous"
        ],
        "theory": "Nuqta bir vaqtda gorizontal va vertikal garmonik tebranishda qatnashsa, uning izi Lissaju shakli deb ataladigan egri chiziqni chizadi. Shakl ikki narsaga bog'liq: chastotalar nisbati va fazalar farqiga.\n\nChastotalar teng bo'lsa, faza farqiga qarab to'g'ri chiziq, ellips yoki aylana hosil bo'ladi. Nisbat 1:2 bo'lsa, sakkiz raqamiga o'xshash shakl, 2:3 yoki 3:4 da esa murakkab to'r chiqadi.\n\nNisbat butun sonlar nisbati bo'lsa, egri chiziq **yopiladi** va qayta-qayta takrorlanadi. Shaklning gorizontal va vertikal chetlarga tegish nuqtalarini sanab, chastotalar nisbatini darhol aniqlash mumkin.\n\nFaza farqi asta o'zgarsa, shakl fazoda aylanayotgandek ko'rinadi, garchi u tekislikda yotsa ham.\n\n### Hayotiy misol\nOssillografda noma'lum chastotani ma'lum generator bilan taqqoslash uchun Lissaju shaklidan foydalaniladi: shakl qotib turgan paytda chastotalar nisbati aniq butun sonlardan iborat bo'ladi. Lazerli shoularda ham shu shakllar chiziladi.",
        "formulas": [
          {
            "latex": "x = A \\sin(2\\pi a t + \\delta)",
            "label": "Gorizontal tebranish"
          },
          {
            "latex": "y = A \\sin(2\\pi b t)",
            "label": "Vertikal tebranish"
          },
          {
            "latex": "\\frac{\\nu_x}{\\nu_y} = \\frac{a}{b}",
            "label": "Chastotalar nisbati"
          },
          {
            "latex": "x^2 + y^2 = A^2",
            "label": "Teng chastota, faza farqi 90° — aylana"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\frac{\\nu_x}{\\nu_y} = \\frac{a}{b}",
          "paramA": {
            "key": "a",
            "label": "Gorizontal chastota a",
            "unit": "Hz",
            "min": 1,
            "max": 6,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "b",
            "label": "Vertikal chastota b",
            "unit": "Hz",
            "min": 1,
            "max": 6,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "6.15",
        "slug": "tovush-tepkisi",
        "order": 15,
        "titleUz": "Tovush tepkisi (aks sado)",
        "titleEn": "Echo",
        "difficulty": "OSON",
        "summary": "To'siqdan qaytgan tovush: masofani qaytish vaqtidan topish.",
        "keywords": [
          "aks sado",
          "exo",
          "tovush tezligi",
          "exolot",
          "echo"
        ],
        "theory": "Tovush to'lqini qoya yoki devorga urilib qaytadi va biz uni aks sado sifatida eshitamiz. Tovush to'siqqa borib kelgani uchun u ikki baravar masofani bosadi.\n\nQuloq ikki tovushni ular orasida kamida 0,1 sekund o'tgandagina alohida eshitadi. Shuning uchun aks sado to'siq taxminan 17 metrdan uzoq bo'lganda seziladi. Yaqin devordan qaytgan tovush asosiy tovushga qo'shilib, uni faqat cho'zadi: bu hodisa **reverberatsiya** deyiladi.\n\nHavodagi tovush tezligi temperaturaga bog'liq: 0 °C da 331 m/s, 20 °C da 343 m/s. Issiq havoda molekulalar tezroq harakatlanadi va siqilish to'lqini ham tezroq tarqaladi.\n\n### Hayotiy misol\nKo'rshapalak ultratovush chiqarib, qaytgan sadodan hasharotning o'rnini topadi. Kema exoloti dengiz chuqurligini, ultratovush apparati esa ichki organlarning joylashuvini xuddi shu usulda aniqlaydi.",
        "formulas": [
          {
            "latex": "t = \\frac{2d}{c}",
            "label": "Sadoning qaytish vaqti"
          },
          {
            "latex": "d = \\frac{c t}{2}",
            "label": "To'siqqacha masofa"
          },
          {
            "latex": "c = 331{,}3 \\sqrt{1 + \\frac{T}{273{,}15}}",
            "label": "Havoda tovush tezligi (T — °C da)"
          },
          {
            "latex": "d_{min} = \\frac{c \\cdot 0{,}1\\ \\text{s}}{2} \\approx 17\\ \\text{m}",
            "label": "Alohida eshitish chegarasi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "t = \\frac{2d}{c}",
          "paramA": {
            "key": "d",
            "label": "To'siqqacha masofa d",
            "unit": "m",
            "min": 5,
            "max": 500,
            "step": 5,
            "value": 170
          },
          "paramB": {
            "key": "T",
            "label": "Havo temperaturasi",
            "unit": "°C",
            "min": -30,
            "max": 50,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "6.16",
        "slug": "tovush-balandligi-va-tembri",
        "order": 16,
        "titleUz": "Tovush balandligi va tembri",
        "titleEn": "Pitch and timbre",
        "difficulty": "ORTA",
        "summary": "Chastota tovush balandligini, obertonlar tarkibi esa tembrni belgilaydi.",
        "keywords": [
          "tovush balandligi",
          "tembr",
          "oberton",
          "garmonika",
          "timbre"
        ],
        "theory": "Musiqiy tovushning uchta asosiy belgisi bor. **Balandligi** asosiy chastotaga bog'liq: chastota katta bo'lsa, tovush ingichka. **Qattiqligi** tebranish amplitudasi bilan belgilanadi. **Tembri** esa ovozning «rangi» — skripka va nayni bir xil notada ham ajratib turadigan xususiyat.\n\nHaqiqiy tor yoki havo ustuni faqat bitta chastotada tebranmaydi. Asosiy ton bilan birga undan 2, 3, 4 va hokazo marta katta chastotali **obertonlar** ham hosil bo'ladi. Ularning nisbiy kuchi har bir asbobda har xil.\n\nObertonlar qo'shilganda to'lqin shakli o'zgaradi, ammo davri o'zgarmaydi. Shuning uchun quloq bir xil balandlikni, lekin boshqa tembrni eshitadi. Obertonsiz toza sinus tovush kamertondagidek «quruq» eshitiladi.\n\n### Hayotiy misol\nOrkestr sozlanishda «lya» notasi — 440 Hz dan foydalanadi. Hamma asbob bir xil balandlikda chalsa ham, ularni ko'zni yumib farqlash mumkin. Sintezator esa obertonlarni qo'shib, istalgan asbob ovozini yasaydi.",
        "formulas": [
          {
            "latex": "T = \\frac{1}{\\nu}",
            "label": "Tebranish davri"
          },
          {
            "latex": "\\lambda = \\frac{c}{\\nu}",
            "label": "To'lqin uzunligi"
          },
          {
            "latex": "\\nu_n = n \\nu_1",
            "label": "Obertonlar chastotasi"
          },
          {
            "latex": "y = \\sum A_n \\sin(2\\pi n \\nu_1 t)",
            "label": "Murakkab tovush"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "y = \\sum A_n \\sin(2\\pi n \\nu_1 t)",
          "paramA": {
            "key": "f",
            "label": "Asosiy chastota ν",
            "unit": "Hz",
            "min": 100,
            "max": 2000,
            "step": 10,
            "value": 440
          },
          "paramB": {
            "key": "a2",
            "label": "Ikkinchi garmonika ulushi",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "6.17",
        "slug": "dopler-effekti",
        "order": 17,
        "titleUz": "Dopler effekti",
        "titleEn": "Doppler effect",
        "difficulty": "ORTA",
        "summary": "Manba yaqinlashganda tovush ingichkalashadi, uzoqlashganda yo'g'onlashadi.",
        "keywords": [
          "Dopler",
          "chastota siljishi",
          "harakatlanuvchi manba",
          "tovush",
          "Doppler"
        ],
        "theory": "Tez yordam mashinasi yaqinlashayotganda sirenasi ingichkaroq, uzoqlashayotganda yo'g'onroq eshitiladi. Bu Dopler effekti: manba yoki kuzatuvchi harakatlanganda qabul qilinadigan chastota o'zgaradi.\n\nHarakatlanayotgan manba har bir keyingi to'lqin frontini oldinroq nuqtadan chiqaradi. Uning oldida frontlar **zichlashadi** — to'lqin uzunligi qisqaradi va chastota ortadi. Orqasida esa frontlar siyraklashadi va chastota kamayadi.\n\nTovushning havodagi tezligi manba harakatidan o'zgarmaydi, o'zgaradigan narsa faqat to'lqin uzunligi. Manba tezligi tovush tezligiga yaqinlashganda oldingi frontlar bir joyga to'planib qoladi va formula o'z kuchini yo'qotadi.\n\n### Hayotiy misol\nYo'l radari avtomobildan qaytgan to'lqin chastotasidan tezlikni aniqlaydi, shifokor esa ultratovushli Dopler bilan qon oqimini o'lchaydi. Astronomlar uzoq galaktikalar yorug'ligining qizilga siljishidan koinot kengayayotganini bilishgan.",
        "formulas": [
          {
            "latex": "\\nu = \\nu_0 \\frac{c}{c - v}",
            "label": "Manba yaqinlashganda"
          },
          {
            "latex": "\\nu = \\nu_0 \\frac{c}{c + v}",
            "label": "Manba uzoqlashganda"
          },
          {
            "latex": "\\lambda = \\frac{c - v}{\\nu_0}",
            "label": "Manba oldidagi to'lqin uzunligi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\nu = \\nu_0 \\frac{c}{c - v}",
          "paramA": {
            "key": "v",
            "label": "Manba tezligi v",
            "unit": "m/s",
            "min": 0,
            "max": 300,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "f0",
            "label": "Manba chastotasi ν0",
            "unit": "Hz",
            "min": 100,
            "max": 2000,
            "step": 10,
            "value": 440
          }
        }
      },
      {
        "code": "6.18",
        "slug": "zarba-tolqini",
        "order": 18,
        "titleUz": "Zarba to'lqini",
        "titleEn": "Shock wave",
        "difficulty": "QIYIN",
        "summary": "Tovushdan tez uchgan jism orqasida konus shaklidagi zarba to'lqini hosil bo'ladi.",
        "keywords": [
          "zarba to'lqini",
          "Max soni",
          "Max konusi",
          "tovushdan tez",
          "sonic boom"
        ],
        "theory": "Manba tovushdan tez harakatlansa, u o'zi chiqargan to'lqin frontlarini ortda qoldiradi. Barcha frontlarga urinma bo'lgan umumiy sirt — **Max konusi** hosil bo'ladi. Unda bosim, zichlik va temperatura keskin sakraydi: bu zarba to'lqini.\n\nJism tezligining tovush tezligiga nisbati **Max soni** deyiladi. Max soni 1 dan kichik bo'lsa konus yo'q, 1 dan katta bo'lsa konus paydo bo'ladi va tezlik ortgan sari torayadi.\n\nKonus samolyot bilan birga harakatlanadi. Shuning uchun gumburlash samolyot tovush to'sig'ini kesib o'tgan bitta paytda emas, balki konus yetib borgan har bir joyda eshitiladi. Samolyot ustingizdan o'tib ketgandan keyingina tovush keladi.\n\n### Hayotiy misol\nQamchi uchi tovushdan tez harakatlangani uchun qarsillaydi — bu kichik zarba to'lqini. Tez kema suvda qoldiradigan uchburchak iz ham shunga o'xshash tarzda hosil bo'ladi. Momaqaldiroq esa chaqmoq keskin qizdirgan havoning zarba to'lqinidir.",
        "formulas": [
          {
            "latex": "M = \\frac{v}{c}",
            "label": "Max soni"
          },
          {
            "latex": "\\sin\\alpha = \\frac{c}{v} = \\frac{1}{M}",
            "label": "Max konusining yarim burchagi"
          },
          {
            "latex": "c = 331{,}3 \\sqrt{1 + \\frac{T}{273{,}15}}",
            "label": "Havoda tovush tezligi (T — °C da)"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "\\sin\\alpha = \\frac{c}{v} = \\frac{1}{M}",
          "paramA": {
            "key": "v",
            "label": "Samolyot tezligi v",
            "unit": "m/s",
            "min": 100,
            "max": 1200,
            "step": 10,
            "value": 500
          },
          "paramB": {
            "key": "T",
            "label": "Havo temperaturasi",
            "unit": "°C",
            "min": -60,
            "max": 40,
            "step": 1,
            "value": -50
          }
        }
      },
      {
        "code": "6.19",
        "slug": "faza-va-siklik-chastota",
        "order": 19,
        "titleUz": "Faza va siklik chastota",
        "titleEn": "Phase and Angular Frequency",
        "difficulty": "ORTA",
        "summary": "Ikki shar aylanada yugurmoqda, soyalari esa yuqoriga-pastga tebranadi. Birini boshqasidan oldinga suring va faza nima ekanini ko'ring.",
        "keywords": [
          "faza",
          "boshlang'ich faza",
          "siklik chastota",
          "garmonik tebranish",
          "faza siljishi",
          "davr",
          "phase and angular frequency"
        ],
        "theory": "Aylana bo'ylab tekis harakatlanayotgan nuqtaning soyasi to'g'ri chiziqda **garmonik tebranadi**. Shuning uchun tebranishni aylana yordamida tasvirlash qulay: bir marta aylanish — bitta tebranish.\n\n**Siklik chastota** ω nuqta bir sekundda necha radianga burilishini ko'rsatadi. Bitta aylanish 2π radian, shuning uchun ω = 2πν. Chastota 1 Hz bo'lsa, ω = 6,28 rad/s.\n\nKosinus ichidagi ωt + φ₀ ifoda **faza** deyiladi: u tebranish hozir qaysi bosqichda ekanini aytadi. φ₀ — boshlang'ich faza, ya'ni t = 0 dagi holat. Ikki tebranish fazasi 180° ga farq qilsa, ular doim bir-biriga qarama-qarshi harakat qiladi, 360° ga farq qilsa, farqi umuman sezilmaydi.\n\n### Hayotiy misol\nShovqinni yo'qotuvchi quloqchin aynan shunga asoslangan: mikrofon tashqi shovqinni eshitadi, karnay esa fazasi 180° ga siljigan tovush chiqaradi va ikkalasi bir-birini so'ndiradi.",
        "formulas": [
          {
            "latex": "x = A \\cos(\\omega t + \\varphi_0)",
            "label": "Garmonik tebranish"
          },
          {
            "latex": "\\omega = 2 \\pi \\nu = \\frac{2 \\pi}{T}",
            "label": "Siklik chastota"
          },
          {
            "latex": "\\Delta t = \\frac{\\varphi_0}{\\omega}",
            "label": "Fazaga mos vaqt siljishi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "x = A \\cos(\\omega t + \\varphi_0)",
          "paramA": {
            "key": "f",
            "label": "Chastota ν",
            "unit": "Hz",
            "min": 0.1,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "a",
            "label": "Boshlang'ich faza φ₀",
            "unit": "°",
            "min": 0,
            "max": 360,
            "step": 5,
            "value": 60
          }
        }
      },
      {
        "code": "6.20",
        "slug": "tebranishda-energiya",
        "order": 20,
        "titleUz": "Tebranishda energiyaning aylanishi",
        "titleEn": "Energy in Oscillation",
        "difficulty": "OSON",
        "summary": "Shar chuqurda yugurmoqda: chetda butun energiya potensial, tubida esa kinetik. Yig'indisi doim bir xil balandlikda turadi.",
        "keywords": [
          "tebranish energiyasi",
          "potensial energiya",
          "kinetik energiya",
          "prujina",
          "amplituda",
          "energiya saqlanishi",
          "energy in oscillation"
        ],
        "theory": "Prujinani tortib qo'yib yuborsak, unda to'plangan energiya harakatga aylana boshlaydi. Muvozanat nuqtasida prujina cho'zilmagan, shuning uchun u yerda hamma energiya **kinetik** va tezlik eng katta. Chetki nuqtada yuk bir lahza to'xtaydi: hamma energiya **potensial**.\n\nYig'indi o'zgarmaydi va amplitudaning **kvadratiga** bog'liq: E = kA²/2. Amplituda 2 marta ortsa, energiya 4 marta ortadi.\n\nBitta tebranish davomida energiya ikki marta kinetikka va ikki marta potensialga aylanadi. Shuning uchun energiyalar siljishdan **ikki marta tez** tebranadi. Ular o'rtada emas, A/√2 ≈ 0,7A siljishda tenglashadi.\n\n### Hayotiy misol\nArg'imchoqni eslang: eng pastda shamol yuzingizga uradi, eng yuqorida bir zum to'xtaysiz. Har safar biroz turtib yuborish faqat ishqalanish yeb qo'ygan energiyani to'ldiradi.",
        "formulas": [
          {
            "latex": "E = \\frac{k A^2}{2}",
            "label": "To'la energiya"
          },
          {
            "latex": "\\frac{m v^2}{2} + \\frac{k x^2}{2} = const",
            "label": "Energiyaning saqlanishi"
          },
          {
            "latex": "v_0 = A \\sqrt{\\frac{k}{m}}",
            "label": "Eng katta tezlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#10B981",
          "formula": "E = \\frac{k A^2}{2}",
          "paramA": {
            "key": "k",
            "label": "Prujina bikrligi k",
            "unit": "N/m",
            "min": 10,
            "max": 200,
            "step": 5,
            "value": 50
          },
          "paramB": {
            "key": "A",
            "label": "Amplituda A",
            "unit": "cm",
            "min": 2,
            "max": 30,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "6.21",
        "slug": "tovush-qattiqligi",
        "order": 21,
        "titleUz": "Tovush intensivligi va qattiqligi",
        "titleEn": "Sound Intensity and Loudness",
        "difficulty": "OSON",
        "summary": "Odamni karnaydan uzoqlashtiring va detsibel shkalasini kuzating: shivirlashdan reaktiv samolyotgacha bir trillion marta farq bor.",
        "keywords": [
          "tovush qattiqligi",
          "detsibel",
          "intensivlik",
          "eshitish chegarasi",
          "og'riq chegarasi",
          "shovqin",
          "sound intensity and loudness"
        ],
        "theory": "**Intensivlik** — tovush to'lqini har sekundda 1 m² yuzadan olib o'tadigan energiya. Tovush sharsimon tarqaladi, shuning uchun masofa 2 marta ortsa, intensivlik 4 marta kamayadi.\n\nQuloq juda keng oraliqni sezadi: eng zaif tovush 10⁻¹² W/m², og'riqli tovush esa 1 W/m² atrofida. Bunday sonlar noqulay, shu sababli logarifmik **detsibel** shkalasi ishlatiladi. Intensivlik 10 marta ortsa, daraja 10 dB ga ko'tariladi, 100 marta ortsa — 20 dB ga.\n\nShuning uchun o'nta bir xil karnay bittasidan 10 marta emas, atigi 10 dB baland. Odamga esa bu taxminan 2 marta qattiqroqdek tuyuladi.\n\n### Hayotiy misol\n85 dB dan baland tovushni uzoq eshitish quloqqa zarar qiladi. Quloqchindagi musiqani yoningizdagi odam ham eshitayotgan bo'lsa, ovozni pasaytirish vaqti kelgan: yo'qolgan eshitish qobiliyati qaytmaydi.",
        "formulas": [
          {
            "latex": "I = \\frac{P}{4 \\pi r^2}",
            "label": "Tovush intensivligi"
          },
          {
            "latex": "L = 10 \\log_{10} \\frac{I}{I_0}",
            "label": "Tovush darajasi, dB"
          },
          {
            "latex": "I_0 = 10^{-12}",
            "label": "Eshitish chegarasi, W/m²"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "I = \\frac{P}{4 \\pi r^2}",
          "paramA": {
            "key": "x",
            "label": "Karnay quvvati 10^x W",
            "unit": "",
            "min": -6,
            "max": 2,
            "step": 0.1,
            "value": -3
          },
          "paramB": {
            "key": "r",
            "label": "Masofa r",
            "unit": "m",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 5
          }
        }
      },
      {
        "code": "6.22",
        "slug": "infratovush-va-ultratovush",
        "order": 22,
        "titleUz": "Infratovush va ultratovush",
        "titleEn": "Infrasound and Ultrasound",
        "difficulty": "ORTA",
        "summary": "Kema suvga tovush yuboradi va aks sadosini tutadi. Chastotani oshiring: to'lqin qisqarib, mayda baliqni ham ko'radi, lekin uzoqqa yetolmay qoladi.",
        "keywords": [
          "ultratovush",
          "infratovush",
          "exolokatsiya",
          "gidrolokator",
          "UTT",
          "delfin",
          "ko'rshapalak",
          "infrasound and ultrasound"
        ],
        "theory": "Odam 20 Hz dan 20 000 Hz gacha bo'lgan tovushni eshitadi. Undan pasti **infratovush**, yuqorisi **ultratovush**. Bular ham oddiy tovush to'lqini, faqat qulog'imiz ularni sezmaydi.\n\nUltratovushning to'lqini qisqa, shuning uchun u tor dasta bo'lib tarqaladi va **mayda narsalardan** ham qaytadi: to'lqin undan uzun bo'lsa, jismni «aylanib o'tadi». Lekin yutilish chastota kvadratiga proporsional: juda yuqori chastotali tovush suvda ham tez so'nadi. Infratovush esa minglab kilometrga yetib boradi.\n\nImpuls yuborib, aks sado vaqtini o'lchasak, masofani topamiz. Ko'rshapalak va delfin aynan shunday ov qiladi, bu **exolokatsiya**.\n\n### Hayotiy misol\nShifokor ultratovush yordamida bolani tug'ilmasdan oldin ko'radi. Fillar bir-biri bilan infratovushda bir necha kilometrdan «gaplashadi», zilzila va vulqonni ham infratovush oldindan sezdiradi.",
        "formulas": [
          {
            "latex": "d = \\frac{v t}{2}",
            "label": "Aks sado bo'yicha masofa"
          },
          {
            "latex": "\\lambda = \\frac{v}{\\nu}",
            "label": "To'lqin uzunligi"
          },
          {
            "latex": "20 \\le \\nu \\le 20000",
            "label": "Odam eshitadigan tovush, Hz"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "d = \\frac{v t}{2}",
          "paramA": {
            "key": "x",
            "label": "Chastota 10^x Hz",
            "unit": "",
            "min": 0,
            "max": 7,
            "step": 0.05,
            "value": 3
          },
          "paramB": {
            "key": "d",
            "label": "Baliqqacha chuqurlik d",
            "unit": "m",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "6.23",
        "slug": "tolqin-difraksiyasi",
        "order": 23,
        "titleUz": "To'lqin difraksiyasi",
        "titleEn": "Diffraction of Waves",
        "difficulty": "ORTA",
        "summary": "Suv to'lqinini tirqishdan o'tkazing. Tirqish keng bo'lsa, to'lqin to'g'ri ketadi, torayganda esa yelpig'ichdek har tomonga yoyiladi.",
        "keywords": [
          "difraksiya",
          "tirqish",
          "gyuygens prinsipi",
          "suv to'lqini",
          "to'lqin uzunligi",
          "to'siq",
          "diffraction of waves"
        ],
        "theory": "To'lqin to'siqqa duch kelganda uning chetidan **egilib o'tadi**. Bu hodisa **difraksiya**. Gyuygens prinsipiga ko'ra, tirqishga yetib kelgan to'lqinning har bir nuqtasi yangi kichik to'lqin manbai bo'ladi, ularning yig'indisi esa keyingi manzarani beradi.\n\nHammasini **b/λ nisbat** hal qiladi. Tirqish to'lqindan ancha keng bo'lsa, to'lqin deyarli to'g'ri ketadi va orqada «soya» qoladi. Tirqish to'lqin uzunligiga yaqinlashsa, dasta tobora kengroq yoyiladi. b ≤ λ bo'lganda tirqish oddiy nuqtaviy manbadek ishlaydi.\n\nDifraksiya har qanday to'lqinda bor: suvda, tovushda, yorug'likda va hatto elektronlarda.\n\n### Hayotiy misol\nKo'cha muyulishidagi odamni ko'rmaysiz, lekin ovozini eshitasiz: tovush to'lqini 1 m atrofida va binoni bemalol aylanib o'tadi, yorug'lik to'lqini esa millimetrning mingdan biridan ham qisqa. Portdagi to'lqinqaytargichlarning kirish joyi ham shu hisob bilan quriladi.",
        "formulas": [
          {
            "latex": "b \\sin \\alpha = \\lambda",
            "label": "Birinchi so'nish yo'nalishi"
          },
          {
            "latex": "v = \\lambda \\nu",
            "label": "To'lqin tezligi"
          },
          {
            "latex": "b \\le \\lambda",
            "label": "To'liq yoyilish sharti"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#10B981",
          "formula": "b \\sin \\alpha = \\lambda",
          "paramA": {
            "key": "L",
            "label": "To'lqin uzunligi λ",
            "unit": "cm",
            "min": 1,
            "max": 5,
            "step": 0.25,
            "value": 1.5
          },
          "paramB": {
            "key": "b",
            "label": "Tirqish kengligi b",
            "unit": "cm",
            "min": 1,
            "max": 15,
            "step": 0.5,
            "value": 9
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
        "titleEn": "Orbital velocity",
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
      },
      {
        "code": "7.11",
        "slug": "quyosh-sistemasi",
        "order": 11,
        "titleUz": "Quyosh sistemasi",
        "titleEn": "Solar System",
        "difficulty": "OSON",
        "summary": "Sakkiz sayyoraning harakati: Quyoshdan uzoqlashgan sari yil uzayadi, tezlik kamayadi.",
        "keywords": [
          "Quyosh sistemasi",
          "sayyoralar",
          "astronomik birlik",
          "orbita davri",
          "planets"
        ],
        "theory": "Quyosh sistemasida sakkizta sayyora bor: Merkuriy, Venera, Yer, Mars, Yupiter, Saturn, Uran va Neptun. Ularning hammasi Quyosh atrofida bir tomonga, deyarli bir tekislikda aylanadi.\n\nQuyosh butun sistema massasining 99,8 foizini tashkil qiladi, shuning uchun harakatni asosan uning tortishishi belgilaydi. Uzoqdagi sayyorani Quyosh kuchsizroq tortadi, u sekinroq harakatlanadi va yo'li ham uzunroq. Natijada davr masofadan tezroq o'sadi: Merkuriy yili 88 sutka, Neptunniki esa 165 yil.\n\nMasofalar **astronomik birlik**da o'lchanadi: 1 a.b. — Yerdan Quyoshgacha o'rtacha masofa, taxminan 150 million kilometr.\n\nIchki to'rt sayyora kichik va toshli, tashqi to'rttasi ulkan bo'lib, asosan gaz va muzdan iborat.\n\n### Hayotiy misol\nQuyosh nuri Yerga 8 minut 20 sekundda, Neptunga esa 4 soatdan ko'proq vaqtda yetib boradi. Voyajer-2 apparati Neptungacha 12 yil uchgan.",
        "formulas": [
          {
            "latex": "T^2 = a^3",
            "label": "Davr (yil) va masofa (a.b.)"
          },
          {
            "latex": "v = \\frac{2\\pi a}{T}",
            "label": "Orbita bo'ylab tezlik"
          },
          {
            "latex": "v \\approx \\frac{29{,}8}{\\sqrt{a}}\\ \\text{km/s}",
            "label": "Tezlik masofa orqali"
          },
          {
            "latex": "1\\ \\text{a.b.} = 1{,}496 \\cdot 10^{11}\\ \\text{m}",
            "label": "Astronomik birlik"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "T^2 = a^3",
          "paramA": {
            "key": "n",
            "label": "Sayyora tartib raqami n",
            "unit": "",
            "min": 1,
            "max": 8,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "years",
            "label": "Kuzatish muddati",
            "unit": "yil",
            "min": 0.5,
            "max": 165,
            "step": 0.5,
            "value": 3
          }
        }
      },
      {
        "code": "7.12",
        "slug": "quyosh-va-oy-tutilishi",
        "order": 12,
        "titleUz": "Quyosh va Oy tutilishi",
        "titleEn": "Solar and lunar eclipses",
        "difficulty": "ORTA",
        "summary": "Oy soyasi Yerga tushsa Quyosh tutiladi, Yer soyasi Oyga tushsa Oy tutiladi.",
        "keywords": [
          "tutilish",
          "soya",
          "yarim soya",
          "yangi oy",
          "to'lin oy",
          "eclipse"
        ],
        "theory": "Yer, Oy va Quyosh bir chiziqda joylashganda tutilish yuz beradi. **Quyosh tutilishi** faqat yangi oyda bo'ladi: Oy o'rtada turib, Yerga soya tashlaydi. **Oy tutilishi** faqat to'lin oyda bo'ladi: Oy Yer soyasiga kiradi.\n\nUnda nega tutilish har oy takrorlanmaydi? Chunki Oy orbitasi Yer orbitasi tekisligiga nisbatan 5° ga og'gan. Ko'pincha Oy soyaning ustidan yoki ostidan o'tib ketadi. Tutilish uchun Oy shu vaqtda ikki tekislik kesishgan joyga yaqin bo'lishi kerak.\n\nOy goh yaqinroq, goh uzoqroq bo'ladi. Yaqin bo'lsa, to'liq Quyosh tutilishi kuzatiladi. Uzoq bo'lsa, uning diski Quyoshni to'liq yopa olmaydi va atrofida yorqin halqa qoladi — **halqasimon tutilish**.\n\n### Hayotiy misol\nOy tutilishini Yerning tungi tomonidagi hamma ko'radi va bu ko'z uchun xavfsiz. To'liq Quyosh tutilishi esa eni 100–200 km li tor yo'lakda, bir necha minutgina ko'rinadi. Quyoshga maxsus filtrsiz qarash mumkin emas.",
        "formulas": [
          {
            "latex": "d = r \\sin\\beta",
            "label": "Oyning soya o'qidan uzoqligi"
          },
          {
            "latex": "R_s = R_Y - r \\frac{R_Q - R_Y}{D}",
            "label": "Oy masofasidagi Yer soyasining radiusi"
          },
          {
            "latex": "k = \\frac{1 - \\cos\\varphi}{2}",
            "label": "Oy diskining yoritilgan ulushi"
          },
          {
            "latex": "\\delta = 2 \\arctan\\frac{R_{Oy}}{r}",
            "label": "Oyning burchak diametri"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "d = r \\sin\\beta",
          "paramA": {
            "key": "beta",
            "label": "Oyning soya o'qidan og'ishi β",
            "unit": "°",
            "min": 0,
            "max": 5,
            "step": 0.05,
            "value": 0.2
          },
          "paramB": {
            "key": "r",
            "label": "Oygacha masofa r",
            "unit": "×10³ km",
            "min": 356,
            "max": 407,
            "step": 1,
            "value": 370
          }
        }
      },
      {
        "code": "7.13",
        "slug": "orbitalararo-uchish",
        "order": 13,
        "titleUz": "Orbitalararo uchish",
        "titleEn": "Hohmann transfer",
        "difficulty": "QIYIN",
        "summary": "Eng tejamli yo'l — ikki orbitaga urinma bo'lgan yarim ellips.",
        "keywords": [
          "Goman trayektoriyasi",
          "kosmik apparat",
          "tezlik orttirmasi",
          "Marsga parvoz",
          "Hohmann transfer"
        ],
        "theory": "Bir orbitadan boshqasiga o'tish uchun apparat nishonga qarab to'g'ri uchmaydi. Eng kam yoqilg'i talab qiladigan yo'l — ikkala doiraviy orbitaga urinib o'tuvchi **yarim ellips**. Uni 1925-yilda Valter Goman hisoblagan.\n\nParvozda dvigatel faqat ikki marta ishlaydi. Birinchi turtki apparatni ellipsga o'tkazadi, ikkinchisi esa manzilda uning tezligini yangi orbita tezligiga tenglashtiradi. Oradagi bir necha oyda dvigatel o'chiq bo'ladi va apparat Quyosh tortishishi ta'sirida o'zi uchadi.\n\nNishon sayyora ham harakatlanadi, shuning uchun u kelishuv nuqtasiga apparat bilan bir vaqtda yetib borishi kerak. Mos joylashuv ma'lum davrda bir marta takrorlanadi: Mars uchun **uchirish oynasi** taxminan har 26 oyda ochiladi.\n\n### Hayotiy misol\nMarsga ketgan apparatlar odatda 7–9 oy yo'lda bo'ladi. Goman yo'li uchun hisob taxminan 259 sutka beradi. Yer atrofida yo'ldoshni past orbitadan geostatsionar orbitaga ham shu usulda ko'tarishadi.",
        "formulas": [
          {
            "latex": "a = \\frac{r_1 + r_2}{2}",
            "label": "O'tish ellipsining katta yarim o'qi"
          },
          {
            "latex": "t = \\pi \\sqrt{\\frac{a^3}{G M}}",
            "label": "Uchish vaqti"
          },
          {
            "latex": "\\Delta v_1 = \\sqrt{\\frac{GM}{r_1}} \\left( \\sqrt{\\frac{2 r_2}{r_1 + r_2}} - 1 \\right)",
            "label": "Birinchi turtki"
          },
          {
            "latex": "\\Delta v_2 = \\sqrt{\\frac{GM}{r_2}} \\left( 1 - \\sqrt{\\frac{2 r_1}{r_1 + r_2}} \\right)",
            "label": "Ikkinchi turtki"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "t = \\pi \\sqrt{\\frac{a^3}{G M}}",
          "paramA": {
            "key": "r2",
            "label": "Manzil orbitasi r2",
            "unit": "a.b.",
            "min": 0.3,
            "max": 6,
            "step": 0.01,
            "value": 1.52
          },
          "paramB": {
            "key": "r1",
            "label": "Boshlang'ich orbita r1",
            "unit": "a.b.",
            "min": 0.3,
            "max": 2,
            "step": 0.01,
            "value": 1
          }
        }
      },
      {
        "code": "7.14",
        "slug": "uch-jism-masalasi",
        "order": 14,
        "titleUz": "Uch jism masalasi",
        "titleEn": "Three-body problem",
        "difficulty": "QIYIN",
        "summary": "Uch jism bir-birini tortadi: umumiy formula yo'q, kichik o'zgarish hammasini buzadi.",
        "keywords": [
          "uch jism masalasi",
          "xaos",
          "sonli yechim",
          "sakkizlik orbita",
          "three-body"
        ],
        "theory": "Ikki jismning gravitatsion harakatini Nyuton to'liq yechgan: ular konus kesimlari bo'ylab harakatlanadi. Uchinchi jism qo'shilsa, vaziyat tubdan o'zgaradi. Anri Puankare XIX asr oxirida bunday sistema umuman olganda **xaotik** bo'lishini ko'rsatgan.\n\nIstalgan paytdagi holatni beradigan sodda formula yo'q. Kompyuter harakatni juda kichik qadamlar bilan hisoblaydi: kuchlarni topadi, tezlikni yangilaydi, jismlarni suradi va yana takrorlaydi.\n\nShunga qaramay, maxsus tartibli yechimlar bor. Sahnada boshlang'ich holatda uchta teng massa bitta **sakkizlik** bo'ylab ketma-ket yuradi. Bu chiroyli orbita 1993-yilda topilgan. Massani yoki tezlikni ozgina o'zgartirsangiz, raqs buziladi va jismlardan biri uchib ketishi ham mumkin.\n\n### Hayotiy misol\nQuyosh, Yer va Oy ham uch jismli sistema, lekin Quyosh juda og'ir bo'lgani uchun u barqaror. Jeyms Uebb teleskopi Quyosh va Yer tortishishi muvozanatlashadigan L2 nuqtasi atrofida uchadi.",
        "formulas": [
          {
            "latex": "m_i \\vec{a}_i = \\sum G \\frac{m_i m_j}{r_{ij}^3} \\vec{r}_{ij}",
            "label": "Har bir jismga ta'sir qiluvchi kuch"
          },
          {
            "latex": "E = \\sum \\frac{m_i v_i^2}{2} - \\sum \\frac{G m_i m_j}{r_{ij}}",
            "label": "Saqlanadigan to'liq energiya"
          },
          {
            "latex": "\\sum m_i \\vec{v}_i = \\text{const}",
            "label": "Impuls saqlanishi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#6366F1",
          "formula": "E = \\sum \\frac{m_i v_i^2}{2} - \\sum \\frac{G m_i m_j}{r_{ij}}",
          "paramA": {
            "key": "m3",
            "label": "Uchinchi jism massasi m3",
            "unit": "m",
            "min": 0.5,
            "max": 2,
            "step": 0.01,
            "value": 1
          },
          "paramB": {
            "key": "s",
            "label": "Boshlang'ich tezlik koeffitsiyenti",
            "unit": "×",
            "min": 0.8,
            "max": 1.2,
            "step": 0.01,
            "value": 1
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
      },
      {
        "code": "8.11",
        "slug": "deformatsiya-turlari",
        "order": 11,
        "titleUz": "Deformatsiya turlari",
        "titleEn": "Types of Deformation",
        "difficulty": "OSON",
        "summary": "Bitta brusni cho'zing, siqing, siljiting, eging va burang: bir xil kuch uni besh xil o'zgartiradi.",
        "keywords": [
          "deformatsiya",
          "cho'zilish",
          "siqilish",
          "siljish",
          "egilish",
          "buralish",
          "types of deformation"
        ],
        "theory": "**Deformatsiya** — kuch ta'sirida jism shakli yoki o'lchamining o'zgarishi. Kuch olingach jism avvalgi holiga qaytsa, deformatsiya **elastik**, qaytmasa **plastik** deyiladi.\n\nBeshta asosiy turi bor: cho'zilish, siqilish, siljish, egilish va buralish. Aslida asosiysi ikkitasi: egilgan brusning bir tomoni cho'ziladi, ikkinchi tomoni siqiladi, buralganda esa qatlamlar bir-biriga nisbatan **siljiydi**.\n\nBir xil kuch turlicha natija beradi. Sahnadagi brusning uchi cho'zilganda millimetrning kichik bir qismiga, egilganda esa santimetrlab siljiydi. Egishga chidamlilik kesim shakliga bog'liq: material o'rtadan qancha uzoqda bo'lsa, brus shuncha bikr.\n\n### Hayotiy misol\nKo'prik arqonlari cho'zilishga, ustunlar siqilishga, mashina vali buralishga, bolt siljishga, tokcha esa egilishga ishlaydi. Shuning uchun temir yo'l relsi va qurilish balkalarining kesimi qo'shtavr shaklida quyiladi.",
        "formulas": [
          {
            "latex": "\\varepsilon = \\frac{\\Delta l}{l}",
            "label": "Nisbiy deformatsiya"
          },
          {
            "latex": "\\sigma = \\frac{F}{S}",
            "label": "Cho'zilish va siqilishdagi kuchlanish"
          },
          {
            "latex": "x = \\frac{F l^3}{3 E I}",
            "label": "Egilgan brus uchining siljishi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "\\varepsilon = \\frac{\\Delta l}{l}",
          "paramA": {
            "key": "F",
            "label": "Kuch F",
            "unit": "N",
            "min": 0,
            "max": 500,
            "step": 5,
            "value": 200
          },
          "paramB": {
            "key": "n",
            "label": "Tur: 1 — cho'zilish, 2 — siqilish, 3 — siljish, 4 — egilish, 5 — buralish",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 4
          }
        }
      },
      {
        "code": "8.12",
        "slug": "mexanik-kuchlanish",
        "order": 12,
        "titleUz": "Mexanik kuchlanish",
        "titleEn": "Mechanical Stress",
        "difficulty": "ORTA",
        "summary": "Ingichka sim ham, yo'g'on arqon ham uzilishi mumkin: hal qiluvchi narsa kuch emas, uning har bir kvadrat millimetrga to'g'ri kelgan ulushi.",
        "keywords": [
          "mexanik kuchlanish",
          "mustahkamlik chegarasi",
          "kesim yuzasi",
          "zaxira koeffitsiyenti",
          "mechanical stress"
        ],
        "theory": "Simga yuk osilsa, uning ichida har bir kesimda elastiklik kuchi paydo bo'ladi. Shu kuchning kesim yuzasiga nisbati **mexanik kuchlanish** deyiladi: σ = F/S. Birligi — paskal, amalda megapaskal ishlatiladi: 1 MPa har bir mm² ga 1 N to'g'ri kelishini bildiradi.\n\nDiametr ikki marta oshirilsa, yuza to'rt marta ortadi va kuchlanish **to'rt marta kamayadi**. Shuning uchun simni ozgina yo'g'onlashtirish ham katta foyda beradi.\n\nHar bir materialning **mustahkamlik chegarasi** σ_m bor. Kuchlanish undan oshsa, jism uziladi. Konstruktorlar chegaraga yaqinlashmaydi: zaxira koeffitsiyenti n odatda 3 dan 12 gacha olinadi.\n\n### Hayotiy misol\nLift trosi hisobdagidan kamida o'n ikki marta ko'p yukni ko'tara oladi. Uni bitta yo'g'on sterjendan emas, yuzlab ingichka simdan to'qishadi: bittasi uzilsa ham qolganlari yukni ushlab turadi.",
        "formulas": [
          {
            "latex": "\\sigma = \\frac{F}{S}",
            "label": "Mexanik kuchlanish"
          },
          {
            "latex": "S = \\frac{\\pi d^2}{4}",
            "label": "Simning kesim yuzasi"
          },
          {
            "latex": "n = \\frac{\\sigma_m}{\\sigma}",
            "label": "Mustahkamlik zaxirasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "\\sigma = \\frac{F}{S}",
          "paramA": {
            "key": "m",
            "label": "Yuk massasi m",
            "unit": "kg",
            "min": 0,
            "max": 300,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "d",
            "label": "Sim diametri d",
            "unit": "mm",
            "min": 0.5,
            "max": 5,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "8.13",
        "slug": "yung-moduli",
        "order": 13,
        "titleUz": "Yung moduli",
        "titleEn": "Young's Modulus",
        "difficulty": "QIYIN",
        "summary": "Po'lat sim ham rezinadek cho'ziladi, faqat ko'zga ko'rinmaydi. Mikrometr yordamida uzayishni o'lchab, material bikrligini toping.",
        "keywords": [
          "Yung moduli",
          "elastiklik moduli",
          "Guk qonuni",
          "nisbiy uzayish",
          "mikrometr",
          "young's modulus"
        ],
        "theory": "**Yung moduli** E materialning cho'zilish yoki siqilishga qanchalik bikr qarshilik ko'rsatishini bildiradi. U kuchlanishning nisbiy uzayishga nisbatiga teng: E = σ/ε. Po'lat uchun 200 GPa, mis uchun 120, alyuminiy uchun 70, neylon uchun atigi 3 GPa.\n\nPrujinaning bikrligidan farqli ravishda E simning uzunligi va yo'g'onligiga bog'liq emas: u **materialning o'z xossasi**. Uzunroq yoki ingichkaroq sim ko'proq cho'ziladi, lekin σ/ε nisbati o'zgarmaydi.\n\nσ(ε) grafigida elastik qism to'g'ri chiziq bo'ladi va uning **tikligi** Yung moduliga teng. Shu qismda Guk qonuni bajariladi.\n\n### Hayotiy misol\nGitara torini taranglaganda po'lat tor bir millimetrga yaqin cho'ziladi va tovushi yarim oktavaga ko'tariladi. Neylon torlar esa ancha ko'p cho'ziladi, shuning uchun yangi torlarni bir necha kun qayta-qayta sozlashga to'g'ri keladi.",
        "formulas": [
          {
            "latex": "E = \\frac{\\sigma}{\\varepsilon}",
            "label": "Yung moduli"
          },
          {
            "latex": "\\Delta l = \\frac{F l_0}{E S}",
            "label": "Simning uzayishi"
          },
          {
            "latex": "\\varepsilon = \\frac{\\Delta l}{l_0}",
            "label": "Nisbiy uzayish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#78716C",
          "formula": "E = \\frac{\\sigma}{\\varepsilon}",
          "paramA": {
            "key": "m",
            "label": "Yuk massasi m",
            "unit": "kg",
            "min": 0,
            "max": 5,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "l",
            "label": "Sim uzunligi l₀",
            "unit": "m",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 2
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
      },
      {
        "code": "9.13",
        "slug": "sirt-taranglik",
        "order": 13,
        "titleUz": "Sirt taranglik",
        "titleEn": "Surface tension",
        "difficulty": "ORTA",
        "summary": "Suyuqlik sirti tarang parda kabi qisqarishga intiladi.",
        "keywords": [
          "sirt taranglik",
          "sovun pardasi",
          "molekulyar kuchlar",
          "tomchi",
          "surface tension"
        ],
        "theory": "Suyuqlik ichidagi molekulani qo'shnilari har tomondan teng tortadi. Sirtdagi molekulaning esa tepasida deyarli qo'shni yo'q, shuning uchun u ichkariga tortiladi. Natijada suyuqlik sirtini mumkin qadar kichraytirishga intiladi va tarang parda kabi harakat qiladi.\n\nSirt chegarasining uzunlik birligiga to'g'ri kelgan kuch **sirt taranglik koeffitsiyenti** deyiladi. Suv uchun u 20 °C da 0,073 N/m, sovunli suvda esa taxminan uch marta kichik.\n\nSimli ramkadagi sovun pardasining ikkita sirti bor, shuning uchun qo'zg'aluvchan simga ta'sir qiluvchi kuch ikki baravar bo'ladi. Muhimi, bu kuch parda cho'zilganda ham **o'zgarmaydi**. Sirt tarangligi prujinadan shu bilan farq qiladi: sirt kattalashganda unga ichkaridan yangi molekulalar chiqadi.\n\n### Hayotiy misol\nSuv o'lchagich hasharotlar suv ustida bemalol yuradi, chunki oyoqlari sirtni yirtmasdan faqat egadi. Tomchining sharsimon bo'lishi ham shundan: bir xil hajmda sharning sirti eng kichik.",
        "formulas": [
          {
            "latex": "F = 2 \\sigma l",
            "label": "Ikki sirtli pardaning kuchi"
          },
          {
            "latex": "\\sigma = \\frac{F}{l}",
            "label": "Sirt taranglik koeffitsiyenti"
          },
          {
            "latex": "A = \\sigma \\Delta S",
            "label": "Sirtni kattalashtirish ishi"
          },
          {
            "latex": "\\Delta p = \\frac{4\\sigma}{r}",
            "label": "Sovun pufagi ichidagi ortiqcha bosim"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F = 2 \\sigma l",
          "paramA": {
            "key": "sigma",
            "label": "Sirt taranglik σ",
            "unit": "mN/m",
            "min": 10,
            "max": 500,
            "step": 1,
            "value": 25
          },
          "paramB": {
            "key": "L",
            "label": "Sim uzunligi l",
            "unit": "cm",
            "min": 1,
            "max": 10,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "9.14",
        "slug": "kapillyarlik",
        "order": 14,
        "titleUz": "Kapillyarlik",
        "titleEn": "Capillarity",
        "difficulty": "ORTA",
        "summary": "Ingichka naychada suyuqlik ho'llashiga qarab ko'tariladi yoki pasayadi.",
        "keywords": [
          "kapillyar",
          "ho'llash",
          "menisk",
          "Jyuren formulasi",
          "capillary"
        ],
        "theory": "Ingichka naychani suvga botirsangiz, suv naychada atrofdagi sathdan yuqoriga ko'tariladi. Simobda esa aksincha, sath pasayadi. Bunga sirt taranglik va suyuqlikning devorga yopishishi sabab.\n\nSuyuqlik molekulalari shishaga bir-biridan ko'ra kuchliroq tortilsa, u devorni **ho'llaydi**: chegara burchagi 90° dan kichik, menisk botiq bo'ladi va sirt taranglik ustunni yuqoriga tortadi. Ho'llamasa, menisk qavariq va ustun pasayadi.\n\nKo'tarilish ustun og'irligi sirt taranglik kuchiga tenglashguncha davom etadi. Kuch naycha perimetriga, og'irlik esa kesim yuzasiga proporsional. Shu sababli balandlik radiusga **teskari** bog'liq: naycha ikki marta ingichka bo'lsa, suyuqlik ikki marta balandroq chiqadi.\n\n### Hayotiy misol\nSochiq, qog'oz salfetka va sham piligi suyuqlikni kapillyarlar orqali shimadi. O'simlik ildizidan suv ko'tarilishida, tuproqdagi namlikning yer yuziga chiqishida ham shu hodisa ishtirok etadi. Yerni yumshatish kapillyarlarni buzib, namlikni saqlaydi.",
        "formulas": [
          {
            "latex": "h = \\frac{2 \\sigma \\cos\\theta}{\\rho g r}",
            "label": "Ko'tarilish balandligi (Jyuren)"
          },
          {
            "latex": "F = 2\\pi r \\sigma \\cos\\theta",
            "label": "Ko'taruvchi kuch"
          },
          {
            "latex": "\\Delta p = \\frac{2 \\sigma \\cos\\theta}{r}",
            "label": "Menisk ostidagi bosim farqi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "h = \\frac{2 \\sigma \\cos\\theta}{\\rho g r}",
          "paramA": {
            "key": "r",
            "label": "Naycha radiusi r",
            "unit": "mm",
            "min": 0.05,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "theta",
            "label": "Chegara burchagi θ",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 0
          }
        }
      },
      {
        "code": "9.15",
        "slug": "stoks-qonuni",
        "order": 15,
        "titleUz": "Stoks qonuni",
        "titleEn": "Stokes' law",
        "difficulty": "QIYIN",
        "summary": "Yopishqoq suyuqlikda sharning cho'kish tezligi radius kvadratiga proporsional.",
        "keywords": [
          "Stoks qonuni",
          "cho'kish tezligi",
          "qovushqoqlik",
          "viskozimetr",
          "Stokes law"
        ],
        "theory": "Yopishqoq suyuqlikda sekin harakatlanayotgan sharga tezlikka **to'g'ri proporsional** qarshilik kuchi ta'sir qiladi. Bu Stoks qonuni. U oqim shar atrofida silliq, girdobsiz bo'lgandagina, ya'ni Reynolds soni 1 dan kichik bo'lganda to'g'ri.\n\nCho'kayotgan sharga uch kuch ta'sir qiladi: og'irlik pastga, Arximed va qarshilik kuchlari yuqoriga. Ular juda tez muvozanatlashadi va shar o'zgarmas tezlikda cho'kadi.\n\nOg'irlik radius kubiga, qarshilik esa radiusga proporsional. Shuning uchun barqaror tezlik **radius kvadratiga** proporsional chiqadi. Sahnada yonma-yon cho'kayotgan ikki shardan ikki marta kattasi to'rt marta tez tushadi.\n\n### Hayotiy misol\nTuman tomchilari shu qadar mayda-ki, sekundiga bir santimetrcha tushadi va havoda muallaq turgandek ko'rinadi. Tibbiyotda eritrotsitlarning cho'kish tezligi (ECHT), texnikada moy qovushqoqligi shu tamoyil asosida o'lchanadi. Robert Milliken elektron zaryadini topishda ham Stoks qonunidan foydalangan.",
        "formulas": [
          {
            "latex": "F = 6 \\pi \\eta r v",
            "label": "Stoks kuchi"
          },
          {
            "latex": "v = \\frac{2 r^2 g (\\rho_j - \\rho_s)}{9 \\eta}",
            "label": "Barqaror cho'kish tezligi"
          },
          {
            "latex": "\\eta = \\frac{2 r^2 g (\\rho_j - \\rho_s)}{9 v}",
            "label": "Qovushqoqlikni o'lchash"
          },
          {
            "latex": "Re = \\frac{2 \\rho_s v r}{\\eta} < 1",
            "label": "Qo'llanish sharti"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F = 6 \\pi \\eta r v",
          "paramA": {
            "key": "r",
            "label": "Kichik shar radiusi r",
            "unit": "mm",
            "min": 0.2,
            "max": 3,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "eta",
            "label": "Qovushqoqlik η",
            "unit": "Pa·s",
            "min": 0.2,
            "max": 10,
            "step": 0.1,
            "value": 1.5
          }
        }
      },
      {
        "code": "9.16",
        "slug": "qanotning-kotarish-kuchi",
        "order": 16,
        "titleUz": "Qanotning ko'tarish kuchi",
        "titleEn": "Lift of a wing",
        "difficulty": "QIYIN",
        "summary": "Qanot havoni pastga buradi, havo esa qanotni yuqoriga itaradi.",
        "keywords": [
          "ko'tarish kuchi",
          "hujum burchagi",
          "qanot",
          "oqim uzilishi",
          "aerodynamic lift"
        ],
        "theory": "Qanot o'z shakli va qiyaligi bilan havo oqimini pastga buradi. Nyutonning uchinchi qonuniga ko'ra havo qanotni yuqoriga itaradi. Bernulli tili bilan aytganda, qanot ustida havo tezroq oqadi va bosim kamayadi, ostida esa bosim kattaroq. Bu ikki tushuntirish bitta hodisaning ikki tomoni.\n\nKeng tarqalgan xato: «ustki yo'l uzunroq, shuning uchun havo pastdagisi bilan bir vaqtda yetib kelishga shoshiladi». Aslida ustki havo **oldinroq** yetib keladi.\n\nKo'tarish kuchi tezlik kvadratiga va qanot yuzasiga proporsional. **Hujum burchagi** kattalashganda u avval ortadi, lekin taxminan 15° dan keyin oqim qanot ustidan uzilib ketadi va kuch keskin kamayadi. Bu holat samolyot uchun xavfli.\n\n### Hayotiy misol\nTik uchgan samolyot ham, teskari uchgan sport samolyoti ham hujum burchagi hisobiga havoda turadi. Qo'nishda zakrilkalar chiqarilib, past tezlikda ham yetarli ko'tarish kuchi olinadi.",
        "formulas": [
          {
            "latex": "F_y = C_y \\frac{\\rho v^2}{2} S",
            "label": "Ko'tarish kuchi"
          },
          {
            "latex": "C_y \\approx 0{,}1 (\\alpha + 2^\\circ)",
            "label": "Kichik burchakdagi koeffitsiyent (model)"
          },
          {
            "latex": "p + \\frac{\\rho v^2}{2} = \\text{const}",
            "label": "Bernulli tenglamasi"
          },
          {
            "latex": "F_y = m g",
            "label": "Gorizontal uchish sharti"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "F_y = C_y \\frac{\\rho v^2}{2} S",
          "paramA": {
            "key": "v",
            "label": "Uchish tezligi v",
            "unit": "m/s",
            "min": 10,
            "max": 250,
            "step": 1,
            "value": 70
          },
          "paramB": {
            "key": "alpha",
            "label": "Hujum burchagi α",
            "unit": "°",
            "min": -5,
            "max": 25,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "9.17",
        "slug": "bosim",
        "order": 17,
        "titleUz": "Qattiq jismning bosimi",
        "titleEn": "Pressure of a Solid",
        "difficulty": "OSON",
        "summary": "Nega odam qorga botadi, chang'ida esa botmaydi? Og'irlik o'sha-o'sha, o'zgargani faqat tayanch yuzasi.",
        "keywords": [
          "bosim",
          "bosim kuchi",
          "tayanch yuzasi",
          "paskal",
          "chang'i",
          "pressure of a solid"
        ],
        "theory": "**Bosim** — sirtga tik ta'sir qilayotgan kuchning shu sirt yuzasiga nisbati: p = F/S. Birligi — paskal: 1 Pa = 1 N/m². Bu juda kichik bosim, stol ustidagi bir varaq qog'oz taxminan shuncha bosadi.\n\nBir xil kuch **kichik yuzaga** ta'sir qilsa, bosim katta bo'ladi, katta yuzaga ta'sir qilsa — kichik. 70 kg li odam botinkada qorga 17 kPa, chang'ida esa atigi 2 kPa bosim beradi va deyarli botmaydi.\n\nBosimni oshirish kerak bo'lsa, yuza kichraytiriladi: pichoq charxlanadi, igna uchi ingichkalanadi. Kamaytirish kerak bo'lsa, yuza **kattalashtiriladi**: uyga keng poydevor quyiladi, traktorga zanjir kiydiriladi.\n\n### Hayotiy misol\nIngichka poshnali tufli kiygan 60 kg li odam polga fildan ham ko'proq bosim beradi: filning tovoni keng, poshnaning yuzasi esa bir kvadrat santimetrcha. Shu sababli parket ustida poshnadan chuqurcha qoladi.",
        "formulas": [
          {
            "latex": "p = \\frac{F}{S}",
            "label": "Bosim"
          },
          {
            "latex": "F = m g",
            "label": "Gorizontal sirtdagi bosim kuchi"
          },
          {
            "latex": "1 \\, \\mathrm{Pa} = 1 \\, \\frac{\\mathrm{N}}{\\mathrm{m}^2}",
            "label": "Bosim birligi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "p = \\frac{F}{S}",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 20,
            "max": 200,
            "step": 1,
            "value": 70
          },
          "paramB": {
            "key": "S",
            "label": "Taglik yuzasi S",
            "unit": "cm²",
            "min": 20,
            "max": 5000,
            "step": 10,
            "value": 400
          }
        }
      },
      {
        "code": "9.18",
        "slug": "uzluksizlik-tenglamasi",
        "order": 18,
        "titleUz": "Uzluksizlik tenglamasi",
        "titleEn": "Continuity Equation",
        "difficulty": "OSON",
        "summary": "Shlang uchini barmoq bilan qissangiz, suv nega uzoqroqqa otiladi? Uchlikni toraytiring va suvni chelakka tushiring.",
        "keywords": [
          "uzluksizlik tenglamasi",
          "suv sarfi",
          "oqim tezligi",
          "kesim yuzasi",
          "shlang",
          "continuity equation"
        ],
        "theory": "Suv deyarli siqilmaydi. Shuning uchun quvurning bir uchidan bir sekundda qancha suv kirsa, ikkinchi uchidan **aynan shuncha** suv chiqishi kerak. Bir sekundda o'tgan hajm Q = Sv suyuqlik sarfi deyiladi va u quvurning hamma joyida bir xil.\n\nBundan **uzluksizlik tenglamasi** kelib chiqadi: S₁v₁ = S₂v₂. Kesim qayerda kichik bo'lsa, tezlik o'sha yerda katta. Diametr ikki marta torayganda yuza to'rt marta kamayadi, demak tezlik **to'rt marta** ortadi.\n\nTenglama massa saqlanish qonunining suyuqlikdagi ko'rinishidir. U daryolarga ham to'g'ri keladi: tor darada suv shiddat bilan oqadi, keng joyda esa tinchlanadi.\n\n### Hayotiy misol\nJo'mrakdan oqayotgan suv pastga tushgan sari ingichkalashadi: tortishish uni tezlashtiradi, sarf esa o'zgarmaydi, demak kesim torayishi shart. Qon tomirlarida ham shunday: aortada qon tez, minglab kapillyarlarda esa sekin oqadi.",
        "formulas": [
          {
            "latex": "S_1 v_1 = S_2 v_2",
            "label": "Uzluksizlik tenglamasi"
          },
          {
            "latex": "v_2 = v_1 \\left( \\frac{d_1}{d_2} \\right)^2",
            "label": "Uchlikdagi tezlik"
          },
          {
            "latex": "Q = S v",
            "label": "Suyuqlik sarfi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0EA5E9",
          "formula": "S_1 v_1 = S_2 v_2",
          "paramA": {
            "key": "v1",
            "label": "Shlangdagi tezlik v₁",
            "unit": "m/s",
            "min": 0.1,
            "max": 2,
            "step": 0.05,
            "value": 0.8
          },
          "paramB": {
            "key": "d1",
            "label": "Shlang diametri d₁",
            "unit": "cm",
            "min": 3,
            "max": 5,
            "step": 0.1,
            "value": 3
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
      },
      {
        "code": "10.13",
        "slug": "broun-harakati",
        "order": 13,
        "titleUz": "Broun harakati",
        "titleEn": "Brownian motion",
        "difficulty": "ORTA",
        "summary": "Ko'rinmas molekulalar zarbasi mayda zarrachani tartibsiz siltaydi.",
        "keywords": [
          "Broun harakati",
          "Eynshteyn",
          "molekulalar",
          "diffuziya koeffitsiyenti",
          "Brownian motion"
        ],
        "theory": "1827-yilda botanik Robert Broun mikroskopda suvdagi gul changi zarrachalari tinimsiz va tartibsiz harakatlanishini ko'rgan. Zarrachalar tirik emas: ularni suv molekulalari har tomondan to'xtovsiz urib turadi.\n\nKatta jismda zarbalar bir-birini qoplaydi. Mikrondan kichik zarrachada esa har lahzada bir tomondagi zarbalar sal ko'proq bo'ladi va zarracha o'sha tomonga siljiydi. Yo'nalish tasodifiy o'zgaradi.\n\nEynshteyn 1905-yilda bu harakatning qonunini topgan: zarrachaning o'rtacha siljishi vaqtga emas, vaqtning **kvadrat ildiziga** proporsional. To'rt marta uzoqroq kuzatsangiz, zarracha faqat ikki marta uzoqqa ketadi. Jan Perren shu qonunni tajribada tekshirib, atomlar haqiqatan borligini isbotlagan va Avogadro sonini aniqlagan.\n\n### Hayotiy misol\nQuyosh nuri tushgan xonada changlarning o'ynashi asosan havo oqimidan bo'ladi. Haqiqiy Broun harakatini ko'rish uchun mikroskopda suyultirilgan sut tomchisiga qarang: yog' zarrachalari titrab turadi.",
        "formulas": [
          {
            "latex": "D = \\frac{k T}{6 \\pi \\eta r}",
            "label": "Diffuziya koeffitsiyenti (Eynshteyn–Stoks)"
          },
          {
            "latex": "r_{kv} = \\sqrt{6 D t}",
            "label": "O'rtacha kvadratik siljish (fazoda)"
          },
          {
            "latex": "E = \\frac{3}{2} k T",
            "label": "Zarrachaning o'rtacha kinetik energiyasi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "E = \\frac{3}{2} k T",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 275,
            "max": 370,
            "step": 1,
            "value": 300
          },
          "paramB": {
            "key": "r",
            "label": "Zarracha radiusi r",
            "unit": "μm",
            "min": 0.05,
            "max": 2,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "10.14",
        "slug": "diffuziya",
        "order": 14,
        "titleUz": "Diffuziya",
        "titleEn": "Diffusion",
        "difficulty": "ORTA",
        "summary": "Zarrachalar konsentratsiyasi katta joydan kichik joyga o'z-o'zidan tarqaladi.",
        "keywords": [
          "diffuziya",
          "konsentratsiya",
          "Fik qonuni",
          "aralashish",
          "diffusion"
        ],
        "theory": "Idish to'siq bilan ikkiga bo'lingan, chapda bir gaz, o'ngda boshqasi. To'siq olinsa, hech kim aralashtirmasa ham, gazlar bir-biriga kirib boradi va oxirida tekis aralashadi. Bu diffuziya.\n\nHech bir molekula «kam joyga» intilmaydi. Har biri tasodifiy harakatlanadi. Ammo ko'p joydan chiqib ketuvchilar kam joydan kelayotganlardan ko'p, shuning uchun umumiy oqim konsentratsiya kamayadigan tomonga yo'naladi.\n\nDiffuziya vaqti masofaning **kvadratiga** proporsional. Shuning uchun u hujayra ichida millisekundlarda, xona bo'ylab esa soatlab davom etadi. Gazlarda diffuziya tez, suyuqliklarda taxminan o'n ming marta sekin, qattiq jismlarda deyarli sezilmaydi. Temperatura ortsa, u tezlashadi.\n\n### Hayotiy misol\nAtir hidi xonaga avval havo oqimi, keyin diffuziya bilan tarqaladi. O'pka pufakchalarida kislorod qonga, karbonat angidrid esa havoga diffuziya yo'li bilan o'tadi. Po'lat sirtini uglerodga to'yintirib mustahkamlash ham shunga asoslangan.",
        "formulas": [
          {
            "latex": "J = -D \\frac{\\Delta n}{\\Delta x}",
            "label": "Fik qonuni"
          },
          {
            "latex": "\\tau = \\frac{L^2}{\\pi^2 D}",
            "label": "Aralashish vaqti"
          },
          {
            "latex": "\\overline{x^2} = 2 D t",
            "label": "Bir o'q bo'yicha siljish"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\tau = \\frac{L^2}{\\pi^2 D}",
          "paramA": {
            "key": "D",
            "label": "Diffuziya koeffitsiyenti D",
            "unit": "cm²/s",
            "min": 0.05,
            "max": 1,
            "step": 0.01,
            "value": 0.2
          },
          "paramB": {
            "key": "L",
            "label": "Idish uzunligi L",
            "unit": "cm",
            "min": 10,
            "max": 100,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "10.15",
        "slug": "maksvell-taqsimoti",
        "order": 15,
        "titleUz": "Maksvell taqsimoti",
        "titleEn": "Maxwell distribution",
        "difficulty": "QIYIN",
        "summary": "Bir xil temperaturada ham molekulalarning tezligi har xil: ularning taqsimlanishi.",
        "keywords": [
          "Maksvell taqsimoti",
          "ehtimoliy tezlik",
          "molekulalar tezligi",
          "o'rtacha tezlik",
          "Maxwell distribution"
        ],
        "theory": "Gazdagi molekulalar bir-biri bilan sekundiga milliardlab marta to'qnashadi va tezliklari doim o'zgarib turadi. Bitta molekula tezligini aytib bo'lmaydi, lekin ularning qancha ulushi qaysi tezlikda ekanini aniq aytish mumkin. Buni Jeyms Maksvell 1860-yilda topgan.\n\nTaqsimot egri chizig'i nosimmetrik: juda sekin molekulalar kam, eng ko'pi o'rtacha tezliklar atrofida, juda tezlarining «dumi» esa uzoqqa cho'ziladi.\n\nUchta xarakterli tezlik bor: eng ehtimoliy, o'rtacha va o'rtacha kvadratik. Ular bir-biriga yaqin, lekin teng emas.\n\nTemperatura ortsa, egri chiziq o'ngga suriladi va yassilashadi, ostidagi yuza esa o'zgarmaydi — u barcha molekulalarni bildiradi. Yengil gaz molekulalari bir xil temperaturada og'irlaridan tezroq.\n\n### Hayotiy misol\nSuv 100 °C dan pastda ham bug'lanadi, chunki eng tez molekulalar sirtdan uzilib chiqa oladi. Vodorod va geliy tez bo'lgani uchun Yer atmosferasidan asta-sekin kosmosga uchib ketgan, azot va kislorod esa qolgan.",
        "formulas": [
          {
            "latex": "f(v) = 4\\pi \\left(\\frac{M}{2\\pi R T}\\right)^{3/2} v^2 e^{-\\frac{M v^2}{2RT}}",
            "label": "Taqsimot funksiyasi"
          },
          {
            "latex": "v_e = \\sqrt{\\frac{2RT}{M}}",
            "label": "Eng ehtimoliy tezlik"
          },
          {
            "latex": "\\overline{v} = \\sqrt{\\frac{8RT}{\\pi M}}",
            "label": "O'rtacha tezlik"
          },
          {
            "latex": "v_{kv} = \\sqrt{\\frac{3RT}{M}}",
            "label": "O'rtacha kvadratik tezlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "v_e = \\sqrt{\\frac{2RT}{M}}",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 100,
            "max": 2000,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "M",
            "label": "Molyar massa M",
            "unit": "g/mol",
            "min": 2,
            "max": 132,
            "step": 1,
            "value": 28
          }
        }
      },
      {
        "code": "10.16",
        "slug": "adiabatik-jarayon",
        "order": 16,
        "titleUz": "Adiabatik jarayon",
        "titleEn": "Adiabatic process",
        "difficulty": "ORTA",
        "summary": "Issiqlik almashmasdan siqilgan gaz qiziydi, kengaygan gaz soviydi.",
        "keywords": [
          "adiabata",
          "Puasson tenglamasi",
          "siqish",
          "dizel",
          "adiabatic"
        ],
        "theory": "Adiabatik jarayonda gaz atrof bilan issiqlik almashmaydi. Bunga yaxshi izolyatsiya yoki jarayonning juda tez borishi bilan erishiladi: issiqlik chiqib ulgurmaydi.\n\nTermodinamikaning birinchi qonuniga ko'ra bu holda ish faqat **ichki energiya** hisobiga bajariladi. Gaz kengaysa, o'zi ish bajaradi va soviydi. Siqilsa, tashqi kuch ish bajaradi va gaz qiziydi — hech qanday isitgich bo'lmasa ham.\n\nHajm kichrayganda bosim ikki sababdan ortadi: molekulalar zichlashadi va tezlashadi. Shuning uchun adiabata grafigi izotermadan **tikroq** bo'ladi. Qanchalik tik bo'lishini adiabata ko'rsatkichi belgilaydi: bir atomli gazda 1,67, havoda 1,4.\n\n### Hayotiy misol\nDizel dvigatelida havo taxminan 15–20 marta siqilib, 500 °C dan oshadi va purkalgan yoqilg'i uchqunsiz alanganadi. Velosiped nasosi qizishi ham shundan. Ko'tarilayotgan havo esa kengayib soviydi va bulut hosil qiladi.",
        "formulas": [
          {
            "latex": "p V^\\gamma = \\text{const}",
            "label": "Puasson tenglamasi"
          },
          {
            "latex": "T_2 = T_1 \\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}",
            "label": "Oxirgi temperatura"
          },
          {
            "latex": "A = \\nu C_v (T_1 - T_2)",
            "label": "Gaz bajargan ish"
          },
          {
            "latex": "\\gamma = \\frac{C_p}{C_v}",
            "label": "Adiabata ko'rsatkichi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "T_2 = T_1 \\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}",
          "paramA": {
            "key": "x",
            "label": "Hajmlar nisbati V2/V1",
            "unit": "",
            "min": 0.05,
            "max": 4,
            "step": 0.05,
            "value": 0.2
          },
          "paramB": {
            "key": "gamma",
            "label": "Adiabata ko'rsatkichi γ",
            "unit": "",
            "min": 1.1,
            "max": 1.67,
            "step": 0.01,
            "value": 1.4
          }
        }
      },
      {
        "code": "10.17",
        "slug": "real-gaz",
        "order": 17,
        "titleUz": "Real gaz",
        "titleEn": "Real gas",
        "difficulty": "QIYIN",
        "summary": "Van-der-Vaals tenglamasi: molekulalar hajmi va tortishishi hisobga olinadi.",
        "keywords": [
          "real gaz",
          "Van-der-Vaals",
          "kritik temperatura",
          "suyuqlanish",
          "real gas"
        ],
        "theory": "Ideal gaz modelida molekulalar nuqta deb olinadi va bir-birini tortmaydi. Siyrak gazda bu yaxshi ishlaydi, siqilgan yoki sovitilgan gazda esa yo'q.\n\nYoxannes Van-der-Vaals ikkita tuzatma kiritgan. Molekulalar joy egallaydi, shuning uchun harakatga qolgan hajm kichikroq. Molekulalar bir-birini tortadi, shuning uchun idish devoriga bosim ideal gaznikidan kichikroq bo'ladi. Juda zich gazda esa birinchi ta'sir g'olib chiqadi va bosim, aksincha, kattalashadi.\n\nModel gazning suyuqlikka aylanishini ham bashorat qiladi. **Kritik temperatura**dan yuqorida gazni hech qanday bosim bilan suyuqlantirib bo'lmaydi. Undan pastda izotermada to'lqinsimon qism paydo bo'ladi: bu yerda bir jinsli gaz beqaror va u suyuqlik bilan bug'ga ajraladi.\n\n### Hayotiy misol\nKarbonat angidridning kritik temperaturasi 31 °C, shuning uchun u o't o'chirgich ballonida suyuq holda saqlanadi. Azotniki −147 °C, uni suyuqlantirish uchun avval qattiq sovitish kerak.",
        "formulas": [
          {
            "latex": "\\left(p + \\frac{a}{V^2}\\right)(V - b) = RT",
            "label": "Van-der-Vaals tenglamasi (1 mol)"
          },
          {
            "latex": "p = \\frac{RT}{V - b} - \\frac{a}{V^2}",
            "label": "Bosim"
          },
          {
            "latex": "T_k = \\frac{8a}{27Rb}",
            "label": "Kritik temperatura"
          },
          {
            "latex": "Z = \\frac{pV}{RT}",
            "label": "Siqiluvchanlik koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p = \\frac{RT}{V - b} - \\frac{a}{V^2}",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 250,
            "max": 500,
            "step": 1,
            "value": 320
          },
          "paramB": {
            "key": "V",
            "label": "Molyar hajm V",
            "unit": "l/mol",
            "min": 0.07,
            "max": 1,
            "step": 0.01,
            "value": 0.3
          }
        }
      },
      {
        "code": "10.18",
        "slug": "issiqlikdan-kengayish",
        "order": 18,
        "titleUz": "Issiqlikdan kengayish",
        "titleEn": "Thermal expansion",
        "difficulty": "OSON",
        "summary": "Qizigan jism uzayadi: relslar, ko'priklar va bimetall plastina.",
        "keywords": [
          "issiqlikdan kengayish",
          "chiziqli kengayish",
          "bimetall",
          "rels",
          "thermal expansion"
        ],
        "theory": "Qattiq jism qiziganda atomlari kuchliroq tebranadi va ular orasidagi o'rtacha masofa ortadi. Natijada jism hamma yo'nalishda kengayadi.\n\nUzayish boshlang'ich uzunlikka va temperatura o'zgarishiga proporsional. Proporsionallik koeffitsiyenti moddaga bog'liq: po'lat uchun 12·10⁻⁶, alyuminiy uchun 23·10⁻⁶ K⁻¹. Son juda kichik ko'rinadi, lekin yuzlab metrli inshootda bu santimetrlarga aylanadi.\n\nAgar jismga kengayishga yo'l qo'yilmasa, ichida juda katta **mexanik kuchlanish** paydo bo'ladi. Mahkam qisilgan po'lat 100 °C ga qizisa, kuchlanish 240 MPa ga yetadi — bu ko'plab po'lat navlarini egib yuborishga yetarli.\n\nIkki xil metalldan yopishtirilgan **bimetall** plastina qiziganda egiladi, chunki qatlamlardan biri ko'proq uzayadi.\n\n### Hayotiy misol\nKo'priklarda kengayish choklari qoldiriladi, elektr simlari yozda osilib, qishda tortilib turadi. Dazmol va choynak termostatida bimetall plastina egilib, tokni uzadi.",
        "formulas": [
          {
            "latex": "\\Delta l = \\alpha l_0 \\Delta T",
            "label": "Uzayish"
          },
          {
            "latex": "l = l_0 (1 + \\alpha \\Delta T)",
            "label": "Yangi uzunlik"
          },
          {
            "latex": "\\sigma = E \\alpha \\Delta T",
            "label": "Qisilgan jismdagi kuchlanish"
          },
          {
            "latex": "\\Delta V = 3 \\alpha V_0 \\Delta T",
            "label": "Hajmiy kengayish"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#F97316",
          "formula": "\\Delta l = \\alpha l_0 \\Delta T",
          "paramA": {
            "key": "dT",
            "label": "Temperatura o'zgarishi ΔT",
            "unit": "°C",
            "min": -60,
            "max": 300,
            "step": 5,
            "value": 60
          },
          "paramB": {
            "key": "alpha",
            "label": "Kengayish koeffitsiyenti α",
            "unit": "10⁻⁶ K⁻¹",
            "min": 1,
            "max": 30,
            "step": 0.5,
            "value": 12
          }
        }
      },
      {
        "code": "10.19",
        "slug": "barometrik-formula",
        "order": 19,
        "titleUz": "Barometrik formula",
        "titleEn": "Barometric Formula",
        "difficulty": "ORTA",
        "summary": "Balandlikka chiqqan sari havo bosimi avval tez, keyin sekin kamayadi. Bu gazning massasiga, temperaturaga va sayyoraga qanday bog'liq?",
        "keywords": [
          "barometrik formula",
          "atmosfera bosimi",
          "balandlik",
          "Bolsman taqsimoti",
          "barometr",
          "barometric formula"
        ],
        "theory": "Havoning har bir qatlami o'zidan yuqoridagi havoning og'irligini ko'tarib turadi. Yuqoriga chiqqan sari tepada qolgan havo kamayadi, shuning uchun bosim ham pasayadi. Havo siqiluvchan bo'lgani uchun bu pasayish bir tekis emas: pastda havo zich va bosim tez kamayadi, yuqorida esa siyrak va sekin kamayadi. Natijada **eksponensial qonun** hosil bo'ladi.\n\nQonunning qulay o'lchovi — bosim ikki marta kamayadigan balandlik. Yer havosi uchun 290 K da u taxminan **5,9 km**. Demak, 5,9 km da bosimning yarmi, 11,8 km da choragi qoladi.\n\nIssiq atmosfera «shishadi» va bosim sekinroq kamayadi. Gaz molekulalari og'irroq bo'lsa yoki sayyora kuchliroq tortsa, atmosfera sirtga bosilib qoladi. Buni **Bolsman taqsimoti** tushuntiradi: molekulaning potensial energiyasi issiqlik energiyasi kT ga nisbatan qancha katta bo'lsa, u yerda molekulalar shuncha kam.\n\n### Hayotiy misol\nSamolyotdagi balandlik o'lchagich aslida barometr: u bosimni o'lchab, balandlikni shu formula asosida ko'rsatadi. Everest cho'qqisida havo bosimi dengiz sathidagidan qariyb uch marta kichik, shu sabab alpinistlar kislorod balloni olib yuradi.",
        "formulas": [
          {
            "latex": "p = p_0 e^{-\\frac{M g h}{R T}}",
            "label": "Barometrik formula"
          },
          {
            "latex": "h_{1/2} = \\frac{R T \\ln 2}{M g}",
            "label": "Bosim ikki marta kamayadigan balandlik"
          },
          {
            "latex": "\\rho = \\frac{p M}{R T}",
            "label": "Gaz zichligi"
          },
          {
            "latex": "n = n_0 e^{-\\frac{m_0 g h}{k T}}",
            "label": "Bolsman taqsimoti"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p = p_0 e^{-\\frac{M g h}{R T}}",
          "paramA": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "km",
            "min": 0,
            "max": 24,
            "step": 0.05,
            "value": 3
          },
          "paramB": {
            "key": "T",
            "label": "Atmosfera temperaturasi T",
            "unit": "K",
            "min": 150,
            "max": 500,
            "step": 5,
            "value": 290
          }
        }
      },
      {
        "code": "10.20",
        "slug": "ichki-yonuv-dvigateli",
        "order": 20,
        "titleUz": "Ichki yonuv dvigateli",
        "titleEn": "Internal Combustion Engine",
        "difficulty": "ORTA",
        "summary": "To'rt taktli benzinli dvigatelning ichiga qarang: siqish darajasi va yonish issiqligi FIK bilan quvvatni qanday belgilaydi.",
        "keywords": [
          "ichki yonuv dvigateli",
          "Otto sikli",
          "siqish darajasi",
          "porshen",
          "takt",
          "detonatsiya",
          "internal combustion engine"
        ],
        "theory": "Ichki yonuv dvigatelida yoqilg'i silindrning o'zida yonadi va qizigan gaz porshenni itaradi. Ish to'rt **taktda** bajariladi: so'rish (havo va benzin aralashmasi kiradi), siqish, ish yo'li (uchqun aralashmani yondiradi va gaz kengayadi) hamda chiqarish. Foydali ishni faqat uchinchi takt beradi, qolgan paytda valni maxovik aylantirib turadi.\n\nIdeal holda bu jarayon **Otto sikli** deyiladi: ikki adiabata va ikki izoxora. Uning FIK faqat **siqish darajasiga** bog'liq, ya'ni silindrdagi hajm necha marta kichrayishiga. ε = 8 da nazariy FIK 56 %, ε = 12 da 63 %. Haqiqiy motorlarda ishqalanish va devorlarga ketgan issiqlik sabab 25–40 % qoladi.\n\nSiqish darajasini cheksiz oshirib bo'lmaydi: aralashma siqilganda qiziydi va uchqunsiz o'zi yonib ketishi mumkin. Bu hodisa **detonatsiya** deyiladi, u porshenga zarba beradi. Dizel dvigateli esa aynan shundan foydalanadi: unda sof havo 15–20 marta siqiladi va purkalgan yoqilg'i o'zi alanga oladi.\n\n### Hayotiy misol\nBenzinning oktan soni uning detonatsiyaga chidamliligini bildiradi: siqish darajasi yuqori motorga AI-95 yoki AI-98 kerak. Shuning uchun past oktanli benzin quyilgan mashina tog' yo'lida «taqillaydi».",
        "formulas": [
          {
            "latex": "\\eta = 1 - \\varepsilon^{1 - \\gamma}",
            "label": "Otto siklining FIK"
          },
          {
            "latex": "\\varepsilon = \\frac{V_1}{V_2}",
            "label": "Siqish darajasi"
          },
          {
            "latex": "T_2 = T_1 \\varepsilon^{\\gamma - 1}",
            "label": "Siqish oxiridagi temperatura"
          },
          {
            "latex": "p_3 = p_1 \\varepsilon \\frac{T_3}{T_1}",
            "label": "Yonishdagi eng katta bosim"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\eta = 1 - \\varepsilon^{1 - \\gamma}",
          "paramA": {
            "key": "eps",
            "label": "Siqish darajasi ε",
            "unit": "",
            "min": 4,
            "max": 14,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "dT",
            "label": "Yonishdagi qizish ΔT",
            "unit": "K",
            "min": 800,
            "max": 2200,
            "step": 50,
            "value": 1600
          }
        }
      },
      {
        "code": "10.21",
        "slug": "avgust-psixrometri",
        "order": 21,
        "titleUz": "Avgust psixrometri",
        "titleEn": "August Psychrometer",
        "difficulty": "OSON",
        "summary": "Biri quruq, biri ho'l termometr: ularning farqidan xonadagi havo namligi qanday topiladi.",
        "keywords": [
          "psixrometr",
          "namlik",
          "ho'l termometr",
          "bug'lanish",
          "mutlaq namlik",
          "psychrometer"
        ],
        "theory": "Psixrometr ikkita bir xil termometrdan iborat. Birining uchi quruq, ikkinchisiniki esa ho'l doka bilan o'ralgan. Dokadagi suv bug'lanadi va bunga issiqlik sarflaydi, shuning uchun ho'l termometr **pastroq** temperaturani ko'rsatadi.\n\nHavo qancha quruq bo'lsa, bug'lanish shuncha tez boradi va termometrlar farqi katta bo'ladi. Havo bug'ga to'yingan bo'lsa (namlik 100 %), suv miqdori o'zgarmaydi va ikkala termometr bir xil ko'rsatadi. Farqni o'lchab, **psixrometrik jadvaldan** nisbiy namlik topiladi.\n\nAvgust psixrometrida havo tinch turadi. Shamol bo'lsa bug'lanish tezlashadi va tinch havo uchun tuzilgan jadval xato beradi: bu farqni psixrometr doimiysi A hisobga oladi. Assman psixrometrida kichik ventilyator havoni doim bir xil tezlikda haydaydi, shuning uchun u aniqroq.\n\n### Hayotiy misol\nOdam uchun 40–60 % namlik qulay. Quruq Toshkent yozida 40 °C issiqqa terlash yordam beradi, dengiz bo'yidagi nam shaharda esa ter bug'lanmaydi va 32 °C ham og'ir tuyuladi. Muzey, issiqxona va inkubatorlarda namlik shunday asboblar bilan kuzatib boriladi.",
        "formulas": [
          {
            "latex": "\\varphi = \\frac{e}{E_1} \\cdot 100\\%",
            "label": "Nisbiy namlik"
          },
          {
            "latex": "e = E_2 - A (t_1 - t_2) H",
            "label": "Psixrometrik formula"
          },
          {
            "latex": "a = \\frac{e M}{R T}",
            "label": "Mutlaq namlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "e = E_2 - A (t_1 - t_2) H",
          "paramA": {
            "key": "t1",
            "label": "Quruq termometr t₁",
            "unit": "°C",
            "min": 10,
            "max": 45,
            "step": 0.5,
            "value": 25
          },
          "paramB": {
            "key": "phi",
            "label": "Havoning nisbiy namligi φ",
            "unit": "%",
            "min": 10,
            "max": 100,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "10.22",
        "slug": "moddaning-tuzilishi",
        "order": 22,
        "titleUz": "Moddaning tuzilishi",
        "titleEn": "Structure of Matter",
        "difficulty": "OSON",
        "summary": "Stakandagi suvni 10 million marta kattalashtiring: muz, suv va bug' bir xil molekulalardan iborat, faqat ular boshqacha joylashgan.",
        "keywords": [
          "modda tuzilishi",
          "molekula",
          "atom",
          "agregat holat",
          "muz",
          "bug'",
          "structure of matter"
        ],
        "theory": "**Molekulyar-kinetik nazariya** uchta tajriba dalilga tayanadi: modda zarralardan iborat, zarralar to'xtovsiz va tartibsiz harakatlanadi, ular bir-biri bilan o'zaro ta'sirlashadi. Qattiq, suyuq va gaz holatlari shu uch dalil bilan tushuntiriladi.\n\nMuzda molekulalar panjara tugunlarida tebranadi. Suvda ular deyarli shuncha zich turadi, lekin joyini almashtirib yuradi, shuning uchun suyuqlik oqadi. Bug'da masofa o'n barobar ortadi va molekula to'qnashuvgacha erkin uchadi.\n\nSuv molekulasining o'lchami taxminan 0,3 nm. Bir tomchida ularning soni 10²¹ dan ortiq. Bitta tomchi olma o'lchamiga kattalashtirilganda ham molekulalar ko'rinmaydi: buning uchun **10 million marta** kattalashtirish kerak.\n\n### Hayotiy misol\nMuz suvdan yengil, chunki uning panjarasida bo'sh joylar bor. Shu sababli ko'l tepadan muzlaydi va baliqlar muz ostida qishlab chiqadi.",
        "formulas": [
          {
            "latex": "l \\approx \\sqrt[3]{\\frac{M}{\\rho N_A}}",
            "label": "Molekulalar orasidagi o'rtacha masofa"
          },
          {
            "latex": "n = \\frac{\\rho N_A}{M}",
            "label": "Hajm birligidagi molekulalar soni"
          },
          {
            "latex": "v = \\sqrt{\\frac{3 R T}{M}}",
            "label": "O'rtacha kvadratik tezlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "l \\approx \\sqrt[3]{\\frac{M}{\\rho N_A}}",
          "paramA": {
            "key": "t",
            "label": "Temperatura t",
            "unit": "°C",
            "min": -50,
            "max": 150,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "z",
            "label": "Kattalashtirish 10^z",
            "unit": "",
            "min": 0,
            "max": 7.5,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "10.23",
        "slug": "nisbiy-molekulyar-massa",
        "order": 23,
        "titleUz": "Nisbiy molekulyar massa",
        "titleEn": "Relative Molecular Mass",
        "difficulty": "OSON",
        "summary": "Atomlardan o'zingiz molekula yig'ing: suv, metan, spirt. Tarozi uning massasini atom birliklarida ko'rsatadi.",
        "keywords": [
          "molekulyar massa",
          "molyar massa",
          "atom massasi",
          "kimyoviy formula",
          "uglerod birligi",
          "relative molecular mass"
        ],
        "theory": "Atomlarning massasi juda kichik: vodorodniki 1,7·10⁻²⁷ kg. Bunday sonlar bilan ishlash noqulay, shuning uchun massani **uglerod-12 atomi massasining 1/12 qismi** bilan solishtiriladi. Bu birlik massaning atom birligi deyiladi.\n\n**Nisbiy molekulyar massa** molekula shu birlikdan necha marta og'irligini ko'rsatadi va birligi yo'q. Uni topish uchun formuladagi atomlarning nisbiy massalari qo'shiladi: H₂O uchun 2·1 + 16 = 18.\n\nMolyar massa g/mol da ifodalansa, son jihatdan M_r ga teng: 18 g suvda roppa-rosa bir mol molekula bor. Shu tufayli laborant tarozida gramm o'lchab, aslida molekulalarni sanaydi.\n\n### Hayotiy misol\nShifokor sizdan nafas testini olganda mass-spektrometr molekulalarni aynan massasiga qarab ajratadi: masalan, spirtning M_r qiymati 46.",
        "formulas": [
          {
            "latex": "M_r = \\sum_i N_i A_{r,i}",
            "label": "Molekula tarkibidagi atomlar massalari yig'indisi"
          },
          {
            "latex": "M_r = \\frac{m_0}{\\frac{1}{12} m_C}",
            "label": "Nisbiy massa ta'rifi"
          },
          {
            "latex": "m_0 = \\frac{M}{N_A}",
            "label": "Bitta molekula massasi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "M_r = \\sum_i N_i A_{r,i}",
          "paramA": {
            "key": "C",
            "label": "Uglerod atomlari C",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 1,
            "value": 0
          },
          "paramB": {
            "key": "H",
            "label": "Vodorod atomlari H",
            "unit": "",
            "min": 0,
            "max": 8,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "10.24",
        "slug": "modda-miqdori-avogadro",
        "order": 24,
        "titleUz": "Modda miqdori. Avogadro soni",
        "titleEn": "Amount of Substance and Avogadro's Number",
        "difficulty": "ORTA",
        "summary": "Tarozida gramm o'lchang va atomlarni sanang: bir mol suv atigi 18 g, bir mol oltin esa 197 g.",
        "keywords": [
          "modda miqdori",
          "mol",
          "avogadro soni",
          "molyar massa",
          "zarralar soni",
          "amount of substance and avogadro's number"
        ],
        "theory": "**Modda miqdori** jismda nechta zarra borligini ko'rsatadi va mol bilan o'lchanadi. Tuxumni o'ntalab sanaganimizdek, zarralarni mollab sanaymiz. **Bir mol** — aniq 6,02214076·10²³ ta zarra.\n\nBu son **Avogadro doimiysi** deyiladi. Turli moddalarning bir moli turlicha massaga ega, chunki ularning zarralari turlicha og'irlikda: 18 g suv, 27 g alyuminiy va 197 g oltinda zarralar soni bir xil.\n\nMasalalarda uchta kattalik bog'lanadi: massa m, molyar massa M va miqdor ν = m/M. Zarralar sonini topish uchun ν ni N_A ga ko'paytirish kifoya.\n\n### Hayotiy misol\nAvogadro soni tasavvurga sig'maydi: bir mol guruch donasi butun O'zbekiston hududini bir necha kilometr qalinlikda qoplagan bo'lardi. Bir mol suv esa bitta ho'plamdan ham kam.",
        "formulas": [
          {
            "latex": "\\nu = \\frac{m}{M}",
            "label": "Modda miqdori"
          },
          {
            "latex": "N = \\nu N_A",
            "label": "Zarralar soni"
          },
          {
            "latex": "N_A = 6.022 \\cdot 10^{23}",
            "label": "Avogadro doimiysi, 1/mol"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\nu = \\frac{m}{M}",
          "paramA": {
            "key": "m",
            "label": "Namuna massasi m",
            "unit": "g",
            "min": 1,
            "max": 500,
            "step": 1,
            "value": 90
          },
          "paramB": {
            "key": "sub",
            "label": "Modda: 1 — suv, 2 — alyuminiy, 3 — mis, 4 — osh tuzi, 5 — oltin",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "10.25",
        "slug": "temperatura-shkalalari",
        "order": 25,
        "titleUz": "Temperatura shkalalari",
        "titleEn": "Temperature Scales",
        "difficulty": "OSON",
        "summary": "Uch termometr bitta idishga tushirilgan, lekin uch xil son ko'rsatadi. Isitganda ham ularning qadami boshqacha.",
        "keywords": [
          "temperatura",
          "selsiy",
          "kelvin",
          "farengeyt",
          "absolyut nol",
          "termometr",
          "temperature scales"
        ],
        "theory": "**Temperatura** jism qanchalik isiganini, ya'ni molekulalar qanchalik jadal harakatlanayotganini ko'rsatadi. Uni o'lchash uchun shkala kerak: ikkita tayanch nuqta tanlanadi va oralig'i teng bo'laklarga bo'linadi.\n\n**Selsiy** shkalasida muzning erishi 0, suvning qaynashi 100. **Farengeyt** shkalasida shu nuqtalar 32 va 212, ya'ni oradagi 100 gradus o'rniga 180 bo'lak bor. Shuning uchun 1 °C lik o'zgarish 1,8 °F ga teng.\n\n**Kelvin** shkalasi absolyut noldan boshlanadi: −273,15 °C dan past temperatura bo'lmaydi. Uning qadami Selsiynikiga teng, shuning uchun ΔT va Δt bir xil son. Gaz qonunlarida faqat kelvin ishlatiladi.\n\n### Hayotiy misol\nAmerikalik do'stingiz tanam 100 gradus desa, cho'chimang: 100 °F bu 37,8 °C, ya'ni yengil isitma. −40 da esa bahslashishga hojat yo'q: ikkala shkala bir xil son ko'rsatadi.",
        "formulas": [
          {
            "latex": "T = t + 273.15",
            "label": "Selsiydan Kelvinga o'tish"
          },
          {
            "latex": "t_F = 1.8 t + 32",
            "label": "Selsiydan Farengeytga o'tish"
          },
          {
            "latex": "\\Delta T = \\Delta t",
            "label": "Bir kelvin va bir gradus teng qadam"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "T = t + 273.15",
          "paramA": {
            "key": "t",
            "label": "Boshlang'ich temperatura t",
            "unit": "°C",
            "min": -200,
            "max": 150,
            "step": 0.1,
            "value": 20
          },
          "paramB": {
            "key": "d",
            "label": "O'zgarish Δt",
            "unit": "°C",
            "min": 0,
            "max": 50,
            "step": 1,
            "value": 0
          }
        }
      },
      {
        "code": "10.26",
        "slug": "izobarik-jarayon",
        "order": 26,
        "titleUz": "Izobarik jarayon",
        "titleEn": "Isobaric Process",
        "difficulty": "ORTA",
        "summary": "Gazni isiting: porshen tosh bilan birga ko'tariladi, lekin bosim o'zgarmaydi. V/T nisbati joyidan qimirlamaydi.",
        "keywords": [
          "izobarik jarayon",
          "gey-lyussak qonuni",
          "hajm",
          "bosim o'zgarmas",
          "porshen",
          "isobaric process"
        ],
        "theory": "**Izobarik jarayon** o'zgarmas bosimda kechadi. Porshen erkin siljisa, gaz bosimi tashqi bosim va yuk bosimining yig'indisiga teng bo'lib qolaveradi: isitganimiz bilan u ortmaydi, faqat hajm o'sadi.\n\n**Gey-Lyussak qonuni**: massasi o'zgarmas gazning hajmi absolyut temperaturaga to'g'ri proporsional. Temperatura 300 K dan 600 K ga chiqsa, hajm ikki marta ortadi. Bu yerda gradus emas, aynan kelvin kerak.\n\nKengayayotgan gaz porshenni itarib ish bajaradi: A = pΔV. Shu sababli bosim o'zgarmaganda gazni isitish uchun hajm o'zgarmagandagidan ko'proq issiqlik ketadi. V(T) grafigi — davomi nol kelvindan o'tadigan to'g'ri chiziq (**izobara**).\n\n### Hayotiy misol\nHavo sharining gorelkasi aynan shunday ishlaydi: qobiq ichidagi havo isib kengayadi, ortiqchasi pastdan chiqib ketadi va shar yengillashadi.",
        "formulas": [
          {
            "latex": "\\frac{V}{T} = const",
            "label": "Gey-Lyussak qonuni"
          },
          {
            "latex": "V_2 = V_1 \\frac{T_2}{T_1}",
            "label": "Isitgandan keyingi hajm"
          },
          {
            "latex": "A = p (V_2 - V_1)",
            "label": "Gaz bajargan ish"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\frac{V}{T} = const",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 150,
            "max": 900,
            "step": 5,
            "value": 300
          },
          "paramB": {
            "key": "m",
            "label": "Porshendagi yuk m",
            "unit": "kg",
            "min": 0,
            "max": 30,
            "step": 1,
            "value": 5
          }
        }
      },
      {
        "code": "10.27",
        "slug": "izoxorik-jarayon",
        "order": 27,
        "titleUz": "Izoxorik jarayon",
        "titleEn": "Isochoric Process",
        "difficulty": "ORTA",
        "summary": "Berk ballonni qizdiring: gazning ketadigan joyi yo'q, bosim temperaturaga ergashib o'sadi. 400 kPa da klapan ochiladi.",
        "keywords": [
          "izoxorik jarayon",
          "sharl qonuni",
          "bosim",
          "hajm o'zgarmas",
          "ballon",
          "klapan",
          "isochoric process"
        ],
        "theory": "**Izoxorik jarayon** o'zgarmas hajmda kechadi. Berk idishda molekulalar isiganda tezroq uchadi, devorga tez-tez va kuchliroq uriladi, natijada bosim ortadi.\n\n**Sharl qonuni**: o'zgarmas hajmda gaz bosimi absolyut temperaturaga to'g'ri proporsional. p(T) grafigi — to'g'ri chiziq (**izoxora**), uning davomi nol kelvinga boradi: bosim nolga aylanadigan temperatura absolyut noldir.\n\nPorshen siljimagani uchun gaz ish bajarmaydi va berilgan issiqlikning hammasi ichki energiyaga aylanadi. Shu sababli berk idishdagi gaz ochiq idishdagidan tezroq isiydi.\n\n### Hayotiy misol\nAerozol ballonidagi «quyoshda qoldirmang, olovga tashlamang» yozuvi shu qonun haqida: 300 K dan 600 K ga qizdirilgan ballonda bosim ikki barobar ortadi va u portlashi mumkin. Avtomobil shinasi ham yozda ko'proq shishadi.",
        "formulas": [
          {
            "latex": "\\frac{p}{T} = const",
            "label": "Sharl qonuni"
          },
          {
            "latex": "p_2 = p_1 \\frac{T_2}{T_1}",
            "label": "Isitgandan keyingi bosim"
          },
          {
            "latex": "A = 0,\\quad Q = \\Delta U",
            "label": "Hajm o'zgarmasa, ish bajarilmaydi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "\\frac{p}{T} = const",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 100,
            "max": 900,
            "step": 5,
            "value": 300
          },
          "paramB": {
            "key": "p1",
            "label": "300 K dagi bosim p₁",
            "unit": "kPa",
            "min": 50,
            "max": 300,
            "step": 5,
            "value": 100
          }
        }
      },
      {
        "code": "10.28",
        "slug": "izotermik-jarayon",
        "order": 28,
        "titleUz": "Izotermik jarayon",
        "titleEn": "Isothermal Process",
        "difficulty": "ORTA",
        "summary": "Shprits uchini yoping va porshenni bosing: hajm ikki marta kamaysa, bosim ikki marta ortadi. Buni barmog'ingiz ham sezadi.",
        "keywords": [
          "izotermik jarayon",
          "boyl-mariott qonuni",
          "izoterma",
          "shprits",
          "bosim",
          "hajm",
          "isothermal process"
        ],
        "theory": "**Izotermik jarayon** o'zgarmas temperaturada kechadi. Buning uchun gaz atrofdagi suv yoki havo bilan issiqlik almashib turishi, porshen esa sekin siljishi kerak.\n\n**Boyl–Mariott qonuni**: temperatura o'zgarmasa, gaz bosimi va hajmining ko'paytmasi o'zgarmaydi. Hajm ikki marta kamaysa, molekulalar devorga ikki marta tez-tez uriladi va bosim ikki marta ortadi.\n\np(V) grafigi — giperbola, u **izoterma** deyiladi. Temperatura qancha baland bo'lsa, izoterma shuncha yuqorida yotadi. Ideal gazning ichki energiyasi bu jarayonda o'zgarmaydi: berilgan issiqlik to'liq ishga aylanadi.\n\n### Hayotiy misol\nNafas olish shu qonunga tayanadi: diafragma pastga tushib o'pka hajmini oshiradi, bosim biroz pasayadi va havo o'zi kirib keladi. Suv ostidan ko'tarilayotgan g'avvosning nafasini ushlab turmasligi ham shundan: 10 m chuqurlikdan chiqishda havo hajmi ikki barobar kengayadi.",
        "formulas": [
          {
            "latex": "p V = const",
            "label": "Boyl–Mariott qonuni"
          },
          {
            "latex": "p_2 = p_1 \\frac{V_1}{V_2}",
            "label": "Siqilgandan keyingi bosim"
          },
          {
            "latex": "A = p_1 V_1 \\ln \\frac{V_2}{V_1}",
            "label": "Izotermik kengayish ishi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p V = const",
          "paramA": {
            "key": "V",
            "label": "Hajm V",
            "unit": "ml",
            "min": 10,
            "max": 120,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "T",
            "label": "Suv temperaturasi T",
            "unit": "K",
            "min": 275,
            "max": 370,
            "step": 5,
            "value": 300
          }
        }
      },
      {
        "code": "10.29",
        "slug": "dalton-qonuni",
        "order": 29,
        "titleUz": "Dalton qonuni",
        "titleEn": "Dalton's Law",
        "difficulty": "ORTA",
        "summary": "Uch xil gazni bitta idishga qo'shing: har biri go'yo yolg'iz turgandek bosim beradi, manometr esa yig'indini ko'rsatadi.",
        "keywords": [
          "dalton qonuni",
          "parsial bosim",
          "gazlar aralashmasi",
          "azot",
          "kislorod",
          "havo",
          "dalton's law"
        ],
        "theory": "Bitta idishga bir necha gaz solinsa, ularning molekulalari bir-biriga deyarli xalaqit bermaydi: orasi juda uzoq. Har bir gaz idish devoriga xuddi **yolg'iz o'zi turgandek** bosim beradi. Bu uning **parsial bosimi** deyiladi.\n\n**Dalton qonuni**: kimyoviy ta'sirlashmaydigan gazlar aralashmasining bosimi parsial bosimlar yig'indisiga teng. Bosim faqat molekulalar soniga bog'liq, ularning turiga emas: bir mol yengil azot ham, bir mol og'ir karbonat angidrid ham bir xil bosim beradi.\n\nDengiz sathidagi havoda 101 kPa bosimning taxminan 79 kPa qismi azotga, 21 kPa qismi kislorodga to'g'ri keladi.\n\n### Hayotiy misol\nOrganizm uchun aynan kislorodning parsial bosimi muhim. Everest cho'qqisida havo tarkibi o'zgarmaydi, lekin kislorod bosimi uch marta kam, shuning uchun alpinist ballon oladi. Chuqurga sho'ng'uvchi g'avvos esa kislorodi kamaytirilgan aralashma bilan nafas oladi.",
        "formulas": [
          {
            "latex": "p = p_1 + p_2 + p_3",
            "label": "Aralashma bosimi"
          },
          {
            "latex": "p_i = \\frac{\\nu_i R T}{V}",
            "label": "Parsial bosim"
          },
          {
            "latex": "\\frac{p_i}{p} = \\frac{\\nu_i}{\\nu}",
            "label": "Bosim ulushi mol ulushiga teng"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p = p_1 + p_2 + p_3",
          "paramA": {
            "key": "n1",
            "label": "Azot miqdori ν₁",
            "unit": "mol",
            "min": 0,
            "max": 0.8,
            "step": 0.01,
            "value": 0.3
          },
          "paramB": {
            "key": "n2",
            "label": "Kislorod miqdori ν₂",
            "unit": "mol",
            "min": 0,
            "max": 0.8,
            "step": 0.01,
            "value": 0.1
          }
        }
      },
      {
        "code": "10.30",
        "slug": "solishtirma-issiqlik-sigimi",
        "order": 30,
        "titleUz": "Solishtirma issiqlik sig'imi",
        "titleEn": "Specific Heat Capacity",
        "difficulty": "ORTA",
        "summary": "Ikkita bir xil isitgich, teng massalar: mis bir zumda qizib ketadi, suv esa hali iliq. Nega dengiz bo'yida qish yumshoq?",
        "keywords": [
          "solishtirma issiqlik sig'imi",
          "issiqlik miqdori",
          "isitish",
          "suv",
          "metall",
          "specific heat capacity"
        ],
        "theory": "**Solishtirma issiqlik sig'imi** 1 kg moddani 1 °C ga isitish uchun qancha issiqlik kerakligini ko'rsatadi. U moddaning o'z xossasi: suvniki 4200 J/(kg·K), temirniki 460, misniki 380.\n\nIssiqlik miqdori uch narsaga bog'liq: massa, temperatura o'zgarishi va modda turi. Bir xil isitgich ustida teng massali suv va mis tursa, mis taxminan **11 marta tez** isiydi.\n\nSuvning issiqlik sig'imi deyarli barcha tanish moddalardan katta. Shuning uchun u issiqlikni ko'p yig'adi va sekin beradi. Avtomobil motorini ham, xonadagi isitish batareyasini ham suv bilan to'ldirishadi.\n\n### Hayotiy misol\nDengiz yozda issiqlikni yutib, qishda qaytaradi, shu sababli qirg'oqda qish yumshoq. Toshkent atrofi esa dengizdan uzoq: yer tez isib, tez soviydi, kecha va kunduz farqi katta bo'ladi.",
        "formulas": [
          {
            "latex": "Q = c m \\Delta t",
            "label": "Isitish uchun kerakli issiqlik"
          },
          {
            "latex": "c = \\frac{Q}{m \\Delta t}",
            "label": "Solishtirma issiqlik sig'imi"
          },
          {
            "latex": "Q = P t",
            "label": "Isitgich bergan issiqlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = c m \\Delta t",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "kg",
            "min": 0.1,
            "max": 3,
            "step": 0.1,
            "value": 0.5
          },
          "paramB": {
            "key": "sub",
            "label": "Modda: 1 — suv, 2 — yog', 3 — alyuminiy, 4 — temir, 5 — mis",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 3
          }
        }
      },
      {
        "code": "10.31",
        "slug": "issiqlik-balansi",
        "order": 31,
        "titleUz": "Issiqlik balansi",
        "titleEn": "Heat Balance",
        "difficulty": "ORTA",
        "summary": "Issiq suvni sovug'iga quying va natijani oldindan ayting. Issiq suv yo'qotgan issiqlik sovuq suv olganiga teng.",
        "keywords": [
          "issiqlik balansi",
          "issiqlik almashinish",
          "kalorimetr",
          "aralashtirish",
          "muvozanat",
          "heat balance"
        ],
        "theory": "Turli temperaturadagi jismlar tegib tursa, issiqlik doim issig'idan sovug'iga o'tadi va temperaturalar tenglashguncha davom etadi. Bu holat **issiqlik muvozanati** deyiladi.\n\nAgar tashqariga issiqlik chiqmasa, issiq jism bergan issiqlik sovuq jism olganiga teng. Bu **issiqlik balansi tenglamasi** — energiyaning saqlanish qonunining bir ko'rinishi.\n\nSuvga suv quyilganda natija massalarga qarab o'rtacha qiymat bo'ladi: teng massali 80 °C va 10 °C li suv 45 °C beradi. Issiq suv uch marta ko'p bo'lsa, javob 80 °C ga yaqinlashadi. Hech qachon 80 dan oshmaydi va 10 dan pasaymaydi.\n\n### Hayotiy misol\nTajribani **kalorimetrda** o'tkazishadi: ikki devorli idish issiqlikni saqlab qoladi. Chaqaloqni cho'miltirish uchun 37 °C li suv tayyorlayotgan ona ham aslida shu tenglamani yechadi.",
        "formulas": [
          {
            "latex": "c_1 m_1 (t_1 - t) = c_2 m_2 (t - t_2)",
            "label": "Issiqlik balansi tenglamasi"
          },
          {
            "latex": "t = \\frac{m_1 t_1 + m_2 t_2}{m_1 + m_2}",
            "label": "Suv aralashmasining temperaturasi"
          },
          {
            "latex": "Q_1 + Q_2 = 0",
            "label": "Yopiq sistemada energiya saqlanadi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "c_1 m_1 (t_1 - t) = c_2 m_2 (t - t_2)",
          "paramA": {
            "key": "m1",
            "label": "Issiq suv massasi m₁",
            "unit": "kg",
            "min": 0.1,
            "max": 3,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "t1",
            "label": "Issiq suv temperaturasi t₁",
            "unit": "°C",
            "min": 50,
            "max": 100,
            "step": 1,
            "value": 80
          }
        }
      },
      {
        "code": "10.32",
        "slug": "birinchi-qonun-izojarayonlarda",
        "order": 32,
        "titleUz": "Birinchi qonun izojarayonlarda",
        "titleEn": "First Law in Isoprocesses",
        "difficulty": "QIYIN",
        "summary": "Bir xil issiqlik to'rt xil jarayonda to'rt xil taqsimlanadi: goh gazni isitadi, goh porshenni ko'taradi, goh ikkalasini.",
        "keywords": [
          "termodinamika birinchi qonuni",
          "izojarayon",
          "ichki energiya",
          "ish",
          "adiabatik",
          "izotermik",
          "first law in isoprocesses"
        ],
        "theory": "Termodinamikaning birinchi qonuni energiya hisob-kitobidir: gazga berilgan issiqlik uning **ichki energiyasini oshirishga** va **ish bajarishga** sarflanadi. Har bir izojarayonda bu bo'linish o'zgacha.\n\n**Izoxorik**: porshen mahkamlangan, ish yo'q, hamma issiqlik gazni isitadi. **Izotermik**: temperatura o'zgarmaydi, hamma issiqlik ishga aylanadi. **Izobarik**: bir atomli gazda issiqlikning 60 foizi isitishga, 40 foizi ishga ketadi.\n\n**Adiabatik** jarayonda issiqlik umuman berilmaydi. Gaz kengayib ish bajaradi, energiyani o'z zaxirasidan oladi va soviydi. Siqilganda esa aksincha, qiziydi.\n\n### Hayotiy misol\nVelosiped nasosi tez bosilganda isib ketadi: bu deyarli adiabatik siqilish. Gaz ballonidan otilib chiqqan havo esa soviydi va jo'mrakda qirov paydo bo'ladi.",
        "formulas": [
          {
            "latex": "Q = \\Delta U + A",
            "label": "Termodinamikaning birinchi qonuni"
          },
          {
            "latex": "\\Delta U = \\frac{3}{2} \\nu R \\Delta T",
            "label": "Ichki energiya o'zgarishi"
          },
          {
            "latex": "A = \\nu R T \\ln \\frac{V_2}{V_1}",
            "label": "Izotermik ish"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = \\Delta U + A",
          "paramA": {
            "key": "Q",
            "label": "Issiqlik yoki ish Q",
            "unit": "J",
            "min": 0,
            "max": 2500,
            "step": 50,
            "value": 1000
          },
          "paramB": {
            "key": "n",
            "label": "Jarayon: 1 — izobarik, 2 — izoxorik, 3 — izotermik, 4 — adiabatik",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "10.33",
        "slug": "qaynash",
        "order": 33,
        "titleUz": "Qaynash",
        "titleEn": "Boiling",
        "difficulty": "ORTA",
        "summary": "Nasos bilan havoni so'rib oling: suv qo'l kuydirmaydigan darajada iliq bo'lsa ham qaynay boshlaydi.",
        "keywords": [
          "qaynash",
          "bug' bosimi",
          "qaynash temperaturasi",
          "vakuum",
          "bosimli qozon",
          "balandlik",
          "boiling"
        ],
        "theory": "Suv istalgan temperaturada sirtidan bug'lanadi. **Qaynash** esa boshqacha: bug' butun hajmda, pufakchalar ichida hosil bo'ladi. Buning uchun **to'yingan bug' bosimi tashqi bosimga tenglashishi** kerak, aks holda pufakcha ezilib ketadi.\n\nShundan muhim xulosa chiqadi: qaynash temperaturasi bosimga bog'liq. 101 kPa da u 100 °C, Everestda (33 kPa) taxminan 71 °C, vakuumda esa suv xona temperaturasida ham qaynaydi.\n\nQaynayotgan suv olov kuchaytirilgani bilan qizimaydi: qo'shimcha issiqlik bug'lanishga ketadi. Demak, ovqat qaynab turganda olovni balandlatish faqat gazni isrof qiladi.\n\n### Hayotiy misol\nBosimli qozonda bosim 200 kPa ga yetadi, suv 120 °C da qaynaydi va go'sht uch barobar tez pishadi. Tog'da esa, aksincha, tuxum qattiq bo'lib pishmay qiynaydi.",
        "formulas": [
          {
            "latex": "p_b(t_q) = p",
            "label": "Qaynash sharti"
          },
          {
            "latex": "Q = L m",
            "label": "Bug'lanishga ketadigan issiqlik"
          },
          {
            "latex": "h = 44330\\left(1 - \\left(\\frac{p}{p_0}\\right)^{0.19}\\right)",
            "label": "Shu bosimga mos balandlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p_b(t_q) = p",
          "paramA": {
            "key": "p",
            "label": "Idishdagi bosim p",
            "unit": "kPa",
            "min": 2,
            "max": 200,
            "step": 1,
            "value": 101
          },
          "paramB": {
            "key": "t",
            "label": "Isitish darajasi",
            "unit": "°C",
            "min": 20,
            "max": 140,
            "step": 1,
            "value": 60
          }
        }
      },
      {
        "code": "10.34",
        "slug": "toyingan-bug",
        "order": 34,
        "titleUz": "To'yingan bug'",
        "titleEn": "Saturated Vapour",
        "difficulty": "QIYIN",
        "summary": "Porshenni bosing: bosim ortadi, ortadi va birdan to'xtaydi. Shu lahzada devorda birinchi tomchilar paydo bo'ladi.",
        "keywords": [
          "to'yingan bug'",
          "kondensatsiya",
          "bug'lanish",
          "shudring nuqtasi",
          "namlik",
          "bug' bosimi",
          "saturated vapour"
        ],
        "theory": "Berk idishdagi suv ustida ikki jarayon baravar ketadi: molekulalar suyuqlikdan uchib chiqadi (**bug'lanish**) va qaytib tushadi (**kondensatsiya**). Ikkalasi tenglashganda bug' **to'yingan** deyiladi: endi undan ortiq sig'maydi.\n\nTo'yinmagan bug'ni siqsak, u oddiy gazdek tutadi va bosimi ortadi. To'yinish nuqtasiga yetgach esa bosim ortishdan to'xtaydi: hajm kamaygan sari ortiqcha bug' suvga aylanadi. Demak, **to'yingan bug' bosimi hajmga bog'liq emas**, faqat temperaturaga bog'liq.\n\nBu bog'lanish keskin: 20 °C da 2,3 kPa, 40 °C da 7,4 kPa, 100 °C da 101 kPa. Oxirgi qiymat atmosfera bosimiga teng, shuning uchun suv aynan shunda qaynaydi.\n\n### Hayotiy misol\nTongda havo sovib, undagi bug' to'yinadi va o'tda shudring paydo bo'ladi. Sovuq oynaning terlashi ham, qozon qopqog'idagi tomchilar ham shu hodisa.",
        "formulas": [
          {
            "latex": "p_t = f(T)",
            "label": "To'yingan bug' bosimi faqat temperaturaga bog'liq"
          },
          {
            "latex": "\\varphi = \\frac{p}{p_t} \\cdot 100\\%",
            "label": "Nisbiy namlik"
          },
          {
            "latex": "p V = \\frac{m}{M} R T",
            "label": "To'yinmagan bug' uchun"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "p_t = f(T)",
          "paramA": {
            "key": "V",
            "label": "Hajm V",
            "unit": "l",
            "min": 2,
            "max": 60,
            "step": 0.5,
            "value": 40
          },
          "paramB": {
            "key": "t",
            "label": "Temperatura t",
            "unit": "°C",
            "min": 5,
            "max": 60,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "10.35",
        "slug": "kristall-va-amorf-jismlar",
        "order": 35,
        "titleUz": "Kristall va amorf jismlar",
        "titleEn": "Crystalline and Amorphous Solids",
        "difficulty": "ORTA",
        "summary": "Ikkalasini baravar qizdiring: kristall 80 °C da to'xtab turib eriydi, mum esa asta yumshab, aniq chegarasiz oqib ketadi.",
        "keywords": [
          "kristall",
          "amorf jism",
          "kristall panjara",
          "erish temperaturasi",
          "shisha",
          "mum",
          "crystalline and amorphous solids"
        ],
        "theory": "**Kristall jismda** zarralar qat'iy tartibda, takrorlanuvchi **kristall panjara** hosil qilib joylashgan. Tuz, muz, metallar va olmos shunday. **Amorf jismda** esa uzoq tartib yo'q: zarralar suyuqlikdagidek tarqoq, faqat joyida qotib qolgan. Shisha, mum, smola, qatron amorf jismlardir.\n\nFarq qizdirganda ko'rinadi. Kristallning barcha bog'lari bir xil, shuning uchun ular **bitta temperaturada** uziladi: panjara to'liq buzilmaguncha temperatura o'zgarmaydi. Amorf jismda bog'lar har xil, u asta-sekin yumshaydi.\n\nKristallning xossalari yo'nalishga bog'liq bo'lishi mumkin (**anizotropiya**): slyuda bir yo'nalishda oson qatlamlanadi. Amorf jism esa hamma tomonga bir xil.\n\n### Hayotiy misol\nShishasozning ishi amorflikka tayanadi: qizigan shisha birdan erib ketmay, plastilindek yumshaydi va uni puflab shakl berish mumkin. Muzdan bunday qilib ko'za puflab bo'lmaydi.",
        "formulas": [
          {
            "latex": "t_e = const",
            "label": "Kristall aniq temperaturada eriydi"
          },
          {
            "latex": "Q = \\lambda m",
            "label": "Erish issiqligi"
          },
          {
            "latex": "Q = c m \\Delta t",
            "label": "Erishgacha va undan keyin"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "t_e = const",
          "paramA": {
            "key": "P",
            "label": "Isitgich quvvati P",
            "unit": "W",
            "min": 20,
            "max": 200,
            "step": 10,
            "value": 40
          },
          "paramB": {
            "key": "n",
            "label": "Ko'rinish: 1 — namuna, 2 — zarralar",
            "unit": "",
            "min": 1,
            "max": 2,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "10.36",
        "slug": "yoqilgining-yonish-issiqligi",
        "order": 36,
        "titleUz": "Yoqilg'ining yonish issiqligi",
        "titleEn": "Heat of Combustion",
        "difficulty": "OSON",
        "summary": "Qozonni qaynatish uchun qancha o'tin kerak? Ko'mir, benzin va vodorod bilan solishtiring va pechning FIK ini oshiring.",
        "keywords": [
          "yoqilg'i",
          "yonish issiqligi",
          "o'tin",
          "ko'mir",
          "benzin",
          "vodorod",
          "pech",
          "heat of combustion"
        ],
        "theory": "Yonish — yoqilg'i atomlarining kislorod bilan birikishi. Bunda yangi molekulalar hosil bo'ladi va energiya ajraladi. **Solishtirma yonish issiqligi** q 1 kg yoqilg'i to'liq yonganda qancha issiqlik chiqishini ko'rsatadi: quruq o'tin 10 MJ/kg, ko'mir 29, benzin 46, vodorod 120.\n\nAjralgan issiqlikning hammasi foydali ishga ketmaydi: ko'p qismi tutun bilan chiqib ketadi va atrofni isitadi. Pechning **FIK** suvga yetgan ulushni ko'rsatadi. Ochiq gulxanda u 10–15 %, yaxshi pechda 80 % gacha.\n\nShuning uchun bir xil qozonni qaynatishga gulxanda pechdagidan bir necha barobar ko'p o'tin ketadi.\n\n### Hayotiy misol\nVodorod eng «kuchli» yoqilg'i va yonganda faqat suv hosil qiladi, shuning uchun raketalarda ishlatiladi. Ammo u juda yengil: 1 kg vodorodni oddiy sharoitda saqlash uchun 11 kub metr hajm kerak.",
        "formulas": [
          {
            "latex": "Q = q m",
            "label": "Yonishda ajralgan issiqlik"
          },
          {
            "latex": "\\eta = \\frac{Q_f}{Q}",
            "label": "Pechning FIK"
          },
          {
            "latex": "Q_f = c M (t_2 - t_1)",
            "label": "Suvga yetgan issiqlik"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#F97316",
          "formula": "Q = q m",
          "paramA": {
            "key": "m",
            "label": "Yoqilg'i massasi m",
            "unit": "kg",
            "min": 0.05,
            "max": 5,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "f",
            "label": "Yoqilg'i: 1 — o'tin, 2 — ko'mir, 3 — spirt, 4 — benzin, 5 — gaz, 6 — vodorod",
            "unit": "",
            "min": 1,
            "max": 6,
            "step": 1,
            "value": 1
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
      },
      {
        "code": "11.13",
        "slug": "elektrostatik-induksiya",
        "order": 13,
        "titleUz": "Elektrostatik induksiya",
        "titleEn": "Electrostatic induction",
        "difficulty": "ORTA",
        "summary": "Zaryadlangan tayoqcha tegmasdan metall shardagi elektronlarni bir tomonga siljitadi.",
        "keywords": [
          "elektrostatik induksiya",
          "o'tkazgich",
          "zaryad ajralishi",
          "yerga ulash",
          "electrostatic induction"
        ],
        "theory": "Metallda erkin elektronlar ko'p. Unga zaryadlangan jismni **tegizmasdan** yaqinlashtirsangiz, elektronlar siljiydi: musbat zaryadga tomon yig'iladi yoki manfiydan qochadi. Shar umuman neytral qoladi, lekin uning bir tomoni manfiy, ikkinchi tomoni musbat bo'lib qoladi.\n\nSiljish o'tkazgich ichidagi elektr maydoni nolga aylanguncha davom etadi. Bu juda tez, sekundning milliarddan bir ulushidan ham kam vaqtda sodir bo'ladi.\n\nQarama-qarshi ishorali zaryadlar tashqi zaryadga yaqinroq, shuning uchun ularning tortilishi uzoqdagilarning itarilishidan kuchliroq. Natijada neytral jism zaryadlangan jismga **har doim tortiladi**, zaryad ishorasi qanday bo'lishidan qat'i nazar.\n\nShu holatda shar bir lahzaga yerga ulansa, bir xil ishorali zaryad ketadi va shar zaryadlanib qoladi.\n\n### Hayotiy misol\nSochga ishqalangan taroq mayda qog'oz bo'laklarini tortadi, garchi ular zaryadlanmagan bo'lsa ham. Zaryadlangan bulut ostida yer sirtida qarama-qarshi zaryad to'planadi va chaqmoq uradi.",
        "formulas": [
          {
            "latex": "E_{ichki} = 0",
            "label": "O'tkazgich ichidagi maydon"
          },
          {
            "latex": "q_+ + q_- = 0",
            "label": "Shar neytral qoladi"
          },
          {
            "latex": "F = k Q^2 a \\left( \\frac{D}{(D^2 - a^2)^2} - \\frac{1}{D^3} \\right)",
            "label": "Neytral sharning tortilishi"
          },
          {
            "latex": "\\varphi = \\frac{k Q}{D}",
            "label": "Shar potensiali"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "F = k Q^2 a \\left( \\frac{D}{(D^2 - a^2)^2} - \\frac{1}{D^3} \\right)",
          "paramA": {
            "key": "Q",
            "label": "Tayoqcha zaryadi Q",
            "unit": "nC",
            "min": -100,
            "max": 100,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "d",
            "label": "Sirtgacha masofa d",
            "unit": "cm",
            "min": 2,
            "max": 30,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "11.14",
        "slug": "kirxgof-qoidalari",
        "order": 14,
        "titleUz": "Kirxgof qoidalari",
        "titleEn": "Kirchhoff's rules",
        "difficulty": "QIYIN",
        "summary": "Tarmoqlangan zanjirda toklar va kuchlanishlarni hisoblash qoidalari.",
        "keywords": [
          "Kirxgof",
          "tugun",
          "kontur",
          "tarmoqlangan zanjir",
          "Kirchhoff"
        ],
        "theory": "Zanjirda bir nechta manba va tarmoq bo'lsa, uni oddiy ketma-ket yoki parallel ulanishga keltirib bo'lmaydi. Bunday zanjirlar uchun Gustav Kirxgof 1845-yilda ikkita qoida bergan.\n\n**Birinchi qoida** — tugunga kirgan toklar yig'indisi undan chiqqan toklar yig'indisiga teng. Bu zaryad saqlanish qonunidir: zaryad tugunda to'planib qolmaydi.\n\n**Ikkinchi qoida** — yopiq konturda EYuKlar yig'indisi kuchlanish tushishlari yig'indisiga teng. Bu energiya saqlanish qonuni: zaryad konturni to'liq aylanib, boshlang'ich potensialga qaytadi.\n\nTok yo'nalishi oldindan ixtiyoriy tanlanadi. Hisobda tok manfiy chiqsa, u aslida teskari oqayotgan bo'ladi. Masalan, kuchliroq batareya kuchsizini **zaryadlashi** mumkin.\n\n### Hayotiy misol\nAvtomobil yurganda generator bir vaqtda chiroqlarni ta'minlaydi va akkumulyatorni zaryadlaydi. Dvigatel o'chganda tok teskari yo'naladi: endi chiroqlarni akkumulyator ta'minlaydi.",
        "formulas": [
          {
            "latex": "I_1 + I_2 = I_3",
            "label": "Birinchi qoida (tugun)"
          },
          {
            "latex": "\\sum \\varepsilon = \\sum I R",
            "label": "Ikkinchi qoida (kontur)"
          },
          {
            "latex": "U = \\frac{\\varepsilon_1 / R_1 + \\varepsilon_2 / R_2}{1/R_1 + 1/R_2 + 1/R_3}",
            "label": "Tugunlar orasidagi kuchlanish"
          },
          {
            "latex": "I_1 = \\frac{\\varepsilon_1 - U}{R_1}",
            "label": "Tarmoqdagi tok"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I_1 + I_2 = I_3",
          "paramA": {
            "key": "e1",
            "label": "Birinchi EYuK ε1",
            "unit": "V",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "value": 12
          },
          "paramB": {
            "key": "e2",
            "label": "Ikkinchi EYuK ε2",
            "unit": "V",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "value": 6
          }
        }
      },
      {
        "code": "11.15",
        "slug": "rc-zanjir",
        "order": 15,
        "titleUz": "RC zanjir",
        "titleEn": "RC circuit",
        "difficulty": "ORTA",
        "summary": "Kondensator rezistor orqali eksponensial zaryadlanadi va razryadlanadi.",
        "keywords": [
          "RC zanjir",
          "vaqt doimiysi",
          "zaryadlanish",
          "razryad",
          "RC circuit"
        ],
        "theory": "Kondensator batareyaga rezistor orqali ulansa, u bir zumda zaryadlanmaydi. Dastlab u bo'sh, tok eng katta. Zaryad to'plangan sari kondensator kuchlanishi ortib, tokka qarshilik ko'rsatadi va tok kamayadi. Shuning uchun kuchlanish avval tez, keyin tobora sekin o'sadi.\n\nJarayon tezligini **vaqt doimiysi** belgilaydi: u qarshilik va sig'im ko'paytmasiga teng. Bir vaqt doimiysida kondensator 63 foizga, uchtasida 95 foizga, beshtasida 99 foizdan ko'proqqa zaryadlanadi.\n\nRazryadlanish ham shu qonun bilan boradi: har bir vaqt doimiysida kuchlanish 2,72 marta kamayadi.\n\nBatareya bergan energiyaning yarmi kondensatorda saqlanadi, yarmi rezistorda issiqlikka aylanadi. Ajablanarlisi, bu nisbat qarshilik qiymatiga **bog'liq emas**.\n\n### Hayotiy misol\nFotoapparat chaqnog'i kondensatorni bir necha sekund zaryadlaydi va energiyani sekundning mingdan bir ulushida chiqaradi. Defibrillyator va avtomobil oyna tozalagichining pauzasi ham RC zanjirga asoslangan.",
        "formulas": [
          {
            "latex": "\\tau = R C",
            "label": "Vaqt doimiysi"
          },
          {
            "latex": "U = U_0 (1 - e^{-t/\\tau})",
            "label": "Zaryadlanish"
          },
          {
            "latex": "U = U_0 e^{-t/\\tau}",
            "label": "Razryadlanish"
          },
          {
            "latex": "I = \\frac{U_0}{R} e^{-t/\\tau}",
            "label": "Zaryadlash toki"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\tau = R C",
          "paramA": {
            "key": "R",
            "label": "Qarshilik R",
            "unit": "kΩ",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 10
          },
          "paramB": {
            "key": "C",
            "label": "Sig'im C",
            "unit": "μF",
            "min": 10,
            "max": 1000,
            "step": 10,
            "value": 100
          }
        }
      },
      {
        "code": "11.16",
        "slug": "ozgaruvchan-tok",
        "order": 16,
        "titleUz": "O'zgaruvchan tok",
        "titleEn": "Alternating current",
        "difficulty": "ORTA",
        "summary": "Kuchlanish sinus qonuni bilan o'zgaradi: amplituda va ta'sir etuvchi qiymat.",
        "keywords": [
          "o'zgaruvchan tok",
          "ta'sir etuvchi qiymat",
          "chastota",
          "faza",
          "alternating current"
        ],
        "theory": "O'zgaruvchan tokda kuchlanish ham, tok ham vaqt o'tishi bilan garmonik qonun bo'yicha o'zgaradi va yo'nalishini almashtirib turadi. O'zbekiston elektr tarmog'ida chastota 50 Hz: tok sekundiga 100 marta yo'nalishini o'zgartiradi.\n\nKuchlanish doim o'zgarib tursa, «220 volt» nimani bildiradi? Bu **ta'sir etuvchi qiymat**: rezistorda xuddi shunday quvvat ajratadigan o'zgarmas kuchlanish. Sinusoidal kuchlanishning amplitudasi undan 1,41 marta katta, ya'ni taxminan 311 V.\n\nRezistorda ajraladigan quvvat ham tebranadi, lekin hech qachon manfiy bo'lmaydi. Uning chastotasi tok chastotasidan ikki marta katta. Shuning uchun lampa sekundiga 100 marta miltillaydi, ko'z esa buni sezmaydi.\n\nSinusni aylanayotgan vektorning soyasi deb tasavvur qilish qulay.\n\n### Hayotiy misol\nUydagi rozetka, muzlatgich va kir yuvish mashinasi o'zgaruvchan tokda ishlaydi. Telefon zaryadlagichi esa uni o'zgarmas tokka aylantiradi.",
        "formulas": [
          {
            "latex": "u = U_m \\sin(2\\pi \\nu t)",
            "label": "Oniy kuchlanish"
          },
          {
            "latex": "U = \\frac{U_m}{\\sqrt{2}}",
            "label": "Ta'sir etuvchi kuchlanish"
          },
          {
            "latex": "T = \\frac{1}{\\nu}",
            "label": "Davr"
          },
          {
            "latex": "P = \\frac{U^2}{R}",
            "label": "O'rtacha quvvat"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "u = U_m \\sin(2\\pi \\nu t)",
          "paramA": {
            "key": "Um",
            "label": "Kuchlanish amplitudasi Um",
            "unit": "V",
            "min": 1,
            "max": 400,
            "step": 1,
            "value": 311
          },
          "paramB": {
            "key": "f",
            "label": "Chastota ν",
            "unit": "Hz",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "11.17",
        "slug": "rlc-rezonansi",
        "order": 17,
        "titleUz": "RLC rezonansi",
        "titleEn": "RLC resonance",
        "difficulty": "QIYIN",
        "summary": "Chastota xususiy chastotaga teng bo'lganda zanjirdagi tok maksimal bo'ladi.",
        "keywords": [
          "rezonans",
          "induktiv qarshilik",
          "sig'im qarshiligi",
          "impedans",
          "RLC resonance"
        ],
        "theory": "Ketma-ket ulangan rezistor, g'altak va kondensatorga o'zgaruvchan kuchlanish berilgan. G'altakning qarshiligi chastota bilan ortadi, kondensatorniki esa kamayadi. Ustiga-ustak ulardagi kuchlanishlar qarama-qarshi fazada bo'lib, bir-birini susaytiradi.\n\nBir chastotada bu ikki qarshilik tenglashadi va butunlay qoplanadi. Zanjir xuddi faqat rezistordan iboratdek bo'lib qoladi, tok esa eng katta qiymatga chiqadi. Bu **rezonans**.\n\nRezonansda g'altak va kondensatordagi kuchlanish manba kuchlanishidan bir necha marta katta bo'lishi mumkin. Shuning uchun rezonans foydali ham, xavfli ham.\n\nRezistor qarshiligi kichik bo'lsa, rezonans cho'qqisi baland va tor bo'ladi: zanjir faqat bitta chastotani tanlaydi. Katta qarshilikda cho'qqi past va keng.\n\n### Hayotiy misol\nRadioni sozlaganingizda siz kondensator sig'imini o'zgartirib, zanjirning xususiy chastotasini kerakli stansiya chastotasiga tenglaysiz. Metall detektor va simsiz zaryadlagich ham rezonansdan foydalanadi.",
        "formulas": [
          {
            "latex": "Z = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}",
            "label": "To'liq qarshilik"
          },
          {
            "latex": "I = \\frac{U}{Z}",
            "label": "Tok kuchi"
          },
          {
            "latex": "\\nu_0 = \\frac{1}{2\\pi \\sqrt{L C}}",
            "label": "Rezonans chastotasi (Tomson)"
          },
          {
            "latex": "\\tan\\varphi = \\frac{\\omega L - \\frac{1}{\\omega C}}{R}",
            "label": "Fazalar siljishi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "I = \\frac{U}{Z}",
          "paramA": {
            "key": "f",
            "label": "Chastota ν",
            "unit": "Hz",
            "min": 20,
            "max": 500,
            "step": 1,
            "value": 120
          },
          "paramB": {
            "key": "R",
            "label": "Qarshilik R",
            "unit": "Ω",
            "min": 5,
            "max": 200,
            "step": 1,
            "value": 30
          }
        }
      },
      {
        "code": "11.18",
        "slug": "transformator",
        "order": 18,
        "titleUz": "Transformator",
        "titleEn": "Transformer",
        "difficulty": "ORTA",
        "summary": "O'zgaruvchan kuchlanishni o'ramlar soni nisbatida oshiradi yoki kamaytiradi.",
        "keywords": [
          "transformator",
          "o'ramlar soni",
          "magnit oqimi",
          "kuchlanish",
          "transformer"
        ],
        "theory": "Transformator umumiy temir o'zakka o'ralgan ikki g'altakdan iborat. Birlamchi g'altakdagi o'zgaruvchan tok o'zakda o'zgaruvchan magnit oqimi hosil qiladi. Shu oqim ikkilamchi g'altakni ham kesib o'tib, unda EYuK induksiyalaydi. G'altaklar bir-biriga elektr jihatdan **ulanmagan**, energiya magnit maydon orqali uzatiladi.\n\nHar bir o'ramda bir xil EYuK hosil bo'ladi, shuning uchun kuchlanishlar nisbati o'ramlar soni nisbatiga teng. Kuchlanish necha marta ortsa, tok deyarli shuncha marta kamayadi: energiya yo'qdan paydo bo'lmaydi.\n\nTransformator o'zgarmas tokda ishlamaydi, chunki oqim o'zgarmasa, induksiya ham bo'lmaydi.\n\nKatta transformatorlarning foydali ish koeffitsiyenti 98–99 foizga yetadi.\n\n### Hayotiy misol\nElektr stansiyasidan chiqqan kuchlanish yuzlab kilovoltgacha oshiriladi: tok kamayadi va simlardagi isrof yuzlab marta kichrayadi. Shahar yonida u bosqichma-bosqich 220 voltgacha tushiriladi.",
        "formulas": [
          {
            "latex": "\\frac{U_1}{U_2} = \\frac{N_1}{N_2}",
            "label": "Transformatsiya koeffitsiyenti"
          },
          {
            "latex": "U_1 I_1 = U_2 I_2",
            "label": "Ideal transformator quvvati"
          },
          {
            "latex": "\\varepsilon = -N \\frac{\\Delta\\Phi}{\\Delta t}",
            "label": "Induksiya EYuK"
          },
          {
            "latex": "P_{isrof} = I^2 R",
            "label": "Simlardagi isrof"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\frac{U_1}{U_2} = \\frac{N_1}{N_2}",
          "paramA": {
            "key": "n2",
            "label": "Ikkilamchi o'ramlar N2",
            "unit": "",
            "min": 10,
            "max": 2000,
            "step": 10,
            "value": 250
          },
          "paramB": {
            "key": "U1",
            "label": "Birlamchi kuchlanish U1",
            "unit": "V",
            "min": 10,
            "max": 400,
            "step": 5,
            "value": 220
          }
        }
      },
      {
        "code": "11.19",
        "slug": "generator-va-elektr-dvigatel",
        "order": 19,
        "titleUz": "Generator va elektr dvigatel",
        "titleEn": "Generator and electric motor",
        "difficulty": "ORTA",
        "summary": "Bitta qurilma, ikki vazifa: aylanishdan tok va tokdan aylanish.",
        "keywords": [
          "generator",
          "elektr dvigatel",
          "induksiya",
          "ramka",
          "electric motor"
        ],
        "theory": "Magnit maydonda aylanayotgan ramka ichidan o'tuvchi magnit oqimi doim o'zgarib turadi. Faradey qonuniga ko'ra ramkada o'zgaruvchan EYuK hosil bo'ladi: bu **generator**, u mexanik energiyani elektr energiyasiga aylantiradi.\n\nEndi teskarisini qiling: ramkadan tok o'tkazing. Amper kuchi uning ikki tomonini qarama-qarshi yo'nalishda itaradi va ramka aylanadi. Bu **elektr dvigatel**. Kollektor har yarim aylanishda tok yo'nalishini almashtiradi, aks holda ramka tebranib to'xtab qolardi.\n\nTuzilishi bir xil bo'lgani uchun bitta mashina ham generator, ham dvigatel bo'la oladi. EYuK amplitudasi o'ramlar soniga, maydonga, ramka yuzasiga va aylanish tezligiga proporsional.\n\n### Hayotiy misol\nElektromobil tezlanganda motor dvigatel bo'lib ishlaydi, tormozlanganda esa generatorga aylanib, batareyani zaryadlaydi. GES, IES va shamol elektr stansiyalarining hammasida generatorni turbina aylantiradi.",
        "formulas": [
          {
            "latex": "\\varepsilon = N B S \\omega \\sin\\omega t",
            "label": "Generator EYuK"
          },
          {
            "latex": "\\varepsilon_m = 2\\pi \\nu N B S",
            "label": "EYuK amplitudasi"
          },
          {
            "latex": "M = N B I S \\sin\\alpha",
            "label": "Dvigatel momenti"
          },
          {
            "latex": "\\Phi = B S \\cos\\omega t",
            "label": "Ramkadan o'tuvchi oqim"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varepsilon = N B S \\omega \\sin\\omega t",
          "paramA": {
            "key": "B",
            "label": "Magnit induksiya B",
            "unit": "T",
            "min": 0.01,
            "max": 1,
            "step": 0.01,
            "value": 0.2
          },
          "paramB": {
            "key": "f",
            "label": "Aylanish chastotasi ν",
            "unit": "Hz",
            "min": 0.5,
            "max": 50,
            "step": 0.5,
            "value": 10
          }
        }
      },
      {
        "code": "11.20",
        "slug": "elektromagnit-tolqinlar",
        "order": 20,
        "titleUz": "Elektromagnit to'lqinlar",
        "titleEn": "Electromagnetic waves",
        "difficulty": "ORTA",
        "summary": "Elektr va magnit maydonlari bir-birini hosil qilib, yorug'lik tezligida tarqaladi.",
        "keywords": [
          "elektromagnit to'lqin",
          "Maksvell",
          "Gers",
          "radioto'lqin",
          "electromagnetic wave"
        ],
        "theory": "O'zgaruvchan magnit maydon elektr maydonni, o'zgaruvchan elektr maydon esa magnit maydonni hosil qiladi. Jeyms Maksvell 1865-yilda bu zanjir bo'shliqda ham davom etishini va to'lqin bo'lib tarqalishini ko'rsatgan. Hisoblangan tezlik yorug'lik tezligiga teng chiqqan: demak, yorug'lik ham elektromagnit to'lqin.\n\nElektr maydon, magnit maydon va tarqalish yo'nalishi o'zaro **perpendikulyar**. Ikkala maydon bir vaqtda maksimumga chiqadi va bir vaqtda nolga aylanadi. To'lqin ko'ndalang bo'lib, unga hech qanday muhit kerak emas.\n\nRadioto'lqin, mikroto'lqin, infraqizil nur, ko'rinadigan yorug'lik, ultrabinafsha, rentgen va gamma-nurlar bir-biridan faqat chastotasi bilan farq qiladi. Bo'shliqda ularning tezligi bir xil.\n\n### Hayotiy misol\nGenrix Gers 1888-yilda bu to'lqinlarni birinchi marta laboratoriyada hosil qilgan. Bugun FM radio 100 MHz, Wi-Fi 2,4 yoki 5 GHz, mikroto'lqinli pech 2,45 GHz chastotada ishlaydi.",
        "formulas": [
          {
            "latex": "c = \\lambda \\nu",
            "label": "To'lqin tezligi"
          },
          {
            "latex": "c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}",
            "label": "Bo'shliqdagi tezlik"
          },
          {
            "latex": "B = \\frac{E}{c}",
            "label": "Maydonlar nisbati"
          },
          {
            "latex": "I = \\frac{c \\varepsilon_0 E_0^2}{2}",
            "label": "O'rtacha intensivlik"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "c = \\lambda \\nu",
          "paramA": {
            "key": "f",
            "label": "Chastota ν",
            "unit": "MHz",
            "min": 1,
            "max": 3000,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "E0",
            "label": "Elektr maydon amplitudasi E0",
            "unit": "V/m",
            "min": 1,
            "max": 1000,
            "step": 1,
            "value": 100
          }
        }
      },
      {
        "code": "11.21",
        "slug": "diod-va-tranzistor",
        "order": 21,
        "titleUz": "Diod va tranzistor",
        "titleEn": "Diode and transistor",
        "difficulty": "QIYIN",
        "summary": "p-n o'tish tokni bir tomonga o'tkazadi, tranzistor esa kichik tok bilan kattasini boshqaradi.",
        "keywords": [
          "yarimo'tkazgich",
          "p-n o'tish",
          "diod",
          "tranzistor",
          "semiconductor"
        ],
        "theory": "Kremniyga ozgina aralashma qo'shib, unda erkin elektronlari ko'p (n-tur) yoki kovaklari ko'p (p-tur) soha hosil qilinadi. Ular tutashgan joyda **p-n o'tish** paydo bo'ladi: chegarada elektron va kovaklar qo'shilib, zaryad tashuvchisiz to'siq qatlam qoladi.\n\nTo'g'ri ulanganda kuchlanish bu qatlamni yupqalashtiradi va taxminan 0,6–0,7 V da tok keskin o'sadi. Teskari ulanganda qatlam kengayadi va tok deyarli o'tmaydi. Bu **diod** — tok uchun bir tomonlama eshik.\n\n**Tranzistor** uch qatlamdan iborat: emitter, baza va kollektor. Bazaga berilgan kichik tok emitterdan kollektorga o'tayotgan ancha katta tokni boshqaradi. Kuchaytirish koeffitsiyenti odatda 50–300. Tranzistor kuchaytirgich ham, tez ochilib-yopiladigan kalit ham bo'la oladi.\n\n### Hayotiy misol\nZaryadlagichdagi diodlar o'zgaruvchan tokni to'g'rilaydi, svetodiod esa tokni yorug'likka aylantiradi. Smartfon protsessorida o'n milliarddan ortiq tranzistor bor.",
        "formulas": [
          {
            "latex": "I = I_s \\left(e^{\\frac{e U}{k T}} - 1\\right)",
            "label": "Diodning volt-amper xarakteristikasi"
          },
          {
            "latex": "I_K = \\beta I_B",
            "label": "Kollektor toki"
          },
          {
            "latex": "I_E = I_B + I_K",
            "label": "Emitter toki"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I = I_s \\left(e^{\\frac{e U}{k T}} - 1\\right)",
          "paramA": {
            "key": "U",
            "label": "Dioddagi kuchlanish U",
            "unit": "V",
            "min": -2,
            "max": 0.75,
            "step": 0.01,
            "value": 0.65
          },
          "paramB": {
            "key": "Ib",
            "label": "Baza toki Ib",
            "unit": "μA",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "11.22",
        "slug": "elektroliz",
        "order": 22,
        "titleUz": "Elektroliz",
        "titleEn": "Electrolysis",
        "difficulty": "ORTA",
        "summary": "Eritmadan o'tgan zaryad qancha ko'p bo'lsa, elektrodda shuncha ko'p modda ajraladi.",
        "keywords": [
          "elektroliz",
          "Faradey qonuni",
          "ionlar",
          "katod",
          "electrolysis"
        ],
        "theory": "Mis kuporosi eritmasida mis ionlari musbat, sulfat ionlari manfiy zaryadlangan. Eritmaga ikki elektrod tushirib, kuchlanish berilsa, ionlar harakatga keladi: musbatlari katodga, manfiylari anodga boradi. Metalldan farqli ravishda bu yerda tokni elektronlar emas, **ionlar** tashiydi.\n\nKatodga yetgan mis ioni ikki elektron olib, neytral atomga aylanadi va elektrodga o'tirib qoladi. Anod misdan bo'lsa, u asta-sekin erib, eritmani ionlar bilan to'ldirib turadi.\n\nMaykl Faradey 1833-yilda ajralgan massa faqat o'tgan **zaryadga** bog'liq ekanini topgan: tok ikki marta katta bo'lsa yoki vaqt ikki marta uzoq bo'lsa, massa ham ikki marta ortadi. Bu elektr zaryadi alohida ulushlardan iborat ekaniga birinchi ishoralardan edi.\n\n### Hayotiy misol\nBuyumlarni xrom, nikel yoki oltin bilan qoplash, toza mis va alyuminiy olish elektrolizga asoslangan. Suvni elektroliz qilib, «yashil» vodorod yoqilg'isi olinadi.",
        "formulas": [
          {
            "latex": "m = k I t",
            "label": "Faradeyning birinchi qonuni"
          },
          {
            "latex": "k = \\frac{M}{F n}",
            "label": "Elektrokimyoviy ekvivalent"
          },
          {
            "latex": "F = e N_A = 96485\\ \\text{C/mol}",
            "label": "Faradey doimiysi"
          },
          {
            "latex": "q = I t",
            "label": "O'tgan zaryad"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "m = k I t",
          "paramA": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "t",
            "label": "Elektroliz vaqti",
            "unit": "min",
            "min": 1,
            "max": 120,
            "step": 1,
            "value": 30
          }
        }
      },
      {
        "code": "11.23",
        "slug": "potensial-relyefi",
        "order": 23,
        "titleUz": "Nuqtaviy zaryadlar potensiali",
        "titleEn": "Potential of Point Charges",
        "difficulty": "ORTA",
        "summary": "Elektr potensiali relyef ko'rinishida: musbat zaryad tog', manfiy zaryad chuqur hosil qiladi, sinov zaryadi esa shu yerda shardek dumalaydi.",
        "keywords": [
          "potensial",
          "ekvipotensial chiziq",
          "nuqtaviy zaryad",
          "maydon ishi",
          "superpozitsiya",
          "electric potential"
        ],
        "theory": "Potensial birlik musbat zaryadning maydondagi potensial energiyasini bildiradi. Nuqtaviy zaryad potensiali masofaga **teskari mutanosib** kamayadi, bir nechta zaryadning potensiallari esa oddiy sonlardek **qo'shiladi**: kuchlardan farqli ravishda bu yerda yo'nalish haqida o'ylash shart emas.\n\nPotensialni relyef sifatida tasavvur qilish qulay. Musbat zaryad ustida tog', manfiy zaryad ustida chuqur hosil bo'ladi. Musbat sinov zaryadi xuddi shardek tepadan pastga «dumalaydi»; qiyalik qancha tik bo'lsa, unga ta'sir qiladigan kuch shuncha katta. Bir xil balandlikdagi nuqtalar **ekvipotensial chiziq** hosil qiladi, kuch chiziqlari ularga doim tik.\n\nMaydonning ishi yo'l shakliga bog'liq emas, faqat boshlang'ich va oxirgi nuqtalar potensiallari farqiga bog'liq: tog'dan qaysi so'qmoq bilan tushmang, balandlik farqi bir xil. Potensial nol bo'lgan joyda maydon nol bo'lishi shart emas, maydon nol bo'lgan joyda ham potensial nol bo'lishi shart emas.\n\n### Hayotiy misol\nElektrokardiogramma yurak hosil qilgan potensiallar farqining yozuvi: badanning turli nuqtalaridagi «balandliklar» farqi o'lchanadi. Qush bitta simga qo'nsa, oyoqlari orasida potensiallar farqi deyarli nol, shuning uchun u shikastlanmaydi.",
        "formulas": [
          {
            "latex": "\\varphi = k \\frac{q}{r}",
            "label": "Nuqtaviy zaryad potensiali"
          },
          {
            "latex": "\\varphi = \\varphi_1 + \\varphi_2",
            "label": "Superpozitsiya prinsipi"
          },
          {
            "latex": "A = q_0 (\\varphi_1 - \\varphi_2)",
            "label": "Maydonning ishi"
          },
          {
            "latex": "E = -\\frac{\\Delta \\varphi}{\\Delta r}",
            "label": "Kuchlanganlik va potensial"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varphi = k \\left( \\frac{q_1}{r_1} + \\frac{q_2}{r_2} \\right)",
          "paramA": {
            "key": "q1",
            "label": "Birinchi zaryad q₁",
            "unit": "nC",
            "min": -10,
            "max": 10,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "q2",
            "label": "Ikkinchi zaryad q₂",
            "unit": "nC",
            "min": -10,
            "max": 10,
            "step": 0.5,
            "value": -5
          }
        }
      },
      {
        "code": "11.24",
        "slug": "elektron-nuri",
        "order": 24,
        "titleUz": "Elektronning elektr maydonidagi harakati",
        "titleEn": "Electron Beam in an Electric Field",
        "difficulty": "QIYIN",
        "summary": "Elektron-nurli trubka ichida: tezlatilgan elektronlar plastinalar orasida og'adi va ekranda yorug' nuqta hosil qiladi.",
        "keywords": [
          "elektron nuri",
          "elektron-nurli trubka",
          "ossillograf",
          "og'diruvchi plastinalar",
          "tezlatuvchi kuchlanish",
          "cathode ray tube"
        ],
        "theory": "Qizdirilgan katoddan uchib chiqqan elektronlar anod tomon tezlashadi. Maydonning ishi kinetik energiyaga aylanadi: eU₀ = mv₀²/2. Atigi 400 V kuchlanish elektronga sekundiga qariyb **12 ming kilometr** tezlik beradi.\n\nSo'ng elektron ikki plastina orasiga kiradi. U yerda maydon tik yo'nalgan: gorizontal tezlik o'zgarmaydi, tik yo'nalishda esa elektron tekis tezlanuvchan harakatlanadi. Bu gorizontal otilgan toshning harakatiga o'xshaydi va trayektoriya **parabola** bo'ladi. Elektron manfiy zaryadlangani uchun musbat plastina tomonga og'adi.\n\nPlastinalardan chiqqach, elektron to'g'ri chiziq bo'ylab uchib, ekranga tegadi. Ekrandagi siljish og'diruvchi kuchlanishga **to'g'ri**, tezlatuvchi kuchlanishga **teskari mutanosib**. Zarraning massasi va zaryadi oxirgi formuladan qisqarib ketadi: shu kuchlanishlarda tezlatilgan istalgan zaryadli zarra xuddi shuncha og'gan bo'lardi.\n\n### Hayotiy misol\nOssillograf ekranida kuchlanish grafigi shunday chiziladi: bir juft plastina nurni yon tomonga bir tekis suradi, ikkinchisi esa o'lchanayotgan kuchlanishga mos ravishda yuqoriga va pastga og'diradi. Eski televizorlar ham ekranga elektron nuri bilan rasm chizgan.",
        "formulas": [
          {
            "latex": "v_0 = \\sqrt{\\frac{2 e U_0}{m}}",
            "label": "Tezlatilgan elektronning tezligi"
          },
          {
            "latex": "E = \\frac{U}{d}",
            "label": "Plastinalar orasidagi maydon"
          },
          {
            "latex": "y = \\frac{U L^2}{4 U_0 d}",
            "label": "Plastinalar orasidagi og'ish"
          },
          {
            "latex": "Y = \\frac{U L}{2 U_0 d} \\left( \\frac{L}{2} + l \\right)",
            "label": "Ekrandagi siljish"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "Y = \\frac{U L}{2 U_0 d} \\left( \\frac{L}{2} + l \\right)",
          "paramA": {
            "key": "U",
            "label": "Og'diruvchi kuchlanish U",
            "unit": "V",
            "min": -150,
            "max": 150,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "U0",
            "label": "Tezlatuvchi kuchlanish U₀",
            "unit": "V",
            "min": 100,
            "max": 2000,
            "step": 10,
            "value": 400
          }
        }
      },
      {
        "code": "11.25",
        "slug": "yassi-kondensator",
        "order": 25,
        "titleUz": "Yassi kondensator",
        "titleEn": "Parallel-Plate Capacitor",
        "difficulty": "ORTA",
        "summary": "Plastinalarni suring: sig'im, zaryad, kuchlanish va energiya qanday o'zgaradi? Manba ulangan va uzilgan holatda natija boshqacha.",
        "keywords": [
          "yassi kondensator",
          "sig'im",
          "plastina",
          "zaryad",
          "elektr energiyasi",
          "capacitor"
        ],
        "theory": "Bir-biriga parallel ikki metall plastina yassi kondensator hosil qiladi. Uning sig'imi plastinalar yuziga to'g'ri, ular orasidagi masofaga teskari mutanosib. Masofa kichik bo'lsa, qarama-qarshi zaryadlar bir-birini kuchliroq tortadi va o'sha kuchlanishning o'zida plastinalarga ko'proq zaryad sig'adi.\n\nEndi plastinalarni uzoqlashtiramiz. **Manba ulangan** bo'lsa, kuchlanish o'zgarmaydi: sig'im kamayadi, ortiqcha zaryad batareyaga qaytadi, energiya ham kamayadi. **Manba uzilgan** bo'lsa, zaryadning ketadigan joyi yo'q: u o'zgarmaydi, kuchlanish va energiya esa ortadi. Qo'shimcha energiyani siz berasiz: bir-birini tortayotgan plastinalarni ajratish uchun ish bajarasiz.\n\nHaqiqiy sig'imlar kichik: yuzi 200 cm² bo'lgan plastinalar 2 mm oraliqda atigi 89 pF beradi. Shuning uchun kondensatorlarda katta yuzali yupqa folga rulon qilib o'raladi va orasiga dielektrik qo'yiladi.\n\n### Hayotiy misol\nTelefonning sensorli ekrani barmoq yaqinlashganda sig'im o'zgarishini sezadi. Kondensatorli mikrofon va telefondagi akselerometrda plastinalardan biri qimirlaydi: sig'im o'zgarishi tovush yoki harakatni elektr signaliga aylantiradi.",
        "formulas": [
          {
            "latex": "C = \\frac{\\varepsilon_0 S}{d}",
            "label": "Yassi kondensator sig'imi"
          },
          {
            "latex": "q = C U",
            "label": "Plastinadagi zaryad"
          },
          {
            "latex": "W = \\frac{C U^2}{2} = \\frac{q^2}{2 C}",
            "label": "Maydon energiyasi"
          },
          {
            "latex": "E = \\frac{U}{d}",
            "label": "Plastinalar orasidagi maydon"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "C = \\frac{\\varepsilon_0 S}{d}",
          "paramA": {
            "key": "S",
            "label": "Plastina yuzi S",
            "unit": "cm²",
            "min": 50,
            "max": 400,
            "step": 10,
            "value": 200
          },
          "paramB": {
            "key": "d",
            "label": "Plastinalar oralig'i d",
            "unit": "mm",
            "min": 0.5,
            "max": 6,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "11.26",
        "slug": "dielektriklar",
        "order": 26,
        "titleUz": "Dielektriklarning qutblanishi",
        "titleEn": "Polarization of Dielectrics",
        "difficulty": "ORTA",
        "summary": "Elektr maydonga shisha yoki suv qo'ying: molekulalar maydon bo'ylab buriladi va ichkarida maydon bir necha marta susayadi.",
        "keywords": [
          "dielektrik",
          "qutblanish",
          "dipol",
          "dielektrik singdiruvchanlik",
          "bog'langan zaryad",
          "polarization"
        ],
        "theory": "Dielektrikda erkin zaryadlar yo'q, lekin uning har bir molekulasida musbat va manfiy zaryadlar bor. Tashqi maydonda ular bir-biridan biroz siljiydi yoki tayyor dipol molekulalar maydon bo'ylab buriladi. Bu hodisa **qutblanish** deyiladi.\n\nDielektrikning ichida qo'shni dipollarning ishoralari bir-birini yo'qotadi, sirtida esa **bog'langan zaryadlar** ochilib qoladi: bir tomonda musbat, ikkinchi tomonda manfiy. Ularning maydoni tashqi maydonga qarshi yo'nalgan, shuning uchun ichkarida maydon ε marta zaiflashadi. Metallda zaryadlar erkin va ular ichkaridagi maydonni butunlay yo'qotadi.\n\nQutbsiz moddalarda (parafin, polietilen) ε kichik, taxminan 2. Suv molekulasi esa tayyor dipol, shu sabab suvda ε = 81: suvda zaryadlar havodagidan 81 marta kuchsiz ta'sirlashadi.\n\n### Hayotiy misol\nOsh tuzi suvda aynan shuning uchun yaxshi eriydi: natriy va xlor ionlari orasidagi tortishish suvda juda susayib ketadi. Mikroto'lqinli pechda esa o'zgaruvchan maydon suv dipollarini sekundiga milliardlab marta buradi va ovqat isiydi.",
        "formulas": [
          {
            "latex": "E = \\frac{E_0}{\\varepsilon}",
            "label": "Dielektrik ichidagi maydon"
          },
          {
            "latex": "P = \\varepsilon_0 (\\varepsilon - 1) E",
            "label": "Qutblanganlik"
          },
          {
            "latex": "\\sigma' = P",
            "label": "Bog'langan zaryadlar zichligi"
          },
          {
            "latex": "F = \\frac{k q_1 q_2}{\\varepsilon r^2}",
            "label": "Muhitdagi Kulon kuchi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "E = \\frac{E_0}{\\varepsilon}",
          "paramA": {
            "key": "E0",
            "label": "Tashqi maydon E₀",
            "unit": "kV/m",
            "min": 0,
            "max": 300,
            "step": 5,
            "value": 120
          },
          "paramB": {
            "key": "eps",
            "label": "Dielektrik singdiruvchanlik ε",
            "unit": "",
            "min": 1,
            "max": 81,
            "step": 0.1,
            "value": 6
          }
        }
      },
      {
        "code": "11.27",
        "slug": "kondensatorlarni-ulash",
        "order": 27,
        "titleUz": "Kondensatorlarni ulash",
        "titleEn": "Connecting Capacitors",
        "difficulty": "ORTA",
        "summary": "Ikki kondensatorni parallel yoki ketma-ket ulang, zaryadlang va lampani yoqing: qaysi birida yorug'lik uzoqroq yonadi?",
        "keywords": [
          "kondensatorlarni ulash",
          "parallel ulash",
          "ketma-ket ulash",
          "umumiy sig'im",
          "razryad",
          "capacitors in series"
        ],
        "theory": "Parallel ulanganda kondensatorlarning plastinalari go'yo bitta katta plastinaga birlashadi: kuchlanish ikkalasida bir xil, zaryadlar esa qo'shiladi. Shuning uchun umumiy sig'im **sig'imlar yig'indisiga** teng.\n\nKetma-ket ulanganda ikkala kondensatorda zaryad bir xil, kuchlanish esa bo'linadi: sig'imi kichigiga **kattaroq** kuchlanish tushadi. Umumiy sig'im eng kichigidan ham kichik chiqadi. E'tibor bering: qoidalar rezistorlarnikiga teskari.\n\nZaryadlangan kondensatorlar lampaga ulansa, elektr energiyasi yorug'lik va issiqlikka aylanadi, kuchlanish esa eksponensial kamayadi. Sig'im qancha katta bo'lsa, lampa shuncha uzoq yonadi: τ = RC vaqtda kuchlanish taxminan 2,7 marta pasayadi.\n\n### Hayotiy misol\nKatta kuchlanishga chidash uchun kondensatorlar ketma-ket, ko'p energiya to'plash uchun esa parallel ulanadi. Ayrim shaharlardagi elektr avtobuslarda superkondensatorlar bekatda bir necha o'n soniyada zaryadlanib, keyingi bekatgacha yetadigan energiyani beradi.",
        "formulas": [
          {
            "latex": "C = C_1 + C_2",
            "label": "Parallel ulash"
          },
          {
            "latex": "\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2}",
            "label": "Ketma-ket ulash"
          },
          {
            "latex": "W = \\frac{C U^2}{2}",
            "label": "To'plangan energiya"
          },
          {
            "latex": "\\tau = R C",
            "label": "Razryad vaqti"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "C = C_1 + C_2",
          "paramA": {
            "key": "C1",
            "label": "Birinchi sig'im C₁",
            "unit": "μF",
            "min": 500,
            "max": 5000,
            "step": 100,
            "value": 1000
          },
          "paramB": {
            "key": "C2",
            "label": "Ikkinchi sig'im C₂",
            "unit": "μF",
            "min": 500,
            "max": 5000,
            "step": 100,
            "value": 2000
          }
        }
      },
      {
        "code": "11.28",
        "slug": "eyuk-va-ichki-qarshilik",
        "order": 28,
        "titleUz": "EYuK va ichki qarshilik",
        "titleEn": "EMF and Internal Resistance",
        "difficulty": "ORTA",
        "summary": "Yuk ulanganda batareya kuchlanishi nega pasayadi, qisqa tutashuvda tok nechaga yetadi va eng katta quvvat qachon olinadi.",
        "keywords": [
          "EYuK",
          "ichki qarshilik",
          "to'liq zanjir",
          "qisqa tutashuv",
          "batareya",
          "foydali quvvat",
          "internal resistance"
        ],
        "theory": "Batareya ichida kimyoviy kuchlar zaryadlarni ajratadi. Ularning birlik zaryadni ko'chirishda bajargan ishi **elektr yurituvchi kuch** (EYuK) deyiladi. Batareyaning o'zi ham o'tkazgich: tok uning ichidan ham o'tadi va **ichki qarshilikka** duch keladi.\n\nZanjir ochiq bo'lsa, voltmetr EYuKni ko'rsatadi. Tok oqa boshlasa, kuchlanishning bir qismi batareya ichida «yo'qoladi»: U = ε − Ir. Tok qancha katta bo'lsa, qisqichlardagi kuchlanish shuncha past. Tashqi qarshilik nol bo'lsa, **qisqa tutashuv** yuz beradi: tokni faqat ichki qarshilik cheklaydi va butun quvvat batareyani qizdiradi.\n\nFoydali quvvat R = r bo'lganda eng katta bo'ladi, lekin o'sha paytda energiyaning roppa-rosa yarmi batareya ichida isrof bo'ladi (FIK 50 %). Shuning uchun elektr stansiyalarda yuklama qarshiligi manba qarshiligidan ancha katta qilib olinadi.\n\n### Hayotiy misol\nSovuqda avtomobil akkumulyatorining ichki qarshiligi ortadi: starter yoqilganda kuchlanish keskin tushib, chiroqlar xiralashadi. Eskirgan telefon batareyasining ham ichki qarshiligi katta, shuning uchun u foizi bor bo'lsa-da to'satdan o'chib qoladi.",
        "formulas": [
          {
            "latex": "I = \\frac{\\varepsilon}{R + r}",
            "label": "To'liq zanjir uchun Om qonuni"
          },
          {
            "latex": "U = \\varepsilon - I r",
            "label": "Batareya qisqichlaridagi kuchlanish"
          },
          {
            "latex": "P_0 = \\frac{\\varepsilon^2}{4 r}",
            "label": "Eng katta foydali quvvat (R = r)"
          },
          {
            "latex": "\\eta = \\frac{R}{R + r}",
            "label": "Foydali ish koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I = \\frac{\\varepsilon}{R + r}",
          "paramA": {
            "key": "R",
            "label": "Tashqi qarshilik R",
            "unit": "Ω",
            "min": 0,
            "max": 20,
            "step": 0.1,
            "value": 6
          },
          "paramB": {
            "key": "r",
            "label": "Ichki qarshilik r",
            "unit": "Ω",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "11.29",
        "slug": "lampochka-qarshiligi",
        "order": 29,
        "titleUz": "Cho'g'lanma lampochka qarshiligi",
        "titleEn": "Resistance of an Incandescent Bulb",
        "difficulty": "ORTA",
        "summary": "Sovuq tolaning qarshiligi yonganidagidan 14 marta kichik, shuning uchun lampochka grafigi to'g'ri chiziq bo'lmaydi.",
        "keywords": [
          "lampochka",
          "volfram tola",
          "qarshilik va temperatura",
          "volt-amper xarakteristika",
          "nochiziqli element",
          "light bulb"
        ],
        "theory": "Metall qiziganda uning ionlari kuchliroq tebranadi va elektronlarga ko'proq xalaqit beradi, shuning uchun qarshilik ortadi. Volfram tola xona temperaturasidan 2700 K gacha qizisa, uning qarshiligi taxminan **14 marta** oshadi.\n\nShu sabab lampochkaning volt-amper xarakteristikasi to'g'ri chiziq emas: kuchlanish ikki marta oshsa, tok ikki martadan ancha kam ortadi. Har bir nuqtada I = U/R o'rinli, faqat R ning o'zi temperaturaga bog'liq. Bunday o'tkazgich **nochiziqli element** deyiladi.\n\nYoqilgan zahoti tola hali sovuq va qarshiligi kichik. Shuning uchun birinchi lahzada tok odatdagidan o'n martadan ko'proq katta bo'ladi. Keyin tola qiziydi, qarshiligi ortadi va tok o'z-o'zidan kamayadi: berilgan quvvat nurlanib ketayotgan quvvatga tenglashadi.\n\n### Hayotiy misol\nLampochkalar ko'pincha aynan yoqilgan paytda kuyadi: ingichkalashib qolgan joyga sovuq holatdagi katta tok zarba beradi. Qarshilikning temperaturaga bog'liqligidan foydali asbob ham yasalgan: platina simli termometr −200 dan 850 °C gacha juda aniq o'lchaydi.",
        "formulas": [
          {
            "latex": "R = R_0 \\left( \\frac{T}{T_0} \\right)^{1{,}2}",
            "label": "Volfram tolaning qarshiligi"
          },
          {
            "latex": "R = R_0 (1 + \\alpha \\Delta T)",
            "label": "Kichik oraliq uchun chiziqli qonun"
          },
          {
            "latex": "I = \\frac{U}{R}",
            "label": "Tok kuchi"
          },
          {
            "latex": "P = \\frac{U^2}{R}",
            "label": "Quvvat"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "R = R_0 \\left( \\frac{T}{T_0} \\right)^{1{,}2}",
          "paramA": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "V",
            "min": 0,
            "max": 250,
            "step": 1,
            "value": 110
          },
          "paramB": {
            "key": "Pn",
            "label": "Lampaning nominal quvvati",
            "unit": "W",
            "min": 15,
            "max": 100,
            "step": 5,
            "value": 60
          }
        }
      },
      {
        "code": "11.30",
        "slug": "uitston-koprigi",
        "order": 30,
        "titleUz": "Uitston ko'prigi",
        "titleEn": "Wheatstone Bridge",
        "difficulty": "ORTA",
        "summary": "Noma'lum qarshilikni tarozidagidek o'lchang: galvanometr nolni ko'rsatganda javob tayyor bo'ladi.",
        "keywords": [
          "Uitston ko'prigi",
          "reoxord",
          "galvanometr",
          "solishtirma qarshilik",
          "muvozanat",
          "Wheatstone bridge"
        ],
        "theory": "Uitston ko'prigi qarshilikni ampermetr va voltmetrga qaraganda ancha aniq o'lchaydi. Noma'lum sim Rₓ bilan ma'lum qarshilik R₀ ketma-ket, ularga parallel ravishda bir jinsli uzun sim — **reoxord** ulanadi. Ikki tarmoqning o'rtasini sezgir galvanometr tutashtiradi.\n\nReoxord bo'ylab surgichni sursangiz, shunday nuqta topiladiki, galvanometrdan tok o'tmaydi. Bu **muvozanat**: galvanometrning ikkala uchida potensial teng, qarshiliklar nisbati esa reoxord bo'laklari uzunliklari nisbatiga teng. Batareya kuchlanishi va galvanometr qarshiligi natijaga ta'sir qilmaydi, chunki biz tokning kattaligini emas, uning **yo'qligini** kuzatamiz.\n\nEng aniq natija surgich simning o'rtasiga yaqin turganda chiqadi: chetda uzunlikdagi 1 mm xato nisbatni ancha ko'p o'zgartiradi. Shuning uchun R₀ ni Rₓ ga yaqin qilib tanlash kerak. Topilgan qarshilikdan simning **solishtirma qarshiligi**, undan esa uning qaysi metall ekani aniqlanadi.\n\n### Hayotiy misol\nElektron tarozilar va ko'prik mustahkamligini kuzatadigan datchiklar shu sxemada ishlaydi: yuk ta'sirida cho'zilgan yupqa simning qarshiligi atigi mingdan bir ulushga o'zgaradi, lekin ko'prik buni darhol sezadi.",
        "formulas": [
          {
            "latex": "R_x = R_0 \\frac{l_1}{l_2}",
            "label": "Ko'prik muvozanati sharti"
          },
          {
            "latex": "\\rho = \\frac{\\pi d^2 R_x}{4 l}",
            "label": "Simning solishtirma qarshiligi"
          },
          {
            "latex": "R = \\rho \\frac{l}{S}",
            "label": "O'tkazgich qarshiligi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "R_x = R_0 \\frac{l_1}{l_2}",
          "paramA": {
            "key": "l1",
            "label": "Surgichning o'rni l₁",
            "unit": "cm",
            "min": 1,
            "max": 99,
            "step": 0.1,
            "value": 30
          },
          "paramB": {
            "key": "R0",
            "label": "Qarshiliklar magazini R₀",
            "unit": "Ω",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "11.31",
        "slug": "termopara",
        "order": 31,
        "titleUz": "Termopara",
        "titleEn": "Thermocouple",
        "difficulty": "ORTA",
        "summary": "Ikki xil metall simning kavsharlangan uchini qizdiring: batareyasiz elektr kuchlanishi paydo bo'ladi.",
        "keywords": [
          "termopara",
          "termo-EYuK",
          "Zeyebek effekti",
          "konstantan",
          "darajalash",
          "thermocouple"
        ],
        "theory": "Har xil metallarda erkin elektronlarning zichligi va energiyasi har xil. Ikki xil simning uchlari kavsharlanib, kavsharlar **turli temperaturada** ushlab turilsa, zanjirda elektr yurituvchi kuch hosil bo'ladi. Bu hodisani 1821-yilda Tomas Zeyebek kashf etgan va u **termoelektrik effekt** deb ataladi.\n\nTermo-EYuK juda kichik: mis–konstantan juftligi har gradusga taxminan 43 mikrovolt beradi. U faqat metallar turiga va uchlar temperaturasiga bog'liq, simlarning uzunligi va qalinligi ahamiyatsiz. Ikkala uch bir xil temperaturada bo'lsa, ular qanchalik issiq bo'lmasin, EYuK nolga teng.\n\nBir uchini 0 °C li muzli suvda ushlab, ikkinchisini o'lchanayotgan joyga tegizsangiz, millivoltmetr ko'rsatishidan temperatura topiladi. Katta oraliqda bog'lanish biroz egri chiziq bo'ladi, shuning uchun aniq o'lchashda **darajalash jadvali** ishlatiladi.\n\n### Hayotiy misol\nGaz plitasi va suv isitgichda termopara alanga bor-yo'qligini kuzatadi: olov o'chsa, kuchlanish yo'qoladi va klapan gazni yopadi. Uzoqqa uchgan kosmik apparatlarda esa yuzlab termoparalar plutoniy issiqligini o'nlab yillar davomida elektrga aylantiradi.",
        "formulas": [
          {
            "latex": "\\varepsilon = \\alpha (t_1 - t_2)",
            "label": "Termo-EYuK"
          },
          {
            "latex": "\\alpha = \\frac{\\Delta \\varepsilon}{\\Delta t}",
            "label": "Sezgirlik"
          },
          {
            "latex": "t_1 = t_2 + \\frac{\\varepsilon}{\\alpha}",
            "label": "Termopara termometr sifatida"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varepsilon = \\alpha (t_1 - t_2)",
          "paramA": {
            "key": "t1",
            "label": "Issiq uchi t₁",
            "unit": "°C",
            "min": 0,
            "max": 400,
            "step": 1,
            "value": 200
          },
          "paramB": {
            "key": "t2",
            "label": "Sovuq uchi t₂",
            "unit": "°C",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "11.32",
        "slug": "parallel-toklar",
        "order": 32,
        "titleUz": "Parallel toklarning o'zaro ta'siri",
        "titleEn": "Force Between Parallel Currents",
        "difficulty": "ORTA",
        "summary": "Yonma-yon ikki simdan tok o'tkazing: toklar bir tomonga oqsa simlar tortishadi, qarama-qarshi oqsa itarishadi.",
        "keywords": [
          "parallel toklar",
          "Amper kuchi",
          "amper ta'rifi",
          "magnit maydon",
          "tortishish",
          "parallel currents"
        ],
        "theory": "Har bir tokli sim o'z atrofida magnit maydon hosil qiladi, ikkinchi sim esa shu maydonda turibdi va unga **Amper kuchi** ta'sir qiladi. Toklar bir tomonga oqsa, simlar tortishadi, qarama-qarshi tomonga oqsa, itarishadi. Bu zaryadlardagi qoidaning teskarisi: «bir xil» toklar bir-biriga intiladi.\n\nKuch ikkala tokka to'g'ri, masofaga teskari mutanosib. Uydagi simlarda u sezilmaydi: oralig'i 1 cm bo'lgan va 10 A tok o'tayotgan simlarning har metriga atigi 2 mN kuch ta'sir qiladi. Lekin tok 1000 marta ortsa, kuch million marta ortadi: 10 kA da u har metrga **2000 N** bo'ladi.\n\n2019-yilgacha **amper** ning ta'rifi shu hodisaga asoslangan edi: bir-biridan 1 m masofadagi ikki simning har metriga 2·10⁻⁷ N kuch ta'sir qilsa, tok 1 A deb olingan. Simlar orasida bir tomonga oqayotgan toklarning maydonlari bir-birini susaytiradi, qarama-qarshi toklarniki esa kuchaytiradi.\n\n### Hayotiy misol\nPodstansiyalarda qisqa tutashuv paytida yo'g'on shinalar bir-biriga shunday kuch bilan ta'sir qiladiki, ular mustahkam izolatorlarga mahkamlanadi. Plazma ichidagi toklar ham bir-birini tortib, plazmani ingichka ipga siqadi: bu «pinch-effekt» termoyadro tajribalarida qo'llanadi.",
        "formulas": [
          {
            "latex": "\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2 \\pi d}",
            "label": "Har bir metr simga ta'sir kuchi"
          },
          {
            "latex": "B = \\frac{\\mu_0 I}{2 \\pi d}",
            "label": "To'g'ri tokning magnit maydoni"
          },
          {
            "latex": "F = B I l",
            "label": "Amper kuchi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2 \\pi d}",
          "paramA": {
            "key": "I1",
            "label": "Birinchi simdagi tok I₁",
            "unit": "A",
            "min": -100,
            "max": 100,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "I2",
            "label": "Ikkinchi simdagi tok I₂",
            "unit": "A",
            "min": -100,
            "max": 100,
            "step": 1,
            "value": 50
          }
        }
      },
      {
        "code": "11.33",
        "slug": "tangens-galvanometr",
        "order": 33,
        "titleUz": "Tangens galvanometr",
        "titleEn": "Tangent Galvanometer",
        "difficulty": "ORTA",
        "summary": "G'altak ichidagi kompas Yer va tok maydonlarini qo'shadi: strelka burchagidan Yer magnit maydoni topiladi.",
        "keywords": [
          "tangens galvanometr",
          "Yer magnit maydoni",
          "kompas",
          "g'altak maydoni",
          "tangent galvanometer"
        ],
        "theory": "Kompas strelkasi Yer magnit maydonining gorizontal qismi bo'ylab turadi. Uni tik turgan g'altakning markaziga qo'yib, g'altak tekisligini strelka bo'ylab to'g'rilaymiz. Tok yoqilsa, g'altak Yer maydoniga **tik** maydon hosil qiladi va strelka ikkala maydonning vektor yig'indisi bo'ylab buriladi.\n\nBurilish burchagining tangensi ikki maydonning nisbatiga teng. G'altak maydonini o'ramlar soni, radius va tokdan hisoblab topish mumkin, demak, bitta burchakni o'lchab, Yer maydonini aniqlaymiz. Toshkentda uning gorizontal qismi taxminan **25 μT**, to'liq maydon esa ikki baravardan ko'proq, chunki u yerga tik kirib boradi.\n\nBurchak 45° ga yaqin bo'lganda o'lchash eng aniq: 0° va 90° yaqinida bir gradusli xato natijani juda ko'p o'zgartiradi. Ekvatorga yaqin joylarda gorizontal maydon 40 μT gacha yetadi, magnit qutblarda esa deyarli nolga tushadi va kompas ishlamay qo'yadi.\n\n### Hayotiy misol\nXIX asrda tangens galvanometr tokni o'lchashning asosiy asbobi bo'lgan, telegraf liniyalari shu asbob bilan sinalgan. Bugun telefondagi magnit datchik ham Yer maydonini o'lchab, xaritada qaysi tomonga qarab turganingizni ko'rsatadi.",
        "formulas": [
          {
            "latex": "\\tan \\alpha = \\frac{\\mu_0 N I}{2 r B_0}",
            "label": "Strelkaning burilish burchagi"
          },
          {
            "latex": "B = \\frac{\\mu_0 N I}{2 r}",
            "label": "G'altak markazidagi maydon"
          },
          {
            "latex": "B_0 = \\frac{\\mu_0 N I}{2 r \\tan \\alpha}",
            "label": "Yer maydonining gorizontal qismi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\tan \\alpha = \\frac{\\mu_0 N I}{2 r B_0}",
          "paramA": {
            "key": "I",
            "label": "G'altakdagi tok I",
            "unit": "A",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "value": 0.3
          },
          "paramB": {
            "key": "N",
            "label": "G'altakdagi o'ramlar soni N",
            "unit": "",
            "min": 5,
            "max": 50,
            "step": 5,
            "value": 10
          }
        }
      },
      {
        "code": "11.34",
        "slug": "magnit-va-galtak",
        "order": 34,
        "titleUz": "Magnit va g'altak: Faradey tajribasi",
        "titleEn": "Magnet and Coil: Faraday's Experiment",
        "difficulty": "ORTA",
        "summary": "Magnitni g'altakka kiriting va chiqaring: tok faqat magnit oqim o'zgarganda paydo bo'ladi va doim shu o'zgarishga qarshilik qiladi.",
        "keywords": [
          "Faradey tajribasi",
          "elektromagnit induksiya",
          "Lens qoidasi",
          "magnit oqim",
          "g'altak",
          "Faraday's law"
        ],
        "theory": "1831-yilda Maykl Faradey g'altakka magnit kiritganda galvanometr strelkasi qimirlashini ko'rdi. Magnit qo'zg'almay tursa, u qancha kuchli bo'lmasin, tok yo'q. Tok faqat g'altak orqali o'tayotgan **magnit oqim o'zgarganda** paydo bo'ladi.\n\nEYuK oqimning o'zgarish tezligiga teng: magnit qancha tez harakatlansa, o'ramlar qancha ko'p va magnit qancha kuchli bo'lsa, kuchlanish shuncha katta. Magnit g'altak markazidan o'tayotganda oqim eng katta, lekin shu lahzada u o'zgarmaydi va EYuK **nolga** teng bo'ladi. Shuning uchun har bir o'tishda ishorasi qarama-qarshi ikkita impuls hosil bo'ladi.\n\nTokning yo'nalishini **Lens qoidasi** aytadi: g'altakdagi tok o'z maydoni bilan o'zgarishga qarshilik qiladi. Magnit yaqinlashsa, g'altak uni itaradi, uzoqlashsa, tortadi. Aks holda energiya yo'qdan paydo bo'lar edi: magnitni surayotgan qo'lning ishi elektr energiyasiga aylanadi.\n\n### Hayotiy misol\nSilkitib zaryadlanadigan fonarda magnit g'altak ichida u yoqdan-bu yoqqa sirpanadi. Elektrogitarada po'lat tor magnitli g'altak ustida tebranib, unda tok hosil qiladi. Elektr stansiyalardagi generatorlar ham shu tajribaning ulkan ko'rinishidir.",
        "formulas": [
          {
            "latex": "\\varepsilon = -\\frac{\\Delta \\Psi}{\\Delta t}",
            "label": "Elektromagnit induksiya qonuni"
          },
          {
            "latex": "\\Psi = N \\Phi",
            "label": "N o'ramli g'altakdagi to'liq oqim"
          },
          {
            "latex": "\\Phi = B S \\cos \\alpha",
            "label": "Bitta o'ramdan o'tgan magnit oqim"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varepsilon = -\\frac{\\Delta \\Psi}{\\Delta t}",
          "paramA": {
            "key": "nu",
            "label": "Magnitning tebranish chastotasi ν",
            "unit": "Hz",
            "min": 0.1,
            "max": 1.5,
            "step": 0.05,
            "value": 0.3
          },
          "paramB": {
            "key": "N",
            "label": "G'altak o'ramlari soni N",
            "unit": "",
            "min": 50,
            "max": 800,
            "step": 50,
            "value": 400
          }
        }
      },
      {
        "code": "11.35",
        "slug": "ozinduksiya",
        "order": 35,
        "titleUz": "O'zinduksiya",
        "titleEn": "Self-Induction",
        "difficulty": "ORTA",
        "summary": "G'altakka ulangan lampa nega kechikib yonadi va kalit uzilganda ikkala lampa nega birdan o'chmaydi?",
        "keywords": [
          "o'zinduksiya",
          "induktivlik",
          "g'altak",
          "vaqt doimiysi",
          "magnit energiya",
          "self-induction"
        ],
        "theory": "G'altakdagi tok o'zgarsa, uning o'z magnit maydoni ham o'zgaradi va shu g'altakning o'zida EYuK hosil qiladi. Bu **o'zinduksiya**. Lens qoidasiga ko'ra u tokning o'zgarishiga qarshilik qiladi: tok ortayotganda uni ushlab turadi, kamayayotganda esa davom ettirishga harakat qiladi.\n\nShuning uchun kalit ulanganda reostatli lampa darhol, g'altakli lampa esa **asta-sekin** yonadi. Tok τ = L/R vaqtda oxirgi qiymatining 63 % iga, 5τ da esa deyarli to'liq qiymatiga yetadi. Induktivlik mexanikadagi massaga o'xshaydi: u tokning «inertligi»ni bildiradi.\n\nKalit uzilganda g'altak to'plagan **magnit energiya** bir zumda yo'qola olmaydi. Tok ikkala lampa orqali aylanib o'tadi, birinchi lampada uning yo'nalishi teskarisiga o'zgaradi va lampalar birga so'nadi. Tokka boshqa yo'l qolmasa, kuchlanish keskin ko'tariladi va kalitda uchqun chiqadi.\n\n### Hayotiy misol\nAvtomobilning o't oldirish g'altagi shu uchqundan foydalanadi: 12 V li zanjir uzilganda 20–30 ming volt hosil bo'lib, benzinni yondiradi. Rele va motor kalitlari kuymasligi uchun esa g'altakka parallel himoya diodi qo'yiladi.",
        "formulas": [
          {
            "latex": "\\varepsilon = -L \\frac{\\Delta I}{\\Delta t}",
            "label": "O'zinduksiya EYuK"
          },
          {
            "latex": "I = I_0 \\left( 1 - e^{-t/\\tau} \\right)",
            "label": "Kalit ulangandan keyingi tok"
          },
          {
            "latex": "\\tau = \\frac{L}{R}",
            "label": "Vaqt doimiysi"
          },
          {
            "latex": "W = \\frac{L I^2}{2}",
            "label": "Magnit maydon energiyasi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I = I_0 \\left( 1 - e^{-t/\\tau} \\right)",
          "paramA": {
            "key": "L",
            "label": "G'altak induktivligi L",
            "unit": "H",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "R",
            "label": "Har bir tarmoqning qarshiligi R",
            "unit": "Ω",
            "min": 5,
            "max": 40,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "11.36",
        "slug": "zaryadning-saqlanish-qonuni",
        "order": 36,
        "titleUz": "Elektr zaryadining saqlanish qonuni",
        "titleEn": "Conservation of Electric Charge",
        "difficulty": "OSON",
        "summary": "Zaryadlangan sharni ikkinchisiga tekkizing: zaryad ular orasida qayta bo'linadi, lekin yig'indisi bir elektronga ham o'zgarmaydi.",
        "keywords": [
          "zaryad saqlanishi",
          "elektr zaryad",
          "elektron",
          "metall shar",
          "yopiq sistema",
          "conservation of electric charge"
        ],
        "theory": "Elektr zaryadi yo'qdan paydo bo'lmaydi va yo'qolib ketmaydi. Jismni ishqalaganda ham, tekkizganda ham elektronlar faqat **bir jismdan ikkinchisiga o'tadi**. Shuning uchun yopiq sistemadagi zaryadlarning algebraik yig'indisi o'zgarmaydi. Bu tabiatning eng aniq bajariladigan qonunlaridan biri.\n\nIkkita **bir xil** metall shar tekkanda umumiy zaryad teng bo'linadi: +12 nC va −4 nC bo'lsa, har birida +4 nC qoladi. Manfiy zaryad musbat zaryadning bir qismini «so'ndiradi», lekin yig'indi baribir +8 nC.\n\nSharlar har xil bo'lsa, zaryad radiuslarga proporsional taqsimlanadi, chunki tekkanda ularning potensiali tenglashadi.\n\n### Hayotiy misol\nAvtomobildan tushib eshikka qo'l tekkizganda chertki yegandek bo'lasiz: o'rindiqqa ishqalanib yig'ilgan zaryad qo'lingizdan kuzovga o'tadi. Yonilg'i quyish shoxobchasida sisternani oldin yerga ulashlari ham shundan.",
        "formulas": [
          {
            "latex": "q_1 + q_2 + ... + q_n = const",
            "label": "Yopiq sistemada zaryad saqlanadi"
          },
          {
            "latex": "q_1' = q_2' = \\frac{q_1 + q_2}{2}",
            "label": "Bir xil sharlar tekkanda"
          },
          {
            "latex": "q = N e",
            "label": "Zaryad elementar zaryadga karrali"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "q_1 + q_2 + ... + q_n = const",
          "paramA": {
            "key": "q1",
            "label": "Chap shar zaryadi q₁",
            "unit": "nC",
            "min": -20,
            "max": 20,
            "step": 1,
            "value": 12
          },
          "paramB": {
            "key": "q2",
            "label": "O'ng shar zaryadi q₂",
            "unit": "nC",
            "min": -20,
            "max": 20,
            "step": 1,
            "value": -4
          }
        }
      },
      {
        "code": "11.37",
        "slug": "tok-zichligi",
        "order": 37,
        "titleUz": "Tok zichligi",
        "titleEn": "Current Density",
        "difficulty": "ORTA",
        "summary": "Sim ichiga kiring: xuddi shu tok ingichka simda elektronlarni tezroq haydaydi va simni qizdiradi.",
        "keywords": [
          "tok zichligi",
          "kesim yuzasi",
          "erkin elektron",
          "dreyf tezligi",
          "mis sim",
          "current density"
        ],
        "theory": "**Tok zichligi** — simning bir birlik kesim yuzasidan o'tayotgan tok. Tok kuchi butun simga, tok zichligi esa simning har bir nuqtasiga tegishli kattalik. U vektor bo'lib, musbat zaryadlar harakati tomonga yo'nalgan.\n\nMetallda erkin elektronlar juda ko'p, shuning uchun ular hayratlanarli darajada **sekin** siljiydi: maishiy simda sekundiga millimetrning o'ndan bir qismicha. Lampochka esa darhol yonadi, chunki maydon simda deyarli yorug'lik tezligida tarqaladi va hamma elektronlar birdaniga qo'zg'aladi.\n\nBir xil tokda sim kesimi ikki marta kichik bo'lsa, tok zichligi va elektronlar tezligi ikki marta ortadi, sim ham kuchliroq qiziydi.\n\n### Hayotiy misol\nElektrik xonadonda simni aynan shu bo'yicha tanlaydi: mis uchun 6–10 A/mm² dan oshirmaydi. Konditsionerga ingichka sim tortilsa, devor ichida qizib, yong'inga olib kelishi mumkin.",
        "formulas": [
          {
            "latex": "j = \\frac{I}{S}",
            "label": "Tok zichligi"
          },
          {
            "latex": "j = e n v",
            "label": "Elektronlar tezligi orqali"
          },
          {
            "latex": "\\vec{j} = \\sigma \\vec{E}",
            "label": "Om qonunining differensial shakli"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "j = \\frac{I}{S}",
          "paramA": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0,
            "max": 20,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "S",
            "label": "Kesim yuzasi S",
            "unit": "mm²",
            "min": 0.5,
            "max": 10,
            "step": 0.5,
            "value": 2.5
          }
        }
      },
      {
        "code": "11.38",
        "slug": "solishtirma-qarshilik",
        "order": 38,
        "titleUz": "Solishtirma qarshilik",
        "titleEn": "Resistivity",
        "difficulty": "OSON",
        "summary": "Kontaktni sim bo'ylab suring: sim uzaysa, qarshilik ortadi va lampochka xiralashadi. Mis simda esa buni deyarli sezmaysiz.",
        "keywords": [
          "solishtirma qarshilik",
          "sim qarshiligi",
          "uzunlik",
          "kesim",
          "nixrom",
          "mis",
          "reostat",
          "resistivity"
        ],
        "theory": "Simning qarshiligi uch narsaga bog'liq: uzunligiga, kesimiga va **nimadan yasalganiga**. Uzun simda elektron ko'proq to'qnashadi, yo'g'on simda esa bir vaqtning o'zida ko'proq elektron o'tadi.\n\n**Solishtirma qarshilik** ρ — uzunligi 1 m, kesimi 1 mm² bo'lgan simning qarshiligi. Misniki 0,017 Ω·mm²/m, temirniki 0,1, nixromniki 1,1. Demak, bir xil o'lchamda nixrom sim misdan 64 marta ko'p qarshilik ko'rsatadi.\n\nShu sababli elektr simlari misdan, isitgich spirallari esa nixromdan yasaladi: birinchisida issiqlik kerak emas, ikkinchisida aynan shu kerak.\n\n### Hayotiy misol\nUzun uzaytirgich orqali ulangan dazmol yaxshi qizimasa, aybdor — uzun va ingichka simning qarshiligi. Uni g'altakka o'ralgan holda ishlatsangiz, sim qizib ham ketadi.",
        "formulas": [
          {
            "latex": "R = \\rho \\frac{l}{S}",
            "label": "Sim qarshiligi"
          },
          {
            "latex": "\\rho = \\frac{R S}{l}",
            "label": "Solishtirma qarshilik"
          },
          {
            "latex": "I = \\frac{U}{R}",
            "label": "Zanjirdagi tok"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "R = \\rho \\frac{l}{S}",
          "paramA": {
            "key": "l",
            "label": "Sim uzunligi l",
            "unit": "m",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 4
          },
          "paramB": {
            "key": "n",
            "label": "Sim: 1 — mis, 2 — alyuminiy, 3 — temir, 4 — nixrom, 5 — grafit",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 4
          }
        }
      },
      {
        "code": "11.39",
        "slug": "aralash-ulash",
        "order": 39,
        "titleUz": "Aralash ulash",
        "titleEn": "Series-Parallel Circuit",
        "difficulty": "ORTA",
        "summary": "Bitta lampochka ketma-ket, ikkitasi parallel. Birining qarshiligini o'zgartirsangiz, uchalasining yorug'ligi ham o'zgaradi.",
        "keywords": [
          "aralash ulash",
          "ketma-ket",
          "parallel",
          "umumiy qarshilik",
          "elektr zanjir",
          "lampochka",
          "series-parallel circuit"
        ],
        "theory": "Haqiqiy sxemalarda ketma-ket va parallel ulanishlar deyarli doim birga uchraydi. Bunday **aralash ulash** qismlarga bo'lib hisoblanadi: avval parallel guruhning qarshiligi topiladi, so'ng u ketma-ket qarshilikka qo'shiladi.\n\nTarmoqlanmagan qismda to'liq tok oqadi, tugunda esa u ikkiga bo'linadi. Tok **qarshiligi kichik** tarmoqni ko'proq tanlaydi. Parallel tarmoqlarda kuchlanish bir xil.\n\nR₂ ni kamaytirsangiz, umumiy qarshilik kamayadi va umumiy tok ortadi. R₁ da kuchlanish ko'payadi, parallel guruhga esa kamroq qoladi: shuning uchun birinchi lampochka yorqinlashadi, uchinchisi xiralashadi.\n\n### Hayotiy misol\nUyda ham shunday: kuchli isitgich yoqilganda chiroq biroz xiralashadi. Tarmoq simlari R₁ rolini o'ynaydi va qo'shimcha tok ularda kuchlanishning bir qismini «yeb qo'yadi».",
        "formulas": [
          {
            "latex": "R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}",
            "label": "Umumiy qarshilik"
          },
          {
            "latex": "I_1 = I_2 + I_3",
            "label": "Tok tugunda bo'linadi"
          },
          {
            "latex": "U = U_1 + U_{23}",
            "label": "Kuchlanishlar yig'indisi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}",
          "paramA": {
            "key": "R2",
            "label": "Qarshilik R₂",
            "unit": "Ω",
            "min": 1,
            "max": 30,
            "step": 1,
            "value": 6
          },
          "paramB": {
            "key": "R3",
            "label": "Qarshilik R₃",
            "unit": "Ω",
            "min": 1,
            "max": 30,
            "step": 1,
            "value": 30
          }
        }
      },
      {
        "code": "11.40",
        "slug": "qisqa-tutashuv",
        "order": 40,
        "titleUz": "Qisqa tutashuv",
        "titleEn": "Short Circuit",
        "difficulty": "OSON",
        "summary": "Metall kalitni ikki simga tashlang: tok yuzlab amperga sakraydi va saqlagich bir zumda kuyib, uyni qutqaradi.",
        "keywords": [
          "qisqa tutashuv",
          "saqlagich",
          "avtomat",
          "ortiqcha yuklama",
          "elektr xavfsizligi",
          "rozetka",
          "short circuit"
        ],
        "theory": "Ikki sim yuksiz, to'g'ridan-to'g'ri ulansa, **qisqa tutashuv** bo'ladi. Zanjirda faqat simlarning kichik qarshiligi qoladi, shuning uchun tok o'nlab va yuzlab marta ortadi. Simda ajraladigan issiqlik tokning kvadratiga proporsional: sim bir necha soniyada qizib yonadi.\n\nBundan **saqlagich** himoya qiladi. Eski saqlagichda ingichka simcha erib uziladi, zamonaviy avtomatda esa elektromagnit yoki bimetall plastina zanjirni uzadi.\n\nTok tutashuvsiz ham ortib ketishi mumkin. Har biri 1 kW li beshta asbob 23 A tok oladi, 16 A li avtomat esa bunga chidamaydi: bu **ortiqcha yuklama**.\n\n### Hayotiy misol\nAvtomat tez-tez uzilsa, uni kuchliroq bilan almashtirmang va «simcha» tiqmang: u simlarni himoya qilyapti. Ko'p yong'inlar aynan shunday «ta'mirlangan» uylarda chiqadi.",
        "formulas": [
          {
            "latex": "I_q = \\frac{\\varepsilon}{r}",
            "label": "Qisqa tutashuv toki"
          },
          {
            "latex": "I = \\frac{P}{U}",
            "label": "Asboblar talab qiladigan tok"
          },
          {
            "latex": "Q = I^2 r t",
            "label": "Simda ajraladigan issiqlik"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "I_q = \\frac{\\varepsilon}{r}",
          "paramA": {
            "key": "n",
            "label": "Yoqilgan asboblar n",
            "unit": "",
            "min": 0,
            "max": 6,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "s",
            "label": "Holat: 0 — sozlik, 1 — tutashuv",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 1,
            "value": 0
          }
        }
      },
      {
        "code": "11.41",
        "slug": "metallar-qarshiligi-otaotkazuvchanlik",
        "order": 41,
        "titleUz": "Metallar qarshiligi. O'ta o'tkazuvchanlik",
        "titleEn": "Resistance of Metals and Superconductivity",
        "difficulty": "ORTA",
        "summary": "Metallni suyuq geliygacha soviting: qo'rg'oshinning qarshiligi birdan nolga tushadi va magnit uning ustida muallaq qoladi.",
        "keywords": [
          "o'ta o'tkazuvchanlik",
          "metall qarshiligi",
          "kritik temperatura",
          "meysner effekti",
          "suyuq geliy",
          "levitatsiya",
          "resistance of metals and superconductivity"
        ],
        "theory": "Metallda tokni erkin elektronlar tashiydi, qarshilikni esa panjara ionlarining tebranishi yaratadi. Metall qizisa, ionlar kuchliroq tebranadi, elektron ko'proq to'qnashadi va **qarshilik ortadi**: har 1 °C da taxminan 0,4 %. Sovitilsa, aksincha, kamayadi.\n\n1911-yilda gollandiyalik Kamerling-Onnes simobni 4,2 K gacha sovitib, kutilmagan hodisani ko'rdi: qarshilik kamaymadi, balki **butunlay yo'qoldi**. Bu **o'ta o'tkazuvchanlik**. Uning boshlanish temperaturasi kritik temperatura deyiladi: qo'rg'oshinda 7,2 K, niobiyda 9,25 K. Misda esa u kuzatilmagan.\n\nO'ta o'tkazgich magnit maydonini o'z ichidan siqib chiqaradi (**Meysner effekti**), shuning uchun magnit uning ustida suzib turadi.\n\n### Hayotiy misol\nKasalxonadagi MRT apparatining ichida aynan shunday g'altak bor: suyuq geliyda sovitilgan simda tok yillab manbasiz aylanib yuradi. Yaponiyaning maglev poyezdi ham shunday g'altaklar yordamida yo'l ustida ko'tarilib uchadi.",
        "formulas": [
          {
            "latex": "R = R_0 (1 + \\alpha t)",
            "label": "Qarshilikning temperaturaga bog'liqligi"
          },
          {
            "latex": "\\rho = \\rho_0 (1 + \\alpha t)",
            "label": "Solishtirma qarshilik uchun"
          },
          {
            "latex": "T < T_k: R = 0",
            "label": "O'ta o'tkazuvchan holat"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#DB2777",
          "formula": "R = R_0 (1 + \\alpha t)",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 2,
            "max": 600,
            "step": 0.1,
            "value": 293
          },
          "paramB": {
            "key": "n",
            "label": "Metall: 1 — mis, 2 — qo'rg'oshin, 3 — simob, 4 — niobiy",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "11.42",
        "slug": "gazlarda-tok-razryad",
        "order": 42,
        "titleUz": "Gazlarda elektr toki. Razryad",
        "titleEn": "Current in Gases: Discharge",
        "difficulty": "QIYIN",
        "summary": "Naydagi havoni so'rib oling: uchqun o'rniga butun nay binafsha rangda yorishadi. Bosimni qaytarsangiz, chaqmoq chaqnaydi.",
        "keywords": [
          "gaz razryadi",
          "ionlanish",
          "uchqun",
          "chaqmoq",
          "miltillama razryad",
          "neon lampa",
          "plazma",
          "current in gases: discharge"
        ],
        "theory": "Oddiy havo tokni o'tkazmaydi: unda erkin zaryadlar deyarli yo'q. Kuchli maydonda esa tasodifiy elektron tezlashib, molekulaga uriladi va undan yangi elektron urib chiqaradi. Bu **zarba bilan ionlash**. Elektronlar qor ko'chkisidek ko'payadi va gaz birdan o'tkazgichga aylanadi: **razryad** boshlanadi.\n\nBuning uchun elektron ikki to'qnashuv orasida yetarli energiya olishi kerak. Zich gazda yo'li qisqa, shuning uchun yuqori kuchlanish kerak: 1 cm havoga taxminan 30 kV. Bosim kamaysa, teshilish oson bo'ladi, lekin juda siyrak gazda to'qnashadigan molekula ham qolmaydi.\n\nSiyrak gazda **miltillama razryad** hosil bo'ladi va butun nay nurlanadi, atmosfera bosimida esa **uchqun** sakraydi. Payvandlashda ishlatiladigan yoy razryadi ham shu oiladan.\n\n### Hayotiy misol\nMomaqaldiroq paytidagi chaqmoq — kilometrli uchqun: undagi havo 30 000 °C gacha qizib kengayadi va gumburlagan tovushni eshitamiz. Do'kon peshtoqidagi neon yozuv esa siyrak gazning sokin nuri.",
        "formulas": [
          {
            "latex": "U_t = f(p d)",
            "label": "Pashen qonuni"
          },
          {
            "latex": "E = \\frac{U}{d}",
            "label": "Elektrodlar orasidagi maydon"
          },
          {
            "latex": "e E \\lambda \\ge W_i",
            "label": "Zarba bilan ionlash sharti"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#DB2777",
          "formula": "U_t = f(p d)",
          "paramA": {
            "key": "U",
            "label": "Kuchlanish U",
            "unit": "kV",
            "min": 0,
            "max": 30,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "x",
            "label": "Gaz bosimi 10^x Pa",
            "unit": "",
            "min": 0,
            "max": 5,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "11.43",
        "slug": "termoelektron-emissiya",
        "order": 43,
        "titleUz": "Termoelektron emissiya",
        "titleEn": "Thermionic Emission",
        "difficulty": "QIYIN",
        "summary": "Volfram tolani qizdiring: elektronlar undan «bug'lanib» chiqadi. Anodga kuchlanish bersangiz, vakuum orqali tok oqadi.",
        "keywords": [
          "termoelektron emissiya",
          "vakuumli diod",
          "katod",
          "anod",
          "chiqish ishi",
          "to'yinish toki",
          "elektron lampa",
          "thermionic emission"
        ],
        "theory": "Metalldagi erkin elektronlar uni osonlikcha tark eta olmaydi: buning uchun **chiqish ishi**ni bajarish kerak. Metall qizdirilganda ayrim elektronlar yetarli energiya oladi va sirtdan uchib chiqadi. Bu hodisa **termoelektron emissiya**, u suyuqlikning bug'lanishiga juda o'xshaydi.\n\nVakuumli diodda qizigan katod atrofida elektronlar buluti hosil bo'ladi. Anodga musbat kuchlanish berilsa, ular anodga uchadi. Kuchlanish oshgani sari tok ortadi va oxiri **to'yinadi**: katod chiqargan hamma elektron anodga yetib boradi. Endi tokni faqat katodni qizdirib oshirish mumkin.\n\nTo'yinish toki temperaturaga juda sezgir: 2000 K dan 2500 K ga o'tganda u 200 martadan ko'proq ortadi.\n\n### Hayotiy misol\nRentgen trubkasida ham, eski televizor kineskopida ham elektronlar manbai — aynan shunday qizigan tola. Tish suratini oldirganingizda ham uning ishini ko'rasiz.",
        "formulas": [
          {
            "latex": "j = A T^2 e^{-W/kT}",
            "label": "Richardson qonuni: to'yinish toki"
          },
          {
            "latex": "I \\sim U^{3/2}",
            "label": "Kichik kuchlanishda («uch ikkidan» qonuni)"
          },
          {
            "latex": "\\frac{m v^2}{2} = e U",
            "label": "Elektronning anoddagi energiyasi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#DB2777",
          "formula": "j = A T^2 e^{-W/kT}",
          "paramA": {
            "key": "T",
            "label": "Katod temperaturasi T",
            "unit": "K",
            "min": 1200,
            "max": 2800,
            "step": 10,
            "value": 2000
          },
          "paramB": {
            "key": "U",
            "label": "Anod kuchlanishi U",
            "unit": "V",
            "min": 0,
            "max": 200,
            "step": 1,
            "value": 60
          }
        }
      },
      {
        "code": "11.44",
        "slug": "magnit-oqim",
        "order": 44,
        "titleUz": "Magnit oqim",
        "titleEn": "Magnetic Flux",
        "difficulty": "OSON",
        "summary": "Ramkani maydonda aylantiring va undan nechta chiziq o'tayotganini sanang: magnit oqim aynan shuni o'lchaydi.",
        "keywords": [
          "magnit oqim",
          "veber",
          "ramka",
          "normal",
          "magnit induksiya",
          "kuch chiziqlari",
          "magnetic flux"
        ],
        "theory": "**Magnit oqim** yuzadan qancha maydon chizig'i o'tayotganini ko'rsatadi. U uch narsaga bog'liq: maydon induksiyasi B, ramka yuzasi S va ramkaning burilishi. Birligi — veber: 1 Wb = 1 T·m².\n\nBurchak ramkaning o'zidan emas, unga tik chiziqdan — **normaldan** o'lchanadi. Maydon ramkaga tik kirsa, α = 0 va oqim eng katta: BS. Ramka maydonga parallel bo'lsa, α = 90° va birorta chiziq uni kesib o'tmaydi: oqim nol. 90° dan keyin chiziqlar teskari tomondan kiradi va oqim manfiy bo'ladi.\n\nOqimning o'zi tok hosil qilmaydi, uning **o'zgarishi** hosil qiladi. Generatorda ramka aylanganda burchak uzluksiz o'zgaradi va shu tufayli kuchlanish paydo bo'ladi.\n\n### Hayotiy misol\nTelefonni simsiz quvvatlagichga noto'g'ri qo'ysangiz, sekin quvvatlanadi: g'altagidan o'tayotgan oqim kamaygan bo'ladi. Quyosh paneliga nur qiyshiq tushganda ham hisob xuddi shu kosinus bilan yuradi.",
        "formulas": [
          {
            "latex": "\\Phi = B S \\cos \\alpha",
            "label": "Magnit oqim"
          },
          {
            "latex": "\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}",
            "label": "Oqim o'zgarsa, EYuK paydo bo'ladi"
          },
          {
            "latex": "\\Phi_{max} = B S",
            "label": "Ramka maydonga tik bo'lganda"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\Phi = B S \\cos \\alpha",
          "paramA": {
            "key": "a",
            "label": "Normal va maydon orasidagi burchak α",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "B",
            "label": "Magnit induksiya B",
            "unit": "T",
            "min": 0,
            "max": 2,
            "step": 0.05,
            "value": 1
          }
        }
      },
      {
        "code": "11.45",
        "slug": "dia-para-ferromagnitlar",
        "order": 45,
        "titleUz": "Dia-, para- va ferromagnitlar",
        "titleEn": "Dia-, Para- and Ferromagnets",
        "difficulty": "QIYIN",
        "summary": "Vismut magnitdan qochadi, alyuminiy zo'rg'a tortiladi, temir esa yopishib qoladi. Temirni 770 °C ga qizdiring va u ham magnitni «unutadi».",
        "keywords": [
          "diamagnetik",
          "paramagnetik",
          "ferromagnetik",
          "domen",
          "kyuri nuqtasi",
          "magnit singdiruvchanlik",
          "temir",
          "dia-, para- and ferromagnets"
        ],
        "theory": "Har qanday modda magnit maydoniga javob beradi, faqat har biri o'zicha. **Diamagnetiklar** (vismut, mis, suv) maydonni biroz susaytiradi va undan itariladi: μ birdan ozgina kichik. **Paramagnetiklar** (alyuminiy, kislorod) uni sal kuchaytiradi va kuchsiz tortiladi.\n\n**Ferromagnetiklar** — temir, nikel, kobalt — maydonni yuzlab va minglab marta kuchaytiradi. Ularning ichida **domenlar** bor: atomlarning magnit momentlari bir tomonga qaragan mayda sohalar. Maydon domenlarni buradi va birlashtiradi, hammasi buralib bo'lgach, modda to'yinadi.\n\nIssiqlik harakati bu tartibni buzadi. **Kyuri nuqtasida** (temir uchun 770 °C) domenlar yo'qoladi va ferromagnetik oddiy paramagnetikka aylanadi.\n\n### Hayotiy misol\nElektr guruch qozonining o'zi o'chishi shu hodisaga asoslangan: suv bug'lanib tugagach, qozon tagi 100 °C dan oshadi, kichik ferrit magnit o'z Kyuri nuqtasidan o'tib, tortishni to'xtatadi va kalit uziladi.",
        "formulas": [
          {
            "latex": "B = \\mu \\mu_0 H",
            "label": "Modda ichidagi maydon"
          },
          {
            "latex": "\\mu = 1 + \\chi",
            "label": "Magnit singdiruvchanlik"
          },
          {
            "latex": "T > T_K: \\mu \\approx 1",
            "label": "Kyuri nuqtasidan yuqorida"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "B = \\mu \\mu_0 H",
          "paramA": {
            "key": "H",
            "label": "Magnit maydon kuchlanganligi H",
            "unit": "kA/m",
            "min": 0,
            "max": 50,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "n",
            "label": "Modda: 1 — vismut, 2 — mis, 3 — alyuminiy, 4 — temir",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 3
          }
        }
      },
      {
        "code": "11.46",
        "slug": "lens-qoidasi",
        "order": 46,
        "titleUz": "Lens qoidasi",
        "titleEn": "Lenz's Law",
        "difficulty": "ORTA",
        "summary": "Magnitni mis nayga tashlang: u devorga tegmasa ham sekin suzib tushadi. Uyurma toklar har harakatga qarshi chiqadi.",
        "keywords": [
          "lens qoidasi",
          "uyurma toklar",
          "mis nay",
          "induksiya toki",
          "tormozlanish",
          "magnit",
          "lenz's law"
        ],
        "theory": "**Lens qoidasi**: induksiya toki doim shunday yo'naladiki, uning magnit maydoni o'zini paydo qilgan sababga **qarshilik ko'rsatadi**. Magnit yaqinlashsa, tok uni itaradi, uzoqlashsa, orqasidan tortadi.\n\nMis nayga tushayotgan magnit ostida oqim ortadi, ustida esa kamayadi. Devorda ikki halqa **uyurma tok** hosil bo'ladi: pastkisi magnitni itaradi, yuqorigisi tortib turadi. Tezlik qancha katta bo'lsa, toklar shuncha kuchli. Tez orada ularning kuchi og'irlikka tenglashadi va magnit o'zgarmas tezlikda tushadi.\n\nBu energiyaning saqlanish qonunidan kelib chiqadi. Tok harakatga yordam berganda edi, magnit o'zi tezlashib, yo'qdan energiya olardi. Aslida potensial energiya nayda **issiqlikka** aylanadi. Plastikda tok bo'lmaydi va magnit erkin tushadi.\n\n### Hayotiy misol\nTez poyezdlar va attraksionlarda aynan shunday tormoz ishlaydi: hech narsa ishqalanmaydi va yeyilmaydi.",
        "formulas": [
          {
            "latex": "\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}",
            "label": "Minus ishorasi — Lens qoidasi"
          },
          {
            "latex": "m g = k v",
            "label": "Tushish tezligi o'zgarmay qolganda"
          },
          {
            "latex": "m g h = \\frac{m v^2}{2} + Q",
            "label": "Energiya issiqlikka aylanadi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\varepsilon = -\\frac{\\Delta \\Phi}{\\Delta t}",
          "paramA": {
            "key": "w",
            "label": "Nay devori qalinligi w",
            "unit": "mm",
            "min": 0.5,
            "max": 5,
            "step": 0.5,
            "value": 1
          },
          "paramB": {
            "key": "n",
            "label": "Nay: 1 — plastik, 2 — alyuminiy, 3 — mis",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 3
          }
        }
      },
      {
        "code": "11.47",
        "slug": "induktivlik",
        "order": 47,
        "titleUz": "Induktivlik va magnit maydon energiyasi",
        "titleEn": "Inductance and Magnetic Energy",
        "difficulty": "ORTA",
        "summary": "G'altakka po'lat o'zak suring: o'ramlar ham, tok ham o'sha, lekin induktivlik va maydon energiyasi 200 marta ortadi.",
        "keywords": [
          "induktivlik",
          "genri",
          "g'altak",
          "o'zak",
          "magnit maydon energiyasi",
          "solenoid",
          "inductance and magnetic energy"
        ],
        "theory": "G'altakdan tok o'tganda uning ichida magnit maydon paydo bo'ladi. Shu maydonning oqimi tokka proporsional: Φ = LI. Proporsionallik koeffitsiyenti **induktivlik** deyiladi va genrida o'lchanadi. U tokka emas, g'altakning tuzilishiga bog'liq: o'ramlar sonining **kvadratiga**, kesimiga, uzunligiga va o'zagiga.\n\nPo'lat o'zak maydonni yuzlab marta kuchaytiradi, shuning uchun induktivlik ham shuncha ortadi.\n\nTokni oshirish uchun batareya maydonni «qurib» chiqishi kerak. Sarflangan ish yo'qolmaydi, u **magnit maydon energiyasi** bo'lib saqlanadi: W = LI²/2. Formula kinetik energiyaga juda o'xshaydi, induktivlik bu yerda massa rolini o'ynaydi.\n\n### Hayotiy misol\nZanjir uzilganda bu energiya bir zumda qaytadi. Avtomobilning o't oldirish g'altagi aynan shunday ishlaydi: 12 V li akkumulyator tufayli minglab voltli uchqun paydo bo'lib, benzinni yondiradi.",
        "formulas": [
          {
            "latex": "W = \\frac{L I^2}{2}",
            "label": "Magnit maydon energiyasi"
          },
          {
            "latex": "L = \\mu \\mu_0 \\frac{N^2 S}{l}",
            "label": "Solenoid induktivligi"
          },
          {
            "latex": "\\Phi = L I",
            "label": "Oqim tokka proporsional"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "W = \\frac{L I^2}{2}",
          "paramA": {
            "key": "N",
            "label": "O'ramlar soni N",
            "unit": "",
            "min": 50,
            "max": 1000,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "I",
            "label": "Tok kuchi I",
            "unit": "A",
            "min": 0,
            "max": 5,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "11.48",
        "slug": "aktiv-induktiv-sigim-qarshilik",
        "order": 48,
        "titleUz": "Aktiv, induktiv va sig'im qarshilik",
        "titleEn": "Resistance and Reactance",
        "difficulty": "ORTA",
        "summary": "Uch lampochka bitta generatorda. Chastotani oshirsangiz, g'altakli lampochka o'chadi, kondensatorlisi yonadi, rezistorlisi esa parvo qilmaydi.",
        "keywords": [
          "aktiv qarshilik",
          "induktiv qarshilik",
          "sig'im qarshiligi",
          "o'zgaruvchan tok",
          "chastota",
          "faza",
          "resistance and reactance"
        ],
        "theory": "O'zgaruvchan tokka uch xil element uch xil qarshilik ko'rsatadi. **Aktiv qarshilik** R energiyani issiqlikka aylantiradi va chastotaga bog'liq emas. Undagi tok kuchlanish bilan bir fazada.\n\nG'altakda o'zgarayotgan tok o'ziga qarshi EYuK hosil qiladi. Chastota ortgani sari bu qarshilik kuchayadi: X_L = 2πνL. Tok kuchlanishdan **chorak davr orqada** qoladi.\n\nKondensator orqali zaryad o'tmaydi, lekin u uzluksiz zaryadlanib-razryadlanib turadi. Chastota ortsa, u tez-tez qayta zaryadlanadi va tok ko'payadi: X_C kamayadi. Bu yerda tok kuchlanishdan **chorak davr oldinda**. G'altak ham, kondensator ham o'rtacha energiya yutmaydi: olganini qaytarib beradi.\n\n### Hayotiy misol\nAkustik kolonkada baland tovushlar karnayi kondensator orqali, past tovushlarniki esa g'altak orqali ulanadi: har biri «o'z» chastotasini oladi.",
        "formulas": [
          {
            "latex": "X_L = 2 \\pi \\nu L",
            "label": "Induktiv qarshilik"
          },
          {
            "latex": "X_C = \\frac{1}{2 \\pi \\nu C}",
            "label": "Sig'im qarshiligi"
          },
          {
            "latex": "I = \\frac{U}{X}",
            "label": "Tarmoqdagi tok"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "X_L = 2 \\pi \\nu L",
          "paramA": {
            "key": "f",
            "label": "Chastota ν",
            "unit": "Hz",
            "min": 10,
            "max": 500,
            "step": 5,
            "value": 50
          },
          "paramB": {
            "key": "C",
            "label": "Sig'im C",
            "unit": "μF",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "11.49",
        "slug": "tola-qarshilik-impedans",
        "order": 49,
        "titleUz": "To'la qarshilik (impedans)",
        "titleEn": "Impedance",
        "difficulty": "QIYIN",
        "summary": "Uch strelkani o'zingiz torting: R yon tomonga, X_L yuqoriga, X_C pastga. Ular birga to'la qarshilikni chizadi.",
        "keywords": [
          "impedans",
          "to'la qarshilik",
          "vektor diagramma",
          "faza siljishi",
          "rezonans",
          "o'zgaruvchan tok",
          "impedance"
        ],
        "theory": "Rezistor, g'altak va kondensator ketma-ket ulansa, ulardan bir xil tok o'tadi, lekin kuchlanishlar eng katta qiymatiga **turli paytda** yetadi. Shuning uchun qarshiliklarni oddiy qo'shib bo'lmaydi: 40 + 80 emas.\n\nUlarni **vektorlardek** qo'shamiz. R gorizontal, X_L yuqoriga, X_C pastga yo'naladi. X_L va X_C bir-birini qisman yo'q qiladi, qolgani R bilan to'g'ri burchak hosil qiladi. Gipotenuza — **to'la qarshilik** Z. Uning og'ish burchagi φ tok kuchlanishdan qancha orqada qolishini ko'rsatadi.\n\nX_L = X_C bo'lsa, ular bir-birini to'liq yo'qotadi, Z = R bo'lib qoladi va tok eng katta bo'ladi. Bu **kuchlanishlar rezonansi**.\n\n### Hayotiy misol\nZavod motorlarida φ katta bo'ladi: tok oqadi-yu, foydali ish kam. Elektrchilar kondensator ulab, cos φ ni birga yaqinlashtiradi va elektr uchun kamroq to'laydi. Quloqchinda yozilgan 32 Ω ham aynan impedansdir.",
        "formulas": [
          {
            "latex": "Z = \\sqrt{R^2 + (X_L - X_C)^2}",
            "label": "To'la qarshilik"
          },
          {
            "latex": "\\tan \\varphi = \\frac{X_L - X_C}{R}",
            "label": "Faza siljishi"
          },
          {
            "latex": "P = I U \\cos \\varphi",
            "label": "Aktiv quvvat"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "Z = \\sqrt{R^2 + (X_L - X_C)^2}",
          "paramA": {
            "key": "R",
            "label": "Aktiv qarshilik R",
            "unit": "Ω",
            "min": 5,
            "max": 100,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "XL",
            "label": "Induktiv qarshilik X_L",
            "unit": "Ω",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 80
          }
        }
      },
      {
        "code": "11.50",
        "slug": "elektr-energiyasini-uzatish",
        "order": 50,
        "titleUz": "Elektr energiyasini uzatish",
        "titleEn": "Power Transmission",
        "difficulty": "ORTA",
        "summary": "Shaharga 100 MW yuboring. 35 kV da simlar cho'g'lanadi va chiroqlar o'chadi, 220 kV da esa deyarli hammasi yetib boradi.",
        "keywords": [
          "elektr uzatish liniyasi",
          "yuqori kuchlanish",
          "energiya yo'qotilishi",
          "transformator",
          "elektr stansiya",
          "power transmission"
        ],
        "theory": "Elektr stansiya odatda shahardan yuzlab kilometr uzoqda. Simlarning qarshiligi kichik bo'lsa ham, shuncha masofada sezilarli bo'ladi va energiyaning bir qismi havoni isitishga ketadi.\n\nYo'qotilgan quvvat **tokning kvadratiga** proporsional: ΔP = I²R. Bir xil quvvatni kichik tok bilan yuborish uchun esa kuchlanishni oshirish kerak: P = UI. Kuchlanish 10 marta oshirilsa, tok 10 marta, yo'qotish esa **100 marta** kamayadi.\n\nShuning uchun stansiyada kuchlanish transformator bilan 110–500 kV gacha ko'tariladi, shahar yaqinida esa bosqichma-bosqich 220 V gacha tushiriladi. Transformator o'zgaruvchan tokda ishlaydi va dunyo o'zgaruvchan tokni tanlaganining asosiy sababi ham shu.\n\n### Hayotiy misol\nYo'l bo'yidagi ustunlardagi shisha yoki chinni «likopchalar» — izolyatorlar. Ularni sanasangiz, kuchlanishni taxmin qila olasiz: bittasi taxminan 10–15 kV ga to'g'ri keladi.",
        "formulas": [
          {
            "latex": "\\frac{\\Delta P}{P} = \\frac{P R}{U^2}",
            "label": "Yo'qotishlar ulushi"
          },
          {
            "latex": "\\Delta P = I^2 R",
            "label": "Simlarda yo'qotilgan quvvat"
          },
          {
            "latex": "I = \\frac{P}{U}",
            "label": "Liniyadagi tok"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#DB2777",
          "formula": "\\frac{\\Delta P}{P} = \\frac{P R}{U^2}",
          "paramA": {
            "key": "U",
            "label": "Uzatish kuchlanishi U",
            "unit": "kV",
            "min": 10,
            "max": 500,
            "step": 5,
            "value": 60
          },
          "paramB": {
            "key": "P",
            "label": "Stansiya quvvati P",
            "unit": "MW",
            "min": 5,
            "max": 300,
            "step": 5,
            "value": 60
          }
        }
      },
      {
        "code": "11.51",
        "slug": "tebranish-konturi",
        "order": 51,
        "titleUz": "Tebranish konturi",
        "titleEn": "LC Circuit",
        "difficulty": "ORTA",
        "summary": "Energiya kondensatordan g'altakka, g'altakdan kondensatorga sakrab yuradi. Yonidagi prujinali mayatnik xuddi shu raqsni takrorlaydi.",
        "keywords": [
          "tebranish konturi",
          "tomson formulasi",
          "kondensator",
          "g'altak",
          "elektromagnit tebranish",
          "davr",
          "chastota",
          "lc circuit"
        ],
        "theory": "Zaryadlangan kondensatorni g'altakka ulasak, u darhol bo'shab qolmaydi. G'altak tokni asta oshirtiradi, kondensator bo'shaganda esa tokni to'xtatmay davom ettiradi va kondensator **teskari ishorada** qayta zaryadlanadi. Keyin hammasi orqaga takrorlanadi: bu **elektromagnit tebranish**.\n\nEnergiya ikki xil ko'rinishda bo'ladi: kondensatordagi elektr maydon va g'altakdagi magnit maydon. Biri kamaysa, ikkinchisi ortadi, yig'indisi esa o'zgarmaydi.\n\nBu prujinali mayatnikning aynan o'zi: zaryad — siljish, tok — tezlik, induktivlik — massa, 1/C esa bikrlik. Davr **Tomson formulasi** bilan topiladi: T = 2π√(LC).\n\n### Hayotiy misol\nRadio dastagini buraganingizda konturning sig'imi o'zgaradi va u faqat bitta stansiya chastotasiga «jo'r» bo'ladi. Metrodagi kontaktsiz karta ham ichidagi konturi bilan o'quvchi qurilmaga javob beradi.",
        "formulas": [
          {
            "latex": "T = 2 \\pi \\sqrt{L C}",
            "label": "Tomson formulasi"
          },
          {
            "latex": "\\frac{q^2}{2C} + \\frac{L I^2}{2} = const",
            "label": "Energiya saqlanadi"
          },
          {
            "latex": "I_0 = q_0 \\omega",
            "label": "Eng katta tok"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "T = 2 \\pi \\sqrt{L C}",
          "paramA": {
            "key": "L",
            "label": "Induktivlik L",
            "unit": "mH",
            "min": 1,
            "max": 250,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "C",
            "label": "Sig'im C",
            "unit": "μF",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 10
          }
        }
      },
      {
        "code": "11.52",
        "slug": "sonuvchi-majburiy-elektromagnit-tebranish",
        "order": 52,
        "titleUz": "So'nuvchi va majburiy elektromagnit tebranishlar",
        "titleEn": "Damped and Driven Electromagnetic Oscillations",
        "difficulty": "QIYIN",
        "summary": "Qarshilik konturning tebranishini so'ndiradi. Generator ulab, aniq chastotasini topsangiz, lampochka yarq etib yonadi.",
        "keywords": [
          "so'nuvchi tebranish",
          "majburiy tebranish",
          "rezonans",
          "asllik",
          "kontur",
          "generator",
          "ossillograf",
          "damped and driven electromagnetic oscillations"
        ],
        "theory": "Haqiqiy konturda doim qarshilik bor va u har tebranishda energiyaning bir qismini issiqlikka aylantiradi. Tebranish amplitudasi eksponenta bo'yicha kamayadi: bu **so'nuvchi tebranish**. Qarshilik qancha katta bo'lsa, u shuncha tez so'nadi.\n\nTebranishni davom ettirish uchun energiya berib turish kerak. Konturga generator ulansa, u **majburan** generator chastotasida tebranadi, o'z chastotasida emas.\n\nGenerator chastotasi konturning xususiy chastotasiga yaqinlashganda tok keskin ortadi: bu **rezonans**. Qarshilik kichik bo'lsa, rezonans cho'qqisi baland va ingichka bo'ladi. Buni **asllik** Q bilan baholaydilar: u energiya necha tebranishda sezilarli kamayishini ko'rsatadi.\n\n### Hayotiy misol\nRadio qabul qilgich aynan ingichka cho'qqi tufayli yonma-yon stansiyalarni ajratadi. Metall qidirgichda ham kontur ishlaydi: yaqin turgan tanga uning chastotasini siljitadi va asbob chiyillaydi.",
        "formulas": [
          {
            "latex": "u = U_0 e^{-\\frac{R t}{2L}} \\cos \\omega t",
            "label": "So'nuvchi tebranish"
          },
          {
            "latex": "I_0 = \\frac{U_0}{\\sqrt{R^2 + (\\omega L - \\frac{1}{\\omega C})^2}}",
            "label": "Majburiy tok amplitudasi"
          },
          {
            "latex": "Q = \\frac{1}{R} \\sqrt{\\frac{L}{C}}",
            "label": "Konturning aslligi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "u = U_0 e^{-\\frac{R t}{2L}} \\cos \\omega t",
          "paramA": {
            "key": "R",
            "label": "Kontur qarshiligi R",
            "unit": "Ω",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "f",
            "label": "Generator chastotasi ν",
            "unit": "Hz",
            "min": 50,
            "max": 600,
            "step": 2,
            "value": 200
          }
        }
      },
      {
        "code": "11.53",
        "slug": "elektromagnit-tolqinlar-shkalasi",
        "order": 53,
        "titleUz": "Elektromagnit to'lqinlar shkalasi",
        "titleEn": "Electromagnetic Spectrum",
        "difficulty": "OSON",
        "summary": "Gamma nurdan radioto'lqingacha bitta ko'rsatkich bilan yuring. Ko'zimiz bu ulkan shkaladan bor-yo'g'i bir tilimchani ko'radi.",
        "keywords": [
          "elektromagnit to'lqinlar shkalasi",
          "radioto'lqin",
          "infraqizil",
          "ultrabinafsha",
          "rentgen",
          "gamma",
          "ko'rinadigan yorug'lik",
          "electromagnetic spectrum"
        ],
        "theory": "Radioto'lqin, issiqlik nuri, yorug'lik, rentgen va gamma nurlar — bularning hammasi **bitta hodisa**: vakuumda bir xil tezlikda, 300 000 km/s bilan tarqaladigan elektromagnit to'lqin. Farqi faqat **to'lqin uzunligida**.\n\nUzunlik kamaygan sari chastota va foton energiyasi ortadi. Radio fotoni juda zaif, u tanamizdan sezilmay o'tadi. Ultrabinafsha foton teridagi molekulani buza oladi, rentgen va gamma esa atomni ionlaydi, shuning uchun ulardan himoyalanish kerak.\n\nHar qanday jism o'zi ham nurlanadi. **Vin qonuni**: jism qancha issiq bo'lsa, nurlanishining cho'qqisi shuncha qisqa to'lqinga siljiydi. Quyosh (5800 K) eng kuchli yashil atrofida, odam tanasi (310 K) esa 9 μm da, ya'ni infraqizil sohada nurlanadi.\n\n### Hayotiy misol\nKundalik hayotda shkalani to'liq ishlatamiz: Wi-Fi va mikroto'lqinli pech — 12 cm, teplovizor — infraqizil, qalbaki pulni tekshirgich — ultrabinafsha, suyak surati — rentgen.",
        "formulas": [
          {
            "latex": "\\nu = \\frac{c}{\\lambda}",
            "label": "Chastota va to'lqin uzunligi"
          },
          {
            "latex": "E = h \\nu",
            "label": "Foton energiyasi"
          },
          {
            "latex": "\\lambda_m = \\frac{b}{T}",
            "label": "Vin qonuni"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "\\nu = \\frac{c}{\\lambda}",
          "paramA": {
            "key": "x",
            "label": "To'lqin uzunligi 10^x m",
            "unit": "",
            "min": -14,
            "max": 4,
            "step": 0.05,
            "value": 0
          },
          "paramB": {
            "key": "y",
            "label": "Jism temperaturasi 10^y K",
            "unit": "",
            "min": 0,
            "max": 7,
            "step": 0.05,
            "value": 2.5
          }
        }
      },
      {
        "code": "11.54",
        "slug": "radioaloqa",
        "order": 54,
        "titleUz": "Radioaloqa",
        "titleEn": "Radio Communication",
        "difficulty": "ORTA",
        "summary": "Radio dastagini burang va stansiyani toping. Ovoz yuqori chastotali to'lqin «yelkasida» keladi, qabul qilgich uni ajratib oladi.",
        "keywords": [
          "radioaloqa",
          "modulyatsiya",
          "antenna",
          "qabul qilgich",
          "radiostansiya",
          "eltuvchi chastota",
          "popov",
          "radio communication"
        ],
        "theory": "Tovush chastotasidagi tok antennadan deyarli nurlanmaydi: to'lqin yaxshi tarqalishi uchun chastota **yuqori** bo'lishi kerak. Shuning uchun uzatkich yuqori chastotali **eltuvchi** to'lqin yaratadi va uning amplitudasini ovozga mos o'zgartiradi. Bu **modulyatsiya**.\n\nAntenna atrofida bir vaqtda o'nlab stansiyalarning to'lqini bor. Qabul qilgich tebranish konturini kerakli chastotaga sozlaydi: rezonans tufayli faqat shu stansiya kuchayadi. Keyin detektor eltuvchini kesib tashlaydi va ovozning o'zi karnayga boradi (**demodulyatsiya**).\n\n1895-yilda Aleksandr Popov o'zining radioqabul qilgichini ko'rsatdi, bir necha yildan keyin Markoni signalni okean orqali yubordi.\n\n### Hayotiy misol\nBugun ham g'oya o'sha: telefon, Wi-Fi, Bluetooth va sun'iy yo'ldosh aloqasi ma'lumotni to'lqinning amplitudasi, chastotasi yoki fazasiga yozadi. Samolyotda «parvoz rejimi»ni yoqish so'ralishi ham bu to'lqinlar bortdagi aloqaga xalaqit bermasligi uchun.",
        "formulas": [
          {
            "latex": "\\nu = \\frac{1}{2 \\pi \\sqrt{L C}}",
            "label": "Qabul konturini sozlash"
          },
          {
            "latex": "\\lambda = \\frac{c}{\\nu}",
            "label": "To'lqin uzunligi"
          },
          {
            "latex": "u = U_0 (1 + m \\sin \\Omega t) \\sin \\omega t",
            "label": "Amplituda modulyatsiyasi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#DB2777",
          "formula": "\\nu = \\frac{1}{2 \\pi \\sqrt{L C}}",
          "paramA": {
            "key": "f",
            "label": "Qabul chastotasi ν",
            "unit": "kHz",
            "min": 500,
            "max": 1500,
            "step": 5,
            "value": 750
          },
          "paramB": {
            "key": "D",
            "label": "Stansiyagacha masofa D",
            "unit": "km",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 20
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
        "titleEn": "Refraction and Snell’s law",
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
      },
      {
        "code": "12.11",
        "slug": "kozgular",
        "order": 11,
        "titleUz": "Sferik ko'zgular",
        "titleEn": "Spherical mirrors",
        "difficulty": "ORTA",
        "summary": "Botiq va qavariq ko'zguda tasvirning joyi, kattaligi va turi.",
        "keywords": [
          "botiq ko'zgu",
          "qavariq ko'zgu",
          "fokus",
          "tasvir",
          "spherical mirror"
        ],
        "theory": "Sferik ko'zgu — shar sirtining nur qaytaruvchi bo'lagi. **Botiq** ko'zgu parallel nurlarni oldidagi fokus nuqtasida yig'adi. **Qavariq** ko'zgu esa ularni sochadi, lekin qaytgan nurlarning davomi ko'zgu orqasidagi fokusda kesishadi. Fokus masofasi egrilik radiusining yarmiga teng.\n\nBotiq ko'zguda tasvir buyumning joyiga bog'liq. Buyum fokusdan uzoqda bo'lsa, tasvir haqiqiy va to'nkarilgan, uni ekranga tushirish mumkin. Fokusdan yaqinda bo'lsa, tasvir mavhum, to'g'ri va kattalashgan bo'ladi. Aynan fokusda nurlar parallel qaytadi va tasvir hosil bo'lmaydi.\n\nQavariq ko'zgu har doim mavhum, to'g'ri va **kichraygan** tasvir beradi. Evaziga uning ko'rish maydoni keng.\n\n### Hayotiy misol\nPardoz va tish shifokori ko'zgusi botiq — u yaqindagi narsani kattalashtiradi. Avtomobil yon oynasi va chorrahadagi ko'zgu qavariq: ko'proq joyni ko'rsatadi, lekin mashinalar uzoqroqdek tuyuladi.",
        "formulas": [
          {
            "latex": "\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}",
            "label": "Ko'zgu formulasi"
          },
          {
            "latex": "F = \\frac{R}{2}",
            "label": "Fokus masofasi"
          },
          {
            "latex": "\\Gamma = -\\frac{f}{d}",
            "label": "Kattalashtirish"
          },
          {
            "latex": "F = -\\frac{R}{2}",
            "label": "Qavariq ko'zgu uchun"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}",
          "paramA": {
            "key": "d",
            "label": "Buyumgacha masofa d",
            "unit": "cm",
            "min": 2,
            "max": 100,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "R",
            "label": "Egrilik radiusi R",
            "unit": "cm",
            "min": 10,
            "max": 100,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "12.12",
        "slug": "koz-va-kozoynak",
        "order": 12,
        "titleUz": "Ko'z va ko'zoynak",
        "titleEn": "The eye and glasses",
        "difficulty": "ORTA",
        "summary": "Yaqindan va uzoqdan ko'rishda tasvir to'r pardaga tushmaydi, linza buni tuzatadi.",
        "keywords": [
          "ko'z",
          "miopiya",
          "gipermetropiya",
          "dioptriya",
          "eyeglasses"
        ],
        "theory": "Ko'z — kichik fotoapparat: shox parda va gavhar nurlarni sindirib, tasvirni to'r pardaga tushiradi. Uning umumiy optik kuchi taxminan 59 dioptriya. Mushaklar gavhar qavariqligini o'zgartirib, yaqin va uzoqdagi buyumga moslashadi — bu **akkomodatsiya**.\n\n**Yaqindan ko'rishda** (miopiya) ko'z soqqasi cho'zilgan yoki optik kuch ortiqcha bo'ladi. Uzoqdagi buyumning tasviri to'r pardaning oldida hosil bo'ladi va xira ko'rinadi. Bunga sochuvchi, ya'ni manfiy linza kerak.\n\n**Uzoqdan ko'rishda** (gipermetropiya) tasvir to'r parda orqasiga tushadi. Bunga yig'uvchi, musbat linza yordam beradi.\n\nKo'zoynak kuchi dioptriyada o'lchanadi: u fokus masofasiga (metrda) teskari son. −2 dioptriyali linza fokusi −0,5 m.\n\n### Hayotiy misol\n−3 dioptriya kerak bo'lgan odam ko'zoynaksiz faqat 33 santimetrgacha aniq ko'radi. Kontakt linza va lazer jarrohligi ham xuddi shu tuzatishni boshqa usulda bajaradi. Retseptni faqat shifokor yozadi.",
        "formulas": [
          {
            "latex": "D = \\frac{1}{F}",
            "label": "Optik kuch (dioptriya)"
          },
          {
            "latex": "D = \\frac{1}{d} + \\frac{1}{f}",
            "label": "Linza formulasi"
          },
          {
            "latex": "D_{um} = D_{koz} + D_{linza}",
            "label": "Ko'z va ko'zoynakning umumiy kuchi"
          },
          {
            "latex": "d_{uzoq} = \\frac{1}{|D|}",
            "label": "Yaqindan ko'rishda eng uzoq aniq nuqta"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "D_{um} = D_{koz} + D_{linza}",
          "paramA": {
            "key": "E",
            "label": "Kerakli tuzatish (retsept)",
            "unit": "dptr",
            "min": -8,
            "max": 8,
            "step": 0.25,
            "value": -3
          },
          "paramB": {
            "key": "P",
            "label": "Taqilgan ko'zoynak kuchi",
            "unit": "dptr",
            "min": -8,
            "max": 8,
            "step": 0.25,
            "value": 0
          }
        }
      },
      {
        "code": "12.13",
        "slug": "mikroskop-va-teleskop",
        "order": 13,
        "titleUz": "Mikroskop va teleskop",
        "titleEn": "Microscope and telescope",
        "difficulty": "ORTA",
        "summary": "Ikki linzali asboblar: biri mayda narsani, ikkinchisi uzoqdagini kattalashtiradi.",
        "keywords": [
          "mikroskop",
          "teleskop",
          "obyektiv",
          "okulyar",
          "kattalashtirish",
          "telescope"
        ],
        "theory": "Mikroskop ham, teleskop ham ikki yig'uvchi linzadan iborat: **obyektiv** oraliq tasvir hosil qiladi, **okulyar** esa shu tasvirni lupa kabi kattalashtiradi. Farq obyektivda.\n\nTeleskopda buyum juda uzoqda, undan parallel nurlar keladi. Obyektiv ularni o'z fokusida yig'adi, shuning uchun fokus masofasi **katta** bo'lishi kerak. Kattalashtirish ikki fokus masofasining nisbatiga teng.\n\nMikroskopda buyum obyektiv fokusidan sal nariga qo'yiladi. Obyektiv fokusi juda **kichik** bo'lib, u buyumning o'nlab marta kattalashgan tasvirini beradi.\n\nKattalashtirishni cheksiz oshirib bo'lmaydi: yorug'likning to'lqin tabiati, ya'ni difraksiya mayda tafsilotlarni qo'shib yuboradi. Yorug'lik mikroskopi 0,2 mikrometrdan kichik narsani ajrata olmaydi.\n\n### Hayotiy misol\nGaliley 1610-yilda o'zi yasagan, taxminan 20 marta kattalashtiradigan teleskopda Yupiterning to'rt yo'ldoshini ko'rgan. Levenguk esa mikroskopda birinchi bo'lib bakteriyalarni kuzatgan.",
        "formulas": [
          {
            "latex": "\\Gamma_T = \\frac{F_{ob}}{F_{ok}}",
            "label": "Teleskop kattalashtirishi"
          },
          {
            "latex": "\\Gamma_M = \\frac{\\Delta \\cdot d_0}{F_{ob} F_{ok}}",
            "label": "Mikroskop kattalashtirishi"
          },
          {
            "latex": "L = F_{ob} + F_{ok}",
            "label": "Teleskop uzunligi"
          },
          {
            "latex": "d_0 = 25\\ \\text{cm}",
            "label": "Eng yaxshi ko'rish masofasi"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\Gamma_T = \\frac{F_{ob}}{F_{ok}}",
          "paramA": {
            "key": "Fob",
            "label": "Teleskop obyektivi fokusi",
            "unit": "cm",
            "min": 20,
            "max": 200,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "Fok",
            "label": "Okulyar fokusi (ikkalasida)",
            "unit": "cm",
            "min": 1,
            "max": 10,
            "step": 0.1,
            "value": 2.5
          }
        }
      },
      {
        "code": "12.14",
        "slug": "difraksion-panjara",
        "order": 14,
        "titleUz": "Difraksion panjara",
        "titleEn": "Diffraction grating",
        "difficulty": "ORTA",
        "summary": "Minglab tirqishli panjara oq yorug'likni ranglarga aniq ajratadi.",
        "keywords": [
          "difraksion panjara",
          "spektr",
          "panjara doimiysi",
          "spektroskop",
          "diffraction grating"
        ],
        "theory": "Difraksion panjara — bir-biriga juda yaqin joylashgan minglab bir xil tirqishlar. Har bir tirqishdan chiqqan to'lqinlar qo'shiladi. Qo'shni tirqishlar orasidagi yo'l farqi to'lqin uzunligiga karrali bo'lgan burchaklarda hammasi bir-birini kuchaytiradi, boshqa hamma joyda esa deyarli to'liq so'ndiradi.\n\nMaksimum burchagi to'lqin uzunligiga bog'liq. Shu sababli oq yorug'lik tushsa, har bir tartibda **spektr** hosil bo'ladi: binafsha markazga yaqin, qizil uzoqroq. Prizmada tartib teskari: u binafshani ko'proq og'diradi. Markaziy, nolinchi maksimum oq bo'lib qoladi.\n\nBir millimetrdagi chiziqlar qancha ko'p bo'lsa, spektr shuncha keng yoyiladi, lekin ko'rinadigan tartiblar soni kamayadi. Yuqori tartiblarda qo'shni spektrlar bir-birining ustiga tushadi.\n\n### Hayotiy misol\nKompakt-disk sirtidagi yo'lakchalar orasi 1,6 mikrometr, shuning uchun u kamalakdek tovlanadi. Astronomlar yulduz tarkibini, kimyogarlar esa modda tarkibini panjarali spektrometrda aniqlaydi.",
        "formulas": [
          {
            "latex": "d \\sin\\varphi = m \\lambda",
            "label": "Bosh maksimumlar sharti"
          },
          {
            "latex": "d = \\frac{1}{N}",
            "label": "Panjara doimiysi"
          },
          {
            "latex": "m_{max} = \\frac{d}{\\lambda}",
            "label": "Eng katta tartib (butun qismi)"
          },
          {
            "latex": "\\frac{\\lambda}{\\Delta\\lambda} = m N_{um}",
            "label": "Ajrata olish qobiliyati"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "d \\sin\\varphi = m \\lambda",
          "paramA": {
            "key": "N",
            "label": "Chiziqlar soni N",
            "unit": "1/mm",
            "min": 50,
            "max": 1200,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 380,
            "max": 780,
            "step": 1,
            "value": 550
          }
        }
      },
      {
        "code": "12.15",
        "slug": "nyuton-halqalari",
        "order": 15,
        "titleUz": "Nyuton halqalari",
        "titleEn": "Newton's rings",
        "difficulty": "QIYIN",
        "summary": "Linza va shisha orasidagi yupqa havo qatlamida interferensiya halqalari.",
        "keywords": [
          "Nyuton halqalari",
          "yupqa parda",
          "interferensiya",
          "egrilik radiusi",
          "Newton's rings"
        ],
        "theory": "Yassi-qavariq linza qavariq tomoni bilan tekis shishaga qo'yilsa, ular orasida markazdan chetga qarab qalinlashib boruvchi havo qatlami qoladi. Yuqoridan yorug'lik tushganda ikki nur qaytadi: biri qatlamning ustki, ikkinchisi pastki chegarasidan. Ular qo'shilib, yorug' va qorong'i **halqalar** hosil qiladi.\n\nHalqalar chetga borgan sari zichlashadi: radius halqa raqamining kvadrat ildiziga proporsional, chunki qatlam chetda tezroq qalinlashadi.\n\nMarkazda qalinlik nolga teng, demak yo'l farqi yo'q, lekin u yer **qorong'i**. Sababi — zichroq muhitdan, ya'ni shishadan qaytgan to'lqin fazasi yarim to'lqinga siljiydi va ikkinchi nurni so'ndiradi.\n\nHalqalar radiusini o'lchab, linzaning egriligini yoki yorug'likning to'lqin uzunligini topish mumkin.\n\n### Hayotiy misol\nOptik zavodlarda linza sirti namuna shishaga qo'yib tekshiriladi: halqalar qiyshaysa, sirtda mikrometrning o'ndan biricha nuqson bor. Suvdagi benzin dog'ining kamalak ranglari ham yupqa parda interferensiyasidir.",
        "formulas": [
          {
            "latex": "r_m = \\sqrt{m \\lambda R}",
            "label": "Qorong'i halqalar radiusi"
          },
          {
            "latex": "r_m = \\sqrt{(m - \\tfrac{1}{2}) \\lambda R}",
            "label": "Yorug' halqalar radiusi"
          },
          {
            "latex": "h = \\frac{r^2}{2R}",
            "label": "Havo qatlami qalinligi"
          },
          {
            "latex": "R = \\frac{r_m^2 - r_n^2}{(m - n)\\lambda}",
            "label": "Linza egriligini o'lchash"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "r_m = \\sqrt{m \\lambda R}",
          "paramA": {
            "key": "R",
            "label": "Linza egrilik radiusi R",
            "unit": "m",
            "min": 0.5,
            "max": 20,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 380,
            "max": 780,
            "step": 1,
            "value": 589
          }
        }
      },
      {
        "code": "12.16",
        "slug": "fotometriya-qonunlari",
        "order": 16,
        "titleUz": "Fotometriya qonunlari",
        "titleEn": "Laws of Photometry",
        "difficulty": "OSON",
        "summary": "Lampa ikki marta uzoqlashsa, kitob to'rt marta xira yoritiladi: yorug'lik kuchi, masofa va burchakning ta'siri.",
        "keywords": [
          "yoritilganlik",
          "yorug'lik kuchi",
          "yorug'lik oqimi",
          "lyuks",
          "lyumen",
          "kandela",
          "illuminance"
        ],
        "theory": "Fotometriya yorug'likni ko'z sezadigan kattaliklarda o'lchaydi. Lampa har sekundda sochadigan yorug'lik **yorug'lik oqimi** (lyumen), uning birlik fazoviy burchakka to'g'ri kelgan qismi **yorug'lik kuchi** (kandela), sirtning 1 m² iga tushgani esa **yoritilganlik** (lyuks) deyiladi.\n\nNuqtaviy manbadan chiqqan nurlar kengayib boradi: masofa ikki marta ortsa, xuddi shu oqim to'rt marta katta yuzaga yoyiladi. Shuning uchun yoritilganlik masofa **kvadratiga** teskari mutanosib. Sirt qiya tursa, oqim yanada kattaroq yuzaga taqsimlanadi va yoritilganlik tushish burchagining kosinusiga mutanosib kamayadi.\n\nO'qish uchun kamida **300 lx** kerak. Ochiq kunda Quyosh 100 000 lx, to'lin oy esa atigi 0,2 lx beradi, ko'z ikkalasiga ham moslasha oladi. 60 vattli cho'g'lanma lampa 710 lm yorug'lik chiqaradi, LED lampaga esa buning uchun atigi 8 vatt kerak.\n\n### Hayotiy misol\nStol lampasi shiftdagi chiroqdan yaqin turgani uchun kitobni ancha kuchliroq yoritadi va elektrni tejaydi. Yozda Quyosh tikroq turadi va yer kuchliroq isiydi, qishda nurlar qiya tushadi: fasllar ham shu kosinusga bog'liq.",
        "formulas": [
          {
            "latex": "E = \\frac{I}{r^2} \\cos \\alpha",
            "label": "Yoritilganlik"
          },
          {
            "latex": "\\Phi = 4 \\pi I",
            "label": "Nuqtaviy manbaning to'liq oqimi"
          },
          {
            "latex": "E = \\frac{\\Phi}{S}",
            "label": "Yoritilganlikning ta'rifi"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "E = \\frac{I}{r^2} \\cos \\alpha",
          "paramA": {
            "key": "F",
            "label": "Lampaning yorug'lik oqimi Φ",
            "unit": "lm",
            "min": 100,
            "max": 1500,
            "step": 5,
            "value": 710
          },
          "paramB": {
            "key": "r",
            "label": "Lampagacha masofa r",
            "unit": "m",
            "min": 0.3,
            "max": 3,
            "step": 0.05,
            "value": 1
          }
        }
      },
      {
        "code": "12.17",
        "slug": "tuyulma-qalinlik",
        "order": 17,
        "titleUz": "Tuyulma qalinlik va sindirish ko'rsatkichi",
        "titleEn": "Apparent Depth and Refractive Index",
        "difficulty": "ORTA",
        "summary": "Shisha ostidagi chiziq nega ko'tarilib ko'rinadi va mikroskop yordamida shishaning sindirish ko'rsatkichi qanday o'lchanadi.",
        "keywords": [
          "tuyulma qalinlik",
          "tuyulma chuqurlik",
          "sindirish ko'rsatkichi",
          "mikroskop",
          "shisha plastina",
          "apparent depth"
        ],
        "theory": "Shisha plastinaning pastki sirtidagi chiziqqa tepadan qarasangiz, u haqiqiy joyidan **yuqoriroqda** ko'rinadi. Chiziqdan chiqqan nurlar shishadan havoga o'tayotganda sinib, kattaroq burchak ostida tarqaladi. Ko'z esa nurlarni to'g'ri chiziq bo'ylab orqaga davom ettiradi va ular kesishgan joyda tasvirni ko'radi.\n\nDeyarli tik qaralganda tuyulma qalinlik haqiqiysidan **n marta** kichik: h = d/n. Demak, haqiqiy qalinlikni shtangensirkul bilan, tuyulma qalinlikni esa mikroskop bilan o'lchab, sindirish ko'rsatkichini topish mumkin. Mikroskop avval ustki, keyin pastki chiziqqa fokuslanadi va tubusning siljishi h ga teng bo'ladi.\n\nBu usulda nurlarning burchagini o'lchash shart emas, kichik namuna ham yetarli. Oddiy shishada n taxminan 1,5, og'ir flint shishada 1,6–1,75, olmosda esa 2,42.\n\n### Hayotiy misol\nHovuz tubi sayoz ko'rinishining sababi ham shu: 2 m chuqurlik 1,5 m bo'lib tuyuladi. Nayza bilan baliq ovlagan odam baliq ko'ringan joydan pastroqni mo'ljalga oladi. Zargarlar esa toshning haqiqiyligini sindirish ko'rsatkichidan bilib oladi.",
        "formulas": [
          {
            "latex": "n = \\frac{d}{h}",
            "label": "Sindirish ko'rsatkichi"
          },
          {
            "latex": "\\Delta = d \\left( 1 - \\frac{1}{n} \\right)",
            "label": "Chiziqning ko'tarilib ko'rinishi"
          },
          {
            "latex": "n = \\frac{\\sin \\alpha}{\\sin \\gamma}",
            "label": "Yorug'likning sinish qonuni"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "n = \\frac{d}{h}",
          "paramA": {
            "key": "d",
            "label": "Plastina qalinligi d",
            "unit": "mm",
            "min": 2,
            "max": 30,
            "step": 0.5,
            "value": 12
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko'rsatkichi n",
            "unit": "",
            "min": 1.3,
            "max": 2.5,
            "step": 0.01,
            "value": 1.52
          }
        }
      },
      {
        "code": "12.18",
        "slug": "prizmada-ogish-burchagi",
        "order": 18,
        "titleUz": "Prizmada nurning og'ishi",
        "titleEn": "Deviation of Light in a Prism",
        "difficulty": "ORTA",
        "summary": "Lazerni buring va nur prizmada qanchaga og'ishini kuzating. Bitta burchakda og'ish eng kichik bo'ladi: nur prizmadan simmetrik o'tadi.",
        "keywords": [
          "prizma",
          "og'ish burchagi",
          "sindirish burchagi",
          "sinish",
          "sindirish ko'rsatkichi",
          "to'la ichki qaytish",
          "deviation of light in a prism"
        ],
        "theory": "Prizmada nur **ikki marta** sinadi: kirishda va chiqishda. Har ikki safar u prizmaning asosi tomon og'adi. Umumiy burilish **og'ish burchagi** δ deyiladi va prizma burchagi A ga, sindirish ko'rsatkichi n ga hamda tushish burchagiga bog'liq.\n\nTushish burchagini kichikdan kattaga o'zgartirsangiz, δ avval kamayadi, keyin yana ortadi. **Eng kichik og'ish** nur prizma ichida asosga parallel ketganda, ya'ni kirish va chiqish burchaklari teng bo'lganda kuzatiladi.\n\nShu holatda δ₀ ni o'lchab, shishaning sindirish ko'rsatkichini juda aniq topish mumkin. Ichkaridagi nur ikkinchi yoqqa katta burchakda tushsa, umuman chiqmaydi: **to'la ichki qaytish** ro'y beradi.\n\n### Hayotiy misol\nDurbin ichida aynan shunday prizmalar bor: ular yorug'likni ko'zgudan ham yaxshi qaytaradi va durbinni kalta qiladi. Fotoapparatdagi ko'rish oynasi ham prizma orqali ishlaydi.",
        "formulas": [
          {
            "latex": "\\delta = \\alpha_1 + \\alpha_2 - A",
            "label": "Og'ish burchagi"
          },
          {
            "latex": "n = \\frac{\\sin \\frac{A + \\delta_0}{2}}{\\sin \\frac{A}{2}}",
            "label": "Eng kichik og'ish bo'yicha n"
          },
          {
            "latex": "\\delta \\approx (n - 1) A",
            "label": "Ingichka prizma uchun"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\delta = \\alpha_1 + \\alpha_2 - A",
          "paramA": {
            "key": "A",
            "label": "Prizma burchagi A",
            "unit": "°",
            "min": 10,
            "max": 70,
            "step": 1,
            "value": 60
          },
          "paramB": {
            "key": "i",
            "label": "Tushish burchagi α₁",
            "unit": "°",
            "min": 0,
            "max": 85,
            "step": 1,
            "value": 60
          }
        }
      },
      {
        "code": "12.19",
        "slug": "lupa",
        "order": 19,
        "titleUz": "Lupa",
        "titleEn": "Magnifying Glass",
        "difficulty": "OSON",
        "summary": "Chumolini linzaga yaqinlashtiring va ko'z nimani ko'rishini kuzating. Fokusdan o'tib ketsangiz, tasvir birdan teskari ag'dariladi.",
        "keywords": [
          "lupa",
          "kattalashtirish",
          "fokus masofasi",
          "mavhum tasvir",
          "yig'uvchi linza",
          "dioptriya",
          "magnifying glass"
        ],
        "theory": "Buyumni kattaroq ko'rish uchun uni ko'zga yaqinlashtiramiz, lekin 25 cm dan yaqinda ko'z zo'riqadi. **Lupa** — kichik fokusli yig'uvchi linza — aynan shu yerda yordam beradi.\n\nBuyum linza va fokus orasiga qo'yilsa, nurlar linzadan keyin ham yoyilib ketadi. Ko'z ularni orqaga davom ettirib, **mavhum, to'g'ri va kattalashgan** tasvirni ko'radi. Buyum fokusga yaqinlashgani sari tasvir kattalashadi va uzoqlashadi, aynan fokusda esa cheksizlikka ketadi: ko'z bunday tasvirga zo'riqmay qaraydi.\n\nFokusdan narida tasvir haqiqiy va **teskari** bo'lib qoladi. Lupaning kattalashtirishi odatda 25/F deb yoziladi: fokus 5 cm bo'lsa, 5×.\n\n### Hayotiy misol\nSoatsoz, zargar va buvingizning gazeta o'qiydigan oynasi — hammasi shu. Lupa quyosh nurini ham fokusga yig'adi, shuning uchun uni derazada qoldirmang: qog'oz yonib ketishi mumkin.",
        "formulas": [
          {
            "latex": "G = \\frac{F}{F - a}",
            "label": "Tasvir kattalashishi"
          },
          {
            "latex": "G_0 = \\frac{25}{F}",
            "label": "Lupaning kattalashtirishi (F — cm)"
          },
          {
            "latex": "D = \\frac{1}{F}",
            "label": "Optik kuch"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "G = \\frac{F}{F - a}",
          "paramA": {
            "key": "F",
            "label": "Fokus masofasi F",
            "unit": "cm",
            "min": 2,
            "max": 25,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "a",
            "label": "Buyumgacha masofa a",
            "unit": "cm",
            "min": 0.5,
            "max": 20,
            "step": 0.5,
            "value": 4
          }
        }
      },
      {
        "code": "12.20",
        "slug": "fotoapparat",
        "order": 20,
        "titleUz": "Fotoapparat",
        "titleEn": "The Camera",
        "difficulty": "ORTA",
        "summary": "Fokusni odamga to'g'rilang, diafragmani oching va orqa fonni xiralashtiring: professional portret siri shu uch g'ildirakchada.",
        "keywords": [
          "fotoapparat",
          "obyektiv",
          "diafragma",
          "fokus",
          "matritsa",
          "tiniqlik chuqurligi",
          "portret",
          "the camera"
        ],
        "theory": "Fotoapparat ham ko'zga o'xshaydi: **obyektiv** haqiqiy, teskari va kichraygan tasvirni yorug'likka sezgir **matritsaga** tushiradi. Obyektivni oldinga-orqaga surib, kerakli masofa tiniqlashtiriladi.\n\nBoshqa masofadagi nuqta matritsada nuqta emas, kichik dog' bo'lib chiqadi. Dog' 0,03 mm dan kichik bo'lsa, ko'z uni sezmaydi: bunday masofalar oralig'i **tiniqlik chuqurligi** deyiladi.\n\n**Diafragma** — obyektivdagi teshik. Uni yopsangiz (N katta), dog'lar kichrayadi va hamma narsa tiniq chiqadi, lekin yorug'lik kamayadi. N ni 2 marta oshirsangiz, matritsaga 4 marta kam yorug'lik tushadi. Uzun fokusli obyektiv esa odamni yaqinlashtiradi va fonni kuchli xiralashtiradi.\n\n### Hayotiy misol\nTelefonning kamerasi juda kichik, shuning uchun unda deyarli hamma narsa tiniq. «Portret» rejimida fonni optika emas, dastur xiralashtiradi: soch atrofiga diqqat bilan qarasangiz, xatosini ko'rasiz.",
        "formulas": [
          {
            "latex": "\\frac{1}{F} = \\frac{1}{s} + \\frac{1}{f}",
            "label": "Linza formulasi"
          },
          {
            "latex": "H = \\frac{h F}{d - F}",
            "label": "Tasvir o'lchami"
          },
          {
            "latex": "N = \\frac{F}{D}",
            "label": "Diafragma soni"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\frac{1}{F} = \\frac{1}{s} + \\frac{1}{f}",
          "paramA": {
            "key": "F",
            "label": "Obyektiv fokusi F",
            "unit": "mm",
            "min": 10,
            "max": 200,
            "step": 5,
            "value": 50
          },
          "paramB": {
            "key": "d",
            "label": "Odamgacha masofa d",
            "unit": "m",
            "min": 0.5,
            "max": 20,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "12.21",
        "slug": "bryuster-qonuni",
        "order": 21,
        "titleUz": "Bryuster qonuni",
        "titleEn": "Brewster's Law",
        "difficulty": "QIYIN",
        "summary": "Yaltirashning siri: shishadan qaytgan nur bitta burchakda butunlay qutblanadi. Polaroidni buring va yaltirash yo'qoladi.",
        "keywords": [
          "bryuster burchagi",
          "qutblanish",
          "polaroid",
          "qaytish",
          "yaltirash",
          "frenel formulalari",
          "brewster's law"
        ],
        "theory": "Tabiiy yorug'likda tebranishlar har tomonga yo'nalgan. Ularni ikki turga ajratish mumkin: tushish tekisligida yotganlar va unga tik bo'lganlar. Sirt bu ikkisini **turlicha qaytaradi**.\n\nBir burchakda tushish tekisligidagi tebranish umuman qaytmaydi va qaytgan nur **to'liq qutblangan** bo'ladi. Bu **Bryuster burchagi**: tg α = n. Shisha uchun u 56°, suv uchun 53°. Aynan shu holatda qaytgan va singan nurlar bir-biriga tik.\n\nBunday nur yo'liga polaroid qo'yib, uni 90° ga bursangiz, yorug'lik butunlay yo'qoladi.\n\n### Hayotiy misol\nBaliqchi va haydovchilarning polaroid ko'zoynagi shu qonunga tayanadi: suv yoki ho'l yo'ldan qaytgan yaltirash gorizontal qutblangan, ko'zoynak esa faqat vertikal tebranishni o'tkazadi va suv ostidagi baliq ko'rinadi. Fotograflar vitrinani ham shunday suratga oladi.",
        "formulas": [
          {
            "latex": "\\tan \\alpha_B = n",
            "label": "Bryuster qonuni"
          },
          {
            "latex": "\\alpha_B + \\beta = 90°",
            "label": "Qaytgan va singan nur orasi 90°"
          },
          {
            "latex": "I = I_0 \\cos^2 \\theta",
            "label": "Malyus qonuni"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#14B8A6",
          "formula": "\\tan \\alpha_B = n",
          "paramA": {
            "key": "i",
            "label": "Tushish burchagi α",
            "unit": "°",
            "min": 0,
            "max": 89,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "n",
            "label": "Sindirish ko'rsatkichi n",
            "unit": "",
            "min": 1.3,
            "max": 2.4,
            "step": 0.01,
            "value": 1.5
          }
        }
      },
      {
        "code": "12.22",
        "slug": "yupqa-pardalar",
        "order": 22,
        "titleUz": "Yupqa pardalar",
        "titleEn": "Thin Films",
        "difficulty": "QIYIN",
        "summary": "Sovun pufagi nega kamalakdek tovlanadi? Pardani nanometrlab qalinlashtiring va uning rangi qanday almashishini ko'ring.",
        "keywords": [
          "yupqa parda",
          "sovun pufagi",
          "interferensiya",
          "optik yo'l farqi",
          "yoritilgan optika",
          "qoplama",
          "thin films"
        ],
        "theory": "Sovun pufagining devori soch tolasidan yuz marta yupqa. Yorug'lik uning **ikki sirtidan** qaytadi: tashqi va ichki. Ikkinchi nur parda ichida ortiqcha yo'l bosadi, shuning uchun ikkala nur uchrashganda biri boshqasini kuchaytiradi yoki so'ndiradi.\n\nQaysi rang kuchayishi pardaning qalinligiga bog'liq. Pufak devori hamma joyda bir xil emas va oqib turadi, shu sababli ranglar suzib yuradi. Parda juda yupqalashganda esa pufak **qorayadi**: tashqi sirtdan qaytishda yo'qolgan yarim to'lqin tufayli hamma ranglar so'nadi. Bu — hozir yoriladi degani.\n\nLinzaga qalinligi λ/4n bo'lgan parda qoplansa, qaytgan nurlar bir-birini so'ndiradi va deyarli hamma yorug'lik ichkariga o'tadi: bu **yoritilgan optika**.\n\n### Hayotiy misol\nKo'zoynak va telefon kamerasidagi binafsha yoki yashil tovlanish aynan shu qoplama. Yo'ldagi ko'lmakda suzgan yonilg'i dog'i ham shu sababdan kamalakdek ko'rinadi.",
        "formulas": [
          {
            "latex": "\\Delta = 2 d n \\cos \\beta + \\frac{\\lambda}{2}",
            "label": "Pufakda yo'l farqi"
          },
          {
            "latex": "\\Delta = m \\lambda",
            "label": "Eng yorqin qaytish"
          },
          {
            "latex": "d = \\frac{\\lambda}{4 n}",
            "label": "Nurni qaytarmaydigan qoplama"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#14B8A6",
          "formula": "\\Delta = 2 d n \\cos \\beta + \\frac{\\lambda}{2}",
          "paramA": {
            "key": "d",
            "label": "Parda qalinligi d",
            "unit": "nm",
            "min": 20,
            "max": 1000,
            "step": 5,
            "value": 350
          },
          "paramB": {
            "key": "n",
            "label": "Pardaning sindirish ko'rsatkichi n",
            "unit": "",
            "min": 1.2,
            "max": 2,
            "step": 0.01,
            "value": 1.33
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
      },
      {
        "code": "13.11",
        "slug": "qora-jism-nurlanishi",
        "order": 11,
        "titleUz": "Qora jism nurlanishi",
        "titleEn": "Black-body radiation",
        "difficulty": "QIYIN",
        "summary": "Qizigan jismning rangi va nurlanish quvvati faqat temperaturaga bog'liq.",
        "keywords": [
          "qora jism",
          "Plank",
          "Vin qonuni",
          "Stefan-Bolsman",
          "black body"
        ],
        "theory": "Har qanday jism temperaturasiga qarab elektromagnit to'lqin chiqaradi. **Absolyut qora jism** o'ziga tushgan nurni to'liq yutadi, uning nurlanishi esa materialga emas, faqat temperaturaga bog'liq. Kichik teshikli yopiq bo'shliq bunga yaxshi o'xshaydi.\n\nTemperatura ortganda ikki narsa o'zgaradi. Nurlanish quvvati temperaturaning **to'rtinchi darajasiga** proporsional o'sadi: ikki marta qizigan jism o'n olti marta ko'p energiya sochadi. Spektr maksimumi esa qisqa to'lqinlar tomon siljiydi: jism avval qizil, keyin sariq, so'ng oq-ko'kish bo'lib yorishadi.\n\nKlassik fizika qisqa to'lqinlarda cheksiz energiya bashorat qilardi. Maks Plank 1900-yilda energiya faqat ulushlar — **kvantlar** bilan chiqariladi deb olib, spektrni aniq tushuntirdi. Kvant fizikasi shundan boshlangan.\n\n### Hayotiy misol\nQuyosh sirti 5800 K, shuning uchun uning maksimumi ko'rinadigan sohada. Odam tanasi 310 K da infraqizil nur sochadi — teplovizor va masofaviy termometr aynan shuni o'lchaydi.",
        "formulas": [
          {
            "latex": "\\lambda_{max} = \\frac{b}{T}",
            "label": "Vin siljish qonuni"
          },
          {
            "latex": "M = \\sigma T^4",
            "label": "Stefan–Bolsman qonuni"
          },
          {
            "latex": "E = h \\nu",
            "label": "Kvant energiyasi"
          },
          {
            "latex": "B_\\lambda = \\frac{2hc^2}{\\lambda^5} \\cdot \\frac{1}{e^{\\frac{hc}{\\lambda k T}} - 1}",
            "label": "Plank formulasi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "E = h \\nu",
          "paramA": {
            "key": "T",
            "label": "Temperatura T",
            "unit": "K",
            "min": 1000,
            "max": 12000,
            "step": 50,
            "value": 5800
          },
          "paramB": {
            "key": "S",
            "label": "Nurlanuvchi yuza S",
            "unit": "cm²",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "13.12",
        "slug": "kompton-effekti",
        "order": 12,
        "titleUz": "Kompton effekti",
        "titleEn": "Compton effect",
        "difficulty": "QIYIN",
        "summary": "Rentgen fotoni elektronga urilib, energiyasining bir qismini beradi va to'lqin uzunligi ortadi.",
        "keywords": [
          "Kompton",
          "foton impulsi",
          "sochilish",
          "rentgen",
          "Compton scattering"
        ],
        "theory": "1923-yilda Artur Kompton rentgen nurlari grafitda sochilganda ularning bir qismi uzunroq to'lqinli bo'lib qolishini topdi. To'lqin nazariyasi buni tushuntira olmaydi: to'lqin elektronni o'z chastotasida tebratishi va shu chastotada qayta chiqarishi kerak edi.\n\nHammasi fotonni **zarra** deb qarasak joyiga tushadi. Foton elektronga bilyard shari kabi uriladi, unga energiya va impulsining bir qismini beradi. Energiyasi kamaygan fotonning chastotasi kichik, to'lqin uzunligi katta bo'ladi.\n\nTo'lqin uzunligining o'zgarishi faqat **sochilish burchagiga** bog'liq, boshlang'ich to'lqin uzunligiga ham, moddaga ham bog'liq emas. U eng ko'pi bilan 4,85 pikometr, shuning uchun ko'rinadigan yorug'likda sezilmaydi, rentgen va gamma-nurlarda esa muhim.\n\n### Hayotiy misol\nNur terapiyasida gamma-kvantlar to'qimaga energiyani asosan Kompton sochilishi orqali beradi. Aeroport va bojxona skanerlari ham orqaga sochilgan rentgen nuridan foydalanadi.",
        "formulas": [
          {
            "latex": "\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)",
            "label": "To'lqin uzunligi o'zgarishi"
          },
          {
            "latex": "\\lambda_C = \\frac{h}{m_e c} = 2{,}43\\ \\text{pm}",
            "label": "Kompton to'lqin uzunligi"
          },
          {
            "latex": "p = \\frac{h}{\\lambda}",
            "label": "Foton impulsi"
          },
          {
            "latex": "E_e = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda'}",
            "label": "Elektron olgan energiya"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#65A30D",
          "formula": "\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)",
          "paramA": {
            "key": "lambda",
            "label": "Boshlang'ich to'lqin uzunligi λ",
            "unit": "pm",
            "min": 1,
            "max": 100,
            "step": 0.5,
            "value": 10
          },
          "paramB": {
            "key": "theta",
            "label": "Sochilish burchagi θ",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 1,
            "value": 90
          }
        }
      },
      {
        "code": "13.13",
        "slug": "tunnel-effekti",
        "order": 13,
        "titleUz": "Tunnel effekti",
        "titleEn": "Quantum tunnelling",
        "difficulty": "QIYIN",
        "summary": "Zarra energiyasi yetmasa ham, yupqa to'siqdan o'tib keta oladi.",
        "keywords": [
          "tunnel effekti",
          "potensial to'siq",
          "to'lqin funksiyasi",
          "ehtimollik",
          "tunnelling"
        ],
        "theory": "Klassik shar tepalikdan oshish uchun yetarli energiyaga ega bo'lmasa, albatta orqaga qaytadi. Kvant zarrada boshqacha: uning to'lqin funksiyasi to'siq ichida birdan uzilmaydi, balki **eksponensial so'nadi**. To'siq yupqa bo'lsa, narigi tomonda funksiyaning bir qismi qoladi, demak zarrani u yerda topish ehtimoli noldan farqli.\n\nZarra to'siqdan o'tganda energiya yo'qotmaydi: to'siqning ikki tomonida to'lqin uzunligi bir xil, faqat amplituda kichrayadi.\n\nO'tish ehtimoli to'siq kengligiga nihoyatda sezgir. Kenglik atigi 0,1 nanometrga ortsa, ehtimol taxminan o'n marta kamayadi. Energiya to'siqdan baland bo'lsa ham, zarraning bir qismi **qaytishi** mumkin — klassik fizikada bunday hodisa yo'q.\n\n### Hayotiy misol\nTunnel mikroskopi shu sezgirlik tufayli alohida atomlarni ko'radi. Quyoshdagi termoyadro reaksiyasi va alfa-yemirilish ham tunnel effektisiz bo'lmasdi. Fleshka xotirasiga ma'lumot elektronlarni tunnellash orqali yoziladi.",
        "formulas": [
          {
            "latex": "T \\approx e^{-2 \\kappa a}",
            "label": "O'tish ehtimoli (qalin to'siq)"
          },
          {
            "latex": "\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}",
            "label": "So'nish koeffitsiyenti"
          },
          {
            "latex": "T = \\left(1 + \\frac{U^2 \\text{sh}^2 \\kappa a}{4E(U - E)}\\right)^{-1}",
            "label": "Aniq formula (E < U)"
          },
          {
            "latex": "R + T = 1",
            "label": "Qaytish va o'tish yig'indisi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "T \\approx e^{-2 \\kappa a}",
          "paramA": {
            "key": "E",
            "label": "Zarra energiyasi E",
            "unit": "eV",
            "min": 0.2,
            "max": 10,
            "step": 0.1,
            "value": 3
          },
          "paramB": {
            "key": "U",
            "label": "To'siq balandligi U",
            "unit": "eV",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 5
          }
        }
      },
      {
        "code": "13.14",
        "slug": "noaniqlik-prinsipi",
        "order": 14,
        "titleUz": "Noaniqlik prinsipi",
        "titleEn": "Uncertainty principle",
        "difficulty": "QIYIN",
        "summary": "Zarraning o'rni qancha aniq bo'lsa, impulsi shuncha noaniq.",
        "keywords": [
          "Geyzenberg",
          "noaniqlik",
          "to'lqin paketi",
          "impuls",
          "uncertainty"
        ],
        "theory": "Verner Geyzenberg 1927-yilda zarraning koordinatasi va impulsini bir vaqtda istalgancha aniq bilib bo'lmasligini ko'rsatdi. Bu asboblarning kamchiligi emas, tabiatning o'z xossasi.\n\nSabab zarraning to'lqin xossasida. Aniq impuls bitta to'lqin uzunligini bildiradi, bunday to'lqin esa butun fazoga yoyilgan — zarra qayerda ekani noma'lum. Zarrani kichik sohaga «qamash» uchun ko'p xil uzunlikdagi to'lqinlarni qo'shib, qisqa **to'lqin paketi** yasash kerak, unda esa impuls keng tarqoq bo'ladi.\n\nNoaniqliklar ko'paytmasi Plank doimiysining kichik ulushidan kam bo'la olmaydi. Plank doimiysi juda kichik, shuning uchun kundalik jismlarda bu chegara sezilmaydi, elektronda esa hal qiluvchi.\n\n### Hayotiy misol\nElektron yadroga «yiqilib» tushmaydi: uni yadro o'lchamiga siqish impulsni va kinetik energiyani keskin oshirgan bo'lardi. Atomlarning o'lchami va moddaning siqilmasligi ham shu prinsip bilan bog'liq.",
        "formulas": [
          {
            "latex": "\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}",
            "label": "Geyzenberg munosabati"
          },
          {
            "latex": "\\Delta p_{min} = \\frac{\\hbar}{2 \\Delta x}",
            "label": "Impulsning eng kichik noaniqligi"
          },
          {
            "latex": "\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}",
            "label": "Energiya va vaqt uchun"
          },
          {
            "latex": "\\hbar = \\frac{h}{2\\pi}",
            "label": "Keltirilgan Plank doimiysi"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#65A30D",
          "formula": "\\Delta p_{min} = \\frac{\\hbar}{2 \\Delta x}",
          "paramA": {
            "key": "dx",
            "label": "Koordinata noaniqligi Δx",
            "unit": "nm",
            "min": 0.05,
            "max": 5,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "m",
            "label": "Zarra massasi (elektronnikiga nisbatan)",
            "unit": "mₑ",
            "min": 1,
            "max": 2000,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "13.15",
        "slug": "rezerford-tajribasi",
        "order": 15,
        "titleUz": "Rezerford tajribasi",
        "titleEn": "Rutherford scattering",
        "difficulty": "QIYIN",
        "summary": "Alfa-zarralarning sochilishi atomda mitti va og'ir yadro borligini ko'rsatdi.",
        "keywords": [
          "Rezerford",
          "alfa-zarra",
          "yadro",
          "sochilish",
          "oltin folga"
        ],
        "theory": "1909–1911-yillarda Ernest Rezerford rahbarligida Geyger va Marsden yupqa oltin folgaga alfa-zarralar yo'naltirdi. O'sha paytda atom musbat «bo'tqa» ichida elektronlar suzib yuradigan shar deb hisoblanardi, demak zarralar deyarli og'masdan o'tishi kerak edi.\n\nKo'pchiligi haqiqatan to'g'ri o'tdi. Ammo taxminan sakkiz mingdan bittasi keskin burilib, hatto **orqaga** qaytdi. Rezerford buni papiros qog'ozga otilgan snaryad qaytib kelganiga o'xshatgan.\n\nXulosa bitta: atomning musbat zaryadi va deyarli butun massasi juda kichik **yadroda** to'plangan, qolgan hajm deyarli bo'sh. Yadro yaqinidan o'tgan zarra kuchli itariladi va giperbola bo'ylab buriladi. Zarra yadroga qancha yaqin yo'nalsa, shuncha katta burchakka og'adi.\n\n### Hayotiy misol\nAgar atom stadion kattaligida bo'lsa, yadro uning markazidagi no'xatdek bo'lardi. Bugun ham ionlarning orqaga sochilishi yupqa qatlamlar tarkibini tekshirishda qo'llanadi.",
        "formulas": [
          {
            "latex": "\\tan\\frac{\\theta}{2} = \\frac{k Z_1 Z_2 e^2}{2 E b}",
            "label": "Sochilish burchagi"
          },
          {
            "latex": "d = \\frac{k Z_1 Z_2 e^2}{E}",
            "label": "Eng yaqin masofa (markaziy zarba)"
          },
          {
            "latex": "\\frac{\\Delta N}{N} \\propto \\frac{1}{\\sin^4 (\\theta / 2)}",
            "label": "Rezerford formulasi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#65A30D",
          "formula": "\\tan\\frac{\\theta}{2} = \\frac{k Z_1 Z_2 e^2}{2 E b}",
          "paramA": {
            "key": "E",
            "label": "Alfa-zarra energiyasi E",
            "unit": "MeV",
            "min": 1,
            "max": 10,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "Z",
            "label": "Nishon yadro zaryadi Z",
            "unit": "",
            "min": 13,
            "max": 92,
            "step": 1,
            "value": 79
          }
        }
      },
      {
        "code": "13.16",
        "slug": "lazer",
        "order": 16,
        "titleUz": "Lazer",
        "titleEn": "Laser",
        "difficulty": "ORTA",
        "summary": "Majburiy nurlanish fotonlarni nusxalaydi: bir xil rangli va bir yo'nalishli nur.",
        "keywords": [
          "lazer",
          "majburiy nurlanish",
          "inversiya",
          "rezonator",
          "laser"
        ],
        "theory": "Uyg'ongan atom fotonni o'zicha, tasodifiy paytda va yo'nalishda chiqarishi mumkin. Lekin uning yonidan mos energiyali foton o'tsa, atom **majburiy** nurlanadi: xuddi shu chastotali, fazali va yo'nalishli ikkinchi foton chiqaradi. Bittadan ikkita, ikkitadan to'rtta foton hosil bo'ladi. Buni Eynshteyn 1916-yilda bashorat qilgan.\n\nOddiy moddada uyg'onmagan atomlar ko'p va ular fotonlarni yutib yuboradi. Kuchaytirish uchun uyg'ongan atomlar ko'proq bo'lishi kerak — bu **inversiya**. Uni tashqi manba, ya'ni damlash hosil qiladi.\n\nModda ikki ko'zgu orasiga joylanadi. Fotonlar ular orasida qayta-qayta yurib ko'payadi, bir qismi esa yarim shaffof ko'zgudan nur bo'lib chiqadi. Damlash chegaradan past bo'lsa, isrof kuchaytirishdan ustun keladi va lazer yonmaydi.\n\n### Hayotiy misol\nLazer shtrix-kodni o'qiydi, optik tolada internet uzatadi, metallni kesadi va ko'z jarrohligida qo'llanadi. Kuchsiz lazer ko'rsatkichni ham ko'zga yo'naltirish mumkin emas.",
        "formulas": [
          {
            "latex": "h\\nu = E_2 - E_1",
            "label": "Foton energiyasi"
          },
          {
            "latex": "N_2 > N_1",
            "label": "Inversiya sharti"
          },
          {
            "latex": "P = \\eta (P_d - P_{ch})",
            "label": "Chiqish quvvati (chegaradan yuqorida)"
          },
          {
            "latex": "N = \\frac{P \\lambda}{h c}",
            "label": "Bir sekunddagi fotonlar soni"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#65A30D",
          "formula": "P = \\eta (P_d - P_{ch})",
          "paramA": {
            "key": "pump",
            "label": "Damlash quvvati",
            "unit": "W",
            "min": 0,
            "max": 20,
            "step": 0.5,
            "value": 8
          },
          "paramB": {
            "key": "lambda",
            "label": "To'lqin uzunligi λ",
            "unit": "nm",
            "min": 400,
            "max": 1100,
            "step": 1,
            "value": 633
          }
        }
      },
      {
        "code": "13.17",
        "slug": "rentgen-nurlari",
        "order": 17,
        "titleUz": "Rentgen nurlari",
        "titleEn": "X-rays",
        "difficulty": "ORTA",
        "summary": "Tez elektronlar metall anodga urilganda qisqa to'lqinli nurlanish hosil bo'ladi.",
        "keywords": [
          "rentgen",
          "tormozlanish nurlanishi",
          "xarakteristik nurlanish",
          "anod",
          "X-rays"
        ],
        "theory": "Rentgen naychasida qizigan katoddan chiqqan elektronlar o'nlab kilovolt kuchlanishda tezlashib, metall anodga uriladi. Ular keskin sekinlashganda **tormozlanish nurlanishi** chiqadi. Uning spektri uzluksiz, lekin qisqa to'lqin tomonda aniq chegarasi bor: bitta foton elektronning butun energiyasidan ortiq energiya ola olmaydi.\n\nBundan tashqari elektron anod atomining ichki qobig'idan elektronni urib chiqarishi mumkin. Bo'sh joyga yuqori qobiqdan elektron tushadi va energiyasi aniq belgilangan foton chiqadi. Bu **xarakteristik nurlanish**: spektrdagi o'tkir cho'qqilar anod moddasining «barmoq izi»dir.\n\nElektronlar energiyasining 1 foizga yaqini nurga, qolgani issiqlikka aylanadi. Shuning uchun anod sovitiladi yoki aylantiriladi.\n\n### Hayotiy misol\nSuyak tarkibidagi kalsiy rentgen nurini yumshoq to'qimadan kuchliroq yutadi, shuning uchun suratda oq ko'rinadi. Vilgelm Rentgen 1895-yilda birinchi bo'lib rafiqasining qo'lini suratga olgan. Ortiqcha nurlanish zararli, shuning uchun tekshiruv faqat zarur bo'lganda qilinadi.",
        "formulas": [
          {
            "latex": "\\lambda_{min} = \\frac{h c}{e U}",
            "label": "Qisqa to'lqinli chegara"
          },
          {
            "latex": "E_{K\\alpha} \\approx 10{,}2 (Z - 1)^2\\ \\text{eV}",
            "label": "Mozli qonuni"
          },
          {
            "latex": "E_e = e U",
            "label": "Elektron energiyasi"
          },
          {
            "latex": "I = I_0 e^{-\\mu x}",
            "label": "Moddada yutilish"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#65A30D",
          "formula": "\\lambda_{min} = \\frac{h c}{e U}",
          "paramA": {
            "key": "U",
            "label": "Anod kuchlanishi U",
            "unit": "kV",
            "min": 10,
            "max": 150,
            "step": 1,
            "value": 80
          },
          "paramB": {
            "key": "Z",
            "label": "Anod moddasi Z",
            "unit": "",
            "min": 24,
            "max": 79,
            "step": 1,
            "value": 74
          }
        }
      },
      {
        "code": "13.18",
        "slug": "zanjir-reaksiya-va-reaktor",
        "order": 18,
        "titleUz": "Zanjir reaksiya va reaktor",
        "titleEn": "Chain reaction and reactor",
        "difficulty": "QIYIN",
        "summary": "Boshqaruv sterjenlari neytronlarni yutib, reaktor quvvatini ushlab turadi.",
        "keywords": [
          "yadro reaktori",
          "kritik holat",
          "boshqaruv sterjeni",
          "sekinlatkich",
          "nuclear reactor"
        ],
        "theory": "Uran-235 yadrosi neytron yutib bo'linganda o'rtacha 2–3 ta yangi neytron chiqadi. Ulardan kamida bittasi keyingi yadroni bo'lsa, reaksiya o'z-o'zini davom ettiradi. **Ko'payish koeffitsiyenti** bir avloddagi neytronlar soni oldingisidan necha marta ko'pligini bildiradi.\n\nKoeffitsiyent 1 dan kichik bo'lsa, reaksiya so'nadi. Aynan 1 ga teng bo'lsa, quvvat o'zgarmaydi: bu **kritik** holat, reaktor shunday ishlaydi. 1 dan katta bo'lsa, quvvat o'sadi.\n\nReaktorda uch narsa muhim. Sekinlatkich (odatda suv) neytronlarni sekinlatadi, chunki sekin neytron uranni oson bo'ladi. Boshqaruv sterjenlari ortiqcha neytronlarni yutadi. Kechikkan neytronlar esa jarayonni sekinlashtirib, uni boshqarishga imkon beradi.\n\n### Hayotiy misol\nBir kilogramm uran-235 to'liq bo'linganda taxminan 2,5–3 ming tonna ko'mircha energiya beradi. Atom elektr stansiyasida bu issiqlik suvni bug'ga aylantiradi, bug' esa turbinani aylantiradi.",
        "formulas": [
          {
            "latex": "k = \\frac{N_{i+1}}{N_i}",
            "label": "Ko'payish koeffitsiyenti"
          },
          {
            "latex": "N = N_0 e^{\\frac{k - 1}{\\tau} t}",
            "label": "Neytronlar soni"
          },
          {
            "latex": "T_2 = \\frac{\\tau \\ln 2}{k - 1}",
            "label": "Ikkilanish vaqti"
          },
          {
            "latex": "^{235}_{92}U + n \\to ^{141}_{56}Ba + ^{92}_{36}Kr + 3n",
            "label": "Bo'linishga misol"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "k = \\frac{N_{i+1}}{N_i}",
          "paramA": {
            "key": "x",
            "label": "Sterjenlar kiritilgan ulushi",
            "unit": "%",
            "min": 0,
            "max": 100,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "e",
            "label": "Yoqilg'i boyitilishi",
            "unit": "%",
            "min": 2,
            "max": 5,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "13.19",
        "slug": "termoyadro-sintezi",
        "order": 19,
        "titleUz": "Termoyadro sintezi",
        "titleEn": "Nuclear fusion",
        "difficulty": "QIYIN",
        "summary": "Yengil yadrolar birlashganda ulkan energiya ajraladi: Quyosh va tokamak.",
        "keywords": [
          "termoyadro",
          "deyteriy",
          "tritiy",
          "plazma",
          "tokamak",
          "fusion"
        ],
        "theory": "Yengil yadrolar birlashib og'irroq yadro hosil qilganda massaning bir qismi energiyaga aylanadi. Eng oson boradigan reaksiya — vodorodning og'ir izotoplari **deyteriy va tritiy** sintezi. Unda geliy yadrosi, neytron va 17,6 MeV energiya hosil bo'ladi.\n\nYadrolar musbat zaryadlangan va bir-birini itaradi. Ular yaqinlashishi uchun modda yuz million darajadan yuqori qizdiriladi. Bunday temperaturada atomlar elektronlaridan ajralib, **plazma** hosil qiladi. Hech bir idish bunga chidamaydi, shuning uchun plazmani tokamakda magnit maydon ushlab turadi.\n\nSintez foyda berishi uchun uch narsa ko'paytmasi — zichlik, temperatura va energiyani saqlash vaqti — yetarlicha katta bo'lishi kerak. Bu **Louson sharti**.\n\n### Hayotiy misol\nQuyosh markazida har sekundda 600 million tonnacha vodorod geliyga aylanadi. Fransiyada qurilayotgan ITER tokamagi sarflangan issiqlikdan o'n marta ko'p energiya olishni maqsad qilgan.",
        "formulas": [
          {
            "latex": "^2_1H + ^3_1H \\to ^4_2He + n + 17{,}6\\ \\text{MeV}",
            "label": "D–T reaksiyasi"
          },
          {
            "latex": "n T \\tau \\ge 3 \\cdot 10^{21}\\ \\text{keV·s/m}^3",
            "label": "Louson sharti"
          },
          {
            "latex": "P = \\frac{n^2}{4} \\overline{\\sigma v} E",
            "label": "Sintez quvvati (1 m³)"
          },
          {
            "latex": "E = \\Delta m c^2",
            "label": "Ajralgan energiya"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "^2_1H + ^3_1H \\to ^4_2He + n + 17{,}6\\ \\text{MeV}",
          "paramA": {
            "key": "T",
            "label": "Plazma temperaturasi T",
            "unit": "mln K",
            "min": 10,
            "max": 500,
            "step": 5,
            "value": 150
          },
          "paramB": {
            "key": "n",
            "label": "Plazma zichligi n",
            "unit": "10²⁰ m⁻³",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "13.20",
        "slug": "siklotron",
        "order": 20,
        "titleUz": "Siklotron",
        "titleEn": "Cyclotron",
        "difficulty": "ORTA",
        "summary": "Magnit maydon zarrani aylantiradi, elektr maydon esa har yarim aylanishda tezlatadi.",
        "keywords": [
          "siklotron",
          "tezlatkich",
          "duant",
          "magnit maydon",
          "cyclotron"
        ],
        "theory": "Siklotron — zaryadli zarralarni tezlatuvchi ixcham qurilma. Uni 1930-yillar boshida Ernest Lourens yaratgan. U magnit qutblari orasiga joylangan ikki yarim doira shaklidagi ichi bo'sh elektroddan — **duantlardan** iborat.\n\nDuant ichida elektr maydon yo'q, zarra magnit maydonda yarim aylana chizadi. Duantlar orasidagi tirqishda esa u kuchlanish ta'sirida tezlashadi. Tezlik ortgani uchun keyingi yarim aylana kattaroq bo'ladi va yo'l **spiral**ga aylanadi.\n\nEng muhimi — aylanish davri tezlikka ham, radiusga ham bog'liq emas: tez zarra uzunroq yo'lni xuddi shu vaqtda bosadi. Shuning uchun kuchlanish qutbini o'zgarmas chastota bilan almashtirish kifoya.\n\nTezlik yorug'likka yaqinlashganda bu qoida buziladi, davr ortadi va oddiy siklotron ishlamay qoladi.\n\n### Hayotiy misol\nKasalxonalardagi siklotronlar pozitron-emission tomografiya (PET) uchun qisqa yashovchi radioaktiv izotoplar tayyorlaydi. Protonli nur terapiyasida o'smaga yo'naltiriladigan protonlar ham siklotronda tezlatiladi.",
        "formulas": [
          {
            "latex": "\\nu = \\frac{q B}{2\\pi m}",
            "label": "Siklotron chastotasi"
          },
          {
            "latex": "r = \\frac{m v}{q B}",
            "label": "Orbita radiusi"
          },
          {
            "latex": "E_{max} = \\frac{(q B R)^2}{2 m}",
            "label": "Eng katta energiya"
          },
          {
            "latex": "n = \\frac{E_{max}}{2 q U}",
            "label": "To'liq aylanishlar soni"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "E_{max} = \\frac{(q B R)^2}{2 m}",
          "paramA": {
            "key": "B",
            "label": "Magnit induksiya B",
            "unit": "T",
            "min": 0.1,
            "max": 2,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "U",
            "label": "Duantlar kuchlanishi U",
            "unit": "kV",
            "min": 10,
            "max": 200,
            "step": 5,
            "value": 100
          }
        }
      },
      {
        "code": "13.21",
        "slug": "qora-jism-modeli",
        "order": 21,
        "titleUz": "Qora jism modeli: kovak",
        "titleEn": "Black Body Model: a Cavity",
        "difficulty": "ORTA",
        "summary": "Devori oqish quti ham kichkina tuynugidan qop-qora ko'rinadi: nur ichkarida ko'p marta qaytib, deyarli butunlay yutiladi.",
        "keywords": [
          "qora jism",
          "kovak",
          "yutish koeffitsiyenti",
          "Kirxgof qonuni",
          "issiqlik nurlanishi",
          "black body"
        ],
        "theory": "Mutlaq qora jism o'ziga tushgan hamma nurni yutadi. Tabiatda bunday modda yo'q: hatto qurum ham nurning bir necha foizini qaytaradi. Lekin uni **kovak** yordamida juda yaxshi yasash mumkin: ichi bo'sh qutida kichkina tuynuk ochiladi.\n\nTuynukka kirgan nur devorga urilib, bir qismi yutiladi, qolgani qaytadi. Tuynuk kichik bo'lgani uchun nur tashqariga chiqquncha devorga ko'p marta uriladi va har safar energiyasining bir qismini yo'qotadi. Devor nurning 30 % ini yutsa, 10 marta qaytgandan keyin energiyaning atigi **3 %** i qoladi. Shuning uchun tuynuk devorning rangidan qat'i nazar qora ko'rinadi.\n\nKirxgof qonuniga ko'ra, yaxshi yutadigan jism yaxshi nurlaydi ham. Kovak qizdirilsa, tuynuk atrofidagi devordan **yorqinroq** yonadi va uning spektri faqat temperaturaga bog'liq bo'ladi. Fiziklar Plank formulasini aynan shunday kovaklarning nurlanishini o'lchab tekshirgan.\n\n### Hayotiy misol\nKunduzi uylarning ochiq derazalari devori oq bo'lsa ham qora ko'rinadi. Ko'z qorachig'i ham shu sabab qora: yorug'lik ichkariga kirib, deyarli qaytib chiqmaydi. Temperaturani masofadan o'lchaydigan pirometrlar esa kovakli etalon pech bilan tekshiriladi.",
        "formulas": [
          {
            "latex": "a_k = \\frac{a}{a + (1 - a) s/S}",
            "label": "Tuynukning yutish koeffitsiyenti"
          },
          {
            "latex": "W_n = W_0 (1 - a)^n",
            "label": "n marta qaytgandan keyingi energiya"
          },
          {
            "latex": "R_e = \\sigma T^4",
            "label": "Stefan–Bolsman qonuni"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "a_k = \\frac{a}{a + (1 - a) s/S}",
          "paramA": {
            "key": "a",
            "label": "Devorning yutish koeffitsiyenti a",
            "unit": "%",
            "min": 5,
            "max": 95,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "D",
            "label": "Tuynuk diametri D",
            "unit": "cm",
            "min": 0.5,
            "max": 6,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "13.22",
        "slug": "sayyora-harorati",
        "order": 22,
        "titleUz": "Sayyora harorati",
        "titleEn": "Temperature of a Planet",
        "difficulty": "ORTA",
        "summary": "Yulduzdan qancha uzoqda suv suyuq bo'la oladi? Sayyora yutgan va nurlagan energiya muvozanati.",
        "keywords": [
          "sayyora harorati",
          "hayot zonasi",
          "albedo",
          "Quyosh doimiysi",
          "issiqxona effekti",
          "habitable zone"
        ],
        "theory": "Sayyora yulduzdan energiya oladi va o'zi ham issiqlik nurlaydi. Temperatura yutilgan va nurlangan quvvat tenglashgunga qadar o'zgaradi, so'ng **muvozanat** o'rnatiladi. Nurni sayyoraning faqat yulduzga qaragan doirasi tutadi, issiqlikni esa butun shar nurlaydi: balansdagi 4 soni shundan.\n\nSayyora uzoqlashsa, nurning quvvati masofa kvadratiga teskari kamayadi, temperatura esa atigi **masofaning kvadrat ildiziga** teskari: to'rt marta uzoq sayyora ikki marta sovuqroq, xolos. **Albedo** qaytarilgan nurning ulushini bildiradi: oq bulut va muz sayyorani sovitadi, qoramtir okean isitadi.\n\nYer uchun formula 255 K, ya'ni −18 °C beradi. Haqiqatda esa o'rtacha temperatura +15 °C: 33 gradusni atmosferaning **issiqxona effekti** qo'shadi. Veneraning quyuq karbonat angidridli atmosferasi sirtini 460 °C gacha qizdirgan. Suv suyuq bo'la oladigan masofalar oralig'i **hayot zonasi** deyiladi.\n\n### Hayotiy misol\nAstronomlar boshqa yulduzlar atrofida minglab sayyora topgan va ularda hayot bo'lishi mumkinligini dastlab aynan shu formula bilan baholaydi. Yer iqlimida ham shu balans ishlaydi: muz erisa, albedo kamayadi va isish tezlashadi.",
        "formulas": [
          {
            "latex": "q (1 - A) = 4 \\sigma T^4",
            "label": "Yutilgan va nurlangan energiya balansi"
          },
          {
            "latex": "q = \\sigma T_*^4 \\left( \\frac{R}{r} \\right)^2",
            "label": "Yulduz nurining quvvati"
          },
          {
            "latex": "T = T_* \\sqrt{\\frac{R}{2 r}} \\sqrt[4]{1 - A}",
            "label": "Sayyoraning muvozanat temperaturasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#65A30D",
          "formula": "T = T_* \\sqrt{\\frac{R}{2 r}} \\sqrt[4]{1 - A}",
          "paramA": {
            "key": "r",
            "label": "Yulduzgacha masofa r",
            "unit": "a.b.",
            "min": 0.05,
            "max": 6,
            "step": 0.01,
            "value": 1
          },
          "paramB": {
            "key": "A",
            "label": "Sayyora albedosi A",
            "unit": "",
            "min": 0,
            "max": 0.9,
            "step": 0.01,
            "value": 0.3
          }
        }
      },
      {
        "code": "13.23",
        "slug": "alfa-beta-gamma-nurlari",
        "order": 23,
        "titleUz": "Alfa, beta va gamma nurlari",
        "titleEn": "Alpha, Beta and Gamma Rays",
        "difficulty": "ORTA",
        "summary": "Magnit maydon uch xil nurni ajratadi, qog'oz, alyuminiy va qo'rg'oshin esa ularni navbat bilan to'xtatadi.",
        "keywords": [
          "alfa nurlar",
          "beta nurlar",
          "gamma nurlar",
          "radioaktivlik",
          "o'tuvchanlik",
          "magnit maydon",
          "radiation"
        ],
        "theory": "Radioaktiv yadrolar uch xil nur chiqaradi. **Alfa** geliy yadrosi: og'ir, zaryadi +2e. **Beta** tez elektron: yengil, zaryadi −e. **Gamma** esa zaryadsiz, energiyasi juda katta foton. Magnit maydonda alfa va beta qarama-qarshi tomonga buriladi, gamma to'g'ri ketaveradi. Rezerford va uning zamondoshlari ularni shunday ajratgan.\n\nAlfa-zarra elektrondan yetti ming marta og'ir, shuning uchun uning izi deyarli to'g'ri: 40 mT maydonda 1 MeV energiyali elektron 12 cm radiusli aylana chizadi, 5 MeV energiyali alfa-zarraniki esa 8 metr.\n\nO'tuvchanlik teskari tartibda. Alfani bir varaq **qog'oz** yoki terining ustki qatlami to'xtatadi: u yo'lidagi juda ko'p atomni ionlashtirib, energiyasini tez yo'qotadi. Betani bir necha millimetr **alyuminiy** ushlab qoladi. Gamma butunlay to'xtamaydi, faqat susayadi: uni ikki marta kamaytirish uchun 9 mm **qo'rg'oshin** kerak.\n\n### Hayotiy misol\nTutun datchigida kuchsiz alfa manba havoni ionlashtiradi: tutun kirsa, tok kamayib, signal chalinadi. Beta nurlar bilan zavodda qog'oz va plyonka qalinligi tegmasdan o'lchanadi, gamma nurlar esa tibbiy asboblarni sterillaydi va o'smalarni davolashda ishlatiladi.",
        "formulas": [
          {
            "latex": "r = \\frac{m v}{|q| B}",
            "label": "Zarraning burilish radiusi"
          },
          {
            "latex": "I = I_0 e^{-\\mu d}",
            "label": "Gamma nurlarining susayishi"
          },
          {
            "latex": "d_{1/2} = \\frac{\\ln 2}{\\mu}",
            "label": "Yarim susaytirish qalinligi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "r = \\frac{m v}{|q| B}",
          "paramA": {
            "key": "B",
            "label": "Magnit maydon B",
            "unit": "mT",
            "min": -150,
            "max": 150,
            "step": 1,
            "value": 40
          },
          "paramB": {
            "key": "d",
            "label": "To'siq qalinligi d",
            "unit": "mm",
            "min": 0.1,
            "max": 50,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "13.24",
        "slug": "yoruglik-bosimi",
        "order": 24,
        "titleUz": "Yorug'lik bosimi",
        "titleEn": "Radiation Pressure",
        "difficulty": "ORTA",
        "summary": "Quyosh yelkanini yoying: yorug'lik zarralari unga urilib qaytadi va kemani yoqilg'isiz haydaydi. Ko'zgu qora matodan ikki marta kuchli itariladi.",
        "keywords": [
          "yorug'lik bosimi",
          "quyosh yelkani",
          "foton impulsi",
          "lebedev tajribasi",
          "kosmik kema",
          "radiation pressure"
        ],
        "theory": "Fotonning massasi yo'q, lekin **impulsi** bor. U sirtga tushganda impulsini beradi, ya'ni sirtni itaradi. Bu juda kichik kuch, lekin har sekundda milliard-milliard foton uriladi va **yorug'lik bosimi** yig'iladi.\n\nQora sirt fotonni yutadi va uning impulsini oladi. Ko'zgudan esa foton orqaga qaytadi: impuls ishorasini o'zgartiradi, shuning uchun ko'zguga **ikki marta** katta kuch ta'sir qiladi. Yer yonida bu bosim atigi 9 μPa: 1 m² ga chivin og'irligidan ham kam kuch.\n\n1899-yilda Pyotr Lebedev nihoyatda nozik tajribada bu bosimni birinchi bo'lib o'lchadi. Kometa dumi doim Quyoshdan teskari tomonga qarashida ham yorug'lik bosimining hissasi bor.\n\n### Hayotiy misol\nKoinotda ishqalanish yo'q, shuning uchun kichik kuch ham oylab ta'sir etib, katta tezlik beradi. 2010-yilda Yaponiyaning IKAROS kemasi aynan shunday yelkanda Venera tomon uchdi.",
        "formulas": [
          {
            "latex": "p = \\frac{I}{c}(1 + \\rho)",
            "label": "Yorug'lik bosimi"
          },
          {
            "latex": "p_f = \\frac{h}{\\lambda}",
            "label": "Foton impulsi"
          },
          {
            "latex": "F = p S",
            "label": "Yelkanga ta'sir etuvchi kuch"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "p = \\frac{I}{c}(1 + \\rho)",
          "paramA": {
            "key": "S",
            "label": "Yelkan yuzasi S",
            "unit": "m²",
            "min": 100,
            "max": 10000,
            "step": 100,
            "value": 1000
          },
          "paramB": {
            "key": "q",
            "label": "Qaytarish ulushi ρ",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0.9
          }
        }
      },
      {
        "code": "13.25",
        "slug": "izotoplar-mass-spektrometr",
        "order": 25,
        "titleUz": "Izotoplar va mass-spektrometr",
        "titleEn": "Isotopes and the Mass Spectrometer",
        "difficulty": "ORTA",
        "summary": "Bitta elementning atomlari har xil og'irlikda bo'lar ekan! Magnit maydon ularni yoylar bo'ylab ajratib, detektorga alohida-alohida tushiradi.",
        "keywords": [
          "izotop",
          "mass-spektrometr",
          "uglerod",
          "uran",
          "neytron",
          "atom massasi",
          "magnit maydon",
          "isotopes and the mass spectrometer"
        ],
        "theory": "Bir elementning hamma atomida protonlar soni bir xil, lekin **neytronlar soni** farq qilishi mumkin. Bunday atomlar **izotoplar** deyiladi. Kimyoviy jihatdan ular deyarli bir xil, massasi esa har xil.\n\nMass-spektrometrda atomlar ionlashtiriladi, kuchlanish bilan tezlashtiriladi va magnit maydonga kiritiladi. Lorens kuchi ularni aylana bo'ylab buradi. Og'ir ion **kattaroq radius** bilan aylanadi, shuning uchun izotoplar detektorning turli joyiga tushadi. Dog'ning yorqinligi izotop ulushini ko'rsatadi.\n\nTabiiy xlorning 76 % i xlor-35, 24 % i xlor-37. Davriy jadvaldagi 35,45 shu ikkisining o'rtachasidir.\n\n### Hayotiy misol\nArxeologlar yog'och yoki suyakning yoshini uglerod-14 izotopi orqali aniqlaydi. Doping nazoratida, dori tekshirishda va atom stansiyasi uchun uran tayyorlashda ham izotoplarni ajratish kerak bo'ladi.",
        "formulas": [
          {
            "latex": "r = \\frac{1}{B} \\sqrt{\\frac{2 m U}{e}}",
            "label": "Ion trayektoriyasining radiusi"
          },
          {
            "latex": "e U = \\frac{m v^2}{2}",
            "label": "Ionning tezlashishi"
          },
          {
            "latex": "A = Z + N",
            "label": "Massa soni"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "r = \\frac{1}{B} \\sqrt{\\frac{2 m U}{e}}",
          "paramA": {
            "key": "n",
            "label": "Element: 1 — uglerod, 2 — neon, 3 — xlor, 4 — uran",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "U",
            "label": "Tezlatuvchi kuchlanish U",
            "unit": "kV",
            "min": 0.5,
            "max": 10,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "13.26",
        "slug": "tort-fundamental-kuch",
        "order": 26,
        "titleUz": "To'rt fundamental kuch",
        "titleEn": "The Four Fundamental Forces",
        "difficulty": "ORTA",
        "summary": "Ikki protonni bir-biriga yaqinlashtiring. Ular itarishadi, itarishadi... va 10⁻¹⁵ metrda birdan kuchli ta'sir ularni yelimdek yopishtiradi.",
        "keywords": [
          "fundamental kuchlar",
          "kuchli ta'sir",
          "kuchsiz ta'sir",
          "elektromagnit ta'sir",
          "gravitatsiya",
          "yadro kuchi",
          "the four fundamental forces"
        ],
        "theory": "Tabiatdagi hamma kuchlar — ishqalanish, taranglik, tortishish — aslida **to'rtta asosiy ta'sirning** ko'rinishlari. **Kuchli ta'sir** kvarklarni va yadroni ushlab turadi, lekin faqat 10⁻¹⁵ m atrofida ishlaydi.\n\n**Elektromagnit ta'sir** zaryadlar orasida bo'ladi va cheksiz masofaga cho'ziladi. Kimyo, elektr, yorug'lik va hatto stulning sizni ushlab turishi — hammasi shu. **Kuchsiz ta'sir** 10⁻¹⁸ m da ishlaydi va beta yemirilishga sabab bo'ladi.\n\n**Gravitatsiya** eng zaifi: ikki proton orasida u elektr kuchidan 10³⁶ marta kichik. Lekin u hech qachon itarmaydi va so'nmaydi, shuning uchun sayyora va galaktikalarni aynan u boshqaradi.\n\n### Hayotiy misol\nKichkina muzlatgich magniti qog'oz qisqichni butun Yer sharining tortishiga qarshi ko'tarib turadi: elektromagnit kuch qanchalik kuchli ekanini shundan bilsa bo'ladi. Quyosh esa to'rttalasi birga ishlagani uchun porlaydi.",
        "formulas": [
          {
            "latex": "F = k \\frac{e^2}{r^2}",
            "label": "Elektromagnit ta'sir"
          },
          {
            "latex": "F = G \\frac{m_1 m_2}{r^2}",
            "label": "Gravitatsiya"
          },
          {
            "latex": "r_0 = \\frac{\\hbar}{m c}",
            "label": "Tashuvchi zarra massasi va ta'sir radiusi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#65A30D",
          "formula": "F = k \\frac{e^2}{r^2}",
          "paramA": {
            "key": "x",
            "label": "Masofa 10^x m",
            "unit": "",
            "min": -18,
            "max": -9,
            "step": 0.05,
            "value": -10
          },
          "paramB": {
            "key": "n",
            "label": "Juftlik: 1 — p–p, 2 — p–n, 3 — e–e, 4 — e–p",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "13.27",
        "slug": "zarra-va-antizarra",
        "order": 27,
        "titleUz": "Zarra va antizarra. Annigilyatsiya",
        "titleEn": "Particle and Antiparticle: Annihilation",
        "difficulty": "ORTA",
        "summary": "Elektron va pozitronni uchrashtiring: ikkalasi ham yo'q bo'lib, o'rnida ikki foton uchib chiqadi. Butun massa energiyaga aylanadi.",
        "keywords": [
          "antizarra",
          "pozitron",
          "annigilyatsiya",
          "antimodda",
          "foton",
          "pet tomografiya",
          "dirak",
          "particle and antiparticle: annihilation"
        ],
        "theory": "Har bir zarraning «ko'zgudagi aksi» — **antizarrasi** bor. Massasi aynan bir xil, zaryadi esa teskari: elektronniki pozitron, protonniki antiproton. Ularni Pol Dirak 1928-yilda formuladan bashorat qildi, 1932-yilda esa Karl Anderson pozitronni kosmik nurlarda topdi.\n\nZarra antizarrasi bilan uchrashsa, ikkalasi **annigilyatsiya** qiladi: butun massasi energiyaga aylanadi. Impuls saqlanishi uchun kamida ikkita foton teskari tomonga uchadi. Tinch elektron juftida har bir foton 0,511 MeV oladi.\n\nTeskarisi ham bo'ladi: yetarli energiyali foton yadro yonida zarra-antizarra juftini **tug'diradi**.\n\n### Hayotiy misol\nShifoxonadagi PET tomografiya shu asosda ishlaydi: bemorga pozitron chiqaruvchi modda yuboriladi, apparat esa qarama-qarshi uchgan ikki fotonni tutib, o'simta joyini aniqlaydi. 1 mg antimodda bir xonadonni bir necha yil energiya bilan ta'minlardi, lekin uni yaratish hozircha nihoyatda qimmat.",
        "formulas": [
          {
            "latex": "e^- + e^+ \\to 2 \\gamma",
            "label": "Annigilyatsiya"
          },
          {
            "latex": "E = 2 m c^2",
            "label": "Ajralgan energiya"
          },
          {
            "latex": "\\lambda = \\frac{h}{m c}",
            "label": "Tinch juftlik fotonlarining to'lqini"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "e^- + e^+ \\to 2 \\gamma",
          "paramA": {
            "key": "n",
            "label": "Juftlik: 1 — elektron, 2 — muon, 3 — proton",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "k",
            "label": "Kinetik energiya / mc²",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 0.05,
            "value": 0
          }
        }
      },
      {
        "code": "13.28",
        "slug": "kvarklar",
        "order": 28,
        "titleUz": "Kvarklar",
        "titleEn": "Quarks",
        "difficulty": "ORTA",
        "summary": "Uchta kvark tanlang va zarra yig'ing: u, u, d — proton, u, d, d — neytron. Ularni ajratib olishga urinib ko'ring: yangi juftlik tug'iladi!",
        "keywords": [
          "kvark",
          "proton",
          "neytron",
          "barion",
          "glyuon",
          "rang zaryadi",
          "konfaynment",
          "gell-man",
          "quarks"
        ],
        "theory": "Proton va neytron bo'linmas zarra emas: ularning har biri uchta **kvarkdan** iborat. Kvarklarning zaryadi kasr: u kvarkniki +2/3, d kvarkniki −1/3. Shuning uchun uud yig'indisi +1 (proton), udd esa 0 (neytron).\n\nKvarklar uch xil **rang zaryadiga** ega. Bu oddiy rang emas, shunchaki nom. Glyuon almashib, ular rangini uzluksiz o'zgartiradi, lekin zarra doim «oq» bo'lib qoladi: qizil, yashil va ko'k birga.\n\nKvarkni ajratib olish mumkin emas. Uzoqlashtirgan sari glyuon tori rezinadek tortiladi, energiya yetganda esa u uziladi va uchlarida **yangi kvark va antikvark** paydo bo'ladi. Bu **konfaynment**.\n\n### Hayotiy misol\nKvarklarning o'z massasi proton massasining atigi 1 % i. Demak, tarozida ko'radigan vazningizning 99 foizi — kvarklarni bog'lab turgan kuchli ta'sirning energiyasi!",
        "formulas": [
          {
            "latex": "p = u u d",
            "label": "Proton tarkibi"
          },
          {
            "latex": "n = u d d",
            "label": "Neytron tarkibi"
          },
          {
            "latex": "q_u = +\\frac{2}{3} e, q_d = -\\frac{1}{3} e",
            "label": "Kvarklar zaryadi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "p = u u d",
          "paramA": {
            "key": "q1",
            "label": "Birinchi kvark: 1 — u, 2 — d, 3 — s, 4 — c",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "q2",
            "label": "Ikkinchi kvark: 1 — u, 2 — d, 3 — s, 4 — c",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "13.29",
        "slug": "leptonlar",
        "order": 29,
        "titleUz": "Leptonlar",
        "titleEn": "Leptons",
        "difficulty": "ORTA",
        "summary": "15 kilometr balandda muon tug'ildi. Umri ikki mikrosekund, yergacha yetib bora oladimi? Tezligini oshirib ko'ring.",
        "keywords": [
          "lepton",
          "elektron",
          "muon",
          "taon",
          "neytrino",
          "kosmik nurlar",
          "zarra umri",
          "leptons"
        ],
        "theory": "**Leptonlar** — kuchli ta'sirni «sezmaydigan» yengil zarralar. Ular oltita: elektron, muon, taon va har birining o'z **neytrinosi**. Hozirgacha ularning ichida hech qanday tuzilma topilmagan.\n\nMuon elektronning og'ir «akasi»: massasi 207 marta katta. Taon esa protondan ham og'ir. Og'ir leptonlar yashay olmaydi: muon 2,2 μs da, taon 0,3 ps da yemirilib, elektron va neytrinolarga aylanadi. Elektron esa eng yengili, shuning uchun u **barqaror**.\n\nKosmik nurlar atmosferaning yuqorisida muon hosil qiladi. Umri davomida u atigi 660 m uchishi kerak edi, lekin yergacha 15 km ni bosib o'tadi: tez uchgani uchun uning **vaqti sekinlashadi**.\n\n### Hayotiy misol\nHozir ham kaftingizdan har sekundda bittacha muon o'tib ketyapti, neytrinolar esa milliardlab. Muonlar bilan Misrdagi Xeops ehromini «rentgen» qilib, ichidan yashirin bo'shliq topishgan.",
        "formulas": [
          {
            "latex": "\\mu^- \\to e^- + \\nu + \\bar{\\nu}",
            "label": "Muon yemirilishi"
          },
          {
            "latex": "s = \\gamma v \\tau_0",
            "label": "Yemirilguncha yo'l"
          },
          {
            "latex": "\\gamma = \\frac{E}{m c^2}",
            "label": "Lorens ko'paytuvchisi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "\\mu^- \\to e^- + \\nu + \\bar{\\nu}",
          "paramA": {
            "key": "n",
            "label": "Lepton: 1 — elektron, 2 — muon, 3 — taon",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "g",
            "label": "Lorens ko'paytuvchisi γ",
            "unit": "",
            "min": 1.05,
            "max": 50,
            "step": 0.05,
            "value": 10
          }
        }
      },
      {
        "code": "13.30",
        "slug": "standart-model",
        "order": 30,
        "titleUz": "Standart model",
        "titleEn": "The Standard Model",
        "difficulty": "ORTA",
        "summary": "Butun olam 17 ta «g'ishtcha»dan yig'ilgan. Tezlatgich energiyasini oshiring va yangi zarralar birin-ketin yonishini ko'ring.",
        "keywords": [
          "standart model",
          "elementar zarralar",
          "kvark",
          "lepton",
          "bozon",
          "xiggs bozoni",
          "katta adron kollayderi",
          "the standard model"
        ],
        "theory": "**Standart model** — bizga ma'lum hamma elementar zarralarning «davriy jadvali». Unda 12 ta modda zarrasi bor: olti kvark va olti lepton. Ular uch **avlodga** bo'linadi: har keyingi avlod avvalgisining og'irroq nusxasi.\n\nAtrofimizdagi hamma narsa faqat birinchi avloddan yasalgan: u va d kvarklar hamda elektron. Kuchlarni esa **bozonlar** tashiydi: foton — elektromagnit, glyuon — kuchli, W va Z — kuchsiz ta'sirni.\n\nOg'ir zarrani tug'dirish uchun E = mc² bo'yicha katta energiya kerak. Shuning uchun tobora kuchliroq tezlatgichlar quriladi. 2012-yilda Katta adron kollayderida zarralarga massa beruvchi maydonning izi — **Xiggs bozoni** topildi va jadval to'ldi.\n\n### Hayotiy misol\nModelga gravitatsiya hali sig'magan, qorong'i modda ham izohsiz. Aytgancha, internet sahifalari (WWW) ham aynan shu zarrachilar markazida, CERN da ixtiro qilingan.",
        "formulas": [
          {
            "latex": "E \\ge 2 m c^2",
            "label": "Juft tug'ilish sharti"
          },
          {
            "latex": "6 + 6 + 4 + 1 = 17",
            "label": "Kvark, lepton, bozon va Xiggs"
          },
          {
            "latex": "m_H \\approx 125",
            "label": "Xiggs bozoni massasi, GeV"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "E \\ge 2 m c^2",
          "paramA": {
            "key": "n",
            "label": "Zarra raqami",
            "unit": "",
            "min": 1,
            "max": 17,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "x",
            "label": "Tezlatgich energiyasi 10^x MeV",
            "unit": "",
            "min": -1,
            "max": 7,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "13.31",
        "slug": "siljish-qoidalari",
        "order": 31,
        "titleUz": "Siljish qoidalari",
        "titleEn": "Displacement Rules",
        "difficulty": "ORTA",
        "summary": "Uran yadrosidan alfa va beta zarralarni birma-bir chiqaring. Har safar u boshqa elementga aylanadi, oxiri esa barqaror qo'rg'oshin.",
        "keywords": [
          "siljish qoidasi",
          "alfa yemirilish",
          "beta yemirilish",
          "radioaktiv qator",
          "uran",
          "qo'rg'oshin",
          "soddi",
          "displacement rules"
        ],
        "theory": "Radioaktiv yadro zarra chiqarganda boshqa elementga aylanadi. Natijani oldindan aytish oson: **massa soni** va **zaryad** saqlanadi. Bu qoidalarni 1913-yilda Soddi va Fayans topgan.\n\n**Alfa yemirilishda** geliy yadrosi uchib chiqadi: massa soni 4 ga, tartib raqami 2 ga kamayadi. Element davriy jadvalda **ikki katak chapga** siljiydi.\n\n**Beta yemirilishda** yadrodagi neytron protonga aylanadi va elektron chiqadi: massa soni o'zgarmaydi, tartib raqami 1 ga ortadi. Element **bir katak o'ngga** siljiydi. Shunday zanjir bo'ylab uran-238 sakkiz alfa va olti beta yemirilishdan keyin barqaror qo'rg'oshin-206 ga aylanadi.\n\n### Hayotiy misol\nTog' jinsidagi uran va qo'rg'oshin nisbatini o'lchab, Yerning yoshini topishgan: 4,5 milliard yil. Yerto'lada to'planadigan radon gazi ham shu zanjirning bir bo'g'ini, shuning uchun yerto'lani shamollatib turish kerak.",
        "formulas": [
          {
            "latex": "^{A}_{Z}X \\to ^{A-4}_{Z-2}Y + ^{4}_{2}He",
            "label": "Alfa yemirilish"
          },
          {
            "latex": "^{A}_{Z}X \\to ^{A}_{Z+1}Y + e^-",
            "label": "Beta yemirilish"
          },
          {
            "latex": "A = A_0 - 4 n_{\\alpha}",
            "label": "Massa soni"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#65A30D",
          "formula": "^{A}_{Z}X \\to ^{A-4}_{Z-2}Y + ^{4}_{2}He",
          "paramA": {
            "key": "a",
            "label": "Alfa yemirilishlar soni",
            "unit": "",
            "min": 0,
            "max": 8,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "Beta yemirilishlar soni",
            "unit": "",
            "min": 0,
            "max": 6,
            "step": 1,
            "value": 0
          }
        }
      }
    ]
  },
  {
    "code": "14",
    "slug": "nisbiylik-va-kosmologiya",
    "order": 14,
    "titleUz": "Nisbiylik va kosmologiya",
    "titleEn": "Relativity and cosmology",
    "description": "Vaqt sekinlashishi, uzunlik qisqarishi, massa va energiya, qora tuynuklar, koinot kengayishi.",
    "icon": "rocket",
    "color": "#C026D3",
    "topics": [
      {
        "code": "14.1",
        "slug": "vaqt-sekinlashishi",
        "order": 1,
        "titleUz": "Vaqt sekinlashishi",
        "titleEn": "Time dilation",
        "difficulty": "QIYIN",
        "summary": "Harakatlanayotgan soat sekinroq yuradi: yorug'lik soati bilan tushuntirish.",
        "keywords": [
          "maxsus nisbiylik",
          "Lorens koeffitsiyenti",
          "yorug'lik soati",
          "egizaklar",
          "time dilation"
        ],
        "theory": "Maxsus nisbiylik nazariyasi bitta hayratli faktga tayanadi: yorug'lik tezligi barcha inersial kuzatuvchilar uchun bir xil. Bundan vaqt hamma uchun bir xil o'tmasligi kelib chiqadi.\n\nIkki ko'zgu orasida foton yuradigan **yorug'lik soatini** tasavvur qiling. Soat bilan birga harakatlanayotgan odam fotonning tik yuqoriga va pastga yurishini ko'radi. Chetdan qaragan kuzatuvchi uchun esa foton qiya, ya'ni **uzunroq** yo'l bosadi. Yorug'lik tezligi bir xil bo'lgani uchun u bir «chiq» ga ko'proq vaqt sarflaydi. Demak, harakatdagi soat sekin yuradi.\n\nBu soatning buzilishi emas: undagi barcha jarayonlar, jumladan yurak urishi ham bir xil sekinlashadi. Effekt o'zaro: ikkinchi kuzatuvchi ham birinchisining soatini sekin deb topadi.\n\n### Hayotiy misol\nGPS yo'ldoshlarining soatlari tezlik tufayli sutkasiga 7 mikrosekund ortda qoladi, kuchsizroq gravitatsiya tufayli esa 45 mikrosekund oldinga ketadi. Tuzatma kiritilmasa, xato bir sutkada 10 kilometrdan oshardi.",
        "formulas": [
          {
            "latex": "t = \\frac{t_0}{\\sqrt{1 - v^2/c^2}}",
            "label": "Vaqt sekinlashishi"
          },
          {
            "latex": "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}",
            "label": "Lorens koeffitsiyenti"
          },
          {
            "latex": "(ct)^2 = (ct_0)^2 + (vt)^2",
            "label": "Yorug'lik soatidagi uchburchak"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "t = \\frac{t_0}{\\sqrt{1 - v^2/c^2}}",
          "paramA": {
            "key": "b",
            "label": "Tezlik v/c",
            "unit": "c",
            "min": 0,
            "max": 0.99,
            "step": 0.01,
            "value": 0.8
          },
          "paramB": {
            "key": "t0",
            "label": "Kemadagi vaqt t0",
            "unit": "yil",
            "min": 1,
            "max": 20,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "14.2",
        "slug": "uzunlik-qisqarishi",
        "order": 2,
        "titleUz": "Uzunlik qisqarishi",
        "titleEn": "Length contraction",
        "difficulty": "QIYIN",
        "summary": "Harakatlanayotgan jismning uzunligi harakat yo'nalishida qisqaradi.",
        "keywords": [
          "uzunlik qisqarishi",
          "Lorens",
          "xususiy uzunlik",
          "relyativistik",
          "length contraction"
        ],
        "theory": "Yorug'lik tezligiga yaqin uchayotgan raketaning uzunligini yerdagi kuzatuvchi o'lchasa, u tinch turgandagidan kaltaroq chiqadi. Jism o'zi bilan birga harakatlanayotgan sistemada o'lchangan eng katta uzunlik **xususiy uzunlik** deyiladi.\n\nQisqarish faqat **harakat yo'nalishida** bo'ladi. Raketaning balandligi va eni o'zgarmaydi.\n\nRaketadagi odam hech qanday siqilishni sezmaydi: uning uchun raketa tinch turibdi, aksincha, tashqi dunyo qisqargan. Ziddiyat yo'q, chunki uzunlikni o'lchash uchun ikki uchning o'rnini **bir vaqtda** belgilash kerak, bir vaqtlilik esa turli kuzatuvchilar uchun har xil.\n\nKundalik tezliklarda effekt juda kichik: reaktiv samolyot atom o'lchamidan ham kamroq qisqaradi.\n\n### Hayotiy misol\nKosmik nurlar havoning yuqori qatlamida hosil qilgan myuonlar 2 mikrosekundcha yashaydi va oddiy hisobda atigi 600–700 metr uchishi kerak. Ammo ularning ko'pi yergacha yetib keladi: myuon uchun atmosfera qalinligi o'nlab marta qisqargan.",
        "formulas": [
          {
            "latex": "l = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}",
            "label": "Uzunlik qisqarishi"
          },
          {
            "latex": "l = \\frac{l_0}{\\gamma}",
            "label": "Lorens koeffitsiyenti orqali"
          },
          {
            "latex": "h = h_0",
            "label": "Ko'ndalang o'lcham o'zgarmaydi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "l = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}",
          "paramA": {
            "key": "b",
            "label": "Tezlik v/c",
            "unit": "c",
            "min": 0,
            "max": 0.99,
            "step": 0.01,
            "value": 0.8
          },
          "paramB": {
            "key": "L0",
            "label": "Xususiy uzunlik l0",
            "unit": "m",
            "min": 1,
            "max": 200,
            "step": 1,
            "value": 100
          }
        }
      },
      {
        "code": "14.3",
        "slug": "massa-va-energiya-boglanishi",
        "order": 3,
        "titleUz": "Massa va energiya bog'lanishi",
        "titleEn": "Mass–energy equivalence",
        "difficulty": "ORTA",
        "summary": "E = mc²: tinch turgan jismda ham ulkan energiya bor.",
        "keywords": [
          "tinchlikdagi energiya",
          "Eynshteyn",
          "E=mc2",
          "massa defekti",
          "mass-energy"
        ],
        "theory": "Eynshteyn 1905-yilda massa va energiya bir narsaning ikki ko'rinishi ekanini ko'rsatdi. Tinch turgan jismning ham energiyasi bor — bu **tinchlikdagi energiya**. Yorug'lik tezligining kvadrati juda katta son bo'lgani uchun bir gramm moddaga 90 trillion joul to'g'ri keladi.\n\nJism harakatlanganda uning to'liq energiyasi ortadi, farq esa kinetik energiyadir. Kichik tezliklarda u maktabdagi formulaga aynan mos keladi. Tezlik yorug'likka yaqinlashganda esa energiya **cheksiz** o'sadi. Shuning uchun massaga ega jismni yorug'lik tezligigacha tezlatib bo'lmaydi: bunga cheksiz energiya kerak.\n\nAmalda moddaning butun massasini energiyaga aylantirish juda qiyin. Yadro bo'linishida massaning 0,1 foizi, sintezda 0,4–0,7 foizi, faqat antimodda bilan uchrashganda 100 foizi energiyaga aylanadi.\n\n### Hayotiy misol\nQuyosh har sekundda 4 million tonna massasini nurga aylantiradi. Atom elektr stansiyasi yil davomida ishlatadigan energiya atigi bir kilogrammcha massaga to'g'ri keladi.",
        "formulas": [
          {
            "latex": "E_0 = m c^2",
            "label": "Tinchlikdagi energiya"
          },
          {
            "latex": "E = \\frac{m c^2}{\\sqrt{1 - v^2/c^2}}",
            "label": "To'liq energiya"
          },
          {
            "latex": "E_k = (\\gamma - 1) m c^2",
            "label": "Kinetik energiya"
          },
          {
            "latex": "E^2 = (pc)^2 + (mc^2)^2",
            "label": "Energiya va impuls bog'lanishi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#C026D3",
          "formula": "E_0 = m c^2",
          "paramA": {
            "key": "m",
            "label": "Massa m",
            "unit": "g",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "Tezlik v/c",
            "unit": "c",
            "min": 0,
            "max": 0.99,
            "step": 0.01,
            "value": 0.6
          }
        }
      },
      {
        "code": "14.4",
        "slug": "qora-tuynuk",
        "order": 4,
        "titleUz": "Qora tuynuk",
        "titleEn": "Black hole",
        "difficulty": "QIYIN",
        "summary": "Tortishishi shunchalik kuchliki, hodisalar gorizontidan yorug'lik ham chiqa olmaydi.",
        "keywords": [
          "qora tuynuk",
          "Shvarsshild radiusi",
          "hodisalar gorizonti",
          "akkretsiya diski",
          "black hole"
        ],
        "theory": "Jism yetarlicha kichik hajmga siqilsa, undan chiqib ketish uchun kerakli tezlik yorug'lik tezligidan oshib ketadi. Bunday jism **qora tuynuk** deyiladi. Uning chegarasi — hodisalar gorizonti. Uning radiusini Karl Shvarsshild 1916-yilda hisoblagan. Radius massaga to'g'ri proporsional: Quyosh uchun 3 km, Yer uchun atigi 9 millimetr.\n\nGorizontga yaqin joyda **vaqt sekinlashadi**. Uzoqdan qaragan kuzatuvchi tushayotgan soatning tobora sekin yurishini, nuri qizarib xiralashishini ko'radi.\n\nQora tuynukning o'zi ko'rinmaydi, lekin atrofidagi gaz aylanib, millionlab darajagacha qiziydi va porlaydi: bu akkretsiya diski. Kuchli tortishish yorug'likni egadi, shuning uchun diskning orqa qismi ham tuynuk ustida yoy bo'lib ko'rinadi.\n\n### Hayotiy misol\nGalaktikamiz markazida massasi 4 million Quyoshga teng qora tuynuk bor. 2019-yilda M87 galaktikasidagi qora tuynuk soyasining birinchi surati e'lon qilingan.",
        "formulas": [
          {
            "latex": "r_s = \\frac{2 G M}{c^2}",
            "label": "Shvarsshild radiusi"
          },
          {
            "latex": "\\frac{\\Delta\\tau}{\\Delta t} = \\sqrt{1 - \\frac{r_s}{r}}",
            "label": "Vaqtning gravitatsion sekinlashishi"
          },
          {
            "latex": "r_{min} = 3 r_s",
            "label": "Eng yaqin barqaror doiraviy orbita"
          },
          {
            "latex": "r_f = 1{,}5 r_s",
            "label": "Foton sferasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#C026D3",
          "formula": "r_s = \\frac{2 G M}{c^2}",
          "paramA": {
            "key": "M",
            "label": "Massa M",
            "unit": "M☉",
            "min": 1,
            "max": 100,
            "step": 1,
            "value": 10
          },
          "paramB": {
            "key": "x",
            "label": "Soatgacha masofa r/rs",
            "unit": "",
            "min": 1.05,
            "max": 20,
            "step": 0.05,
            "value": 4
          }
        }
      },
      {
        "code": "14.5",
        "slug": "koinot-kengayishi",
        "order": 5,
        "titleUz": "Koinot kengayishi",
        "titleEn": "Expansion of the universe",
        "difficulty": "ORTA",
        "summary": "Galaktika qancha uzoq bo'lsa, shuncha tez uzoqlashadi: Habbl qonuni.",
        "keywords": [
          "Habbl qonuni",
          "qizilga siljish",
          "Katta portlash",
          "galaktika",
          "Hubble"
        ],
        "theory": "Edvin Habbl 1929-yilda uzoq galaktikalarning nuri qizil tomonga siljiganini va siljish masofaga proporsional ekanini topdi. Ikki marta uzoqdagi galaktika ikki marta tez uzoqlashadi.\n\nBu biz koinot markazida turganimizni bildirmaydi. Galaktikalar bo'shliqda har tomonga uchayotgani yo'q, balki ular orasidagi **fazoning o'zi** kengaymoqda. Xamir ko'tarilganda undagi mayizlar bir-biridan uzoqlashgani kabi, istalgan galaktikadan qaralsa ham manzara bir xil bo'ladi.\n\nKengayishni orqaga qaytarsak, taxminan 13,8 milliard yil oldin hamma narsa nihoyatda zich va issiq bo'lgan: bu **Katta portlash**. Habbl doimiysiga teskari son koinot yoshini taxminan baholaydi.\n\nTortishish bog'lab turgan narsalar — atomlar, Quyosh sistemasi, galaktikalar kengaymaydi.\n\n### Hayotiy misol\nEski analog televizordagi shovqinning bir foizcha qismi Katta portlashdan qolgan relikt nurlanishdir. U 1965-yilda kashf etilgan va hozirgi temperaturasi 2,7 K.",
        "formulas": [
          {
            "latex": "v = H_0 d",
            "label": "Habbl qonuni"
          },
          {
            "latex": "t \\approx \\frac{1}{H_0}",
            "label": "Koinot yoshini baholash"
          },
          {
            "latex": "z = \\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}",
            "label": "Qizilga siljish (kichik v uchun)"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "v = H_0 d",
          "paramA": {
            "key": "d",
            "label": "Galaktikagacha masofa d",
            "unit": "Mpk",
            "min": 1,
            "max": 1000,
            "step": 1,
            "value": 100
          },
          "paramB": {
            "key": "H",
            "label": "Habbl doimiysi H0",
            "unit": "km/s/Mpk",
            "min": 50,
            "max": 100,
            "step": 1,
            "value": 70
          }
        }
      },
      {
        "code": "14.6",
        "slug": "yoruglik-tezligining-ozgarmasligi",
        "order": 6,
        "titleUz": "Yorug'lik tezligining o'zgarmasligi",
        "titleEn": "The Constancy of the Speed of Light",
        "difficulty": "ORTA",
        "summary": "Maykelsonning mashhur stolini buring. Nazariya bo'yicha yo'llar siljishi kerak edi, tajribada esa ular qimirlamadi. Shundan nisbiylik nazariyasi boshlandi.",
        "keywords": [
          "yorug'lik tezligi",
          "maykelson morli tajribasi",
          "efir",
          "interferometr",
          "eynshteyn postulatlari",
          "the constancy of the speed of light"
        ],
        "theory": "XIX asrda yorug'lik butun olamni to'ldirgan **efirda** tarqaladi deb o'ylashgan. Unda Yer efir ichida 30 km/s tezlikda uchadi va «efir shamoli» esishi kerak: shamol bo'ylab va ko'ndalang ketgan nurlar har xil vaqtda qaytadi.\n\n1887-yilda Maykelson va Morli nurni ikkiga bo'lib, tik yelkalarga yubordi va qayta uchrashtirdi. Stol burilganda interferensiya yo'llari 0,4 yo'l siljishi kutilgan edi. Tajribada esa **hech qanday siljish** bo'lmadi.\n\n1905-yilda Eynshteyn buni asos qilib oldi: vakuumda yorug'lik tezligi hamma inersial sanoq sistemasida **bir xil** va manba tezligiga bog'liq emas. Buning evaziga vaqt va uzunlik nisbiy bo'lib chiqadi.\n\n### Hayotiy misol\nBugun metr ham shu tezlik orqali aniqlanadi: yorug'lik 1/299 792 458 sekundda bosib o'tgan yo'l. Telefoningizdagi GPS ham yo'ldoshgacha masofani radio signal vaqtini c ga ko'paytirib topadi. Shunday interferometr hozir gravitatsion to'lqinlarni tutadi.",
        "formulas": [
          {
            "latex": "c = 299792458",
            "label": "Yorug'lik tezligi, m/s"
          },
          {
            "latex": "\\Delta N = \\frac{2 L v^2}{\\lambda c^2}",
            "label": "Efir nazariyasi kutgan siljish"
          },
          {
            "latex": "t = \\frac{2 L}{c}",
            "label": "Nurning borib-kelish vaqti"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#C026D3",
          "formula": "c = 299792458",
          "paramA": {
            "key": "v",
            "label": "Efir shamoli v",
            "unit": "km/s",
            "min": 0,
            "max": 300,
            "step": 5,
            "value": 30
          },
          "paramB": {
            "key": "a",
            "label": "Stol burilishi φ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 1,
            "value": 0
          }
        }
      },
      {
        "code": "14.7",
        "slug": "lorens-almashtirishlari",
        "order": 7,
        "titleUz": "Lorens almashtirishlari",
        "titleEn": "Lorentz Transformations",
        "difficulty": "QIYIN",
        "summary": "Bitta hodisa, ikki kuzatuvchi. Raketa tezligini oshirsangiz, uning koordinata o'qlari og'adi va hodisaning vaqti ham, joyi ham boshqacha bo'lib chiqadi.",
        "keywords": [
          "lorens almashtirishlari",
          "minkovskiy diagrammasi",
          "fazo-vaqt",
          "interval",
          "yorug'lik konusi",
          "sanoq sistemasi",
          "lorentz transformations"
        ],
        "theory": "Oddiy hayotda poyezddagi koordinatani topish uchun tezlikni vaqtga ko'paytirib ayiramiz, vaqt esa hamma uchun bir xil. Bu Galiley almashtirishi. Lekin unda yorug'lik tezligi har kimga har xil bo'lib chiqadi, tajriba esa buni rad etadi.\n\n**Lorens almashtirishlarida** vaqt ham o'zgaradi: raketadagi t′ hodisaning joyiga ham bog'liq. Diagrammada raketaning ikkala o'qi yorug'lik chizig'i tomon qaychidek yopiladi. Yorug'lik chizig'ining o'zi esa joyida qoladi, chunki c hamma uchun bir xil.\n\nJoy va vaqt nisbiy, lekin ularning birikmasi — **interval** hamma kuzatuvchi uchun bir xil. Interval vaqtsimon bo'lsa, bir hodisa ikkinchisiga sabab bo'la oladi va tartibi hech qachon almashmaydi.\n\n### Hayotiy misol\nTezlik kichik bo'lganda γ ≈ 1 va oddiy formulalar qaytadi, shuning uchun avtomobilda buni sezmaymiz. Zarra tezlatgichlari va GPS dasturlari esa har kuni aynan shu formulalar bilan ishlaydi.",
        "formulas": [
          {
            "latex": "x' = \\gamma (x - v t)",
            "label": "Koordinata almashtirishi"
          },
          {
            "latex": "t' = \\gamma (t - \\frac{v x}{c^2})",
            "label": "Vaqt almashtirishi"
          },
          {
            "latex": "s^2 = c^2 t^2 - x^2",
            "label": "Interval (o'zgarmaydi)"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "x' = \\gamma (x - v t)",
          "paramA": {
            "key": "v",
            "label": "Raketa tezligi v/c",
            "unit": "",
            "min": -0.95,
            "max": 0.95,
            "step": 0.01,
            "value": 0.3
          },
          "paramB": {
            "key": "x",
            "label": "Hodisa joyi x (yorug‘lik yili)",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "14.8",
        "slug": "bir-vaqtlilikning-nisbiyligi",
        "order": 8,
        "titleUz": "Bir vaqtlilikning nisbiyligi",
        "titleEn": "Relativity of Simultaneity",
        "difficulty": "QIYIN",
        "summary": "Poyezdning ikki uchiga chaqmoq urdi. Platformadagi odam uchun — bir vaqtda, poyezddagi yo'lovchi uchun esa yo'q! Ikkalasi ham haq.",
        "keywords": [
          "bir vaqtlilik",
          "nisbiylik",
          "eynshteyn poyezdi",
          "chaqmoq",
          "sanoq sistemasi",
          "yorug'lik signali",
          "relativity of simultaneity"
        ],
        "theory": "«Hozir» degan so'z hamma uchun bir xil ma'noni bildiradimi? Eynshteyn buni xayoliy tajriba bilan tekshirdi. Poyezdning old va orqa uchiga chaqmoq uradi. Platforma o'rtasidagi odamga ikkala nur birga yetadi, demak u uchun chaqmoqlar **bir vaqtda** urgan.\n\nPoyezddagi yo'lovchi esa oldingi nurga qarshi, orqadagisidan qochib ketyapti. Unga avval oldingi nur yetadi. Yorug'lik tezligi uning uchun ham c, vagon uchlari undan teng uzoqda. Demak, u uchun oldingi chaqmoq **chindan ham oldin** urgan.\n\nBu ko'z aldanishi emas: har bir sanoq sistemasining o'z «hozir»i bor. Fazoda ajralgan hodisalarning bir vaqtliligi nisbiy. Lekin sabab va oqibat hech qachon o'rin almashmaydi.\n\n### Hayotiy misol\nKundalik tezliklarda farq juda kichik: 100 m li tezyurar poyezdda atigi 10⁻¹⁴ s. Ammo qit'alararo atom soatlarini moslashda Yer aylanishi tufayli aynan shu ta'sir hisobga olinadi.",
        "formulas": [
          {
            "latex": "\\Delta t' = \\gamma \\frac{v L}{c^2}",
            "label": "Poyezddagi vaqt farqi"
          },
          {
            "latex": "\\gamma = \\frac{1}{\\sqrt{1 - v^2 / c^2}}",
            "label": "Lorens ko'paytuvchisi"
          },
          {
            "latex": "t = \\frac{L}{2 (c + v)}",
            "label": "Oldingi nur yo'lovchiga yetishi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "\\Delta t' = \\gamma \\frac{v L}{c^2}",
          "paramA": {
            "key": "v",
            "label": "Poyezd tezligi v/c",
            "unit": "",
            "min": 0,
            "max": 0.6,
            "step": 0.05,
            "value": 0.5
          },
          "paramB": {
            "key": "L",
            "label": "Chaqmoqlar orasi L",
            "unit": "m",
            "min": 20,
            "max": 400,
            "step": 10,
            "value": 100
          }
        }
      },
      {
        "code": "14.9",
        "slug": "tezliklarni-qoshish",
        "order": 9,
        "titleUz": "Tezliklarni relyativistik qo'shish",
        "titleEn": "Relativistic Velocity Addition",
        "difficulty": "ORTA",
        "summary": "0,8c bilan uchayotgan kemadan 0,8c tezlikda zond uchiring. 1,6c bo'ladimi? Yo'q, yorug'likni quvib o'tib bo'lmaydi!",
        "keywords": [
          "tezliklarni qo'shish",
          "relyativistik",
          "yorug'lik tezligi",
          "kema",
          "zond",
          "nisbiylik",
          "relativistic velocity addition"
        ],
        "theory": "Poyezd ichida oldinga yursangiz, tezligingiz poyezdnikiga qo'shiladi: 100 + 5 = 105 km/h. Bu qoida juda aniq ishlaydi, lekin faqat tezlik yorug'liknikidan ancha kichik bo'lganda.\n\nYorug'likka yaqin tezliklarda maxrajdagi **1 + u′v/c²** ko'paytuvchi kuchga kiradi. Yarim c ga yarim c qo'shilsa, bir c emas, balki 0,8c chiqadi. Chunki kemadagi soat va chizg'ich yerdagilardan boshqacha o'lchaydi.\n\nKemadan zond o'rniga nur yuborilsa, u′ = c va formula aynan **c** beradi. Demak, nurga kema tezligi umuman qo'shilmaydi — Eynshteyn postulati bajariladi. Qancha qo'shsangiz ham, c dan oshib bo'lmaydi.\n\n### Hayotiy misol\n1851-yilda Fizo oqayotgan suvda yorug'lik tezligini o'lchab, natija oddiy qo'shishdan kichikligini ko'rgan edi. Yarim asrdan keyin buni aynan shu formula tushuntirdi. Tezlatgichdagi zarra parchalari tezligi ham shu formula bilan hisoblanadi.",
        "formulas": [
          {
            "latex": "u = \\frac{u' + v}{1 + u' v / c^2}",
            "label": "Relyativistik qo'shish"
          },
          {
            "latex": "u = u' + v",
            "label": "Oddiy qo'shish (kichik tezlikda)"
          },
          {
            "latex": "u' = c \\Rightarrow u = c",
            "label": "Yorug'lik uchun"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "u = \\frac{u' + v}{1 + u' v / c^2}",
          "paramA": {
            "key": "v",
            "label": "Kema tezligi v/c",
            "unit": "",
            "min": 0,
            "max": 0.99,
            "step": 0.01,
            "value": 0.5
          },
          "paramB": {
            "key": "u",
            "label": "Zondning kemaga nisbatan tezligi",
            "unit": "c",
            "min": 0,
            "max": 1,
            "step": 0.01,
            "value": 0.3
          }
        }
      },
      {
        "code": "14.10",
        "slug": "relyativistik-impuls-energiya",
        "order": 10,
        "titleUz": "Relyativistik impuls va energiya",
        "titleEn": "Relativistic Momentum and Energy",
        "difficulty": "QIYIN",
        "summary": "Elektronni tezlatgichda haydang. Energiya ming marta oshadi, tezlik esa c ga yaqinlashib, undan o'ta olmaydi.",
        "keywords": [
          "relyativistik impuls",
          "to'la energiya",
          "kinetik energiya",
          "tezlatgich",
          "kollayder",
          "elektron",
          "proton",
          "relativistic momentum and energy"
        ],
        "theory": "Nyuton mexanikasida kinetik energiya mv²/2, demak energiya bersak, tezlik cheksiz oshaveradi. Lekin 1964-yilda Bertotsi elektronlarni tezlatib o'lchaganda, tezlik yorug'liknikida **to'xtab qolgani** ko'rindi.\n\nHaqiqiy formulalarda **γ** ko'paytuvchi bor: p = γmv va E = γmc². v tezlik c ga yaqinlashsa, γ cheksiz o'sadi. Shuning uchun berilgan energiya endi tezlikni emas, impuls va to'la energiyani oshiradi.\n\nTinch turgan zarraning ham energiyasi bor: E₀ = mc². Massasiz foton uchun esa E = pc, u faqat c tezlikda ucha oladi.\n\n### Hayotiy misol\nKatta adron kollayderida protonning γ si 7000 ga yaqin, tezligi c dan atigi 3 m/s ga kam. Eski televizor kineskopida ham elektronlar 0,3c tezlikda uchgan, shuning uchun muhandislar nisbiylik nazariyasini hisobga olishgan. Shifoxonadagi nur bilan davolash apparatida elektron 0,999c gacha tezlanadi.",
        "formulas": [
          {
            "latex": "p = \\gamma m v",
            "label": "Relyativistik impuls"
          },
          {
            "latex": "E = \\gamma m c^2",
            "label": "To'la energiya"
          },
          {
            "latex": "E^2 = (p c)^2 + (m c^2)^2",
            "label": "Energiya va impuls bog'lanishi"
          },
          {
            "latex": "E_k = (\\gamma - 1) m c^2",
            "label": "Kinetik energiya"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#C026D3",
          "formula": "p = \\gamma m v",
          "paramA": {
            "key": "x",
            "label": "Kinetik energiya 10^x MeV",
            "unit": "",
            "min": -3,
            "max": 7,
            "step": 0.05,
            "value": -1
          },
          "paramB": {
            "key": "n",
            "label": "Zarra: 1 — elektron, 2 — proton",
            "unit": "",
            "min": 1,
            "max": 2,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "14.11",
        "slug": "ekvivalentlik-prinsipi",
        "order": 11,
        "titleUz": "Ekvivalentlik prinsipi",
        "titleEn": "The Equivalence Principle",
        "difficulty": "ORTA",
        "summary": "Derazasiz kabinada turibsiz. Oyog'ingiz polga bosilyapti: siz Yerdamisiz yoki tezlanayotgan raketadami? Hech qanday tajriba buni ayta olmaydi!",
        "keywords": [
          "ekvivalentlik prinsipi",
          "umumiy nisbiylik",
          "tezlanish",
          "tortishish",
          "raketa",
          "lift",
          "vaznsizlik",
          "the equivalence principle"
        ],
        "theory": "Eynshteyn «hayotimdagi eng baxtli fikr» deb atagan g'oya oddiy: erkin tushayotgan odam o'z vaznini sezmaydi. Demak, tortishish va tezlanish **bir-biriga ekvivalent**.\n\nRaketa 9,8 m/s² tezlanish bilan uchsa, ichidagi tarozi, tushayotgan shar, mayatnik — hammasi xuddi Yerdagidek ishlaydi. Sababi, **inert massa gravitatsion massaga teng**. Bu tenglik tajribada 10⁻¹⁵ aniqlik bilan tekshirilgan.\n\nBundan ajoyib xulosa chiqadi. Tezlanayotgan kabinada ko'ndalang ketgan nur egiladi, chunki pol unga qarab ko'tariladi. Demak, **tortishish ham nurni egadi**! Shu fikrdan umumiy nisbiylik nazariyasi o'sib chiqdi.\n\n### Hayotiy misol\nBuni o'zingiz ham his qilasiz: lift yuqoriga siltanganda og'irlashasiz, pastga siltanganda yengillashasiz. Kosmonavtlar erkin tushayotgan samolyotda vaznsizlikka o'rganadi, sentrifugada esa katta «tortishish»ga chidashni mashq qiladi.",
        "formulas": [
          {
            "latex": "m_{in} = m_{gr}",
            "label": "Inert va gravitatsion massa tengligi"
          },
          {
            "latex": "N = m a = m g",
            "label": "Tarozi ko'rsatishi"
          },
          {
            "latex": "\\delta = \\frac{g L^2}{2 c^2}",
            "label": "Kabinada nurning egilishi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#C026D3",
          "formula": "m_{in} = m_{gr}",
          "paramA": {
            "key": "a",
            "label": "Raketa tezlanishi a",
            "unit": "m/s²",
            "min": 0,
            "max": 30,
            "step": 0.1,
            "value": 5
          },
          "paramB": {
            "key": "g",
            "label": "Sayyorada erkin tushish tezlanishi g",
            "unit": "m/s²",
            "min": 1.6,
            "max": 24.8,
            "step": 0.1,
            "value": 9.8
          }
        }
      },
      {
        "code": "14.12",
        "slug": "fazo-vaqt-egriligi",
        "order": 12,
        "titleUz": "Fazo-vaqt egriligi. Nurning og'ishi",
        "titleEn": "Curved Spacetime and the Bending of Light",
        "difficulty": "QIYIN",
        "summary": "Yulduz fazo-vaqt to'rini chuqurga aylantiradi, yonidan o'tgan nur esa buriladi. Shuning uchun Quyosh ortidagi yulduz boshqa joyda ko'rinadi.",
        "keywords": [
          "fazo-vaqt egriligi",
          "umumiy nisbiylik",
          "nurning og'ishi",
          "gravitatsion linza",
          "eddington",
          "quyosh tutilishi",
          "curved spacetime and the bending of light"
        ],
        "theory": "Nyuton tortishishni kuch deb bilgan. Eynshteyn 1915-yilda boshqacha tushuntirdi: massa atrofidagi **fazo-vaqtni egadi**, jismlar va nur esa shu egri fazo-vaqtda eng to'g'ri yo'ldan ketadi. Uilerning so'zi bilan: «Modda fazo-vaqtga qanday egilishni, fazo-vaqt moddaga qanday harakatlanishni aytadi».\n\nNurning massasi yo'q, lekin u ham **og'adi**. Quyosh yonidan sirpanib o'tgan nur 1,75 yoy sekundiga buriladi — Nyuton bo'yicha hisoblangandan aynan ikki marta ko'p.\n\n1919-yilda Eddington Quyosh tutilishi paytida Quyosh yonidagi yulduzlarni suratga oldi: ular haqiqatan siljib ko'ringan edi. Shu kundan Eynshteyn butun dunyoga mashhur bo'ldi.\n\n### Hayotiy misol\nBugun astronomlar butun galaktikalardan ulkan **gravitatsion linza** sifatida foydalanadi: ular ortidagi juda uzoq yulduzlarni kattalashtirib beradi. Merkuriy orbitasining asta burilishi ham, qora tuynuklar ham shu egrilikdan kelib chiqadi.",
        "formulas": [
          {
            "latex": "\\delta = \\frac{4 G M}{c^2 b}",
            "label": "Nurning og'ish burchagi"
          },
          {
            "latex": "r_s = \\frac{2 G M}{c^2}",
            "label": "Shvarsshild radiusi"
          },
          {
            "latex": "R_{\\mu\\nu} - \\frac{1}{2} R g_{\\mu\\nu} = \\frac{8 \\pi G}{c^4} T_{\\mu\\nu}",
            "label": "Eynshteyn tenglamasi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#C026D3",
          "formula": "\\delta = \\frac{4 G M}{c^2 b}",
          "paramA": {
            "key": "M",
            "label": "Yulduz massasi M",
            "unit": "M☉",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "Nurgacha masofa b (Quyosh radiusida)",
            "unit": "",
            "min": 1,
            "max": 20,
            "step": 0.1,
            "value": 3
          }
        }
      },
      {
        "code": "14.13",
        "slug": "gravitatsion-vaqt-sekinlashishi",
        "order": 13,
        "titleUz": "Gravitatsion vaqt sekinlashishi",
        "titleEn": "Gravitational Time Dilation",
        "difficulty": "QIYIN",
        "summary": "Yo'ldoshdagi soat yerdagidan tezroq yuradi! Yo'ldoshni ko'taring va GPS nega har kuni 38 mikrosekundga tuzatilishini bilib oling.",
        "keywords": [
          "vaqt sekinlashishi",
          "gravitatsion",
          "gps",
          "yo'ldosh",
          "atom soati",
          "neytron yulduz",
          "umumiy nisbiylik",
          "gravitational time dilation"
        ],
        "theory": "Umumiy nisbiylik nazariyasiga ko'ra, massa yaqinida **vaqt sekinroq** oqadi. Tog' cho'qqisidagi soat dengiz bo'yidagidan sal tezroq yuradi. 2010-yilda olimlar buni soatni atigi 33 sm ko'tarib ham o'lchashdi!\n\nYo'ldosh soatiga ikki ta'sir bor. Balandda tortishish kuchsiz — soat **tezlashadi**. Yo'ldosh tez uchadi — maxsus nisbiylik bo'yicha soat **sekinlashadi**. Balandlik Yer radiusining yarmiga teng bo'lganda bu ikkisi bir-birini aynan yo'qotadi.\n\nGPS yo'ldoshlari 20 200 km balandda uchadi: tortishish +45,7 μs, tezlik −7,2 μs beradi, jami kuniga **+38,5 μs**. Shuni tuzatmasa, telefoningizdagi xarita har kuni 11 km ga adashib ketardi.\n\n### Hayotiy misol\nNeytron yulduz sirtida soat uzoqdagidan 20 foizdan ko'proq sekin yuradi, qora tuynuk ufqida esa tashqaridan qaraganda butunlay to'xtaydi. «Yulduzlararo» filmidagi bir soat yetti yilga teng bo'lgan sayyora ham shu haqda.",
        "formulas": [
          {
            "latex": "\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{2 G M}{r c^2}}",
            "label": "Tortishish maydonidagi soat"
          },
          {
            "latex": "\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{3 G M}{r c^2}}",
            "label": "Doiraviy orbitadagi soat"
          },
          {
            "latex": "\\frac{\\Delta \\nu}{\\nu} = \\frac{g H}{c^2}",
            "label": "Balandlikda chastota siljishi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#C026D3",
          "formula": "\\Delta \\tau = \\Delta t \\sqrt{1 - \\frac{2 G M}{r c^2}}",
          "paramA": {
            "key": "h",
            "label": "Balandlik h / R",
            "unit": "",
            "min": 0,
            "max": 10,
            "step": 0.01,
            "value": 1
          },
          "paramB": {
            "key": "n",
            "label": "Jism: 1 — Yer, 2 — Quyosh, 3 — oq mitti, 4 — neytron yulduz",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "14.14",
        "slug": "gravitatsion-tolqinlar",
        "order": 14,
        "titleUz": "Gravitatsion to'lqinlar",
        "titleEn": "Gravitational Waves",
        "difficulty": "QIYIN",
        "summary": "Ikki qora tuynuk bir-biri atrofida aylanib, fazoning o'zini to'lqinlantiradi. Ularni yaqinlashtiring va LIGO detektori nimani «eshitganini» ko'ring.",
        "keywords": [
          "gravitatsion to'lqinlar",
          "ligo",
          "qora tuynuk",
          "neytron yulduz",
          "interferometr",
          "umumiy nisbiylik",
          "gravitational waves"
        ],
        "theory": "Suvga tosh tashlasangiz, to'lqin tarqaladi. Eynshteyn 1916-yilda og'ir jismlar tezlanish bilan harakatlansa, **fazo-vaqtning o'zida** ham to'lqin tarqalishini hisoblab chiqdi. U yorug'lik tezligida yuradi va yo'lidagi hamma narsani navbat bilan cho'zib, siqadi.\n\nIkki qora tuynuk aylanib, to'lqin bilan energiya yo'qotadi, yaqinlashadi va tobora tez aylanadi. Oxirgi soniyalarda chastota va kuch birdan oshadi: bu **«chirp»**, qushning chirqillashiga o'xshash tovush.\n\nYerga yetganda to'lqin juda zaif: LIGO ning 4 km li yelkasi proton diametridan ming marta kichik miqdorga o'zgaradi. Buni lazerli Maykelson interferometri sezadi.\n\n### Hayotiy misol\n2015-yil 14-sentabrda 1,3 milliard yil oldin qo'shilgan ikki qora tuynukning to'lqini birinchi marta tutildi va 2017-yilda bunga Nobel mukofoti berildi. Neytron yulduzlar qo'shilganda esa oltin va platina hosil bo'ladi: uzugingizdagi oltin ham shunday to'qnashuvdan qolgan bo'lishi mumkin.",
        "formulas": [
          {
            "latex": "h = \\frac{\\Delta L}{L}",
            "label": "To'lqin amplitudasi"
          },
          {
            "latex": "\\nu = \\frac{1}{\\pi} \\sqrt{\\frac{2 G M}{a^3}}",
            "label": "To'lqin chastotasi"
          },
          {
            "latex": "T = \\frac{5 c^5 a^4}{512 G^3 M^3}",
            "label": "Qo'shilishgacha vaqt"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#C026D3",
          "formula": "h = \\frac{\\Delta L}{L}",
          "paramA": {
            "key": "M",
            "label": "Har birining massasi M",
            "unit": "M☉",
            "min": 5,
            "max": 50,
            "step": 1,
            "value": 30
          },
          "paramB": {
            "key": "a",
            "label": "Oradagi masofa a",
            "unit": "km",
            "min": 200,
            "max": 2000,
            "step": 5,
            "value": 900
          }
        }
      }
    ]
  },
  {
    "subject": "matematika",
    "code": "15",
    "slug": "algebra-boshlangich",
    "order": 15,
    "titleUz": "Algebra va analiz: boshlang‘ich",
    "titleEn": "Algebra and calculus: basics",
    "description": "Koordinatalar, vektorlar, tekislik va paraboloid, tengsizliklar, progressiyalar, silindr va konus sirtlari.",
    "icon": "axis",
    "color": "#0E7C86",
    "topics": [
      {
        "code": "15.1",
        "slug": "fazoda-koordinatalar",
        "order": 1,
        "titleUz": "Fazodagi koordinatalar va nuqta",
        "titleEn": "Coordinates and a Point in Space",
        "difficulty": "OSON",
        "summary": "Dronni havoda suring: uning o'rni uchta son bilan aniq yoziladi. Har bir son bitta o'q bo'ylab necha qadam yurishni aytadi.",
        "keywords": [
          "koordinata",
          "abssissa",
          "ordinata",
          "aplikata",
          "oktant",
          "fazo",
          "coordinates and a point in space"
        ],
        "theory": "Tekislikda nuqta o'rnini ikki son belgilaydi, fazoda esa **uchta** son kerak. Uchta o'zaro tik o'q O nuqtada — koordinatalar boshida kesishadi. Ular x, y va z o'qlari deyiladi.\n\nNuqtani topish uchun O dan x o'qi bo'ylab x qadam, so'ng y o'qiga parallel y qadam, oxirida tik yuqoriga z qadam yuriladi. Manfiy son teskari tomonni bildiradi. Yozuvda tartib muhim: (2; 1; 3) va (3; 1; 2) — boshqa-boshqa nuqtalar.\n\nUchta koordinata tekisligi fazoni sakkiz bo'lakka — **oktantlarga** ajratadi. Agar koordinatalardan biri nol bo'lsa, nuqta koordinata tekisligida yotadi. Masalan z = 0 bo'lsa, u «polda», ya'ni Oxy tekisligida turadi.\n\n### Hayotiy misol\nKvartirangiz manzilini eslang: ko'cha, uy va qavat. Qavat — uchinchi koordinata. Dron uchuvchisi, kran operatori va 3D printer ham har bir nuqtaga uchta son orqali boradi: printer kallagi x va y bo'ylab yuradi, taglik esa z bo'ylab pastga tushadi.",
        "formulas": [
          {
            "latex": "M(x;\\, y;\\, z)",
            "label": "Nuqtaning koordinatalari"
          },
          {
            "latex": "|OM| = \\sqrt{x^2 + y^2 + z^2}",
            "label": "Koordinatalar boshigacha masofa"
          },
          {
            "latex": "z = 0",
            "label": "Oxy tekisligining tenglamasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "M(x;\\, y;\\, z)",
          "paramA": {
            "key": "x",
            "label": "Abssissa x",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.5,
            "value": 2
          },
          "paramB": {
            "key": "y",
            "label": "Ordinata y",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": 1.5
          }
        }
      },
      {
        "code": "15.2",
        "slug": "ustunli-diagramma-3d",
        "order": 2,
        "titleUz": "Sonlarning 3D ustunli diagrammasi",
        "titleEn": "A 3D Bar Chart of Numbers",
        "difficulty": "OSON",
        "summary": "Shisha naychalardagi suv — bir yilda yoqqan yomg'ir. Ustunlarni torting va sonlar qanday qilib balandlikka aylanishini ko'ring.",
        "keywords": [
          "diagramma",
          "ustun",
          "o'rtacha qiymat",
          "statistika",
          "yig'indi",
          "taqqoslash",
          "a 3d bar chart of numbers"
        ],
        "theory": "Sonlar jadvalini o'qish qiyin, balandliklarni esa ko'z bir qarashda solishtiradi. **Ustunli diagramma** har bir sonni ustunga aylantiradi: son qancha katta bo'lsa, ustun shuncha baland.\n\n3D diagrammada ikki belgi bo'yicha solishtirish mumkin: chapdan o'ngga — fasllar, oldindan orqaga — shaharlar. Ustun balandligi — uchinchi o'q, ya'ni yog'in miqdori.\n\nDiagrammadan tez-tez **o'rtacha qiymat** izlanadi: hamma sonni qo'shib, ularning soniga bo'lamiz. Bu — suv barcha naychalarga teng quyilgandagi sath. O'zgarish kengligi esa eng baland va eng past ustun orasidagi farq. O'qlar noldan boshlanmasa, diagramma aldashi mumkin: kichik farq juda katta ko'rinadi.\n\n### Hayotiy misol\nOb-havo xizmati, bank va maktab hisobotlari shunday diagrammalar bilan to'la. Toshkentda yomg'irning asosiy qismi bahor va qishda yog'adi, yoz esa deyarli quruq. Dehqon suv omborini shu sonlarga qarab rejalaydi. Telefoningizdagi «ekran vaqti» ham ustunli diagramma.",
        "formulas": [
          {
            "latex": "\\bar{a} = \\frac{a_1 + a_2 + a_3 + a_4}{4}",
            "label": "O'rtacha qiymat"
          },
          {
            "latex": "S = a_1 + a_2 + a_3 + a_4",
            "label": "Yillik yig'indi"
          },
          {
            "latex": "R = a_{max} - a_{min}",
            "label": "O'zgarish kengligi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#0E7C86",
          "formula": "\\bar{a} = \\frac{a_1 + a_2 + a_3 + a_4}{4}",
          "paramA": {
            "key": "a",
            "label": "Bahorgi yog'in",
            "unit": "mm",
            "min": 0,
            "max": 200,
            "step": 5,
            "value": 170
          },
          "paramB": {
            "key": "b",
            "label": "Yozgi yog'in",
            "unit": "mm",
            "min": 0,
            "max": 200,
            "step": 5,
            "value": 15
          }
        }
      },
      {
        "code": "15.3",
        "slug": "kopaytirish-jadvali-sirti",
        "order": 3,
        "titleUz": "Ko'paytirish jadvalining 3D sirti",
        "titleEn": "The Multiplication Table as a 3D Surface",
        "difficulty": "OSON",
        "summary": "Yodlangan jadval tepalikka aylandi: har bir ustun balandligi a·b ga teng. Sharchani suring va ko'paytmalar landshaftida yuring.",
        "keywords": [
          "ko'paytirish jadvali",
          "ko'paytma",
          "sirt",
          "to'g'ri to'rtburchak yuzi",
          "kvadrat sonlar",
          "the multiplication table as a 3d surface"
        ],
        "theory": "Ko'paytirish jadvalini stolga yoyib, har bir katakka javobiga teng balandlikdagi ustun qo'ysak, silliq ko'tariladigan **sirt** hosil bo'ladi. Uning tenglamasi z = a·b.\n\na = 4 qator bo'ylab yursak, har qadamda balandlik bir xil — 4 taga oshadi. Demak, har bir qator to'g'ri chiziq bo'ylab ko'tariladi va a qancha katta bo'lsa, shuncha tik. Diagonal bo'ylab esa 1, 4, 9, 16… — **kvadrat sonlar** turadi va yo'l borgan sari tiklashadi.\n\nJadval diagonalga nisbatan simmetrik: 3·7 va 7·3 ustunlari teng. Shuning uchun yodlash kerak bo'lgan sonlar deyarli ikki marta kam. Yorug' to'rtburchakdagi kataklar soni ham aynan a·b ga teng: ko'paytma — bu yuza.\n\n### Hayotiy misol\nKafel teruvchi usta shu sirtdan har kuni foydalanadi: eni 4 ta, bo'yi 6 ta plitka bo'lsa, 24 ta kerak. Tomonlar yig'indisi bir xil bo'lganda eng ko'p plitka kvadratga ketadi: 5·5 = 25, 4·6 = 24, 1·9 = 9.",
        "formulas": [
          {
            "latex": "z = a \\cdot b",
            "label": "Ko'paytma — ustun balandligi"
          },
          {
            "latex": "a \\cdot b = b \\cdot a",
            "label": "O'rin almashtirish qonuni"
          },
          {
            "latex": "a \\cdot (b + 1) = a \\cdot b + a",
            "label": "Bir qadam yurganda qo'shiladigan son"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#0E7C86",
          "formula": "z = a \\cdot b",
          "paramA": {
            "key": "a",
            "label": "Birinchi ko'paytuvchi a",
            "unit": "",
            "min": 1,
            "max": 10,
            "step": 1,
            "value": 4
          },
          "paramB": {
            "key": "b",
            "label": "Ikkinchi ko'paytuvchi b",
            "unit": "",
            "min": 1,
            "max": 10,
            "step": 1,
            "value": 6
          }
        }
      },
      {
        "code": "15.4",
        "slug": "tekislik-tenglamasi",
        "order": 4,
        "titleUz": "Tekislik: z = ax + by + c",
        "titleEn": "The Plane z = ax + by + c",
        "difficulty": "OSON",
        "summary": "Taxtaning chetini ko'taring va sharcha qayerga dumalashini kuzating. Uchta son tekislikni to'liq belgilaydi.",
        "keywords": [
          "tekislik",
          "chiziqli funksiya",
          "burchak koeffitsiyenti",
          "nishab",
          "ozod had",
          "the plane z = ax + by + c"
        ],
        "theory": "To'g'ri chiziq y = kx + b ning fazodagi «opasi» — **tekislik**: z = ax + by + c. Unda ikki o'zgaruvchi bor va hech biri darajaga ko'tarilmagan. Shuning uchun sirt mutlaqo tekis.\n\na soni x yo'nalishida bir qadam yurganda balandlik qanchaga o'zgarishini aytadi, b soni esa y yo'nalishida. **c** — koordinatalar boshi ustidagi balandlik. a yoki b manfiy bo'lsa, tekislik o'sha tomonga pasayadi.\n\nEng tik nishab x yoki y o'qi bo'ylab emas, ular orasida yotadi: uning tangensi √(a² + b²) ga teng. Sharcha aynan shu yo'nalishda pastga dumalaydi. a = b = 0 bo'lganda taxta gorizontal va sharcha joyidan jilmaydi.\n\n### Hayotiy misol\nTom, pandus va avtomobil yo'li — tekislik bo'laklari. Hovli yoki dush polini terishda usta 1 metrga 1–2 sm nishab beradi: a = 0,01–0,02. Shunda suv o'zi oqib ketadi. Stolingiz qimirlasa, uning oyoqlari bitta tekislikda emas, uch oyoqli kursi esa hech qachon qimirlamaydi: uch nuqta orqali doim tekislik o'tadi.",
        "formulas": [
          {
            "latex": "z = a x + b y + c",
            "label": "Tekislik tenglamasi"
          },
          {
            "latex": "\\tan\\varphi = \\sqrt{a^2 + b^2}",
            "label": "Eng katta nishab"
          },
          {
            "latex": "x_0 = -\\frac{c}{a}",
            "label": "x o'qi bilan kesishish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "z = a x + b y + c",
          "paramA": {
            "key": "a",
            "label": "x bo'yicha qiyalik a",
            "unit": "",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.5
          },
          "paramB": {
            "key": "b",
            "label": "y bo'yicha qiyalik b",
            "unit": "",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.3
          }
        }
      },
      {
        "code": "15.5",
        "slug": "paraboloid-antenna",
        "order": 5,
        "titleUz": "Paraboloid z = x² + y²",
        "titleEn": "The Paraboloid z = x² + y²",
        "difficulty": "ORTA",
        "summary": "Sun'iy yo'ldosh antennasi — aylantirilgan parabola. Kosani oching, kesim balandligini suring va nurlar bitta nuqtada yig'ilishini ko'ring.",
        "keywords": [
          "paraboloid",
          "parabola",
          "aylanish sirti",
          "fokus",
          "antenna",
          "kesim",
          "the paraboloid z = x² + y²"
        ],
        "theory": "y = x² parabolani o'z o'qi atrofida aylantirsak, kosa shaklidagi sirt — **paraboloid** hosil bo'ladi. x² + y² — o'qdan masofaning kvadrati, shuning uchun balandlik faqat o'qdan uzoqlikka bog'liq: z = k·r².\n\nGorizontal tekislik paraboloidni **aylana** bo'yicha kesadi. h balandlikdagi aylana radiusi √(h/k) ga teng: balandlik 4 marta oshsa, radius 2 marta oshadi. O'q orqali o'tgan tik tekislik esa oddiy parabolani beradi.\n\nk katta bo'lsa kosa tor va chuqur, kichik bo'lsa keng va sayoz. Paraboloidning ajoyib xossasi bor: o'qqa parallel nurlarning hammasi qaytib, bitta nuqta — **fokusdan** o'tadi. Fokus kosa tubidan 1/(4k) balandlikda.\n\n### Hayotiy misol\nTomdagi antenna, avtomobil farasi, prokektor va quyosh pechi — paraboloidlar. Antennada qabul qilgich aynan fokusda turadi, farada esa lampa fokusga qo'yiladi va nurlar parallel chiqadi. Choynakdagi choyni aylantirib qorishtirsangiz, uning sathi ham paraboloid shaklini oladi.",
        "formulas": [
          {
            "latex": "z = k (x^2 + y^2)",
            "label": "Paraboloid tenglamasi"
          },
          {
            "latex": "r = \\sqrt{\\frac{h}{k}}",
            "label": "h balandlikdagi kesim radiusi"
          },
          {
            "latex": "f = \\frac{1}{4 k}",
            "label": "Fokus masofasi"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#0E7C86",
          "formula": "z = k (x^2 + y^2)",
          "paramA": {
            "key": "k",
            "label": "Koeffitsiyent k",
            "unit": "",
            "min": 0.1,
            "max": 1,
            "step": 0.05,
            "value": 0.4
          },
          "paramB": {
            "key": "h",
            "label": "Kesim balandligi h",
            "unit": "",
            "min": 0.2,
            "max": 3,
            "step": 0.1,
            "value": 2
          }
        }
      },
      {
        "code": "15.6",
        "slug": "vektor-boshi-va-oxiri",
        "order": 6,
        "titleUz": "Fazoda vektor: boshi va oxiri",
        "titleEn": "A Vector in Space: Start and End",
        "difficulty": "OSON",
        "summary": "Ikki sharchani suring: vektor A nuqtadan B nuqtaga yo'l ko'rsatadi. Samolyotcha shu yo'l bo'ylab uchadi.",
        "keywords": [
          "vektor",
          "vektor boshi",
          "vektor oxiri",
          "yo'nalish",
          "koordinatalar",
          "parallel ko'chirish",
          "a vector in space: start and end"
        ],
        "theory": "**Vektor** — yo'nalishi va uzunligi bor kesma. U A nuqtadan (boshi) B nuqtaga (oxiri) qanday borishni aytadi: x bo'yicha qancha, y bo'yicha qancha va z bo'yicha qancha.\n\nKoordinatalarini topish oson: **oxiridan boshi ayriladi**. Masalan A(1; 2; 0) va B(4; 1; 3) bo'lsa, AB = (3; −1; 3). Tartibni almashtirsak, hamma ishora teskari bo'ladi va strelka orqaga qaraydi.\n\nVektor muayyan joyga bog'lanmagan: uni parallel ko'chirsak, koordinatalari o'zgarmaydi. Sahnadagi binafsha strelka — o'sha vektorning koordinatalar boshidan qo'yilgan nusxasi. Shunda uning oxiri koordinatalarni bevosita ko'rsatadi. Boshi va oxiri ustma-ust tushsa, **nol vektor** chiqadi.\n\n### Hayotiy misol\nNavigator «300 metr sharqqa, 100 metr shimolga» deganda vektor aytadi. Samolyot uchun uchinchi son — balandlikning o'zgarishi. Kompyuter o'yinida qahramonning har bir qadami ham vektor: yangi o'rin = eski o'rin + siljish vektori. Shamol xaritasidagi strelkalar ham shunday.",
        "formulas": [
          {
            "latex": "\\vec{AB} = (x_2 - x_1;\\, y_2 - y_1;\\, z_2 - z_1)",
            "label": "Vektor koordinatalari"
          },
          {
            "latex": "|\\vec{AB}| = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}",
            "label": "Vektor uzunligi"
          },
          {
            "latex": "\\vec{BA} = -\\vec{AB}",
            "label": "Qarama-qarshi vektor"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "\\vec{AB} = (x_2 - x_1;\\, y_2 - y_1;\\, z_2 - z_1)",
          "paramA": {
            "key": "x1",
            "label": "A nuqta: x₁",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": -2
          },
          "paramB": {
            "key": "y1",
            "label": "A nuqta: y₁",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": -1.5
          }
        }
      },
      {
        "code": "15.7",
        "slug": "vektor-uzunligi-pifagor",
        "order": 7,
        "titleUz": "Vektor uzunligi va fazoviy Pifagor",
        "titleEn": "Vector Length and Pythagoras in Space",
        "difficulty": "OSON",
        "summary": "Qutiga eng uzun qanday tayoq sig'adi? Quti tomonlarini torting va Pifagor teoremasi ikki marta ishlashini ko'ring.",
        "keywords": [
          "pifagor teoremasi",
          "diagonal",
          "vektor uzunligi",
          "modul",
          "parallelepiped",
          "vector length and pythagoras in space"
        ],
        "theory": "Pifagor teoremasi to'g'ri burchakli uchburchak haqida, ammo u fazoda ham ishlaydi — faqat **ikki marta** qo'llanadi. Avval quti asosida: d² = a² + b².\n\nKeyin tik uchburchakka qaraymiz: uning bir kateti — asos diagonali d, ikkinchisi — balandlik c. Gipotenuza esa qutining bir burchagidan qarama-qarshi burchagiga boradi: D² = d² + c² = a² + b² + c².\n\nVektorning uzunligi ham aynan shu. (a; b; c) vektorni tomonlari a, b va c bo'lgan qutining diagonali deb tasavvur qiling. Shuning uchun **|v| = √(a² + b² + c²)**. Ba'zan butun son chiqadi: 1, 2, 2 → 3 yoki 2, 3, 6 → 7.\n\n### Hayotiy misol\nYangi uyga ko'chayotganda shu formula kerak bo'ladi: 2,4 m li gilam 2 × 1 × 1,2 m li liftga sig'adimi? Diagonal √(4 + 1 + 1,44) ≈ 2,54 m — sig'adi! Televizor o'lchami ham diagonal bo'yicha aytiladi, telefon esa sun'iy yo'ldoshgacha masofani koordinatalar farqidan shu formula bilan topadi.",
        "formulas": [
          {
            "latex": "d = \\sqrt{a^2 + b^2}",
            "label": "Asos diagonali"
          },
          {
            "latex": "D = \\sqrt{a^2 + b^2 + c^2}",
            "label": "Fazoviy diagonal"
          },
          {
            "latex": "|\\vec{v}| = \\sqrt{v_x^2 + v_y^2 + v_z^2}",
            "label": "Vektor uzunligi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "d = \\sqrt{a^2 + b^2}",
          "paramA": {
            "key": "a",
            "label": "Uzunlik a",
            "unit": "dm",
            "min": 1,
            "max": 7,
            "step": 0.5,
            "value": 5
          },
          "paramB": {
            "key": "b",
            "label": "Kenglik b",
            "unit": "dm",
            "min": 1,
            "max": 6,
            "step": 0.5,
            "value": 2.5
          }
        }
      },
      {
        "code": "15.8",
        "slug": "vektorlarni-qoshish-ayirish",
        "order": 8,
        "titleUz": "Vektorlarni qo'shish va ayirish",
        "titleEn": "Adding and Subtracting Vectors",
        "difficulty": "OSON",
        "summary": "Ikki dron bitta yukni arqon bilan tortadi. Ularni suring: yuk parallelogramm diagonali bo'ylab tortiladi.",
        "keywords": [
          "vektorlar yig'indisi",
          "ayirma",
          "uchburchak qoidasi",
          "parallelogramm qoidasi",
          "teng ta'sir etuvchi",
          "adding and subtracting vectors"
        ],
        "theory": "Ikki vektorni qo'shish uchun mos koordinatalarini qo'shamiz. Chizmada buning ikki yo'li bor. **Uchburchak qoidasi**: birinchi vektor oxiriga ikkinchisining boshini qo'yamiz, yig'indi boshidan oxirigacha boradi.\n\n**Parallelogramm qoidasi**: ikkala vektorni bitta nuqtadan chizamiz va parallelogramm yasaymiz. Uning diagonali — yig'indi. Ikkala usul bir xil natija beradi va qo'shiluvchilar tartibi muhim emas.\n\n**Ayirma** a − b — ikkinchi diagonal: u b ning oxiridan a ning oxiriga qaraydi. U «b dan a ga qanday boriladi?» degan savolga javob beradi. Yig'indi uzunligi qo'shiluvchilar uzunliklari yig'indisidan katta bo'la olmaydi. Ular tenglashadi, faqat vektorlar bir tomonga qaragan bo'lsa.\n\n### Hayotiy misol\nAravani ikki kishi ikki tomonga tortsa, u o'rtaga qarab yuradi. Daryoni kesib o'tayotgan qayiq tezligi — eshkak tezligi va oqim tezligining yig'indisi. Osma ko'prikda ham tros kuchlari shunday qo'shiladi: yon tomonga tortuvchi qismlari bir-birini yo'qotadi, yuqoriga tortuvchi qismlari esa qo'shiladi.",
        "formulas": [
          {
            "latex": "\\vec{a} + \\vec{b} = (a_1 + b_1;\\, a_2 + b_2;\\, a_3 + b_3)",
            "label": "Vektorlar yig'indisi"
          },
          {
            "latex": "\\vec{a} - \\vec{b} = (a_1 - b_1;\\, a_2 - b_2;\\, a_3 - b_3)",
            "label": "Vektorlar ayirmasi"
          },
          {
            "latex": "|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|",
            "label": "Uchburchak tengsizligi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "\\vec{a} + \\vec{b} = (a_1 + b_1;\\, a_2 + b_2;\\, a_3 + b_3)",
          "paramA": {
            "key": "ax",
            "label": "a vektor: x",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": -2
          },
          "paramB": {
            "key": "ay",
            "label": "a vektor: y",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": 1.5
          }
        }
      },
      {
        "code": "15.9",
        "slug": "vektorni-songa-kopaytirish",
        "order": 9,
        "titleUz": "Vektorni songa ko'paytirish",
        "titleEn": "Multiplying a Vector by a Number",
        "difficulty": "OSON",
        "summary": "Sariq uchni torting: vektor cho'ziladi, qisqaradi yoki orqaga aylanadi, lekin doim bitta to'g'ri chiziqda qoladi.",
        "keywords": [
          "vektor",
          "skalyar",
          "songa ko'paytirish",
          "kollinear vektorlar",
          "yo'nalish",
          "multiplying a vector by a number"
        ],
        "theory": "Vektorni songa ko'paytirganda uning **har bir** koordinatasi shu songa ko'payadi. Yo'nalish chizig'i o'zgarmaydi, faqat uzunlik |k| marta o'zgaradi.\n\nk > 1 bo'lsa vektor cho'ziladi, 0 < k < 1 bo'lsa qisqaradi. **Manfiy k** vektorni teskari tomonga qaratadi, k = 0 esa uni nuqtaga — nol vektorga aylantiradi. Masalan −1·a = −a: uzunligi o'sha, yo'nalishi teskari.\n\nBir-biridan faqat son bilan farq qiladigan vektorlar **kollinear** deyiladi: ular bitta to'g'ri chiziqda yoki parallel chiziqlarda yotadi. Vektorni o'z uzunligiga bo'lsak, uzunligi 1 bo'lgan birlik vektor chiqadi. U faqat yo'nalishni bildiradi.\n\n### Hayotiy misol\nTezlikni ikki marta oshirgan dron shu yo'nalishda ikki marta uzoqqa boradi: siljish = vaqt × tezlik vektori. Orqaga uchish — manfiy son. Kompyuter o'yinlari yo'nalish uchun birlik vektorni saqlaydi va uni kerakli tezlikka ko'paytiradi. Kuch ham shunday: F = m·a formulasida massa tezlanish vektorini cho'zadi.",
        "formulas": [
          {
            "latex": "k\\vec{a} = (k a_1;\\, k a_2;\\, k a_3)",
            "label": "Songa ko'paytirish"
          },
          {
            "latex": "|k\\vec{a}| = |k| \\cdot |\\vec{a}|",
            "label": "Natijaning uzunligi"
          },
          {
            "latex": "\\vec{e} = \\frac{\\vec{a}}{|\\vec{a}|}",
            "label": "Birlik vektor"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#0E7C86",
          "formula": "k\\vec{a} = (k a_1;\\, k a_2;\\, k a_3)",
          "paramA": {
            "key": "k",
            "label": "Ko'paytuvchi k",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "f",
            "label": "Burilish burchagi",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 5,
            "value": 35
          }
        }
      },
      {
        "code": "15.10",
        "slug": "tengsizliklar-sohasi",
        "order": 10,
        "titleUz": "Tengsizliklar fazoda: sohalar",
        "titleEn": "Inequalities in Space: Regions",
        "difficulty": "ORTA",
        "summary": "Tengsizlik fazodan bir bo'lak kesib oladi: yarim fazo, kub yoki shar. Shart bajarilgan nuqtalar yonadi.",
        "keywords": [
          "tengsizlik",
          "yarim fazo",
          "shar",
          "kub",
          "soha",
          "modul",
          "inequalities in space: regions"
        ],
        "theory": "Tenglama fazoda odatda **sirt** beradi, tengsizlik esa butun **soha**ni. x² + y² + z² = R² — sfera, ya'ni po'choq. Belgini ≤ ga almashtirsak, po'choq bilan birga ichi ham kiradi va shar hosil bo'ladi.\n\nNuqta sohaga tegishlimi? Koordinatalarini tengsizlikka qo'yib ko'ramiz: shart bajarilsa — ichida, bajarilmasa — tashqarida, tenglik bo'lsa — aynan chegarada. Bitta tengsizlik, masalan x + y + z ≤ R, fazoni tekislik bilan ikkiga bo'ladi va **yarim fazo**ni ajratadi.\n\nBir nechta shart birga bajarilishi kerak bo'lsa, sohalarning **umumiy qismi** olinadi. Kub shunday tuziladi: oltita yarim fazoning kesishmasi. Modullar yig'indisi |x| + |y| + |z| ≤ R esa sakkiz yoqli oktaedrni beradi.\n\n### Hayotiy misol\nKompyuter o'yinida o'q nishonga tekkanini aynan shunday tekshiradi: o'q va dushman markazi orasidagi masofa R dan kichikmi? Telefon signali minoradan ma'lum radiusgacha yetadi, dron uchun taqiqlangan hudud ham tengsizlik bilan yoziladi. Zavod esa detal o'lchami ruxsat etilgan chegarada ekanini shu usulda nazorat qiladi.",
        "formulas": [
          {
            "latex": "x^2 + y^2 + z^2 \\le R^2",
            "label": "Shar"
          },
          {
            "latex": "|x| \\le R,\\; |y| \\le R,\\; |z| \\le R",
            "label": "Kub"
          },
          {
            "latex": "x + y + z \\le R",
            "label": "Yarim fazo"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#0E7C86",
          "formula": "x^2 + y^2 + z^2 \\le R^2",
          "paramA": {
            "key": "n",
            "label": "Soha turi",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "R",
            "label": "Chegara R",
            "unit": "",
            "min": 0.5,
            "max": 3,
            "step": 0.25,
            "value": 2
          }
        }
      },
      {
        "code": "15.11",
        "slug": "progressiyalar-tangalar",
        "order": 11,
        "titleUz": "Progressiyalar va yig'indilar",
        "titleEn": "Progressions and Sums",
        "difficulty": "OSON",
        "summary": "Tangalarni ustun-ustun tering. Bir turda ustunlar bir tekis o'sadi, boshqasida portlab ketadi yoki so'nadi.",
        "keywords": [
          "arifmetik progressiya",
          "geometrik progressiya",
          "yig'indi",
          "ayirma",
          "maxraj",
          "qator",
          "progressions and sums"
        ],
        "theory": "**Arifmetik** progressiyada har bir keyingi son oldingisidan bir xil d ga farq qiladi: 2, 5, 8, 11… Tangalar ustunlari tekis zina hosil qiladi. **Geometrik** progressiyada esa har safar bir xil q ga ko'paytiriladi: 1, 2, 4, 8…\n\nArifmetik yig'indini topish uchun ajoyib hiyla bor. Zinaning teskari nusxasini ustiga qo'ysak, hamma ustun teng bo'lib, to'g'ri to'rtburchak chiqadi. Balandligi a₁ + aₙ, eni n. Bizga uning **yarmi** kerak. Sahnadagi ko'k shaffof ustunlar — aynan shu nusxa.\n\nGeometrik progressiyada q > 1 bo'lsa sonlar juda tez o'sadi, q < 1 bo'lsa so'nadi. So'nuvchi progressiyaning **cheksiz** hadlari yig'indisi ham chekli: 1 + 1/2 + 1/4 + … = 2.\n\n### Hayotiy misol\nAytishlaricha, yosh Gauss 1 dan 100 gacha yig'indini shu usulda bir zumda topgan: 101·50 = 5050. Shaxmat taxtasi haqidagi rivoyatda don har katakda ikkilanadi — butun dunyo hosili ham yetmaydi. Bankdagi foiz, virus tarqalishi va koptokning tobora pasayib sakrashi — geometrik progressiya.",
        "formulas": [
          {
            "latex": "S_n = \\frac{a_1 + a_n}{2} \\cdot n",
            "label": "Arifmetik progressiya yig'indisi"
          },
          {
            "latex": "S_n = a_1 \\frac{1 - q^n}{1 - q}",
            "label": "Geometrik progressiya yig'indisi"
          },
          {
            "latex": "S = \\frac{a_1}{1 - q}",
            "label": "Cheksiz yig'indi, |q| < 1"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#0E7C86",
          "formula": "S_n = \\frac{a_1 + a_n}{2} \\cdot n",
          "paramA": {
            "key": "a",
            "label": "Birinchi had a₁",
            "unit": "",
            "min": 1,
            "max": 8,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "n",
            "label": "Hadlar soni n",
            "unit": "",
            "min": 1,
            "max": 10,
            "step": 1,
            "value": 7
          }
        }
      },
      {
        "code": "15.12",
        "slug": "silindr-konus-sirtlari",
        "order": 12,
        "titleUz": "Silindr va konus sirtlari",
        "titleEn": "Cylinder and Cone Surfaces",
        "difficulty": "OSON",
        "summary": "Kulolchilik charxini aylantiring: bitta to'g'ri chiziq o'q atrofida aylanib, silindr, konus yoki kesik konus yasaydi.",
        "keywords": [
          "silindr sirti",
          "konus sirti",
          "yasovchi",
          "aylanish sirti",
          "yon sirt yuzi",
          "cylinder and cone surfaces"
        ],
        "theory": "To'g'ri chiziqni o'q atrofida aylantirsak, **aylanish sirti** chiqadi. Chiziq o'qqa parallel bo'lsa — silindr, o'qni kesib o'tsa — konus. Aylanayotgan chiziq sirtning **yasovchisi** deyiladi.\n\nSilindrda hamma nuqta o'qdan bir xil r masofada, shuning uchun tenglamasi juda sodda: x² + y² = r². z unda umuman yo'q, ya'ni u har qanday bo'lishi mumkin. Konusda esa radius balandlik bilan bir tekis kamayib, uchida nolga aylanadi.\n\nYon sirtni qirqib yoysak, silindrdan to'g'ri to'rtburchak, konusdan doira sektori chiqadi. Yuzasi: S = π(r + r₁)l. Bunda r₁ = r bo'lsa silindr uchun 2πrh, r₁ = 0 bo'lsa konus uchun πrl kelib chiqadi. Bitta formula uch jismga yaraydi.\n\n### Hayotiy misol\nStakan, quvur va konserva bankasi — silindr, muzqaymoq vafli va voronka — konus, chelak va qog'oz stakan — kesik konus. Tikuvchi yubka bichishda, tunukachi quvur yasashda aynan shu yoyilmalardan foydalanadi. Kulol esa loyni charxda aylantirib, qo'li bilan yasovchini chizadi.",
        "formulas": [
          {
            "latex": "x^2 + y^2 = r^2",
            "label": "Silindr sirti tenglamasi"
          },
          {
            "latex": "S = \\pi (r + r_1) l",
            "label": "Yon sirt yuzi"
          },
          {
            "latex": "l = \\sqrt{h^2 + (r - r_1)^2}",
            "label": "Yasovchi uzunligi"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#0E7C86",
          "formula": "x^2 + y^2 = r^2",
          "paramA": {
            "key": "r",
            "label": "Asos radiusi r",
            "unit": "dm",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "h",
            "label": "Balandlik h",
            "unit": "dm",
            "min": 1,
            "max": 5,
            "step": 0.1,
            "value": 4
          }
        }
      }
    ]
  },
  {
    "subject": "matematika",
    "code": "16",
    "slug": "algebra-orta",
    "order": 16,
    "titleUz": "Algebra va analiz: o‘rta",
    "titleEn": "Algebra and calculus: intermediate",
    "description": "Ikki o‘zgaruvchili funksiyalar, tekisliklar sistemasi, vektor ko‘paytmalar, kvadrikalar, ehtimollik va splayn sirtlar.",
    "icon": "axis",
    "color": "#2563EB",
    "topics": [
      {
        "code": "16.1",
        "slug": "ikki-ozgaruvchili-funksiya",
        "order": 1,
        "titleUz": "Ikki o'zgaruvchili funksiya grafigi",
        "titleEn": "Graph of a Function of Two Variables",
        "difficulty": "ORTA",
        "summary": "To'rtta sirtdan birini tanlang va sharchani uning ustida suring. Har bir (x; y) nuqtaga bitta balandlik z = f(x; y) mos keladi.",
        "keywords": [
          "funksiya",
          "ikki o'zgaruvchi",
          "sirt",
          "grafik",
          "kesim",
          "graph of a function of two variables"
        ],
        "theory": "y = f(x) funksiyaning grafigi — egri chiziq. Agar natija ikkita songa bog'liq bo'lsa, z = f(x; y) deb yozamiz va grafik **sirt**ga aylanadi: (x; y) — poldagi joy, z — shu joy ustidagi balandlik.\n\nSirtni tushunishning eng yaxshi yo'li — uni **kesish**. y ni qotirib, faqat x ni o'zgartirsak, oddiy egri chiziq chiqadi. Sahnada qizil chiziq shunday kesim, yashili esa x qotirilgandagi kesim.\n\nHar bir (x; y) uchun z faqat bitta. Shuning uchun butun sferani bitta funksiya bilan yozib bo'lmaydi: uning har bir ichki nuqtasi ustida ikki balandlik bor. Tepalik, egar, to'lqin va chodir — to'rt xil formula, to'rt xil relyef.\n\n### Hayotiy misol\nTog' xaritasi — tayyor misol: kenglik va uzunlik kiritiladi, dengiz sathidan balandlik chiqadi. Xonadagi harorat ham nuqtaga bog'liq funksiya. Do'kondagi hisob ham shunday: narx olma va nonning miqdoriga, ya'ni ikki songa bog'liq.",
        "formulas": [
          {
            "latex": "z = f(x;\\, y)",
            "label": "Ikki o'zgaruvchili funksiya"
          },
          {
            "latex": "z = f(x;\\, y_0)",
            "label": "y o'zgarmas bo'lgandagi kesim"
          },
          {
            "latex": "z = 4 e^{-r^2/2.2}",
            "label": "Tepalik (r — cho'qqigacha masofa)"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#2563EB",
          "formula": "z = f(x;\\, y)",
          "paramA": {
            "key": "x",
            "label": "x koordinata",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": -1
          },
          "paramB": {
            "key": "y",
            "label": "y koordinata",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": 0.5
          }
        }
      },
      {
        "code": "16.2",
        "slug": "uch-tekislik-sistemasi",
        "order": 2,
        "titleUz": "Uch noma'lumli sistema: uch tekislik",
        "titleEn": "Three Unknowns, Three Planes",
        "difficulty": "ORTA",
        "summary": "Uchta shisha tekislikni suring. Ular bitta nuqtada uchrashadi — shu nuqta tenglamalar sistemasining yechimi.",
        "keywords": [
          "chiziqli tenglamalar sistemasi",
          "tekislik",
          "yechim",
          "kesishish nuqtasi",
          "kramer",
          "three unknowns, three planes"
        ],
        "theory": "Ikki noma'lumli tenglama tekislikda to'g'ri chiziq beradi, uch noma'lumli tenglama esa fazoda — **tekislik**. Demak, uch tenglamali sistema — bu uchta tekislik, yechim esa ularning uchalasiga ham tegishli nuqta.\n\nIkki tekislik odatda to'g'ri chiziq bo'ylab kesishadi (sahnadagi oq chiziqlar). Uchinchi tekislik o'sha chiziqni bitta nuqtada teshib o'tadi: (x; y; z) topildi.\n\nYechish usuli ham ko'rinib turadi: birinchi tenglamadan ikkinchisini ayirsak, 2y = a − b qoladi. O'ng tomondagi son o'zgarsa, tekislik burilmaydi, faqat **parallel suriladi**, yechim nuqtasi ham shunga qarab siljiydi. Agar tekisliklar maxsus joylashsa, yechim bo'lmasligi yoki cheksiz ko'p bo'lishi mumkin.\n\n### Hayotiy misol\nXona burchagi — jonli misol: ikki devor va pol bitta nuqtada uchrashadi. Telefon GPS uchun bir nechta yo'ldoshdan kelgan tenglamalarni yechadi. Oshpaz oqsil, yog' va uglevod miqdorini uch xil mahsulot bilan tenglaganda ham uch noma'lumli sistemani yechadi.",
        "formulas": [
          {
            "latex": "x + y + z = a",
            "label": "Birinchi tekislik"
          },
          {
            "latex": "x - y + z = b",
            "label": "Ikkinchi tekislik"
          },
          {
            "latex": "y = \\frac{a - b}{2},\\; z = \\frac{a - c}{2},\\; x = \\frac{b + c}{2}",
            "label": "Sistemaning yechimi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "x + y + z = a",
          "paramA": {
            "key": "a",
            "label": "Birinchi tenglama: a",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.5,
            "value": 3
          },
          "paramB": {
            "key": "b",
            "label": "Ikkinchi tenglama: b",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.5,
            "value": 0
          }
        }
      },
      {
        "code": "16.3",
        "slug": "tekisliklar-joylashuvi",
        "order": 3,
        "titleUz": "Tekisliklarning o'zaro joylashuvi",
        "titleEn": "How Two Planes Can Lie",
        "difficulty": "ORTA",
        "summary": "Sariq tekislikni burib, yashil tekislikka parallel qiling, ustma-ust tushiring yoki kesishtiring. Uch holatning sonlardagi izini toping.",
        "keywords": [
          "parallel tekisliklar",
          "ustma-ust",
          "kesishish chizig'i",
          "normal vektor",
          "ikki tekislik orasidagi burchak",
          "how two planes can lie"
        ],
        "theory": "Ikki tekislik uchun faqat uch imkoniyat bor: ular **parallel**, **ustma-ust** yoki to'g'ri chiziq bo'ylab **kesishadi**. Boshqa holat yo'q: ikki tekislik faqat bitta nuqtada uchrasha olmaydi.\n\nHammasini **normal vektor** — tekislikka tik strelka hal qiladi. z = ax + by + c uchun u (−a; −b; 1). Normallar parallel bo'lsa, ya'ni a va b mos kelsa, tekisliklar parallel yoki ustma-ust. Qaysi biri ekanini c aytadi.\n\nNormallar parallel bo'lmasa, tekisliklar albatta kesishadi. Ular orasidagi burchak normallar orasidagi burchakka teng, burchak 90° bo'lishi uchun normallarning skalyar ko'paytmasi nol bo'lishi kerak.\n\n### Hayotiy misol\nJavon taxtalari — parallel tekisliklar, ochiq kitob varaqlari kitob muqovasi orqasida, ya'ni to'g'ri chiziqda kesishadi. Usta devorning polga tikligini aynan 90° bilan tekshiradi. Ikki oynali derazadagi oynalar qat'iy parallel bo'lishi shart, aks holda manzara ikkilanib ko'rinadi.",
        "formulas": [
          {
            "latex": "\\cos\\varphi = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|}",
            "label": "Tekisliklar orasidagi burchak"
          },
          {
            "latex": "\\vec{n} = (-a;\\, -b;\\, 1)",
            "label": "Tekislikning normal vektori"
          },
          {
            "latex": "d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2 + 1}}",
            "label": "Parallel tekisliklar orasidagi masofa"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "\\cos\\varphi = \\frac{|\\vec{n_1} \\cdot \\vec{n_2}|}{|\\vec{n_1}| \\cdot |\\vec{n_2}|}",
          "paramA": {
            "key": "a",
            "label": "x bo'yicha qiyalik a",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "value": -0.3
          },
          "paramB": {
            "key": "b",
            "label": "y bo'yicha qiyalik b",
            "unit": "",
            "min": -1,
            "max": 1,
            "step": 0.1,
            "value": 0.2
          }
        }
      },
      {
        "code": "16.4",
        "slug": "skalyar-kopaytma",
        "order": 4,
        "titleUz": "Skalyar ko'paytma va burchak",
        "titleEn": "The Dot Product and the Angle",
        "difficulty": "ORTA",
        "summary": "Qizil vektorni aylantiring va uning soyasiga qarang. Skalyar ko'paytma — bir vektor uzunligi ikkinchisining soyasiga ko'paytirilgani.",
        "keywords": [
          "skalyar ko'paytma",
          "proyeksiya",
          "kosinus",
          "burchak",
          "perpendikulyar",
          "the dot product and the angle"
        ],
        "theory": "Ikki vektorni ko'paytirib **son** olish mumkin. Tepadan yorug'lik tushsa, b vektor a chizig'iga soya soladi. Soyaning uzunligi |b|·cos φ — bu **proyeksiya**. Skalyar ko'paytma: a uzunligi × b ning soyasi.\n\nBurchak o'tkir bo'lsa natija musbat, 90° da soya yo'qoladi va natija **nol**, o'tmas burchakda esa soya teskari tomonga tushadi va natija manfiy. Shuning uchun a·b = 0 — perpendikulyarlikning eng qulay belgisi.\n\nKoordinatalarda hisoblash juda oson: mos sonlarni ko'paytirib qo'shamiz. (1; 2; 3)·(4; 0; −1) = 4 + 0 − 3 = 1. Bundan teskarisiga, burchakni ham topish mumkin: cos φ = a·b/(|a||b|).\n\n### Hayotiy misol\nChanani arqon bilan tortganingizda foydali ish kuch va yo'lning skalyar ko'paytmasiga teng: arqon qancha tik bo'lsa, foydasi shuncha kam. Quyosh paneli ham nurlarga to'g'ri qaraganda eng ko'p quvvat oladi. Kompyuter o'yini esa shu amal bilan yuzani qanchalik yoritishni hisoblaydi.",
        "formulas": [
          {
            "latex": "\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\varphi",
            "label": "Ta'rif"
          },
          {
            "latex": "\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3",
            "label": "Koordinatalar orqali"
          },
          {
            "latex": "\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0",
            "label": "Perpendikulyarlik sharti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\varphi",
          "paramA": {
            "key": "a",
            "label": "a vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "value": 4
          },
          "paramB": {
            "key": "b",
            "label": "b vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 3
          }
        }
      },
      {
        "code": "16.5",
        "slug": "vektor-kopaytma",
        "order": 5,
        "titleUz": "Vektor ko'paytma",
        "titleEn": "The Cross Product",
        "difficulty": "ORTA",
        "summary": "Gayka kalitini buring: ikki vektordan ularga tik uchinchisi chiqadi. Uning uzunligi parallelogramm yuziga teng.",
        "keywords": [
          "vektor ko'paytma",
          "parallelogramm yuzi",
          "o'ng vint qoidasi",
          "kuch momenti",
          "normal",
          "the cross product"
        ],
        "theory": "Skalyar ko'paytma son beradi, **vektor ko'paytma** esa yangi vektor. U ikkala vektorga ham tik turadi, uzunligi esa a va b ustiga qurilgan parallelogrammning **yuziga** teng: |a||b|sin φ.\n\nYo'nalishini o'ng vint qoidasi aytadi: vintni a dan b ga buraymiz — u qayerga yursa, a × b ham o'sha tomonga qaraydi. Shuning uchun tartib muhim: b × a — xuddi shunday uzun, lekin teskari.\n\nVektorlar parallel bo'lsa, parallelogramm yassilanadi va natija nol. Burchak 90° bo'lganda yuza eng katta. Yarmi esa uchburchak yuzini beradi: fazodagi istalgan uchburchak yuzi shu usulda bir zumda topiladi.\n\n### Hayotiy misol\nGayka kalitining burash kuchi — moment ham vektor ko'paytma: yelka × kuch. Kalit uzunroq bo'lsa yoki uni tik tortsangiz, gayka osonroq buraladi. Kompyuter grafikasida har bir uchburchakning qaysi tomonga qaragani shu amal bilan topiladi, dvigateldagi simga ta'sir etuvchi kuch ham shunday hisoblanadi.",
        "formulas": [
          {
            "latex": "|\\vec{a} \\times \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin\\varphi",
            "label": "Uzunligi — parallelogramm yuzi"
          },
          {
            "latex": "\\vec{a} \\times \\vec{b} = -\\vec{b} \\times \\vec{a}",
            "label": "Tartib almashsa, ishora almashadi"
          },
          {
            "latex": "S = \\frac{1}{2} |\\vec{a} \\times \\vec{b}|",
            "label": "Uchburchak yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "|\\vec{a} \\times \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin\\varphi",
          "paramA": {
            "key": "a",
            "label": "a vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 3
          },
          "paramB": {
            "key": "b",
            "label": "b vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "16.6",
        "slug": "aralash-kopaytma",
        "order": 6,
        "titleUz": "Aralash ko'paytma va hajm",
        "titleEn": "The Triple Product and Volume",
        "difficulty": "ORTA",
        "summary": "Karta dastasini qiyshaytiring: shakli o'zgaradi, hajmi esa yo'q. Aralash ko'paytma aynan shu hajmni beradi.",
        "keywords": [
          "aralash ko'paytma",
          "parallelepiped hajmi",
          "determinant",
          "komplanar vektorlar",
          "the triple product and volume"
        ],
        "theory": "Uchta vektor bitta nuqtadan chiqsa, ular ustiga qiyshiq quti — **parallelepiped** quriladi. Uning hajmini **aralash ko'paytma** beradi: avval b × c vektor ko'paytma, keyin a bilan skalyar ko'paytma.\n\nBuning ma'nosi sodda: vektor ko'paytma asos yuzini beradi, skalyar ko'paytma esa balandlikni ajratib oladi. Yuza × balandlik = hajm. Yon qirra qancha qiyshaymasin, balandlik o'zgarmasa hajm ham o'zgarmaydi. Karta dastasi buni yaqqol ko'rsatadi.\n\nNatija **nol** bo'lsa, quti yassilangan: uchala vektor bitta tekislikda yotadi, ya'ni komplanar. Ishorasi esa vektorlar o'ng yoki chap uchlik hosil qilishini aytadi. Olti barobar kichigi — shu vektorlarga qurilgan tetraedr hajmi.\n\n### Hayotiy misol\nKonchilar qiya qatlamdagi ruda hajmini shunday baholaydi. Kristallografiyada atom katakchasining hajmi uch qirra vektori orqali topiladi: osh tuzi katagi ham shunday hisoblangan. 3D dasturlar murakkab modelni tetraedrlarga bo'lib, butun hajmini shu formula bilan yig'adi.",
        "formulas": [
          {
            "latex": "V = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|",
            "label": "Parallelepiped hajmi"
          },
          {
            "latex": "\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = 0",
            "label": "Vektorlar bitta tekislikda"
          },
          {
            "latex": "V = \\frac{1}{6} |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|",
            "label": "Tetraedr hajmi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "V = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|",
          "paramA": {
            "key": "a",
            "label": "a vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 3
          },
          "paramB": {
            "key": "b",
            "label": "b vektor uzunligi",
            "unit": "",
            "min": 1,
            "max": 3.5,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "16.7",
        "slug": "elliptik-paraboloid",
        "order": 7,
        "titleUz": "Elliptik paraboloid",
        "titleEn": "The Elliptic Paraboloid",
        "difficulty": "ORTA",
        "summary": "Kosani ikki tomonga har xil cho'zing. Kesim ellipsga aylanadi, sharcha esa ikki yo'nalishda ikki xil tezlikda tebranadi.",
        "keywords": [
          "elliptik paraboloid",
          "ellips",
          "kesim",
          "yarim o'q",
          "lissaju",
          "the elliptic paraboloid"
        ],
        "theory": "Aylanma paraboloidni bir tomonga cho'zsak, **elliptik paraboloid** hosil bo'ladi: z = x²/a² + y²/b². Endi u x va y yo'nalishlarida har xil tezlikda ko'tariladi. a qancha katta bo'lsa, kosa shu tomonga shuncha yotiq.\n\nGorizontal kesim — **ellips**, yarim o'qlari a√h va b√h. Tik tekisliklar bilan kesimlar esa parabolalar. Kesim yuzi πabh balandlikka to'g'ri proporsional: suv sathi ikki marta ko'tarilsa, ko'zgu yuzi ham ikki marta kattalashadi.\n\nKosa tubiga sharcha qo'yib turtsangiz, u ikki yo'nalishda ikki xil davr bilan tebranadi: tik tomonga tezroq, yotiq tomonga sekinroq. Ikki tebranish qo'shilib, chiroyli **Lissaju** chizig'ini chizadi.\n\n### Hayotiy misol\nSkeytbord hovuzi, vanna va lavabo shu shaklga yaqin. Muhandis har qanday silliq chuqurning tubini elliptik paraboloid bilan almashtiradi: kichik tebranishlarni hisoblash uchun shu yetarli. Uzun antennalar ham ba'zan elliptik qilib yasaladi: nur bir tomonga kengroq tarqaladi.",
        "formulas": [
          {
            "latex": "z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}",
            "label": "Elliptik paraboloid"
          },
          {
            "latex": "S = \\pi a b h",
            "label": "h balandlikdagi kesim yuzi"
          },
          {
            "latex": "\\frac{x^2}{a^2 h} + \\frac{y^2}{b^2 h} = 1",
            "label": "Kesim — ellips"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#2563EB",
          "formula": "z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}",
          "paramA": {
            "key": "a",
            "label": "x bo'yicha kenglik a",
            "unit": "",
            "min": 0.5,
            "max": 1.5,
            "step": 0.05,
            "value": 1.4
          },
          "paramB": {
            "key": "b",
            "label": "y bo'yicha kenglik b",
            "unit": "",
            "min": 0.5,
            "max": 1.5,
            "step": 0.05,
            "value": 0.9
          }
        }
      },
      {
        "code": "16.8",
        "slug": "giperbolik-paraboloid",
        "order": 8,
        "titleUz": "Giperbolik paraboloid (egar)",
        "titleEn": "The Hyperbolic Paraboloid (Saddle)",
        "difficulty": "ORTA",
        "summary": "Egilgan tom faqat to'g'ri to'sinlardan yig'ilgan. Uni egib, turli balandlikda kesib ko'ring.",
        "keywords": [
          "giperbolik paraboloid",
          "egar",
          "chiziqli sirt",
          "giperbola",
          "tom",
          "the hyperbolic paraboloid (saddle)"
        ],
        "theory": "z = (x² − y²)/a² sirt bir yo'nalishda yuqoriga, unga tik yo'nalishda pastga egilgan. Markazi — **egar nuqta**: oldinga-orqaga yursangiz ko'tarilasiz, o'ngga-chapga yursangiz tushasiz.\n\nGorizontal tekislik uni **giperbola** bo'yicha kesadi. h musbat bo'lsa shoxlari bir tomonga, manfiy bo'lsa boshqa tomonga qaraydi, h = 0 da esa giperbola ikki kesishuvchi to'g'ri chiziqqa aylanadi. Tik kesimlar — parabolalar, nomi ham shundan.\n\nEng ajoyib tomoni: sirt butunlay **to'g'ri chiziqlardan** tashkil topgan! x² − y² = (x − y)(x + y) bo'lgani uchun, x − y ni qotirsak, z chiziqli o'zgaradi. Har bir nuqtadan ikkita to'g'ri chiziq o'tadi.\n\n### Hayotiy misol\nMe'morlar buni juda yaxshi ko'radi: egri tomni oddiy tekis taxtalar bilan qoplash mumkin va u ingichka bo'lsa ham mustahkam. Moskvadan Meksikagacha ko'plab bozor va stadion tomlari shunday. Kartoshka chipsi ham shu shaklda: egar sinishga yaxshi qarshilik qiladi va taxlashga qulay.",
        "formulas": [
          {
            "latex": "z = \\frac{x^2 - y^2}{a^2}",
            "label": "Giperbolik paraboloid"
          },
          {
            "latex": "x^2 - y^2 = a^2 h",
            "label": "Gorizontal kesim — giperbola"
          },
          {
            "latex": "z = \\frac{(x - y)(x + y)}{a^2}",
            "label": "To'g'ri chiziqlar shundan chiqadi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "z = \\frac{x^2 - y^2}{a^2}",
          "paramA": {
            "key": "a",
            "label": "Yotiqlik a",
            "unit": "",
            "min": 2,
            "max": 6,
            "step": 0.1,
            "value": 3.4
          },
          "paramB": {
            "key": "h",
            "label": "Kesim balandligi h",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.25,
            "value": 0.75
          }
        }
      },
      {
        "code": "16.9",
        "slug": "giperboloidlar",
        "order": 9,
        "titleUz": "Bir va ikki pallali giperboloid",
        "titleEn": "One-Sheet and Two-Sheet Hyperboloids",
        "difficulty": "ORTA",
        "summary": "Issiqlik elektr stansiyasi minorasining belini siqing: u konusga aylanadi, keyin esa ikkiga ajralib ketadi.",
        "keywords": [
          "giperboloid",
          "bir pallali",
          "ikki pallali",
          "konus",
          "gradirnya",
          "shuxov minorasi",
          "one-sheet and two-sheet hyperboloids"
        ],
        "theory": "x² + y² − m·z² = c tenglamadagi bitta c soni butun shaklni hal qiladi. c **musbat** bo'lsa, sirt yaxlit, beli ingichka — bir pallali giperboloid. c **manfiy** bo'lsa, o'rtada hech narsa yo'q: sirt ikkita alohida kosaga ajraladi.\n\nUlar orasidagi chegara — c = 0, ya'ni **konus**. Giperboloid uzoqlashgan sari shu konusga yaqinlashib boradi, xuddi giperbola asimptotalariga yaqinlashganidek. Har bir gorizontal kesim — aylana.\n\nBir pallali giperboloid ham to'g'ri chiziqlardan iborat. Ikki halqani tik iplar bilan bog'lab, yuqorigisini burasangiz, iplar qiyalashadi va bel paydo bo'ladi. Sahnadagi oq sterjenlar aynan shunday — ular to'g'ri!\n\n### Hayotiy misol\nIssiqlik elektr stansiyalarining bahaybat minoralari — bir pallali giperboloidlar: to'g'ri armaturadan oson quriladi, shamolga chidamli va havoni yaxshi tortadi. Moskvadagi Shuxov minorasi ham shunday. Ikki pallali shakl esa teleskop ko'zgularida uchraydi.",
        "formulas": [
          {
            "latex": "x^2 + y^2 - m z^2 = c",
            "label": "Umumiy tenglama"
          },
          {
            "latex": "r_0 = \\sqrt{c}",
            "label": "Bel radiusi (c > 0)"
          },
          {
            "latex": "d = 2\\sqrt{\\frac{-c}{m}}",
            "label": "Pallalar orasi (c < 0)"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#2563EB",
          "formula": "x^2 + y^2 - m z^2 = c",
          "paramA": {
            "key": "c",
            "label": "c son",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.25,
            "value": 2
          },
          "paramB": {
            "key": "m",
            "label": "Kenglik koeffitsiyenti m",
            "unit": "",
            "min": 0.1,
            "max": 1,
            "step": 0.05,
            "value": 0.35
          }
        }
      },
      {
        "code": "16.10",
        "slug": "ellipsoid-va-sferoid",
        "order": 10,
        "titleUz": "Ellipsoid va sferoid",
        "titleEn": "Ellipsoid and Spheroid",
        "difficulty": "ORTA",
        "summary": "Tarvuzni uch tomonga cho'zing yoki siqing. Uchta yarim o'q uning shakli, hajmi va nomini belgilaydi.",
        "keywords": [
          "ellipsoid",
          "sferoid",
          "yarim o'q",
          "shar",
          "hajm",
          "yer shakli",
          "ellipsoid and spheroid"
        ],
        "theory": "Sharni uch o'q bo'ylab har xil cho'zsak, **ellipsoid** chiqadi. a, b va c — markazdan sirtgacha masofalar, ular yarim o'qlar deyiladi. Istalgan tekis kesimi — ellips yoki aylana.\n\nHajmni topish uchun yangi formula o'ylash shart emas: birlik sharning hajmi 4π/3, x bo'ylab a marta, y bo'ylab b marta, z bo'ylab c marta cho'zilsa, hajm ham **abc marta** oshadi. Sirt yuzi esa bunday sodda emas: uning aniq formulasi oddiy funksiyalar bilan yozilmaydi.\n\nIkki yarim o'q teng bo'lsa — **sferoid**: yassilangan (lagan-tarvuz) yoki cho'zilgan (qovun, regbi to'pi). Uchchalasi teng bo'lsa — shar.\n\n### Hayotiy misol\nYer ham sferoid: aylangani uchun ekvator tomonga 21 km ko'proq bo'rtgan, qutb radiusi 6357 km, ekvatorniki 6378 km. GPS balandlikni aynan shu ellipsoiddan o'lchaydi. Tibbiyotda shifokor buyrak yoki jigar hajmini UZI da uch o'lchov olib, V = 4πabc/3 bilan baholaydi.",
        "formulas": [
          {
            "latex": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1",
            "label": "Ellipsoid tenglamasi"
          },
          {
            "latex": "V = \\frac{4}{3} \\pi a b c",
            "label": "Hajmi"
          },
          {
            "latex": "a = b = c = R",
            "label": "Shar — xususiy hol"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#2563EB",
          "formula": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1",
          "paramA": {
            "key": "a",
            "label": "Yarim o'q a",
            "unit": "dm",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 2
          },
          "paramB": {
            "key": "b",
            "label": "Yarim o'q b",
            "unit": "dm",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 1.5
          }
        }
      },
      {
        "code": "16.11",
        "slug": "konus-sirt-qum-soati",
        "order": 11,
        "titleUz": "Konus sirt: z² = x² + y²",
        "titleEn": "The Conical Surface z² = x² + y²",
        "difficulty": "ORTA",
        "summary": "Qum soati — uchma-uch turgan ikki konus. Qum sathini, qiyalikni o'zgartiring va soatni yurgizing.",
        "keywords": [
          "konus sirt",
          "yasovchi",
          "qum soati",
          "kesim",
          "hajm",
          "the conical surface z² = x² + y²"
        ],
        "theory": "z² = x² + y² tenglamada z musbat ham, manfiy ham bo'lishi mumkin. Shuning uchun u **ikkita** konusni beradi: biri yuqoriga, biri pastga ochilgan, uchlari esa koordinatalar boshida tutashgan.\n\nBalandlik h da kesim — radiusi r = h/k bo'lgan aylana. k = 1 da yasovchi 45° burchak ostida ko'tariladi va konus uchidagi burchak 90° bo'ladi. k katta bo'lsa konus tor.\n\nKonusning asosiy xossasi — **o'xshashlik**: istalgan sathda u o'zining kichraytirilgan nusxasi. Sath ikki marta tushsa, radius ham ikki marta, hajm esa **sakkiz** marta kamayadi! Shuning uchun qum soatida sath avval sekin, oxirida juda tez tushadi. Bir tekis to'kilsa ham, sath bir tekis tushmaydi.\n\n### Hayotiy misol\nVoronka, muzqaymoq vafli va ovoz karnayi — konuslar. Omborga to'kilgan bug'doy ham konus shaklida uyuladi va uning qiyaligi har doim bir xil. Fizikada z² = x² + y² shaklidagi yorug'lik konusi qaysi hodisa qaysi biriga ta'sir qila olishini ko'rsatadi.",
        "formulas": [
          {
            "latex": "z^2 = k^2 (x^2 + y^2)",
            "label": "Konus sirt tenglamasi"
          },
          {
            "latex": "V = \\frac{1}{3} \\pi r^2 h",
            "label": "Konus hajmi"
          },
          {
            "latex": "\\tan\\frac{\\alpha}{2} = \\frac{1}{k}",
            "label": "Konus uchidagi burchak"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#2563EB",
          "formula": "z^2 = k^2 (x^2 + y^2)",
          "paramA": {
            "key": "k",
            "label": "Qiyalik k",
            "unit": "",
            "min": 0.9,
            "max": 3,
            "step": 0.1,
            "value": 1.5
          },
          "paramB": {
            "key": "h",
            "label": "Qum sathi h",
            "unit": "cm",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 2.4
          }
        }
      },
      {
        "code": "16.12",
        "slug": "davriy-sirtlar",
        "order": 12,
        "titleUz": "Davriy to'lqin sirtlar",
        "titleEn": "Periodic Wave Surfaces",
        "difficulty": "ORTA",
        "summary": "Biri tuxum qolipiga, biri suvga tushgan tomchi halqalariga o'xshaydi. To'lqin zichligini o'zgartiring va davrni toping.",
        "keywords": [
          "davriy funksiya",
          "sinus",
          "kosinus",
          "to'lqin",
          "davr",
          "radial to'lqin",
          "periodic wave surfaces"
        ],
        "theory": "Sinus har 2π da takrorlanadi. Uni ikki o'zgaruvchiga qo'ysak, naqsh butun tekislik bo'ylab takrorlanadi: sin kx + cos ky sirtda tepalik va chuqurliklar shaxmat tartibida, **tuxum qolipi** kabi joylashadi.\n\nAgar x va y o'rniga markazgacha masofa r = √(x² + y²) qo'yilsa, balandlik faqat masofaga bog'liq bo'ladi va **halqalar** paydo bo'ladi. Real to'lqin tarqalgan sari kattaroq aylanaga yoyiladi, shuning uchun u pasayib boradi — √(1 + r) ga bo'lish shuni bildiradi.\n\nk soni to'lqin qanchalik zichligini aytadi: davr T = 2π/k. k ikki marta oshsa, to'lqinlar ikki marta tez-tez keladi.\n\n### Hayotiy misol\nKo'lmakka tushgan tomchi, dinamik membranasi, tovush to'lqini — hammasi shu ikki formulaga yaqin. Tuxum qolipi shaklidagi porolon studiya devorlariga yopishtiriladi: u tovushni turli tomonga sochib, aks sadoni yo'qotadi. Shiferning to'lqinli shakli esa yupqa listni mustahkam qiladi.",
        "formulas": [
          {
            "latex": "z = \\sin(k x) + \\cos(k y)",
            "label": "Tuxum qolipi sirti"
          },
          {
            "latex": "z = \\frac{1.5 \\sin(k r)}{\\sqrt{1 + r}},\\; r = \\sqrt{x^2 + y^2}",
            "label": "Halqasimon to'lqin"
          },
          {
            "latex": "T = \\frac{2\\pi}{k}",
            "label": "Davr"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#2563EB",
          "formula": "z = \\sin(k x) + \\cos(k y)",
          "paramA": {
            "key": "n",
            "label": "Sirt turi",
            "unit": "",
            "min": 1,
            "max": 2,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "k",
            "label": "To'lqin zichligi k",
            "unit": "",
            "min": 0.5,
            "max": 3,
            "step": 0.1,
            "value": 1.6
          }
        }
      },
      {
        "code": "16.13",
        "slug": "eksponensial-logarifmik-sirt",
        "order": 13,
        "titleUz": "Eksponensial va logarifmik sirtlar",
        "titleEn": "Exponential and Logarithmic Surfaces",
        "difficulty": "ORTA",
        "summary": "Vulqon yonbag'ri eksponenta bo'ylab pasayadi, girdob voronkasi esa logarifm bo'ylab cheksizlikka tushadi.",
        "keywords": [
          "eksponenta",
          "logarifm",
          "so'nish",
          "yarim kamayish masofasi",
          "girdob",
          "exponential and logarithmic surfaces"
        ],
        "theory": "Eksponenta va logarifm — bir-biriga teskari ikki funksiya. Ularni o'q atrofida aylantirsak, ikki xil sirt chiqadi: biri **tepalik**, ikkinchisi **voronka**.\n\nz = 4e^(−kr) da har bir teng qadamda balandlik bir xil **marta** kamayadi. Masalan har ln2/k masofada u roppa-rosa ikki barobar tushadi. Tepalik tez pasayadi, lekin hech qachon nolga yetmaydi.\n\nz = ln r da esa aksincha: masofa ikki **marta** oshsa, balandlik bir xil **songa** ko'tariladi. Markazga yaqinlashganda ln r cheksiz pastga ketadi, shuning uchun voronkaning tubi yo'q.\n\n### Hayotiy misol\nAtmosfera bosimi balandlik bilan eksponenta bo'yicha kamayadi: har 5,5 km da taxminan ikki marta. Dori qondan ham shunday chiqib ketadi. Quloq esa logarifm bilan ishlaydi: tovush quvvati 10 marta oshsa, biz faqat 10 dB ko'proq eshitamiz. Zilzila ballari ham logarifmik shkala.",
        "formulas": [
          {
            "latex": "z = 4 e^{-k r}",
            "label": "Eksponensial sirt"
          },
          {
            "latex": "z = 2 + \\frac{\\ln r}{k}",
            "label": "Logarifmik sirt"
          },
          {
            "latex": "r_{1/2} = \\frac{\\ln 2}{k}",
            "label": "Balandlik ikki marta kamayadigan masofa"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#2563EB",
          "formula": "z = 4 e^{-k r}",
          "paramA": {
            "key": "k",
            "label": "Tiklik k",
            "unit": "",
            "min": 0.2,
            "max": 2,
            "step": 0.1,
            "value": 1
          },
          "paramB": {
            "key": "r",
            "label": "O'qdan masofa r",
            "unit": "",
            "min": 0.2,
            "max": 3,
            "step": 0.1,
            "value": 1.2
          }
        }
      },
      {
        "code": "16.14",
        "slug": "qatlam-chiziqlari",
        "order": 14,
        "titleUz": "Qatlam chiziqlari va topografik xarita",
        "titleEn": "Contour Lines and a Topographic Map",
        "difficulty": "ORTA",
        "summary": "Tog'larni suvga bostiring: qirg'oq chizig'i xaritadagi qatlam chizig'ining o'zi. Qachon bitta orol ikkitaga bo'linadi?",
        "keywords": [
          "qatlam chizig'i",
          "izogips",
          "xarita",
          "relyef",
          "nishab",
          "daraja chizig'i",
          "contour lines and a topographic map"
        ],
        "theory": "Qog'oz tekis, tog' esa tekis emas. Balandlikni xaritada ko'rsatish uchun bir xil balandlikdagi nuqtalar chiziq bilan tutashtiriladi — bu **qatlam chizig'i**. Tenglamasi oddiy: f(x; y) = h.\n\nUni suv bilan tasavvur qilish oson: vodiyni h balandlikkacha suvga to'ldirsak, qirg'oq aynan shu chiziq bo'ladi. Suvni ko'tarib boramiz — chiziqlar birma-bir chiqadi.\n\nChiziqlar **zich** bo'lsa qiyalik tik, siyrak bo'lsa yotiq. Turli balandlikdagi ikki chiziq hech qachon kesishmaydi: bitta nuqtaning ikkita balandligi bo'lmaydi. Ichma-ich yopiq chiziqlar cho'qqi yoki chuqurlikni bildiradi, sakkiz shaklidagi chiziq esa dovondan, ya'ni egar nuqtadan o'tadi.\n\n### Hayotiy misol\nSayyoh yo'l tanlaganda chiziqlarni kesib emas, ular bo'ylab yurishni afzal ko'radi — shunda kam ko'tariladi. Yo'l muhandislari, suv ombori loyihachilari shu xaritadan foydalanadi. Ob-havo xaritasidagi izobaralar ham qatlam chiziqlari, faqat balandlik o'rnida havo bosimi turadi.",
        "formulas": [
          {
            "latex": "f(x;\\, y) = h",
            "label": "Qatlam chizig'i"
          },
          {
            "latex": "\\tan\\varphi \\approx \\frac{\\Delta h}{d}",
            "label": "Nishab: chiziqlar farqi / orasi"
          },
          {
            "latex": "h_n = n \\cdot \\Delta h",
            "label": "Chiziqlar balandligi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#2563EB",
          "formula": "f(x;\\, y) = h",
          "paramA": {
            "key": "h",
            "label": "Suv sathi h",
            "unit": "×100 m",
            "min": 0,
            "max": 3.5,
            "step": 0.1,
            "value": 0.6
          },
          "paramB": {
            "key": "q",
            "label": "Qatlam chiziqlari orasi",
            "unit": "×100 m",
            "min": 0.1,
            "max": 1,
            "step": 0.05,
            "value": 0.3
          }
        }
      },
      {
        "code": "16.15",
        "slug": "lokal-ekstremumlar",
        "order": 15,
        "titleUz": "Lokal maksimum, minimum va egar nuqta",
        "titleEn": "Local Maximum, Minimum and Saddle",
        "difficulty": "ORTA",
        "summary": "Sharchani sirtga qo'ying va qo'yib yuboring. U qayerda tinch tura oladi? Urinma tekislik gorizontal bo'lgan to'rtta nuqtani toping.",
        "keywords": [
          "ekstremum",
          "maksimum",
          "minimum",
          "egar nuqta",
          "urinma tekislik",
          "hosila",
          "local maximum, minimum and saddle"
        ],
        "theory": "Cho'qqida, chuqur tubida va dovonda bir umumiylik bor: urinma tekislik **gorizontal**, ya'ni ikkala nishab nolga teng. Bunday joylar **kritik nuqtalar** deyiladi.\n\nUlarni qanday farqlaymiz? Sirtning egilishiga qaraymiz. Hamma tomonga yuqoriga egilsa — **minimum**, hamma tomonga pastga egilsa — **maksimum**, bir tomonga yuqoriga, boshqasiga pastga bo'lsa — **egar**. Buni bitta son aytadi: D = f_xx·f_yy − f_xy². D < 0 bo'lsa egar, D > 0 bo'lsa f_xx ning ishorasiga qaraladi.\n\nSahnadagi kumush sharcha minimumga dumalab boradi. Maksimum va egarda ham u tinch turishi mumkin, lekin ozgina turtki yetadi — bu beqaror muvozanat.\n\n### Hayotiy misol\nTog' dovoni — egar nuqta: yo'l bo'ylab eng baland, tizma bo'ylab esa eng past joy. Korxona foydani maksimum, xarajatni minimum qilish uchun aynan shu shartni yechadi. Neyron tarmoq o'rgatilganda ham kompyuter xatolik sirtida pastga «dumalab», minimumni qidiradi.",
        "formulas": [
          {
            "latex": "\\frac{\\partial f}{\\partial x} = 0,\\; \\frac{\\partial f}{\\partial y} = 0",
            "label": "Kritik nuqta sharti"
          },
          {
            "latex": "D = f_{xx} f_{yy} - f_{xy}^2",
            "label": "Diskriminant"
          },
          {
            "latex": "D > 0,\\; f_{xx} > 0",
            "label": "Lokal minimum"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#2563EB",
          "formula": "\\frac{\\partial f}{\\partial x} = 0,\\; \\frac{\\partial f}{\\partial y} = 0",
          "paramA": {
            "key": "x",
            "label": "x koordinata",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "value": 0.4
          },
          "paramB": {
            "key": "y",
            "label": "y koordinata",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "value": -0.3
          }
        }
      },
      {
        "code": "16.16",
        "slug": "kompleks-modul-faza",
        "order": 16,
        "titleUz": "Kompleks funksiya: modul va faza",
        "titleEn": "A Complex Function: Modulus and Phase",
        "difficulty": "QIYIN",
        "summary": "Kompleks funksiyani bitta sirtda ko'ring: balandlik — modul, rang — faza. Nol nuqtalar chuqurcha, qutblar esa cho'qqi bo'lib ko'rinadi.",
        "keywords": [
          "kompleks son",
          "modul",
          "argument",
          "faza",
          "qutb",
          "nol nuqta",
          "a complex function: modulus and phase"
        ],
        "theory": "Kompleks son z = x + iy — tekislikdagi nuqta. Kompleks **funksiya** har bir nuqtaga yana bitta nuqtani mos qo'yadi. Grafigi uchun to'rt o'lcham kerak edi! Hiyla shunday: balandlik bilan **modulni**, rang bilan **fazani** ko'rsatamiz.\n\nNol nuqtada sirt yerga tegadi, uning atrofida esa hamma ranglar aylanib chiqadi. f(z) = z² da nol nuqta atrofida ranglar **ikki marta** aylanadi: kvadratga oshirish burchakni ikkilantiradi. f(z) = 1/z da markaz — **qutb**: sirt cheksizlikka ko'tariladi, ranglar teskari aylanadi.\n\nz² − 1 ikkita joyda nolga teng: z = 1 va z = −1. Shu sirtga qarab tenglamaning hamma ildizini ko'rish mumkin, haqiqiy o'qda bo'lmagan ildizlar ham yashirinib qolmaydi.\n\n### Hayotiy misol\nElektr zanjirida kuchlanish va tok ham kompleks son bilan yoziladi: modul — kattalik, faza — kechikish. MRT apparati, radio va ovozni siqish dasturlari signalni aynan modul va fazaga ajratib ishlaydi. Samolyot qanotining shakli ham kompleks funksiyalar yordamida hisoblangan.",
        "formulas": [
          {
            "latex": "z = x + i y,\\; i^2 = -1",
            "label": "Kompleks son"
          },
          {
            "latex": "|f| = \\sqrt{(Re f)^2 + (Im f)^2}",
            "label": "Modul"
          },
          {
            "latex": "z^2 = r^2 (\\cos 2\\varphi + i \\sin 2\\varphi)",
            "label": "Kvadratga oshirish"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#2563EB",
          "formula": "z = x + i y,\\; i^2 = -1",
          "paramA": {
            "key": "x",
            "label": "Haqiqiy qism Re z",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "value": 1.2
          },
          "paramB": {
            "key": "y",
            "label": "Mavhum qism Im z",
            "unit": "",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "value": 0.8
          }
        }
      },
      {
        "code": "16.17",
        "slug": "ikki-olchovli-normal-taqsimot",
        "order": 17,
        "titleUz": "Ikki o'lchovli normal taqsimot",
        "titleEn": "The Two-Dimensional Normal Distribution",
        "difficulty": "ORTA",
        "summary": "Uch yuzta nayza mo'ljalga otildi. Ular qo'ng'iroq shaklidagi sirt ostida to'planadi. Merganlikni o'zgartiring.",
        "keywords": [
          "normal taqsimot",
          "gauss",
          "tarqoqlik",
          "korrelyatsiya",
          "ehtimollik zichligi",
          "the two-dimensional normal distribution"
        ],
        "theory": "Ko'p mayda tasodifiy xatolar qo'shilsa, natija **normal taqsimot**ga bo'ysunadi: markazga yaqin joy ko'p, uzoq joy kam uchraydi. Ikki yo'nalishdagi xato birga qaralsa, qo'ng'iroq shaklidagi sirt chiqadi.\n\nσ₁ va σ₂ — x va y bo'yicha **tarqoqlik**. Ular kamaysa, qo'ng'iroq torayadi va balandlashadi, lekin ostidagi hajm har doim **1** ga teng: nayza biror joyga albatta tushadi.\n\nρ — **korrelyatsiya**. ρ = 0 bo'lsa, x va y xatolari bir-biridan mustaqil. ρ musbat bo'lsa, o'ngga og'gan nayza ko'pincha yuqoriga ham og'adi: dog' qiya ellipsga cho'ziladi.\n\n### Hayotiy misol\nOdamlarning bo'yi va vazni shunday bog'langan: baland odam odatda og'irroq. Zavodda detal uzunligi va qalinligi, geodeziyada o'lchash xatosi, telefon ko'rsatadigan joylashuv doirasi — hammasi shu sirt bilan baholanadi. Xaritadagi ko'k doira «siz 68 foiz ehtimol bilan shu yerdasiz» degani.",
        "formulas": [
          {
            "latex": "f = \\frac{1}{2\\pi\\sigma_1\\sigma_2} e^{-\\frac{x^2}{2\\sigma_1^2} - \\frac{y^2}{2\\sigma_2^2}}",
            "label": "Zichlik (ρ = 0)"
          },
          {
            "latex": "f(0;\\, 0) = \\frac{1}{2\\pi\\sigma_1\\sigma_2\\sqrt{1 - \\rho^2}}",
            "label": "Cho'qqi balandligi"
          },
          {
            "latex": "P(r < R) = 1 - e^{-R^2/(2\\sigma^2)}",
            "label": "Doiraga tushish ehtimoli"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#2563EB",
          "formula": "f = \\frac{1}{2\\pi\\sigma_1\\sigma_2} e^{-\\frac{x^2}{2\\sigma_1^2} - \\frac{y^2}{2\\sigma_2^2}}",
          "paramA": {
            "key": "a",
            "label": "x bo'yicha tarqoqlik σ₁",
            "unit": "",
            "min": 0.3,
            "max": 2,
            "step": 0.05,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "y bo'yicha tarqoqlik σ₂",
            "unit": "",
            "min": 0.3,
            "max": 2,
            "step": 0.05,
            "value": 0.7
          }
        }
      },
      {
        "code": "16.18",
        "slug": "tasodifiy-yurish-3d",
        "order": 18,
        "titleUz": "Fazoda tasodifiy yurish",
        "titleEn": "A Random Walk in Space",
        "difficulty": "ORTA",
        "summary": "Yaltiroqqo'ng'iz har qadamda oltita yo'nalishdan birini tasodifan tanlaydi. Ming qadamdan keyin u qayerda bo'ladi?",
        "keywords": [
          "tasodifiy yurish",
          "diffuziya",
          "broun harakati",
          "ehtimollik",
          "kvadrat ildiz qonuni",
          "a random walk in space"
        ],
        "theory": "Har qadamda yo'nalish tasodifan tanlansa, oldingi qadamlar unutiladi. Bir qadam o'ngga, keyingisi chapga — ko'pi bir-birini **yo'qotadi**. Shuning uchun N qadamdan keyin yaltiroqqo'ng'iz N emas, taxminan **√N** masofada bo'ladi.\n\n100 qadam bosgan bo'lsa — odatda 10 atrofida, 10 000 qadam bosgan bo'lsa — faqat 100 atrofida. Bu o'rtacha qiymat: alohida urinishlar juda farq qiladi, shuning uchun «Urinish» murvatini aylantirib ko'ring.\n\nArzimagan **shamol** hammasini o'zgartiradi: endi siljish √N emas, N ga proporsional o'sadi va oxir-oqibat tasodifni yengadi. Tekislikda adashgan yo'lovchi ertami-kechmi uyiga qaytadi, fazoda esa atigi 34% ehtimol bilan.\n\n### Hayotiy misol\nXonada sepilgan atir hidi shunday tarqaladi, qalam uchi qog'ozda ham atomlar shu tarzda aralashadi. Birja narxlari, suvdagi chang zarrasi (Broun harakati) va Quyosh markazidan chiqayotgan foton ham tasodifiy yuradi: foton sirtga yuz ming yilda yetib keladi.",
        "formulas": [
          {
            "latex": "\\sqrt{\\langle R^2 \\rangle} = l \\sqrt{N}",
            "label": "O'rtacha uzoqlashish"
          },
          {
            "latex": "\\langle \\vec{R} \\rangle = 0",
            "label": "O'rtacha siljish (shamolsiz)"
          },
          {
            "latex": "s = N l",
            "label": "Bosib o'tilgan yo'l"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#2563EB",
          "formula": "\\sqrt{\\langle R^2 \\rangle} = l \\sqrt{N}",
          "paramA": {
            "key": "n",
            "label": "Qadamlar soni N",
            "unit": "",
            "min": 10,
            "max": 1000,
            "step": 10,
            "value": 300
          },
          "paramB": {
            "key": "s",
            "label": "Urinish raqami",
            "unit": "",
            "min": 1,
            "max": 30,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "16.19",
        "slug": "korrelyatsiya-regressiya",
        "order": 19,
        "titleUz": "Korrelyatsiya va regressiya tekisligi",
        "titleEn": "Correlation and the Regression Plane",
        "difficulty": "ORTA",
        "summary": "Yigirma to'rtta uyning narxi — havodagi nuqtalar. Ularga eng yaxshi mos keladigan tekislikni qo'l bilan qo'ying.",
        "keywords": [
          "regressiya",
          "korrelyatsiya",
          "eng kichik kvadratlar usuli",
          "bashorat",
          "statistika",
          "correlation and the regression plane"
        ],
        "theory": "Uy narxi maydonga va metrogacha masofaga bog'liq. Har bir uyni nuqta qilib qo'ysak, bulut chiqadi. U orqali eng yaxshi o'tadigan tekislik — **regressiya tekisligi** — yangi uyning narxini bashorat qiladi.\n\n«Eng yaxshi» degani nima? Har bir uydan tekislikkacha tik masofani — **xatoni** olamiz, kvadratga oshirib qo'shamiz. Yig'indi eng kichik bo'lgan tekislik g'olib. Bu — eng kichik kvadratlar usuli. Sahnadagi oq iplar — xatolar.\n\na musbat: maydon katta bo'lsa narx baland. b manfiy: metro uzoq bo'lsa narx past. **Korrelyatsiya** r bog'liqlik qanchalik mahkamligini aytadi: 1 ga yaqin bo'lsa nuqtalar deyarli bitta chiziqda, 0 ga yaqin bo'lsa bog'liqlik ko'rinmaydi.\n\n### Hayotiy misol\nBank kredit berishda, shifokor xavfni baholashda, dehqon hosilni bashorat qilishda shu usuldan foydalanadi. Bir narsani unutmang: korrelyatsiya sabab degani emas. Muzqaymoq sotuvi va cho'kishlar birga oshadi, ammo sababi — jazirama.",
        "formulas": [
          {
            "latex": "E = \\sum (z_i - a x_i - b y_i - c)^2",
            "label": "Xatolar kvadratlari yig'indisi"
          },
          {
            "latex": "r = \\frac{\\sum (x_i - \\bar{x})(z_i - \\bar{z})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\sum (z_i - \\bar{z})^2}}",
            "label": "Korrelyatsiya koeffitsiyenti"
          },
          {
            "latex": "-1 \\le r \\le 1",
            "label": "Uning chegaralari"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#2563EB",
          "formula": "E = \\sum (z_i - a x_i - b y_i - c)^2",
          "paramA": {
            "key": "a",
            "label": "Maydon ta'siri a",
            "unit": "",
            "min": -1,
            "max": 1.5,
            "step": 0.05,
            "value": 0
          },
          "paramB": {
            "key": "b",
            "label": "Metro ta'siri b",
            "unit": "",
            "min": -1,
            "max": 1,
            "step": 0.05,
            "value": 0.2
          }
        }
      },
      {
        "code": "16.20",
        "slug": "monte-karlo-hajm",
        "order": 20,
        "titleUz": "Monte-Karlo usuli bilan hajm",
        "titleEn": "Volume by the Monte Carlo Method",
        "difficulty": "ORTA",
        "summary": "Qutiga nuqtalarni ko'r-ko'rona seping va jism ichiga tushganlarini sanang. Tasodif hajmni o'lchab beradi, hatto yuraknikini ham.",
        "keywords": [
          "monte-karlo",
          "tasodifiy son",
          "hajm",
          "pi soni",
          "baholash xatosi",
          "volume by the monte carlo method"
        ],
        "theory": "Yurak shaklidagi jism hajmini qanday topamiz? Formulasi yo'q. Uni qutiga solamiz va qutiga ko'p nuqta **tasodifan** sepamiz. Nuqtalarning qancha ulushi jism ichiga tushsa, jism qutining shuncha ulushini egallaydi: V ≈ V₀·n/N.\n\nYagona shart — har bir nuqta uchun «ichidami yoki tashqaridami?» degan savolga javob bera olish. Shakl qanchalik murakkab bo'lsa ham farqi yo'q. Shar uchun shu usul π sonini beradi: n/N ≈ π/6.\n\nAniqlik sekin oshadi: xato **1/√N** kabi kamayadi. Xatoni 10 marta kamaytirish uchun nuqtalarni 100 marta ko'paytirish kerak. Bir necha urinishni solishtirib, tasodif qanchalik o'ynashini ko'ring.\n\n### Hayotiy misol\nUsul 1940-yillarda yadro fizikasida paydo bo'lgan va kazino shahri nomini olgan. Bugun u kinodagi yorug'likni hisoblaydi, bank xatarini baholaydi, ob-havoni bashorat qiladi. Shifokorlar o'smaga beriladigan nurlanish dozasini ham millionlab tasodifiy zarralar bilan hisoblaydi.",
        "formulas": [
          {
            "latex": "V \\approx V_0 \\frac{n}{N}",
            "label": "Hajm bahosi"
          },
          {
            "latex": "\\varepsilon \\sim \\frac{1}{\\sqrt{N}}",
            "label": "Xato qanday kamayadi"
          },
          {
            "latex": "\\pi \\approx 6 \\frac{n}{N}",
            "label": "Shar orqali π ni topish"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#2563EB",
          "formula": "V \\approx V_0 \\frac{n}{N}",
          "paramA": {
            "key": "n",
            "label": "Jism (1 — shar, 2 — tor, 3 — yurak)",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "N",
            "label": "Nuqtalar soni N",
            "unit": "",
            "min": 100,
            "max": 5000,
            "step": 100,
            "value": 500
          }
        }
      },
      {
        "code": "16.21",
        "slug": "bezye-splayn-sirtlar",
        "order": 21,
        "titleUz": "Bezye va B-splayn sirtlari",
        "titleEn": "Bézier and B-Spline Surfaces",
        "difficulty": "QIYIN",
        "summary": "Avtomobil kapotini to'rtta nuqtani tortib shakllantiring. Dizaynerlar silliq shakllarni aynan shunday yasaydi.",
        "keywords": [
          "bezye",
          "splayn",
          "boshqaruv nuqtasi",
          "kompyuter grafikasi",
          "silliq sirt",
          "bézier and b-spline surfaces"
        ],
        "theory": "Silliq kapotni formula bilan yozish qiyin, lekin uni **boshqaruv nuqtalari** bilan osongina egish mumkin. Bezye sirtida 16 ta nuqta 4×4 to'r hosil qiladi. Sirtning har bir nuqtasi — ularning hammasining **vaznli o'rtachasi**.\n\nVaznlar u va v ga qarab silliq o'zgaradi va yig'indisi doim 1 ga teng. Shuning uchun sirt hech qachon nuqtalar qobig'idan chiqib ketmaydi. Nuqtani tortsangiz, sirt magnitga tortilgandek ergashadi, ammo unga yetib bormaydi.\n\nBezye sirti burchak nuqtalaridan aniq o'tadi. **B-splayn** esa burchaklardan ham o'tmaydi, ammo bo'laklar tutashganda yanada silliq bo'ladi: egilish ham uzilmaydi. Shuning uchun katta shakllar ko'p bo'lakli splaynlardan yig'iladi.\n\n### Hayotiy misol\nUsulni 1960-yillarda «Reno» zavodi muhandisi Per Bezye avtomobil kuzovi uchun ishlab chiqqan. Bugun samolyot, telefon korpusi, multfilm qahramonlari ham shunday chiziladi. Hozir o'qiyotgan harflaringizning konturi ham Bezye egri chiziqlaridan iborat.",
        "formulas": [
          {
            "latex": "S(u;\\, v) = \\sum_{i=0}^{3} \\sum_{j=0}^{3} B_i(u) B_j(v) P_{ij}",
            "label": "Bezye sirti"
          },
          {
            "latex": "B_1(u) = 3 u (1 - u)^2",
            "label": "Bernshteyn ko'phadi"
          },
          {
            "latex": "\\sum_{i=0}^{3} B_i(u) = 1",
            "label": "Vaznlar yig'indisi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#2563EB",
          "formula": "S(u;\\, v) = \\sum_{i=0}^{3} \\sum_{j=0}^{3} B_i(u) B_j(v) P_{ij}",
          "paramA": {
            "key": "a",
            "label": "1-nuqta balandligi",
            "unit": "",
            "min": 0,
            "max": 5,
            "step": 0.25,
            "value": 3
          },
          "paramB": {
            "key": "b",
            "label": "2-nuqta balandligi",
            "unit": "",
            "min": 0,
            "max": 5,
            "step": 0.25,
            "value": 1.5
          }
        }
      }
    ]
  },
  {
    "subject": "matematika",
    "code": "17",
    "slug": "algebra-yuqori",
    "order": 17,
    "titleUz": "Algebra va analiz: yuqori",
    "titleEn": "Algebra and calculus: advanced",
    "description": "Matritsalar, gradient va integrallar, vektor maydonlar, qatorlar, fraktallar, attraktorlar va differensial tenglamalar.",
    "icon": "axis",
    "color": "#7C3AED",
    "topics": [
      {
        "code": "17.1",
        "slug": "matritsa-almashtirishlari",
        "order": 1,
        "titleUz": "Matritsali almashtirishlar 3×3",
        "titleEn": "3×3 Matrix Transformations",
        "difficulty": "QIYIN",
        "summary": "To'qqizta son butun uyni buradi, cho'zadi va qiyshaytiradi. Uchta strelkani suring va matritsa qanday o'zgarishini ko'ring.",
        "keywords": [
          "matritsa",
          "chiziqli almashtirish",
          "burish",
          "cho'zish",
          "siljitish",
          "determinant",
          "3×3 matrix transformations"
        ],
        "theory": "Matritsa — fazoni qayta quradigan **buyruq**. Uning uch ustuni juda oddiy savolga javob beradi: i, j, k birlik vektorlar qayerga boradi? Shu uchtasi ma'lum bo'lsa, qolgan hamma nuqtaning o'rni ham ma'lum.\n\nSahnada uch amal ketma-ket bajariladi: avval uy x bo'yicha cho'ziladi, keyin z o'qi atrofida buriladi, oxirida siljitiladi — tepasi yonga suriladi, poydevori joyida qoladi. Ketma-ket amallar matritsalarning **ko'paytmasiga** teng. Tartib muhim: avval burib, keyin cho'zsangiz, boshqa uy chiqadi.\n\nTo'g'ri chiziqlar to'g'riligicha, parallellar parallelligicha qoladi, koordinata boshi esa qimirlamaydi. Burish va siljitish hajmni o'zgartirmaydi, cho'zish esa uni s marta oshiradi.\n\n### Hayotiy misol\nKompyuter o'yinida har bir personaj, daraxt va kamera shunday matritsalar bilan harakatlanadi: videokarta sekundiga milliardlab nuqtani matritsaga ko'paytiradi. Robot qo'lining har bir bo'g'ini ham bitta matritsa: ularni ko'paytirsak, panja qayerdaligi chiqadi. Qiya harflar esa siljitishning o'zi.",
        "formulas": [
          {
            "latex": "\\vec{x}' = M \\cdot \\vec{x}",
            "label": "Nuqtaning yangi o'rni"
          },
          {
            "latex": "M = (\\vec{i}' \\;\\; \\vec{j}' \\;\\; \\vec{k}')",
            "label": "Ustunlar — birlik vektorlar borgan joylar"
          },
          {
            "latex": "\\det (S \\cdot R \\cdot K) = \\det S \\cdot \\det R \\cdot \\det K",
            "label": "Ko'paytmaning determinanti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#7C3AED",
          "formula": "\\vec{x}' = M \\cdot \\vec{x}",
          "paramA": {
            "key": "f",
            "label": "Burish burchagi φ",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 5,
            "value": 30
          },
          "paramB": {
            "key": "s",
            "label": "Cho'zish s",
            "unit": "",
            "min": 0.25,
            "max": 2.5,
            "step": 0.05,
            "value": 1.2
          }
        }
      },
      {
        "code": "17.2",
        "slug": "determinant-hajm",
        "order": 2,
        "titleUz": "Determinant va hajm koeffitsiyenti",
        "titleEn": "Determinant as a Volume Factor",
        "difficulty": "QIYIN",
        "summary": "Bir litrli kub uchta vektorga tortiladi. Determinant undagi suyuqlik necha marta ko'payganini aytadi.",
        "keywords": [
          "determinant",
          "hajm",
          "parallelepiped",
          "orientatsiya",
          "teskari matritsa",
          "determinant as a volume factor"
        ],
        "theory": "Determinant deganda ko'pchilik formulani eslaydi, aslida u bitta savolga javob: almashtirishdan keyin **hajm necha marta o'zgardi?** Sariq kubning hajmi 1. Matritsa uni qizil, yashil va ko'k vektorlarga tortilgan qutiga aylantiradi, uning hajmi |det M| ga teng.\n\nQaysi jismni olsak ham natija shu: uy, shar yoki mushuk — hammasining hajmi bir xil |det M| marta o'zgaradi. Agar vektorlar bitta tekislikka tushib qolsa, quti yassilanadi, determinant **nol** bo'ladi va jismni avvalgi holiga qaytarib bo'lmaydi.\n\nManfiy ishora ham ma'noga ega: jism ko'zgudagidek **ag'darilgan**, o'ng qo'l qo'lqopi chapga aylangan. Sahnada bunday quti binafsha rangga kiradi.\n\n### Hayotiy misol\nTenglamalar sistemasi yagona yechimga ega bo'lishi uchun determinant nolga teng bo'lmasligi kerak. Muhandis shu yo'l bilan ko'prik fermasi qo'zg'almasligini tekshiradi, animatsiya dasturi esa personaj to'g'risi bilan ag'darilib qolmaganini biladi.",
        "formulas": [
          {
            "latex": "\\det M = e (a d - b c)",
            "label": "Bu matritsaning determinanti"
          },
          {
            "latex": "V' = |\\det M| \\cdot V",
            "label": "Hajm necha marta o'zgaradi"
          },
          {
            "latex": "\\det (A B) = \\det A \\cdot \\det B",
            "label": "Ketma-ket almashtirishlar"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#7C3AED",
          "formula": "\\det M = e (a d - b c)",
          "paramA": {
            "key": "a",
            "label": "a vektorning x koordinatasi",
            "unit": "",
            "min": -2,
            "max": 3,
            "step": 0.25,
            "value": 1.5
          },
          "paramB": {
            "key": "b",
            "label": "b vektorning x koordinatasi",
            "unit": "",
            "min": -2,
            "max": 3,
            "step": 0.25,
            "value": 0.5
          }
        }
      },
      {
        "code": "17.3",
        "slug": "xos-vektorlar",
        "order": 3,
        "titleUz": "Xos vektorlar va xos qiymatlar",
        "titleEn": "Eigenvectors and Eigenvalues",
        "difficulty": "QIYIN",
        "summary": "Matritsa deyarli har bir strelkani buradi. Burilmaydigan yo'nalishlarni toping: strelka porlab ketadi.",
        "keywords": [
          "xos vektor",
          "xos qiymat",
          "simmetrik matritsa",
          "bosh o'qlar",
          "eigenvectors and eigenvalues"
        ],
        "theory": "Sariq strelka v ni ko'rsating, qizil strelka matritsa undan nima yasaganini — A·v ni ko'rsatadi. Odatda qizil boshqa tomonga qaraydi. Ammo ba'zi yo'nalishlarda ikkalasi **bir chiziqda** yotadi: strelka faqat uzayadi yoki qisqaradi. Bular xos vektorlar, uzayish koeffitsiyenti λ esa xos qiymat.\n\nShar matritsa ta'sirida ellipsoidga aylanadi. Simmetrik matritsada uchta xos yo'nalish o'zaro tik bo'lib, aynan shu ellipsoidning **o'qlari** bilan ustma-ust tushadi.\n\nUlarni topish uchun det(A − λI) = 0 tenglama yechiladi. Topilgan o'qlarda matritsa eng sodda ko'rinishga keladi: diagonalda uchta λ, qolgani nol.\n\n### Hayotiy misol\nKo'prik va binolar xos chastotada tebranadi, muhandis ularni xos qiymatlardan topadi va zilzila shu chastotaga tushmasligini ta'minlaydi. Qidiruv tizimi sahifalar mashhurligini ulkan matritsaning xos vektoridan hisoblagan. Yuzni tanish dasturi ham suratlarni «xos yuzlar» yig'indisiga ajratadi.",
        "formulas": [
          {
            "latex": "A \\vec{v} = \\lambda \\vec{v}",
            "label": "Xos vektor ta'rifi"
          },
          {
            "latex": "\\det (A - \\lambda I) = 0",
            "label": "Xos qiymatlar tenglamasi"
          },
          {
            "latex": "\\lambda_{1,2} = \\frac{3 \\pm \\sqrt{1 + 4 b^2}}{2},\\; \\lambda_3 = 0{,}6",
            "label": "Shu matritsaning xos qiymatlari"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#7C3AED",
          "formula": "A \\vec{v} = \\lambda \\vec{v}",
          "paramA": {
            "key": "f",
            "label": "Gorizontal burchak φ",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 0.5,
            "value": 70
          },
          "paramB": {
            "key": "q",
            "label": "Ko'tarilish burchagi",
            "unit": "°",
            "min": -90,
            "max": 90,
            "step": 1,
            "value": 25
          }
        }
      },
      {
        "code": "17.4",
        "slug": "gram-shmidt",
        "order": 4,
        "titleUz": "Bazis almashtirish va Gram–Shmidt usuli",
        "titleEn": "Change of Basis and Gram–Schmidt",
        "difficulty": "QIYIN",
        "summary": "Uchta qiyshiq tayoqdan bir-biriga tik uchta birlik tayoq yasang: har safar ortiqcha soyani ayirasiz.",
        "keywords": [
          "bazis",
          "ortogonallashtirish",
          "Gram–Shmidt",
          "proyeksiya",
          "ortonormal bazis",
          "change of basis and gram–schmidt"
        ],
        "theory": "Bazis — fazoni o'lchaydigan uchta tayoq. Ular qiyshiq bo'lsa ham ishlaydi, lekin hisob og'irlashadi. **Tik va birlik** tayoqlar bilan esa koordinata topish oson: vektorni tayoqqa skalyar ko'paytirish kifoya.\n\nGram–Shmidt usuli qiyshiq tayoqlarni to'g'rilaydi. Birinchisini qoldiramiz. Ikkinchisining birinchisiga tushgan **soyasini** ayiramiz: qolgan qismi unga tik. Uchinchisidan ikkita soyani ayiramiz va u tekislikka tik turadi. Oxirida har birini o'z uzunligiga bo'lamiz.\n\nHar qadam oldingi tayoqlar qaysi tekislikni qoplaganini o'zgartirmaydi. Agar biror tayoq oldingilarining tekisligida yotgan bo'lsa, ayirgandan so'ng undan hech narsa qolmaydi: demak u ortiqcha ekan.\n\n### Hayotiy misol\nTelefon ekranni to'g'ri burish uchun shundan foydalanadi: tortishish yo'nalishi va magnit maydondan uchta tik o'q yasaydi. Dron, samolyot va robot ham datchik xatosidan qiyshaygan o'qlarini sekundiga yuz martalab shunday to'g'rilaydi.",
        "formulas": [
          {
            "latex": "\\vec{b}_2 = \\vec{a}_2 - (\\vec{a}_2 \\cdot \\vec{e}_1) \\vec{e}_1",
            "label": "Ikkinchi tayoqdan soyasini ayirish"
          },
          {
            "latex": "\\vec{b}_3 = \\vec{a}_3 - (\\vec{a}_3 \\cdot \\vec{e}_1) \\vec{e}_1 - (\\vec{a}_3 \\cdot \\vec{e}_2) \\vec{e}_2",
            "label": "Uchinchi tayoqdan ikkita soyani ayirish"
          },
          {
            "latex": "\\vec{e}_i = \\frac{\\vec{b}_i}{|\\vec{b}_i|}",
            "label": "Uzunligini 1 ga keltirish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#7C3AED",
          "formula": "\\vec{b}_2 = \\vec{a}_2 - (\\vec{a}_2 \\cdot \\vec{e}_1) \\vec{e}_1",
          "paramA": {
            "key": "f",
            "label": "a₁ va a₂ orasidagi burchak",
            "unit": "°",
            "min": 20,
            "max": 160,
            "step": 1,
            "value": 50
          },
          "paramB": {
            "key": "q",
            "label": "a₃ ning qiyaligi",
            "unit": "°",
            "min": 10,
            "max": 90,
            "step": 1,
            "value": 40
          }
        }
      },
      {
        "code": "17.5",
        "slug": "svd-yoyilmasi",
        "order": 5,
        "titleUz": "SVD yoyilmasi: singulyar qiymatlar",
        "titleEn": "Singular Value Decomposition (SVD)",
        "difficulty": "QIYIN",
        "summary": "Har qanday matritsa uch qadamga ajraladi: burish, o'qlar bo'ylab cho'zish, yana burish. Koptokda kuzating.",
        "keywords": [
          "SVD",
          "singulyar qiymat",
          "matritsa yoyilmasi",
          "siqish",
          "shartlilik soni",
          "singular value decomposition (svd)"
        ],
        "theory": "Murakkab almashtirish aslida uchta sodda qadamdan iborat: **bur, cho'z, yana bur**. Shar avval o'z o'qida buriladi — bu Vᵀ, ko'zga faqat naqshi siljiydi. Keyin u uch o'q bo'ylab σ₁, σ₂, σ₃ marta cho'ziladi — bu Σ. Oxirida tayyor ellipsoid kerakli tomonga buriladi — bu U.\n\nSingulyar qiymatlar ellipsoid yarim o'qlarining uzunligi. Eng kattasi matritsa vektorni ko'pi bilan necha marta uzaytirishini, eng kichigi esa kamida necha marta qoldirishini aytadi.\n\nXos vektorlardan farqi shundaki, bunday yoyilma **har qanday** matritsada bor. σ₁/σ₃ nisbati katta bo'lsa, matritsa «kasal»: kichik o'lchash xatosi javobda juda kattalashadi.\n\n### Hayotiy misol\nSurat ham sonlar jadvali. Uning eng katta 50 ta singulyar qiymatini qoldirib, qolganini tashlasak, surat deyarli o'zgarmaydi, hajmi esa o'n barobar kichrayadi. Kino tavsiya qiluvchi xizmatlar ham tomoshabinlar jadvalini shu usulda siqib, kimga nima yoqishini topadi.",
        "formulas": [
          {
            "latex": "M = U \\Sigma V^T",
            "label": "Singulyar yoyilma"
          },
          {
            "latex": "\\sigma_i = \\sqrt{\\lambda_i (M^T M)}",
            "label": "Singulyar qiymatlar"
          },
          {
            "latex": "|\\det M| = \\sigma_1 \\sigma_2 \\sigma_3",
            "label": "Hajm koeffitsiyenti"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#7C3AED",
          "formula": "M = U \\Sigma V^T",
          "paramA": {
            "key": "a",
            "label": "Matritsa elementi a",
            "unit": "",
            "min": 0.3,
            "max": 2.5,
            "step": 0.05,
            "value": 1.8
          },
          "paramB": {
            "key": "b",
            "label": "Matritsa elementi b",
            "unit": "",
            "min": -1.5,
            "max": 1.5,
            "step": 0.05,
            "value": 0.8
          }
        }
      },
      {
        "code": "17.6",
        "slug": "kvadratik-formalar",
        "order": 6,
        "titleUz": "Kvadratik formalar va kanonik ko'rinish",
        "titleEn": "Quadratic Forms and Canonical Form",
        "difficulty": "QIYIN",
        "summary": "To'rtta murvatni burang: ellipsoid yorilib giperboloidga aylanadi. Bosh o'qlarda aralash had yo'qoladi.",
        "keywords": [
          "kvadratik forma",
          "bosh o'qlar",
          "kanonik ko'rinish",
          "inersiya qonuni",
          "giperboloid",
          "quadratic forms and canonical form"
        ],
        "theory": "Kvadratik forma — faqat ikkinchi darajali hadlar yig'indisi. Q = 1 tenglama fazoda sirt beradi: ellipsoid, giperboloid yoki silindr. Aralash had 2h·xy bo'lsa, sirt koordinata o'qlariga nisbatan **qiyshaygan** turadi.\n\nUni to'g'rilash uchun sirtni emas, o'qlarni buramiz. Bosh o'qlar u, v, w da aralash had yo'qoladi va uchta λ koeffitsiyent qoladi — bular matritsaning xos qiymatlari.\n\nShakl faqat λ larning **ishorasiga** bog'liq. Uchalasi musbat — ellipsoid, bittasi manfiy — bir pallali giperboloid, ikkitasi manfiy — ikki pallali. O'qlarni qanday burmang, musbatlar soni o'zgarmaydi: bu inersiya qonuni.\n\n### Hayotiy misol\nAylanayotgan jism ham bosh o'qlarga ega: shinani muvozanatlash — aylanish o'qini bosh o'qqa to'g'rilash. Geologlar tog' jinsidagi bosimni, shifokorlar esa MRT da miya tolalari yo'nalishini shunday ellipsoidlar bilan tasvirlaydi.",
        "formulas": [
          {
            "latex": "Q = a x^2 + b y^2 + c z^2 + 2 h x y",
            "label": "Kvadratik forma"
          },
          {
            "latex": "Q = \\lambda_1 u^2 + \\lambda_2 v^2 + \\lambda_3 w^2",
            "label": "Kanonik ko'rinish"
          },
          {
            "latex": "\\tan 2\\varphi = \\frac{2h}{a - b}",
            "label": "Bosh o'qlarning burilishi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#7C3AED",
          "formula": "Q = a x^2 + b y^2 + c z^2 + 2 h x y",
          "paramA": {
            "key": "a",
            "label": "x² oldidagi a",
            "unit": "",
            "min": -1,
            "max": 1.5,
            "step": 0.25,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "y² oldidagi b",
            "unit": "",
            "min": -1,
            "max": 1.5,
            "step": 0.25,
            "value": 0.5
          }
        }
      },
      {
        "code": "17.7",
        "slug": "urinma-tekislik",
        "order": 7,
        "titleUz": "Xususiy hosilalar va urinma tekislik",
        "titleEn": "Partial Derivatives and the Tangent Plane",
        "difficulty": "QIYIN",
        "summary": "Taxtani to'lqinli tepalikka qo'ying: u aynan urinma tekislik bo'lib yotadi. Qizil va yashil chiziqlar ikki xususiy hosila.",
        "keywords": [
          "xususiy hosila",
          "urinma tekislik",
          "chiziqli yaqinlashish",
          "normal",
          "partial derivatives and the tangent plane"
        ],
        "theory": "Ikki o'zgaruvchili funksiyaning nishabi qaysi tomonga yurishga bog'liq. Eng qulayi — ikki asosiy yo'nalishni tekshirish: y ni qotirib faqat x bo'ylab yursak, **f_x** ni, x ni qotirib faqat y bo'ylab yursak, **f_y** ni topamiz.\n\nSahnada qizil chiziq — sirtning x bo'ylab kesimi, qizil sterjen esa unga urinma; yashillari y uchun. Ikkala sterjen bitta taxtada yotadi, bu taxta **urinma tekislik**. U nuqta atrofida sirtga juda yaqin: uzoqlashgan sari esa xato ortadi.\n\nIkkala hosila nol bo'lsa, taxta gorizontal yotadi. Bu tepalik cho'qqisi, chuqurlik tubi yoki egar bo'lishi mumkin.\n\n### Hayotiy misol\nYer shar shaklida, lekin ko'chada u tekis ko'rinadi: biz urinma tekislikda yashaymiz, shuning uchun shahar xaritasini tekis qog'ozga chizsa bo'ladi. Kompyuter o'yinida yorug'lik ham har nuqtadagi urinma tekislikning qiyaligidan hisoblanadi.",
        "formulas": [
          {
            "latex": "f_x = \\frac{\\partial f}{\\partial x},\\; f_y = \\frac{\\partial f}{\\partial y}",
            "label": "Xususiy hosilalar"
          },
          {
            "latex": "z = f_0 + f_x (x - x_0) + f_y (y - y_0)",
            "label": "Urinma tekislik"
          },
          {
            "latex": "\\vec{n} = (-f_x; -f_y; 1)",
            "label": "Normal vektor"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#7C3AED",
          "formula": "f_x = \\frac{\\partial f}{\\partial x},\\; f_y = \\frac{\\partial f}{\\partial y}",
          "paramA": {
            "key": "x",
            "label": "Nuqtaning x koordinatasi",
            "unit": "",
            "min": -2.4,
            "max": 2.4,
            "step": 0.1,
            "value": 0.6
          },
          "paramB": {
            "key": "y",
            "label": "Nuqtaning y koordinatasi",
            "unit": "",
            "min": -2.4,
            "max": 2.4,
            "step": 0.1,
            "value": 0.8
          }
        }
      },
      {
        "code": "17.8",
        "slug": "gradient-tik-yonalish",
        "order": 8,
        "titleUz": "Gradient: eng tik ko'tarilish yo'nalishi",
        "titleEn": "The Gradient: Steepest Ascent",
        "difficulty": "QIYIN",
        "summary": "Tumanda qolgan alpinist faqat oyog'i ostidagi nishabni sezadi va gradient bo'ylab yuradi. Qaysi cho'qqiga chiqadi?",
        "keywords": [
          "gradient",
          "eng tik ko'tarilish",
          "gradientli tushish",
          "lokal maksimum",
          "the gradient: steepest ascent"
        ],
        "theory": "Tog' yonbag'rida turib qaysi tomonga yursangiz eng tez ko'tarilasiz? Shu yo'nalishni **gradient** ko'rsatadi. U ikki xususiy hosiladan tuzilgan vektor: yo'nalishi — eng tik ko'tarilish tomoni, uzunligi — o'sha tomondagi nishab.\n\nGradient doim qatlam chizig'iga tik turadi. Balandlik chizig'i bo'ylab yursangiz na ko'tarilasiz, na tushasiz; unga tik yursangiz eng tez o'zgarasiz.\n\nAlpinist har qadamda gradientga ergashadi, gradient nol bo'lgan joyda to'xtaydi. Ammo bu eng baland cho'qqi bo'lmasligi mumkin: u boshlagan joyiga qarab **lokal** cho'qqida qolib ketadi.\n\n### Hayotiy misol\nSun'iy intellekt aynan shunday o'qitiladi, faqat teskari tomonga: xatolik «tog'i»dan gradientga qarshi pastga tushiladi. Telefondagi tarjimon, yuzni tanish, ovozli yordamchi — hammasi milliardlab shunday qadamdan so'ng ishlay boshlaydi. Yomg'ir suvi ham gradientga qarshi yo'nalishda oqadi.",
        "formulas": [
          {
            "latex": "\\nabla f = (\\frac{\\partial f}{\\partial x}; \\frac{\\partial f}{\\partial y})",
            "label": "Gradient vektori"
          },
          {
            "latex": "|\\nabla f| = \\sqrt{f_x^2 + f_y^2}",
            "label": "Eng katta nishab"
          },
          {
            "latex": "\\vec{x}_{n+1} = \\vec{x}_n + h \\nabla f(\\vec{x}_n)",
            "label": "Ko'tarilish qadami"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#7C3AED",
          "formula": "\\nabla f = (\\frac{\\partial f}{\\partial x}; \\frac{\\partial f}{\\partial y})",
          "paramA": {
            "key": "x",
            "label": "Boshlang'ich nuqta x",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": -2.6
          },
          "paramB": {
            "key": "y",
            "label": "Boshlang'ich nuqta y",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": -0.9
          }
        }
      },
      {
        "code": "17.9",
        "slug": "yonalish-boyicha-hosila",
        "order": 9,
        "titleUz": "Yo'nalish bo'yicha hosila",
        "titleEn": "Directional Derivative",
        "difficulty": "QIYIN",
        "summary": "Bir nuqtadan har tomonga yo'l bor: biri tik, biri tekis, biri pastga. Yo'nalishni aylantiring va nishabni o'lchang.",
        "keywords": [
          "yo'nalish bo'yicha hosila",
          "gradient",
          "birlik vektor",
          "nishab",
          "serpantin",
          "directional derivative"
        ],
        "theory": "Xususiy hosilalar faqat x va y bo'ylab nishabni beradi. Sayyoh esa istalgan tomonga yurishi mumkin. Birlik vektor u bo'ylab nishabni **yo'nalish bo'yicha hosila** aytadi: buning uchun gradientni u ga skalyar ko'paytirish kifoya.\n\nSkalyar ko'paytmada cos α bor, shuning uchun hammasi gradient bilan burchakka bog'liq. α = 0 bo'lsa, ko'tarilish eng tik. α = 90° bo'lsa, hosila **nol**: yo'l qatlam chizig'i bo'ylab tekis ketadi. α = 180° da esa eng tez pastga tushasiz.\n\nKo'k oyna sirtni yurish yo'nalishida kesadi: oq chiziq — haqiqiy yo'l, sariq strelka — uning urinmasi. Hosila shu strelka tikligiga teng.\n\n### Hayotiy misol\nTog' yo'llari shuning uchun ilon izi bo'lib qurilgan: mashina gradientga katta burchak ostida yuradi va nishab 8–10% dan oshmaydi. Temir yo'lda chegara yanada qattiq, shuning uchun poyezd tog'ni aylanib o'tadi yoki tunneldan yuradi.",
        "formulas": [
          {
            "latex": "D_{u} f = \\nabla f \\cdot \\vec{u}",
            "label": "Yo'nalish bo'yicha hosila"
          },
          {
            "latex": "D_{u} f = |\\nabla f| \\cos \\alpha",
            "label": "Gradient bilan burchak orqali"
          },
          {
            "latex": "\\max D_{u} f = |\\nabla f|",
            "label": "Eng katta qiymati"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#7C3AED",
          "formula": "D_{u} f = \\nabla f \\cdot \\vec{u}",
          "paramA": {
            "key": "f",
            "label": "Yurish yo'nalishi φ",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 1,
            "value": 20
          },
          "paramB": {
            "key": "x",
            "label": "Sayyoh turgan joy x",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": 1.2
          }
        }
      },
      {
        "code": "17.10",
        "slug": "lagranj-kopaytuvchilari",
        "order": 10,
        "titleUz": "Shartli ekstremum: Lagranj ko'paytuvchilari",
        "titleEn": "Constrained Extrema: Lagrange Multipliers",
        "difficulty": "QIYIN",
        "summary": "Poyezd izdan chiqa olmaydi. Izning eng baland nuqtasida ikki gradient bitta chiziqqa tushadi — shu Lagranj sharti.",
        "keywords": [
          "shartli ekstremum",
          "Lagranj ko'paytuvchisi",
          "gradient",
          "optimallashtirish",
          "cheklov",
          "constrained extrema: lagrange multipliers"
        ],
        "theory": "Hayotda «eng yaxshisi»ni ko'pincha **cheklov** ichida qidiramiz: eng katta uy, lekin puli yetgan; eng tez yo'l, lekin yoqilg'i tugamasin. Matematikada bu: f eng katta bo'lsin, faqat g = 0 iz ustida.\n\nPoyezd iz bo'ylab ketayotganda yo'l qatlam chiziqlarini kesib o'tadi va balandlik o'zgaradi. Eng baland nuqtada u chiziqni kesmaydi, faqat unga **urinadi**. Urinish degani ikkala chiziqning tiklari — ∇f va ∇g — bitta chiziqda yotadi: ∇f = λ·∇g.\n\nλ — Lagranj ko'paytuvchisi. U cheklovni ozgina bo'shatsak, natija qancha yaxshilanishini aytadi. Iqtisodchilar uni «soya narxi» deb ataydi.\n\n### Hayotiy misol\nKonserva bankasining shakli shunday topiladi: hajmi belgilangan, tunukasi eng kam. Elektr tizimi stansiyalar orasida yukni ham shu usulda taqsimlaydi: talab qondirilsin, yoqilg'i eng kam ketsin. Raketa uchish yo'li ham xuddi shunday hisoblanadi.",
        "formulas": [
          {
            "latex": "\\nabla f = \\lambda \\nabla g",
            "label": "Lagranj sharti"
          },
          {
            "latex": "g(x; y) = x^2 + y^2 - R^2 = 0",
            "label": "Cheklov: aylana iz"
          },
          {
            "latex": "f_{\\max} = 2{,}4 + 0{,}15 R^2",
            "label": "Shu misoldagi eng katta qiymat"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "\\nabla f = \\lambda \\nabla g",
          "paramA": {
            "key": "f",
            "label": "Poyezdning izdagi o'rni φ",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 1,
            "value": 15
          },
          "paramB": {
            "key": "r",
            "label": "Iz radiusi R",
            "unit": "",
            "min": 1,
            "max": 2.8,
            "step": 0.1,
            "value": 2.4
          }
        }
      },
      {
        "code": "17.11",
        "slug": "ikki-karrali-integral",
        "order": 11,
        "titleUz": "Ikki karrali integral: Riman yig'indilari",
        "titleEn": "Double Integrals: Riemann Sums",
        "difficulty": "QIYIN",
        "summary": "Gumbaz ostini ustunlar bilan to'ldiring. Ustunlar ingichkalashgan sari yig'indi aniq hajmga yaqinlashadi.",
        "keywords": [
          "ikki karrali integral",
          "Riman yig'indisi",
          "hajm",
          "limit",
          "bo'linish",
          "double integrals: riemann sums"
        ],
        "theory": "Egri tom ostidagi hajmni qanday topamiz? Asosni kichik kvadratlarga bo'lamiz va har biriga **ustun** qo'yamiz. Ustun hajmini hisoblash oson: asos yuzi ko'paytirilgan balandlik. Hammasini qo'shsak, taxminiy hajm chiqadi — bu Riman yig'indisi.\n\nUstun balandligini har xil olish mumkin. Kvadratdagi eng past nuqta olinsa, yig'indi doim kam chiqadi, eng baland nuqta olinsa, doim ko'p. Haqiqiy hajm shu ikkisi **orasida**. O'rtadagi nuqta esa xatolarni o'zaro yo'qotib, eng yaxshi natijani beradi.\n\nKvadratlar maydalashgan sari pastki va yuqori yig'indi bir-biriga yaqinlashadi. Ular uchrashadigan son — ikki karrali **integral**.\n\n### Hayotiy misol\nSuv omboridagi suv shunday o'lchanadi: qayiq to'rning har bir katagida chuqurlikni o'lchaydi va ustunlar qo'shiladi. Karyerdan qazilgan tuproq, shaharga yoqqan yomg'ir va tomografdagi organ hajmi ham xuddi shu yo'l bilan topiladi.",
        "formulas": [
          {
            "latex": "\\iint f \\, dA = \\lim_{n \\to \\infty} \\sum_{i} \\sum_{j} f(x_i; y_j) \\Delta A",
            "label": "Integral — yig'indilar limiti"
          },
          {
            "latex": "\\Delta A = \\frac{16}{n^2}",
            "label": "Bitta ustun asosining yuzi"
          },
          {
            "latex": "\\iint (4 - \\frac{x^2 + y^2}{2}) \\, dA = \\frac{128}{3}",
            "label": "Aniq qiymat"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#7C3AED",
          "formula": "\\iint f \\, dA = \\lim_{n \\to \\infty} \\sum_{i} \\sum_{j} f(x_i; y_j) \\Delta A",
          "paramA": {
            "key": "n",
            "label": "Bo'linishlar soni n",
            "unit": "",
            "min": 2,
            "max": 20,
            "step": 1,
            "value": 4
          },
          "paramB": {
            "key": "m",
            "label": "Usul (1 — pastki, 2 — o'rta, 3 — yuqori)",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "17.12",
        "slug": "uch-karrali-integral",
        "order": 12,
        "titleUz": "Uch karrali integral: silindrik va sferik koordinatalar",
        "titleEn": "Triple Integrals in Cylindrical and Spherical Coordinates",
        "difficulty": "QIYIN",
        "summary": "Pishloq yoki tarvuzdan bo'lak kesing. Uch burchak va radius bo'lakning hajmi va massasini beradi.",
        "keywords": [
          "uch karrali integral",
          "silindrik koordinatalar",
          "sferik koordinatalar",
          "Yakobian",
          "massa",
          "triple integrals in cylindrical and spherical coordinates"
        ],
        "theory": "Dumaloq jismni kubchalarga bo'lish noqulay: chetlarida kubchalar chiqib qoladi. Yaxshisi jismning o'ziga mos koordinata olish: pishloq uchun **silindrik**, tarvuz uchun **sferik**. Shunda chegaralar oddiy sonlarga aylanadi.\n\nAmmo kichik bo'lakning hajmi endi dr·dφ·dz emas. Markazdan uzoqroqdagi bo'lak kengroq, shuning uchun r ko'paytuvchi qo'shiladi, sharda esa r²·sin θ. Bu ko'paytuvchi **Yakobian** deyiladi. Sariq bo'lakcha shuni ko'rsatadi.\n\nMassani topish uchun har bo'lak hajmini zichligiga ko'paytirib qo'shamiz. Bu yerda chetga qarab zichlik ortadi, shuning uchun massaning ko'pi po'stlog'iga yaqin joyda.\n\n### Hayotiy misol\nYer ham shunday: yadro zich, qobiq yengil, uning massasi qatlamlar bo'yicha sferik integral bilan hisoblanadi. Yoqilg'i sisternasidagi benzin, dorining tarqalishi va sayyora atmosferasi ham shu usulda hisoblanadi.",
        "formulas": [
          {
            "latex": "V = \\iiint r \\, dr \\, d\\varphi \\, dz = \\frac{r^2 \\varphi h}{2}",
            "label": "Silindr bo'lagi"
          },
          {
            "latex": "V = \\iiint r^2 \\sin\\theta \\, dr \\, d\\varphi \\, d\\theta = \\frac{r^3 \\varphi (1 - \\cos\\theta)}{3}",
            "label": "Shar bo'lagi"
          },
          {
            "latex": "m = \\iiint \\rho \\, dV",
            "label": "Massa"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "V = \\iiint r \\, dr \\, d\\varphi \\, dz = \\frac{r^2 \\varphi h}{2}",
          "paramA": {
            "key": "r",
            "label": "Radius r",
            "unit": "dm",
            "min": 0.5,
            "max": 2,
            "step": 0.1,
            "value": 1.7
          },
          "paramB": {
            "key": "f",
            "label": "Burchak φ",
            "unit": "°",
            "min": 30,
            "max": 360,
            "step": 5,
            "value": 270
          }
        }
      },
      {
        "code": "17.13",
        "slug": "sirt-integrali-oqim",
        "order": 13,
        "titleUz": "Sirt integrali va oqim",
        "titleEn": "Surface Integrals and Flux",
        "difficulty": "QIYIN",
        "summary": "Baliqchi to'rini daryoga soling. To'r chuqur bo'lsa ham, undan o'tadigan suv o'sha-o'sha — faqat og'iz halqasi muhim.",
        "keywords": [
          "sirt integrali",
          "oqim",
          "normal vektor",
          "skalyar ko'paytma",
          "suv sarfi",
          "surface integrals and flux"
        ],
        "theory": "Sirt integrali sirtdan sekundiga qancha narsa o'tganini hisoblaydi: suv, havo, yorug'lik yoki maydon chiziqlari. Sirtni mayda bo'laklarga bo'lamiz va har birida tezlikning faqat **sirtga tik** qismini olamiz, chunki sirt bo'ylab sirg'anib o'tgan suv ichkariga kirmaydi.\n\nTekis halqada hammasi bitta formulaga sig'adi: Φ = v·S·cos α. Halqa oqimga qarama-qarshi tursa, oqim eng katta. Yon tomoni bilan tursa — nol. Teskari aylantirsak, ishorasi manfiy bo'ladi.\n\nEndi qizig'i: to'rni qancha chuqur qilmang, matosi ko'payadi, oqim esa **o'zgarmaydi**. Halqadan kirgan suv matoning qayeridandir baribir chiqadi.\n\n### Hayotiy misol\nShuning uchun parrak va shamol turbinasining quvvati faqat u supurgan doira yuziga bog'liq. O'pkada havo oqimi, uyda isitish sarfi, quyosh panelining burchagi va daryodagi suv sarfi ham oqim integrali bilan hisoblanadi.",
        "formulas": [
          {
            "latex": "\\Phi = \\iint \\vec{v} \\cdot \\vec{n} \\, dS",
            "label": "Sirtdan o'tuvchi oqim"
          },
          {
            "latex": "\\Phi = v S \\cos\\alpha",
            "label": "Tekis halqa uchun"
          },
          {
            "latex": "S = \\pi (R^2 + h^2)",
            "label": "To'r matosining yuzi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#7C3AED",
          "formula": "\\Phi = \\iint \\vec{v} \\cdot \\vec{n} \\, dS",
          "paramA": {
            "key": "f",
            "label": "Halqa burchagi α",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 5,
            "value": 30
          },
          "paramB": {
            "key": "h",
            "label": "To'r chuqurligi h",
            "unit": "m",
            "min": 0,
            "max": 1.2,
            "step": 0.1,
            "value": 0.5
          }
        }
      },
      {
        "code": "17.14",
        "slug": "vektor-maydon-oqim-chiziqlari",
        "order": 14,
        "titleUz": "Vektor maydonlar va oqim chiziqlari",
        "titleEn": "Vector Fields and Streamlines",
        "difficulty": "QIYIN",
        "summary": "Suvga barg tashlang: u strelkalar ko'rsatgan yo'ldan suzadi. Girdob, manba, egar va ustun yonidan oqishni solishtiring.",
        "keywords": [
          "vektor maydon",
          "oqim chizig'i",
          "girdob",
          "manba",
          "egar",
          "silindrni aylanib oqish",
          "vector fields and streamlines"
        ],
        "theory": "Vektor maydon har bir nuqtaga strelka qo'yadi: u yerda shamol yoki suv qayerga va qanchalik tez harakatlanadi. Ob-havo xaritasidagi shamol strelkalari aynan shu.\n\nBarg shu strelkalarga ergashib suzsa, orqasida **oqim chizig'i** qoladi. Har nuqtada strelka chiziqqa urinadi. Oqim chiziqlari hech qachon kesishmaydi: bitta nuqtada suv ikki tomonga oqa olmaydi.\n\nSahnadagi to'rt maydon — deyarli hamma oqimlarning alifbosi. **Girdob**da chiziqlar yopiq aylana, **manba**da markazdan chiqqan nurlar, **egar**da biri keladi, ikkinchisi ketadi. To'rtinchisi ustunni aylanib o'tadi: ustun yon tomonida chiziqlar zichlashadi va tezlik **ikki** barobar ortadi.\n\n### Hayotiy misol\nSamolyot qanoti ham shunday ishlaydi: ustida oqim tez, bosim past. Ko'prik ustunlari yonida suv tezlashib, tubini o'yadi, shuning uchun muhandislar tosh tashlab mustahkamlaydi. Neft dog'i qayerga suzishini ham oqim chiziqlari bilan oldindan aytishadi.",
        "formulas": [
          {
            "latex": "\\vec{F}(x; y) = (P(x; y); Q(x; y))",
            "label": "Har nuqtada bitta vektor"
          },
          {
            "latex": "\\frac{d\\vec{r}}{dt} = \\vec{F}(\\vec{r})",
            "label": "Oqim chizig'i tenglamasi"
          },
          {
            "latex": "v_{\\max} = 2 v_0",
            "label": "Silindr yonidagi eng katta tezlik"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#7C3AED",
          "formula": "\\vec{F}(x; y) = (P(x; y); Q(x; y))",
          "paramA": {
            "key": "x",
            "label": "Bargning boshlang'ich x",
            "unit": "",
            "min": -2.5,
            "max": 2.5,
            "step": 0.05,
            "value": 1.2
          },
          "paramB": {
            "key": "y",
            "label": "Bargning boshlang'ich y",
            "unit": "",
            "min": -2.5,
            "max": 2.5,
            "step": 0.05,
            "value": 0
          }
        }
      },
      {
        "code": "17.15",
        "slug": "divergensiya",
        "order": 15,
        "titleUz": "Divergensiya: manba va yutilish",
        "titleEn": "Divergence: Sources and Sinks",
        "difficulty": "QIYIN",
        "summary": "Oqimga jele kubini qo'ying. U shishadimi, qisiladimi yoki faqat shaklini o'zgartiradimi — divergensiya aytadi.",
        "keywords": [
          "divergensiya",
          "manba",
          "yutilish",
          "oqim",
          "siqilmaydigan suyuqlik",
          "divergence: sources and sinks"
        ],
        "theory": "Oqim ichida xayolan kichik kub ajrating. Unga kirayotgan modda bilan chiqayotgan modda tengmi? **Divergensiya** shu farqni hajm birligiga hisoblab beradi. Musbat bo'lsa, kub ichida manba bor: chiqayotgan ko'proq. Manfiy bo'lsa, yutilish bor.\n\nSahnada maydon uch yo'nalishda mustaqil cho'zadi: a, b va c. Divergensiya ularning oddiy yig'indisi. Kub har o'q bo'ylab alohida cho'ziladi yoki qisiladi, hajmi esa faqat **yig'indi**ga bog'liq.\n\nEng qiziq hol — yig'indi nol. Kub x bo'yicha cho'zilib, y bo'yicha qisiladi, hajmi esa o'zgarmaydi. Suv ayni shunday oqadi: uni siqib bo'lmaydi, shuning uchun suvda div v = 0. Jo'mrakdan tushayotgan suv tezlashgan sari shuning uchun ingichkalashadi.\n\n### Hayotiy misol\nShamol yer yuzida bir joyga yig'ilsa, divergensiya manfiy bo'ladi, havo yuqoriga ko'tarilib bulut va yomg'ir beradi. Elektr zaryadlari esa maydonning manbalari: div E = ρ/ε₀.",
        "formulas": [
          {
            "latex": "\\text{div} \\vec{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}",
            "label": "Divergensiya"
          },
          {
            "latex": "\\text{div} \\vec{F} = \\lim_{V \\to 0} \\frac{1}{V} \\oint \\vec{F} \\cdot d\\vec{S}",
            "label": "Hajm birligidan chiqayotgan oqim"
          },
          {
            "latex": "V(t) = V_0 e^{t \\, \\text{div} F}",
            "label": "Kub hajmining o'zgarishi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#7C3AED",
          "formula": "\\text{div} \\vec{F} = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}",
          "paramA": {
            "key": "a",
            "label": "x bo'yicha cho'zilish a",
            "unit": "1/s",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.5
          },
          "paramB": {
            "key": "b",
            "label": "y bo'yicha cho'zilish b",
            "unit": "1/s",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.3
          }
        }
      },
      {
        "code": "17.16",
        "slug": "rotor",
        "order": 16,
        "titleUz": "Rotor: uyurma va aylanish",
        "titleEn": "Curl: Vortex and Rotation",
        "difficulty": "QIYIN",
        "summary": "Oqimga kichik parrakli g'ildirak tushiring. U aylansa, maydonning rotori bor.",
        "keywords": [
          "rotor",
          "uyurma",
          "burchak tezlik",
          "siljish oqimi",
          "parrakli g'ildirak",
          "curl: vortex and rotation"
        ],
        "theory": "Rotor maydonning bir nuqtada qanchalik **aylantirishini** o'lchaydi. Uni his qilishning eng oson yo'li — suvga kichik parrakli g'ildirak tushirish. G'ildirak aylansa, rotor bor; tezligi rotorning yarmiga teng.\n\nRotor vektor: uning yo'nalishi — eng tez aylanadigan o'q. G'ildirak o'qini shu yo'nalishga tik qilsangiz, u to'xtab qoladi, garchi suv oqishda davom etsa ham.\n\nKutilmagan narsa: oqim **to'g'ri chiziqli** bo'lsa ham rotor bo'lishi mumkin. a = 0 qilib ko'ring. Suv faqat oldinga-orqaga oqadi, lekin o'ng tomonda tezroq, shuning uchun g'ildirak baribir aylanadi. Aksincha, a = −b da suv qiyshayib oqadi, ammo rotor nol.\n\n### Hayotiy misol\nDaryo qirg'og'ida sekin, o'rtasida tez oqadi — shuning uchun cho'p aylanib suzadi. Quyun va siklonni meteorologlar shamol rotoridan taniydi. Magnit maydon esa tok atrofida aylanadi: Maksvell tenglamasida rot B = μ₀j.",
        "formulas": [
          {
            "latex": "\\text{rot} \\vec{F} = \\nabla \\times \\vec{F}",
            "label": "Rotor"
          },
          {
            "latex": "(\\text{rot} \\vec{F})_z = \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = a + b",
            "label": "z o'qi bo'yicha qismi"
          },
          {
            "latex": "\\omega = \\frac{1}{2} \\text{rot} \\vec{F} \\cdot \\vec{n}",
            "label": "G'ildirak burchak tezligi"
          }
        ],
        "sim": {
          "demoType": "fluid",
          "accent": "#7C3AED",
          "formula": "\\text{rot} \\vec{F} = \\nabla \\times \\vec{F}",
          "paramA": {
            "key": "a",
            "label": "Tepadagi oqim tezligi a",
            "unit": "1/s",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.5
          },
          "paramB": {
            "key": "b",
            "label": "O'ngdagi oqim tezligi b",
            "unit": "1/s",
            "min": -1.5,
            "max": 1.5,
            "step": 0.1,
            "value": 0.8
          }
        }
      },
      {
        "code": "17.17",
        "slug": "grin-stoks-gauss",
        "order": 17,
        "titleUz": "Grin, Stoks va Ostrogradskiy–Gauss teoremalari",
        "titleEn": "The Theorems of Green, Stokes and Gauss",
        "difficulty": "QIYIN",
        "summary": "Qizil sharcha chegarani aylanib yig'indi to'playdi. Oxirida u ichkaridagi integralga aniq teng chiqadi.",
        "keywords": [
          "Grin teoremasi",
          "Stoks teoremasi",
          "Gauss teoremasi",
          "sirkulyatsiya",
          "oqim",
          "chegara",
          "the theorems of green, stokes and gauss"
        ],
        "theory": "Uchala teorema bitta g'oyani aytadi: **ichkarida nima bo'layotganini chegaradan bilib olish mumkin**. Xuddi do'kondagi mollar o'zgarishini faqat eshikda sanab topgandek.\n\nGrin: tekis soha ichidagi mayda uyurmalarni qo'shing. Qo'shni uyurmalar umumiy chegarada bir-biriga qarshi yuradi va yo'qoladi. Faqat **tashqi chekka** qoladi — bu chegara bo'ylab sirkulyatsiya.\n\nStoks: soha gumbaz bo'lib bukilsa ham natija o'sha. Gumbazni baland yoki past qiling: chegarasi bir xil bo'lsa, integral ham bir xil. Gauss: jism ichidagi manbalar yig'indisi uning sirtidan chiqayotgan oqimga teng.\n\n### Hayotiy misol\nQog'oz xaritadagi ko'l yuzini planimetr degan asbob faqat qirg'og'ini aylanib chiqib o'lchaydi — bu Grin teoremasi. Elektr zaryadini unga tegmasdan, atrofidagi maydondan topish — Gauss teoremasi. Generatordagi kuchlanish esa Stoks teoremasi orqali chiqadi.",
        "formulas": [
          {
            "latex": "\\oint (P dx + Q dy) = \\iint (\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}) dA",
            "label": "Grin teoremasi"
          },
          {
            "latex": "\\oint \\vec{F} \\cdot d\\vec{l} = \\iint \\text{rot} \\vec{F} \\cdot d\\vec{S}",
            "label": "Stoks teoremasi"
          },
          {
            "latex": "\\oint \\vec{F} \\cdot d\\vec{S} = \\iiint \\text{div} \\vec{F} \\, dV",
            "label": "Ostrogradskiy–Gauss teoremasi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#7C3AED",
          "formula": "\\oint (P dx + Q dy) = \\iint (\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}) dA",
          "paramA": {
            "key": "n",
            "label": "Teorema (1 — Grin, 2 — Stoks, 3 — Gauss)",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "r",
            "label": "Chegara radiusi r",
            "unit": "",
            "min": 0.5,
            "max": 1.6,
            "step": 0.1,
            "value": 1.2
          }
        }
      },
      {
        "code": "17.18",
        "slug": "teylor-qatori",
        "order": 18,
        "titleUz": "Teylor qatori: sirtga yaqinlashish",
        "titleEn": "Taylor Series: Approximating a Surface",
        "difficulty": "QIYIN",
        "summary": "Shaffof sirtga oddiy ko'phad bilan yaqinlashing. Har yangi had yashil «to'g'ri» doirani kengaytiradi.",
        "keywords": [
          "Teylor qatori",
          "ko'phad",
          "hosila",
          "yaqinlashish",
          "xatolik",
          "taylor series: approximating a surface"
        ],
        "theory": "Kalkulyator sin yoki eksponentani qanday hisoblaydi? U faqat qo'shish va ko'paytirishni biladi. Teylor qatori murakkab funksiyani oddiy **darajalar yig'indisiga** aylantiradi.\n\nG'oya sodda: ko'phadni shunday tuzamizki, markazda uning qiymati, nishabi, egriligi va keyingi hamma hosilalari funksiyaniki bilan bir xil bo'lsin. Bitta had — tekis pol. Ikkita had — kosa. Har yangi had shaklni aniqlashtiradi.\n\nMarkaz yaqinida ko'phad deyarli aniq, uzoqlashgan sari esa birdan yuqoriga yoki pastga «uchib ketadi». Yashil doira xato 0,1 dan kichik joyni ko'rsatadi: hadlar ko'paysa, doira **kengayadi**. Bu ikki funksiyada u cheksiz o'sadi, 1/(1 + x²) da esa 1 da to'xtab qoladi.\n\n### Hayotiy misol\nKalkulyator, telefon va o'yin mashinasi funksiyalarni ayni shunday qisqa ko'phadlar bilan hisoblaydi. Fizikada kichik burchak uchun sin x ≈ x deb olish — Teylor qatorining birinchi hadi xolos: mayatnik formulasi shundan chiqqan.",
        "formulas": [
          {
            "latex": "f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(0)}{k!} x^k",
            "label": "Teylor qatori"
          },
          {
            "latex": "e^{-r^2/2} = 1 - \\frac{r^2}{2} + \\frac{r^4}{8} - \\ldots",
            "label": "Qo'ng'iroq sirti uchun"
          },
          {
            "latex": "\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\ldots",
            "label": "Kosinus uchun"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#7C3AED",
          "formula": "f(x) = \\sum_{k=0}^{\\infty} \\frac{f^{(k)}(0)}{k!} x^k",
          "paramA": {
            "key": "n",
            "label": "Hadlar soni n",
            "unit": "",
            "min": 1,
            "max": 12,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "x",
            "label": "Tekshiriladigan nuqta x",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "17.19",
        "slug": "furye-spektr",
        "order": 19,
        "titleUz": "Furye qatori va spektr",
        "titleEn": "Fourier Series and the Spectrum",
        "difficulty": "QIYIN",
        "summary": "Toza sinuslarni qo'shib, to'rtburchak yoki arra shaklidagi tovushni yasang. Har qo'shilgan garmonikani eshitasiz.",
        "keywords": [
          "Furye qatori",
          "garmonika",
          "spektr",
          "tembr",
          "sinus",
          "Gibbs hodisasi",
          "fourier series and the spectrum"
        ],
        "theory": "Har qanday takrorlanuvchi to'lqinni **toza sinuslar** yig'indisi qilib yozish mumkin. Eng sekin sinus — asosiy ton, qolganlari undan 2, 3, 4… marta tez: bular garmonikalar.\n\nOrqadagi rangli iplar — alohida garmonikalar, oldidagi oq chiziq — ularning yig'indisi, yashil chiziq — maqsad. O'ngdagi ustunlar **spektr**: har garmonikaning amplitudasi. Tovushni spektr orqali bir qarashda tanish mumkin.\n\nUchburchak to'lqin bir nechta garmonikadayoq deyarli tayyor. To'rtburchakda esa keskin burchak bor, shuning uchun juda ko'p garmonika kerak. Burchak yonidagi kichik «shox» garmonika qo'shilsa ham yo'qolmaydi, faqat torayadi: taxminan 9% — bu Gibbs hodisasi.\n\n### Hayotiy misol\nSkripka va nay bir xil notada boshqacha eshitiladi, chunki garmonikalari boshqacha. MP3 va JPEG quloq va ko'z sezmaydigan garmonikalarni tashlab yuborib, hajmni o'n marta kamaytiradi. Yurak kardiogrammasi, zilzila va yulduz nuri ham spektri orqali o'rganiladi.",
        "formulas": [
          {
            "latex": "f(t) = \\sum_{k=1}^{\\infty} a_k \\sin(k \\omega t)",
            "label": "Furye qatori"
          },
          {
            "latex": "a_k = \\frac{4}{\\pi k},\\; k = 1, 3, 5, \\ldots",
            "label": "To'rtburchak to'lqin amplitudalari"
          },
          {
            "latex": "a_k = \\frac{2}{\\pi} \\int_{0}^{\\pi} f(t) \\sin(k t) \\, dt",
            "label": "Amplitudani topish"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#7C3AED",
          "formula": "f(t) = \\sum_{k=1}^{\\infty} a_k \\sin(k \\omega t)",
          "paramA": {
            "key": "n",
            "label": "Garmonikalar soni n",
            "unit": "",
            "min": 1,
            "max": 25,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "m",
            "label": "To'lqin shakli",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "17.20",
        "slug": "riman-sferasi",
        "order": 20,
        "titleUz": "Riman sferasi: cheksizlik ham nuqta",
        "titleEn": "The Riemann Sphere: Infinity Is a Point",
        "difficulty": "QIYIN",
        "summary": "Qutbdagi chiroq har bir kompleks sonni shisha sharga tushiradi. Son qancha katta bo'lsa, shuncha shimolga yaqin.",
        "keywords": [
          "Riman sferasi",
          "kompleks son",
          "stereografik proyeksiya",
          "cheksizlik",
          "inversiya",
          "the riemann sphere: infinity is a point"
        ],
        "theory": "Kompleks sonlar cheksiz tekislikni egallaydi. Uni qo'lga sig'adigan sharga joylab bo'ladimi? Riman yo'lini topdi: shimoliy qutbga **chiroq** qo'yamiz. Chiroqdan tekislikdagi z songa ketgan nur sharni bitta nuqtada teshib o'tadi — bu nuqta sonning shardagi o'rni.\n\n|z| = 1 bo'lgan sonlar ekvatorga tushadi, kichiklari janubiy yarim sharga, kattalari shimoliyga. Son o'sgan sari nuqta qutbga yaqinlashadi, lekin yetib bormaydi. Shuning uchun qutbning o'ziga **cheksizlik** nomi berildi: u ham endi oddiy nuqta.\n\nShunda 1/z amali juda sodda ko'rinadi: shar haqiqiy o'q atrofida **180° ga** aylanadi. Nol va cheksizlik o'rin almashadi. Binafsha nuqtani kuzating.\n\n### Hayotiy misol\nKvant kompyuterdagi kubit holati aynan shunday shar nuqtasi bilan beriladi (Blox sferasi). Radio muhandisi antennani moslashda ishlatadigan Smit diagrammasi ham shu g'oyaga tayanadi. Dunyo xaritasining qutbiy ko'rinishi ham shunday chiziladi.",
        "formulas": [
          {
            "latex": "X = \\frac{2x}{1 + |z|^2},\\; Y = \\frac{2y}{1 + |z|^2}",
            "label": "Sferadagi gorizontal koordinatalar"
          },
          {
            "latex": "Z = \\frac{|z|^2 - 1}{|z|^2 + 1}",
            "label": "Sferadagi balandlik"
          },
          {
            "latex": "\\frac{1}{0} = \\infty,\\; \\frac{1}{\\infty} = 0",
            "label": "Sferada bu amallar ma'noga ega"
          }
        ],
        "sim": {
          "demoType": "ray",
          "accent": "#7C3AED",
          "formula": "X = \\frac{2x}{1 + |z|^2},\\; Y = \\frac{2y}{1 + |z|^2}",
          "paramA": {
            "key": "x",
            "label": "Haqiqiy qism x",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.1,
            "value": 1.5
          },
          "paramB": {
            "key": "y",
            "label": "Mavhum qism y",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.1,
            "value": 1
          }
        }
      },
      {
        "code": "17.21",
        "slug": "konform-akslantirish",
        "order": 21,
        "titleUz": "Konform akslantirishlar",
        "titleEn": "Conformal Maps",
        "difficulty": "QIYIN",
        "summary": "Rezina to'rni kompleks funksiya bilan cho'zing. To'r bukiladi, lekin chiziqlar hamma joyda 90° da kesishadi.",
        "keywords": [
          "konform akslantirish",
          "kompleks hosila",
          "Jukovskiy funksiyasi",
          "qanot profili",
          "burchak",
          "conformal maps"
        ],
        "theory": "Kompleks funksiya tekislikning har bir nuqtasini boshqa joyga ko'chiradi. Butun to'r cho'ziladi va egiladi, ammo bitta ajoyib xossa saqlanadi: kichik joydagi **shakl buzilmaydi**. Kichik kvadrat kichik kvadratligicha qoladi, faqat kattalashadi va buriladi.\n\nKattalashtirish va burilishni hosila f′(z) beradi: uning moduli necha marta kattalashganini, argumenti necha gradusga burilganini aytadi. Hosila nol bo'lgan nuqtada bu qoida buziladi: z² da nol atrofidagi burchaklar ikki barobar ortadi.\n\nTo'rtinchi funksiya oddiy aylanadan **qanot profilini** yasaydi. N. Jukovskiy XX asr boshida shu yo'l bilan aylana atrofidagi ma'lum oqimdan qanot atrofidagi oqimni topgan va uning ko'tarish kuchini hisoblagan.\n\n### Hayotiy misol\nMerkator dunyo xaritasi ham konform: Grenlandiya juda katta ko'rinadi, lekin burchaklar to'g'ri, shuning uchun dengizchilar kompas bilan shu xaritadan foydalangan. Miya yuzasini tekis ekranga yoyishda ham konform akslantirish ishlatiladi.",
        "formulas": [
          {
            "latex": "f'(z) = |f'(z)| (\\cos\\alpha + i \\sin\\alpha)",
            "label": "Hosila: kattalashtirish va burish"
          },
          {
            "latex": "w = z + \\frac{1}{z}",
            "label": "Jukovskiy funksiyasi"
          },
          {
            "latex": "f'(z) \\ne 0 \\Rightarrow \\alpha' = \\alpha",
            "label": "Burchaklar saqlanadi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#7C3AED",
          "formula": "f'(z) = |f'(z)| (\\cos\\alpha + i \\sin\\alpha)",
          "paramA": {
            "key": "n",
            "label": "Funksiya raqami",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "s",
            "label": "Akslantirish bosqichi s",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0.5
          }
        }
      },
      {
        "code": "17.22",
        "slug": "mandelbulb",
        "order": 22,
        "titleUz": "Mandelbulb va Jyulia to'plami",
        "titleEn": "The Mandelbulb and Julia Sets",
        "difficulty": "QIYIN",
        "summary": "Bitta qisqa formula takrorlanib cheksiz mayda bezakli jism yasaydi. Darajani va takrorlashlar sonini o'zgartiring.",
        "keywords": [
          "Mandelbrot to'plami",
          "Mandelbulb",
          "Jyulia to'plami",
          "fraktal",
          "takrorlash",
          "the mandelbulb and julia sets"
        ],
        "theory": "Qoida juda qisqa: sonni kvadratga oshir va c ni qo'sh, keyin yana, yana. Ba'zi c larda natija cheksizga qochadi, ba'zilarida doim chegarada qoladi. Qoladiganlari **Mandelbrot to'plamini** hosil qiladi — tekislikdagi eng mashhur fraktal.\n\nFazoda kompleks sonlar kabi qulay sonlar yo'q. 2009-yilda ixlosmandlar daraja o'rniga sferik koordinatalarni ishlatishdi: masofani n-darajaga oshirib, ikki burchakni n ga ko'paytirishdi. Shunda **Mandelbulb** paydo bo'ldi, eng mashhuri 8-darajali.\n\nBirinchi takrorlashda oddiy shar ko'rinadi. Har yangi takrorlash sirtga mayda bo'rtmalar qo'shadi, hajm esa kamayadi. Jyulia to'plamida c hamma nuqta uchun bir xil.\n\n### Hayotiy misol\nKinodagi g'aroyib sayyoralar va o'yinlardagi tog'lar fraktal formulalar bilan chiziladi. Tabiat ham takrorlashni yaxshi ko'radi: gulkaram, qirg'oq chizig'i, o'pka va qon tomirlari. Telefon antennasi fraktal shaklda buklansa, kichik joyda bir nechta to'lqinni tutadi.",
        "formulas": [
          {
            "latex": "z_{k+1} = z_k^2 + c",
            "label": "Tekislikdagi Mandelbrot qoidasi"
          },
          {
            "latex": "(r; \\theta; \\varphi)^n = (r^n; n\\theta; n\\varphi)",
            "label": "Fazodagi daraja"
          },
          {
            "latex": "|q_k| \\le 2",
            "label": "Nuqta to'plamda qoladi"
          }
        ],
        "sim": {
          "demoType": "field",
          "accent": "#7C3AED",
          "formula": "z_{k+1} = z_k^2 + c",
          "paramA": {
            "key": "n",
            "label": "Daraja n",
            "unit": "",
            "min": 2,
            "max": 9,
            "step": 1,
            "value": 5
          },
          "paramB": {
            "key": "m",
            "label": "Takrorlashlar soni",
            "unit": "",
            "min": 1,
            "max": 8,
            "step": 1,
            "value": 4
          }
        }
      },
      {
        "code": "17.23",
        "slug": "differensial-tenglama",
        "order": 23,
        "titleUz": "Yo'nalishlar maydoni va differensial tenglamalar",
        "titleEn": "Direction Fields and Differential Equations",
        "difficulty": "QIYIN",
        "summary": "Ko'ldagi baliq qancha bo'ladi? Har nuqtadagi kichik strelka kelajakka yo'l ko'rsatadi. Ortiqcha ovlasangiz, ko'l bo'shab qoladi.",
        "keywords": [
          "differensial tenglama",
          "yo'nalishlar maydoni",
          "logistik o'sish",
          "muvozanat",
          "Koshi masalasi",
          "direction fields and differential equations"
        ],
        "theory": "Oddiy tenglama noma'lum sonni so'raydi, differensial tenglama esa noma'lum **funksiyani**. U funksiyaning o'zini emas, har bir holatda qanday tezlik bilan o'zgarishini aytadi.\n\nShu tezlikni har nuqtaga kichik strelka qilib qo'ysak, yo'nalishlar maydoni chiqadi. Yechim topish — strelkalarga ergashib yurish. Qaysi nuqtadan boshlashingizga qarab boshqa yo'l chiqadi, hammasi birga rangli sirtni hosil qiladi.\n\nHovuzda baliq oz bo'lsa, u tez ko'payadi; 4 tonnaga yaqinlashganda ozuqa yetishmay to'xtaydi. Yashil chiziq — **turg'un muvozanat**: hamma yo'llar unga intiladi. Ovlash kuchaysa, u pastga tushadi va bir kuni butunlay yo'qoladi — ko'l bo'shaydi.\n\n### Hayotiy misol\nShimoliy Atlantikada treska aynan shunday yo'qolgan: 1992-yilda ov to'xtatilgan. Epidemiya tarqalishi, dorining qondan chiqishi, choyning sovishi va raketa uchishi ham differensial tenglama bilan yoziladi.",
        "formulas": [
          {
            "latex": "\\frac{dy}{dt} = r y (1 - \\frac{y}{K}) - h",
            "label": "Logistik tenglama, ovlash bilan"
          },
          {
            "latex": "y(0) = y_0",
            "label": "Boshlang'ich shart"
          },
          {
            "latex": "h_{\\max} = \\frac{r K}{4}",
            "label": "Eng katta xavfsiz ovlash"
          }
        ],
        "sim": {
          "demoType": "motion",
          "accent": "#7C3AED",
          "formula": "\\frac{dy}{dt} = r y (1 - \\frac{y}{K}) - h",
          "paramA": {
            "key": "y",
            "label": "Boshlang'ich baliq miqdori",
            "unit": "t",
            "min": 0.1,
            "max": 5,
            "step": 0.1,
            "value": 0.5
          },
          "paramB": {
            "key": "r",
            "label": "Ko'payish tezligi r",
            "unit": "1/yil",
            "min": 0.2,
            "max": 2,
            "step": 0.05,
            "value": 0.8
          }
        }
      },
      {
        "code": "17.24",
        "slug": "lotka-volterra",
        "order": 24,
        "titleUz": "Lotka–Volterra: yirtqich va o'lja",
        "titleEn": "Lotka–Volterra: Predator and Prey",
        "difficulty": "QIYIN",
        "summary": "Quyon ko'paysa, tulki ko'payadi; tulki ko'paysa, quyon kamayadi. Vaqt o'qi bo'ylab cho'zilgan prujina shuni ko'rsatadi.",
        "keywords": [
          "Lotka–Volterra",
          "yirtqich",
          "o'lja",
          "fazo portreti",
          "davriy yechim",
          "ekologiya",
          "lotka–volterra: predator and prey"
        ],
        "theory": "O'tloqda quyon va tulki yashaydi. Quyon o'zi ko'payadi, tulkiga duch kelganda kamayadi. Tulki quyonsiz ochdan o'ladi, quyon ko'p bo'lsa ko'payadi. Shu ikki gap ikki differensial tenglamaga aylanadi.\n\nYechim **davriy**: avval quyon ko'payadi, keyin tulki, so'ng quyon kamayadi, oxirida tulki ham. Tulkilar soni quyonlardan doim kechikadi. Vaqtni uchinchi o'q qilsak, prujina chiqadi, pastga tushgan soyasi esa yopiq halqa — **fazo portreti**.\n\nYashil o'q ustida (x = 1, y = a) hech narsa o'zgarmaydi. Undan qancha uzoqdan boshlasangiz, tebranish shuncha kuchli. Ko'payish tezligi a ni oshirsangiz, qizig'i, quyonning o'rtachasi emas, tulkilarniki ortadi.\n\n### Hayotiy misol\nKanadada mo'yna savdosi daftarlari 90 yillik quyon va silovsin sonini saqlagan: ular taxminan har 10 yilda shunday tebrangan. Iqtisodda ish haqi va bandlik, kimyoda tebranma reaksiyalar ham shu tenglamalarga bo'ysunadi.",
        "formulas": [
          {
            "latex": "\\frac{dx}{dt} = a x - x y",
            "label": "Quyonlar"
          },
          {
            "latex": "\\frac{dy}{dt} = -y + x y",
            "label": "Tulkilar"
          },
          {
            "latex": "x - \\ln x + y - a \\ln y = \\text{const}",
            "label": "Saqlanuvchi kattalik"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "\\frac{dx}{dt} = a x - x y",
          "paramA": {
            "key": "x",
            "label": "Quyonlar x (yuzlab)",
            "unit": "",
            "min": 0.2,
            "max": 4,
            "step": 0.1,
            "value": 2.5
          },
          "paramB": {
            "key": "y",
            "label": "Tulkilar y (yuzlab)",
            "unit": "",
            "min": 0.2,
            "max": 4,
            "step": 0.1,
            "value": 1.2
          }
        }
      },
      {
        "code": "17.25",
        "slug": "lorens-attraktori",
        "order": 25,
        "titleUz": "Lorens attraktori va kapalak effekti",
        "titleEn": "The Lorenz Attractor and the Butterfly Effect",
        "difficulty": "QIYIN",
        "summary": "Ikki kapalak deyarli bir nuqtadan uchadi. Bir necha soniyadan keyin ular butunlay boshqa joyda bo'ladi.",
        "keywords": [
          "Lorens attraktori",
          "xaos",
          "kapalak effekti",
          "ob-havo",
          "sezgirlik",
          "the lorenz attractor and the butterfly effect"
        ],
        "theory": "1961-yilda meteorolog Edvard Lorens ob-havo modelini kompyuterda qayta hisobladi va vaqtni tejash uchun 0,506127 o'rniga 0,506 kiritdi. Bir necha «oy»dan keyin ob-havo butunlay boshqacha chiqdi. U **xaosni** topgan edi.\n\nUch oddiy tenglama havoning isib aylanishini tasvirlaydi. Yo'l hech qachon o'zini takrorlamaydi va hech qachon chegaradan chiqmaydi, u kapalak qanotiga o'xshash shaklga o'raladi. Bu shakl — **attraktor**.\n\nHar qadam aniq qoida bilan topiladi, tasodif yo'q. Lekin boshlang'ich farq har birlik vaqtda taxminan 2,5 baravar ortadi, shuning uchun uzoq kelajakni aytib bo'lmaydi. ρ kichik bo'lsa, xaos yo'qoladi: ikkala kapalak ham bitta nuqtaga qo'nadi.\n\n### Hayotiy misol\nShu sababli ob-havo prognozi ikki haftadan nariga ishonchli emas. Meteorologlar bir modelni ozgina boshqacha boshlab 50 marta ishga tushiradi va natijalar qanchalik tarqalganiga qarab «yomg'ir ehtimoli 70%» deydi.",
        "formulas": [
          {
            "latex": "\\frac{dx}{dt} = \\sigma (y - x)",
            "label": "Birinchi tenglama"
          },
          {
            "latex": "\\frac{dy}{dt} = x (\\rho - z) - y,\\; \\frac{dz}{dt} = x y - \\frac{8}{3} z",
            "label": "Ikkinchi va uchinchi tenglama"
          },
          {
            "latex": "\\delta(t) \\approx \\varepsilon e^{0{,}9 t}",
            "label": "Farqning o'sishi (ρ = 28)"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "\\frac{dx}{dt} = \\sigma (y - x)",
          "paramA": {
            "key": "r",
            "label": "Parametr ρ",
            "unit": "",
            "min": 0,
            "max": 40,
            "step": 0.5,
            "value": 28
          },
          "paramB": {
            "key": "e",
            "label": "Boshlang'ich farq ε",
            "unit": "",
            "min": 0.01,
            "max": 1,
            "step": 0.01,
            "value": 0.1
          }
        }
      },
      {
        "code": "17.26",
        "slug": "rossler-chua",
        "order": 26,
        "titleUz": "Rössler va Chua attraktorlari",
        "titleEn": "The Rössler and Chua Attractors",
        "difficulty": "QIYIN",
        "summary": "Parametrni oshiring: bitta halqa ikkiga, to'rtga bo'linadi va xaosga aylanadi. Ikkinchi tizim — haqiqiy elektr zanjir.",
        "keywords": [
          "Rössler attraktori",
          "Chua zanjiri",
          "davr ikkilanishi",
          "bifurkatsiya",
          "xaos",
          "the rössler and chua attractors"
        ],
        "theory": "Tartibdan xaosga qanday o'tiladi? Rössler tizimida buni qadamma-qadam ko'rish mumkin. c kichik bo'lsa, nuqta bitta **halqa** bo'ylab aylanadi. c ortsa, halqa ikkiga ajraladi: yo'l ikki aylanishdan keyin yopiladi. Keyin to'rt, sakkiz… va birdan xaos.\n\nBu davr ikkilanishi deyiladi. Mitchell Feygenbaum qiziq narsani topdi: ikkilanishlar orasidagi masofa har safar taxminan **4,669** marta qisqaradi. Bu son suv tomchisida ham, elektr zanjirda ham, hayvonlar sonida ham bir xil.\n\nXaotik yo'l cho'ziladi va buklanadi — xamir qorishga o'xshaydi. Yonma-yon turgan ikki nuqta tezda uzoqlashib ketadi.\n\n### Hayotiy misol\nLeon Chua 1983-yilda xaos faqat formulada emasligini isbotlash uchun bir nechta oddiy detaldan zanjir yig'di: uni har kim uyda yasashi mumkin. Bunday zanjirlar tasodifiy son olish va aloqani shifrlashda sinab ko'rilgan. Yurak ritmi buzilishi ham davr ikkilanishidan boshlanishi mumkin.",
        "formulas": [
          {
            "latex": "\\frac{dz}{dt} = 0{,}2 + z (x - c)",
            "label": "Rössler tizimidagi yagona ko'paytma"
          },
          {
            "latex": "\\frac{dx}{dt} = \\alpha (y - x - g(x))",
            "label": "Chua zanjiri"
          },
          {
            "latex": "\\frac{c_{n} - c_{n-1}}{c_{n+1} - c_{n}} \\to 4{,}669",
            "label": "Feygenbaum soni"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "\\frac{dz}{dt} = 0{,}2 + z (x - c)",
          "paramA": {
            "key": "n",
            "label": "Tizim (1 — Rössler, 2 — Chua)",
            "unit": "",
            "min": 1,
            "max": 2,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "c",
            "label": "Rössler parametri c",
            "unit": "",
            "min": 2,
            "max": 10,
            "step": 0.1,
            "value": 5.7
          }
        }
      },
      {
        "code": "17.27",
        "slug": "issiqlik-tenglamasi",
        "order": 27,
        "titleUz": "Issiqlik o'tkazuvchanlik tenglamasi",
        "titleEn": "The Heat Equation",
        "difficulty": "QIYIN",
        "summary": "Plastina o'rtasi qizdirildi. Dog' misda bir zumda tarqaladi, yog'ochda esa joyida qoladi. Termometrni suring.",
        "keywords": [
          "issiqlik tenglamasi",
          "diffuziya",
          "Laplas operatori",
          "temperatura",
          "issiqlik o'tkazuvchanlik",
          "the heat equation"
        ],
        "theory": "Issiqlik tenglamasi bitta oddiy qoidani aytadi: nuqta atrofidagi **o'rtachadan** sovuqroq bo'lsa isiydi, issiqroq bo'lsa soviydi. Shuning uchun har qanday do'nglik pasayib, chuqurlik to'ladi, keskin chegara esa bir zumda silliqlanadi.\n\nDog' kengayib boradi, lekin sekinlashib: radiusi vaqtning **kvadrat ildiziga** proporsional. Ikki marta uzoqqa yetish uchun to'rt marta ko'p vaqt kerak. Jami issiqlik esa o'zgarmaydi: sirt ostidagi hajm doim bir xil.\n\nTezlikni α koeffitsiyenti belgilaydi. Misda u yog'ochnikidan 700 marta katta, shuning uchun qoshiq yog'och bo'lsa qo'l kuymaydi. Uzoqdagi nuqta avval isiydi, keyin soviydi — eng issiq payti keyinroq keladi.\n\n### Hayotiy misol\nYer ham shunday: yozgi issiq bir necha metr chuqurga faqat qishda yetib boradi, shuning uchun yerto'la doim salqin. Aynan shu tenglama siyohning suvda tarqalishini, suratni xiralashtirishni va birjadagi opsion narxini ham tasvirlaydi.",
        "formulas": [
          {
            "latex": "\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u",
            "label": "Issiqlik tenglamasi"
          },
          {
            "latex": "u = u_0 + \\frac{\\Delta T R_0^2}{R^2} e^{-r^2 / R^2}",
            "label": "Dog'ning yechimi"
          },
          {
            "latex": "R^2 = R_0^2 + 4 \\alpha t",
            "label": "Dog'ning kengayishi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#7C3AED",
          "formula": "\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^2 u",
          "paramA": {
            "key": "T",
            "label": "Boshlang'ich temperatura",
            "unit": "°C",
            "min": 100,
            "max": 600,
            "step": 20,
            "value": 400
          },
          "paramB": {
            "key": "m",
            "label": "Material (1 — mis, 2 — temir, 3 — yog'och)",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "17.28",
        "slug": "tolqin-tenglamasi",
        "order": 28,
        "titleUz": "To'lqin tenglamasi: membrana va xona",
        "titleEn": "The Wave Equation: Membrane and Room",
        "difficulty": "QIYIN",
        "summary": "Nog'oraga qum seping: qum tebranmaydigan chiziqlarga yig'iladi. Xonada esa havo qayerda jim turishini ko'ring.",
        "keywords": [
          "to'lqin tenglamasi",
          "membrana",
          "turg'un to'lqin",
          "Xladni shakllari",
          "xos tebranish",
          "the wave equation: membrane and room"
        ],
        "theory": "To'lqin tenglamasi: nuqta atrofidagi o'rtachadan yuqorida bo'lsa, u pastga **tezlanadi**. Issiqlikdan farqi shundaki, u shunchaki tushmaydi, inersiya bilan o'tib ketadi va tebranadi.\n\nChetlari qotirilgan membranada faqat ma'lum shakllar uzoq yashaydi: tomonlarga butun sonda yarim to'lqin sig'ishi kerak. Har shaklning o'z chastotasi bor, m va n qancha katta bo'lsa, tovush shuncha baland. Harakatsiz qoladigan chiziqlar **tugun chiziqlari**: qum aynan ularga yig'iladi.\n\nUch o'lchovda ham xuddi shunday. Xonadagi havo bosimi turg'un to'lqin hosil qiladi: burchaklarda tovush kuchli, tugun tekisliklarda deyarli eshitilmaydi. Kvadrat shaklda (m; n) va (n; m) bir xil chastota beradi.\n\n### Hayotiy misol\nSkripka ustalari 200 yil davomida yog'och ustiga qum sepib, shaklga qarab uni yo'nib kelgan. Konsert zallari qiyshiq devorli qilinadi, toki bitta chastota kuchayib ketmasin. Mikroto'lqinli pechdagi sovuq joylar ham tugunlar, shuning uchun taom aylantiriladi.",
        "formulas": [
          {
            "latex": "\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u",
            "label": "To'lqin tenglamasi"
          },
          {
            "latex": "u = \\sin(m \\pi x) \\sin(n \\pi y) \\cos(\\omega t)",
            "label": "Membrananing xos tebranishi"
          },
          {
            "latex": "f_{mn} = f_0 \\sqrt{\\frac{m^2 + n^2}{2}}",
            "label": "Chastota"
          }
        ],
        "sim": {
          "demoType": "wave",
          "accent": "#7C3AED",
          "formula": "\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\nabla^2 u",
          "paramA": {
            "key": "m",
            "label": "x bo'yicha to'lqin soni m",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "n",
            "label": "y bo'yicha to'lqin soni n",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "17.29",
        "slug": "shredinger-orbitallari",
        "order": 29,
        "titleUz": "Shryodinger tenglamasi va orbitallar",
        "titleEn": "The Schrödinger Equation and Orbitals",
        "difficulty": "QIYIN",
        "summary": "Uch butun son elektron bulutining shaklini belgilaydi: shar, gantel yoki yaproqli gul.",
        "keywords": [
          "Shryodinger tenglamasi",
          "orbital",
          "ehtimollik buluti",
          "kvant sonlari",
          "sferik garmonikalar",
          "the schrödinger equation and orbitals"
        ],
        "theory": "Atomdagi elektron sayyora kabi aylanmaydi. U **to'lqin**: Shryodinger tenglamasi nog'ora membranasidagi kabi turg'un shakllarni beradi, faqat uch o'lchovda. |ψ|² elektronni shu joyda topish ehtimoli: nuqta zich joyda ehtimol katta.\n\nMatematik jihatdan yechim ikkiga ajraladi: markazdan uzoqlikka bog'liq qism va burchakka bog'liq qism. Ikkinchisi **sferik garmonikalar** — shar sirtidagi turg'un to'lqinlar. Uch butun son shaklni belgilaydi: n — kattaligi, l — turi (s, p, d, f), m — burilishi.\n\nTo'q sariq va ko'k ranglar ψ ning ishorasi. Ular orasida **tugun sirtlar** bor: u yerda elektron topilmaydi. Jami tugunlar n − 1 ta.\n\n### Hayotiy misol\nButun kimyo shundan chiqadi: Mendeleyev jadvalining qatorlari, suv molekulasining egri shakli, olmosning qattiqligi. Sferik garmonikalar esa Yer tortishish maydonini, Quyosh tebranishini va kino uchun hajmiy tovushni yozishda ham ishlatiladi.",
        "formulas": [
          {
            "latex": "-\\frac{\\hbar^2}{2m} \\nabla^2 \\psi + U \\psi = E \\psi",
            "label": "Shryodinger tenglamasi"
          },
          {
            "latex": "E_n = -\\frac{13{,}6}{n^2} \\; \\text{eV}",
            "label": "Vodorod energiyasi"
          },
          {
            "latex": "\\psi = R_{nl}(r) \\cdot Y_{lm}(\\theta; \\varphi)",
            "label": "Radial va burchak qismi"
          }
        ],
        "sim": {
          "demoType": "particles",
          "accent": "#7C3AED",
          "formula": "-\\frac{\\hbar^2}{2m} \\nabla^2 \\psi + U \\psi = E \\psi",
          "paramA": {
            "key": "n",
            "label": "Bosh kvant soni n",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 3
          },
          "paramB": {
            "key": "l",
            "label": "Orbital kvant soni l",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 1,
            "value": 2
          }
        }
      },
      {
        "code": "17.30",
        "slug": "gamilton-fazo-portreti",
        "order": 30,
        "titleUz": "Gamilton tizimlari va fazo portreti",
        "titleEn": "Hamiltonian Systems and Phase Portraits",
        "difficulty": "QIYIN",
        "summary": "Mayatnikning butun taqdiri energiya sirtidagi bitta chiziqda yozilgan. Sharcha doim bir xil balandlikda yuradi.",
        "keywords": [
          "Gamilton funksiyasi",
          "fazo portreti",
          "separatrisa",
          "mayatnik",
          "energiya saqlanishi",
          "hamiltonian systems and phase portraits"
        ],
        "theory": "Mayatnikning hozirgi holatini bilish uchun ikki son kifoya: burchak q va impuls p. Shu ikki sonni o'q qilsak, har bir holat bitta nuqta, harakat esa chiziq bo'ladi. Bunday rasm **fazo portreti** deyiladi.\n\nBalandlik qilib energiya H ni olamiz. Ishqalanish yo'q, energiya saqlanadi, demak nuqta sirtda doim **bir xil balandlikda** yuradi — aynan qatlam chizig'i bo'ylab. Harakatni topish uchun tenglama yechish ham shart emas, xaritaga qarash kifoya.\n\nChuqurlikdagi yopiq halqalar — oddiy tebranish. Yuqoridagi ochiq chiziqlar — mayatnik to'xtamasdan aylanadi. Ularni oq chiziq, **separatrisa** ajratadi: unda mayatnik teskari turgan holatga cheksiz uzoq yaqinlashadi.\n\n### Hayotiy misol\nGamilton tili butun fizikaga mos keladi: sayyoralar, tezlatkichdagi zarralar, kvant mexanikasi. NASA kosmik kemani separatrisaga o'xshash chegaralardan o'tkazib, deyarli yoqilg'isiz sayohat yo'llarini topgan.",
        "formulas": [
          {
            "latex": "H = \\frac{p^2}{2} - \\cos q",
            "label": "Mayatnik energiyasi"
          },
          {
            "latex": "\\frac{dq}{dt} = \\frac{\\partial H}{\\partial p},\\; \\frac{dp}{dt} = -\\frac{\\partial H}{\\partial q}",
            "label": "Gamilton tenglamalari"
          },
          {
            "latex": "\\frac{dH}{dt} = 0",
            "label": "Energiya saqlanadi"
          }
        ],
        "sim": {
          "demoType": "orbit",
          "accent": "#7C3AED",
          "formula": "H = \\frac{p^2}{2} - \\cos q",
          "paramA": {
            "key": "q",
            "label": "Boshlang'ich burchak q",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 5,
            "value": 60
          },
          "paramB": {
            "key": "p",
            "label": "Boshlang'ich impuls p",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.1,
            "value": 0
          }
        }
      }
    ]
  },
  {
    "subject": "matematika",
    "code": "18",
    "slug": "geometriya-boshlangich",
    "order": 18,
    "titleUz": "Geometriya: boshlang‘ich",
    "titleEn": "Geometry: basics",
    "description": "Nuqta, to‘g‘ri chiziq va tekislik, kub, prizma, piramida, silindr, konus, shar, yoyilmalar va proyeksiyalar.",
    "icon": "solid",
    "color": "#C2410C",
    "topics": [
      {
        "code": "18.1",
        "slug": "nuqta-chiziq-tekislik",
        "order": 1,
        "titleUz": "Nuqta, to‘g‘ri chiziq va tekislik",
        "titleEn": "Point, Line and Plane",
        "difficulty": "OSON",
        "summary": "Lazer nurini shisha stolga nisbatan burang va suring. Nur stolda yotishi, unga parallel yurishi yoki uni bitta nuqtada teshib o‘tishi mumkin.",
        "keywords": [
          "nuqta",
          "to‘g‘ri chiziq",
          "tekislik",
          "parallel",
          "kesishish",
          "stereometriya aksiomalari",
          "point, line and plane"
        ],
        "theory": "Stereometriya uchta asosiy narsadan boshlanadi: **nuqta**, **to‘g‘ri chiziq** va **tekislik**. Nuqtaning o‘lchami yo‘q, to‘g‘ri chiziqning qalinligi yo‘q va u ikki tomonga cheksiz davom etadi. Tekislik ham cheksiz, biz esa uning faqat bir bo‘lagini chizamiz.\n\nNuqta tekislikda yotadi yoki yotmaydi. To‘g‘ri chiziq uchun uch hol bor. U tekislikda to‘liq **yotadi** (cheksiz ko‘p umumiy nuqta), unga **parallel** bo‘ladi (umumiy nuqta yo‘q) yoki uni bitta nuqtada **kesadi**.\n\nMuhim aksioma: chiziqning ikkita nuqtasi tekislikda yotsa, butun chiziq shu tekislikda yotadi. Shu sababli chiziq tekislikni aynan ikkita nuqtada kesib o‘ta olmaydi. Bir to‘g‘ri chiziqda yotmagan uchta nuqta orqali esa faqat bitta tekislik o‘tadi.\n\n### Hayotiy misol\nUch oyoqli kursi hech qachon qimirlamaydi, chunki uchta oyoq uchi doimo bitta tekislikda bo‘ladi. Duradgor taxta tekisligini chizg‘ich qirrasi bilan tekshiradi: chizg‘ich har tomonga zich yotsa, yuza tekis.",
        "formulas": [
          {
            "latex": "a \\subset \\alpha",
            "label": "Chiziq tekislikda yotadi"
          },
          {
            "latex": "a \\parallel \\alpha",
            "label": "Umumiy nuqta yo‘q"
          },
          {
            "latex": "a \\cap \\alpha = M",
            "label": "Bitta umumiy nuqta"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "a \\subset \\alpha",
          "paramA": {
            "key": "h",
            "label": "P nuqtaning balandligi h",
            "unit": "dm",
            "min": -1,
            "max": 1.5,
            "step": 0.25,
            "value": 1
          },
          "paramB": {
            "key": "f",
            "label": "Nurning tekislikka og‘ishi φ",
            "unit": "°",
            "min": 0,
            "max": 60,
            "step": 5,
            "value": 25
          }
        }
      },
      {
        "code": "18.2",
        "slug": "kub-parallelepiped",
        "order": 2,
        "titleUz": "Kub va parallelepiped",
        "titleEn": "Cube and Cuboid",
        "difficulty": "OSON",
        "summary": "Akvarium devorlarini torting: uzunlik, en va balandlik o‘zgarganda suv hajmi, shisha yuzi va diagonal qanday o‘sishini ko‘ring.",
        "keywords": [
          "kub",
          "parallelepiped",
          "hajm",
          "to‘la sirt",
          "diagonal",
          "akvarium",
          "cube and cuboid"
        ],
        "theory": "**To‘g‘ri burchakli parallelepiped** oltita to‘g‘ri to‘rtburchakdan tuzilgan jism. Uning 6 ta yog‘i, 12 ta qirrasi va 8 ta uchi bor, qarama-qarshi yoqlari teng. Uch o‘lchami — uzunlik, en va balandlik teng bo‘lsa, u **kub** deyiladi.\n\nHajm V = abc — jismga nechta birlik kubik sig‘ishini bildiradi. Bir qatorda a ta, bir qavatda ab ta kubik turadi, qavatlar soni esa c ta. Barcha o‘lcham 2 marta oshsa, sirt 4 marta, hajm esa 8 marta oshadi.\n\nFazoviy **diagonal** qarama-qarshi uchlarni birlashtiradi. Uni topish uchun Pifagor teoremasi ikki marta qo‘llanadi: avval asos diagonali, keyin balandlik bilan birga. Kub uchun D = a√3.\n\n### Hayotiy misol\nAkvarium sotib olganda hajmni shunday hisoblaymiz: 1 dm³ roppa-rosa 1 litr. Uzunligi 5 dm, eni 3 dm, balandligi 4 dm bo‘lgan akvariumga 60 litr suv ketadi va suvning o‘zi 60 kg bo‘ladi — shuning uchun taglik mustahkam bo‘lishi kerak.",
        "formulas": [
          {
            "latex": "V = abc",
            "label": "Parallelepiped hajmi"
          },
          {
            "latex": "S = 2(ab + bc + ca)",
            "label": "To‘la sirt yuzi"
          },
          {
            "latex": "D = \\sqrt{a^2 + b^2 + c^2}",
            "label": "Fazoviy diagonal"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = abc",
          "paramA": {
            "key": "a",
            "label": "Uzunligi a",
            "unit": "dm",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "value": 4
          },
          "paramB": {
            "key": "b",
            "label": "Eni b",
            "unit": "dm",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "value": 2
          }
        }
      },
      {
        "code": "18.3",
        "slug": "prizma",
        "order": 3,
        "titleUz": "Prizma: uch, to‘rt va olti burchakli",
        "titleEn": "Prisms: Triangular, Square and Hexagonal",
        "difficulty": "OSON",
        "summary": "Asosining shaklini tanlang, tomonini va balandligini torting. Yonida yon sirtining yoyilmasi — bitta uzun to‘g‘ri to‘rtburchak ko‘rinib turadi.",
        "keywords": [
          "prizma",
          "asos",
          "yon yoq",
          "yon sirt",
          "perimetr",
          "muntazam ko‘pburchak",
          "prisms: triangular, square and hexagonal"
        ],
        "theory": "**Prizma** — ikki teng va parallel ko‘pburchak (asoslar) hamda ularni tutashtiruvchi yon yoqlardan iborat jism. Yon qirralari asosga tik bo‘lsa, prizma **to‘g‘ri** deyiladi, asosi muntazam ko‘pburchak bo‘lsa — **muntazam**. Nomi asosidagi burchaklar soniga qarab qo‘yiladi.\n\nHajmni topish oson: asos yuzi balandlikka ko‘paytiriladi. Prizmani bir xil qog‘oz varaqlari taxlami deb tasavvur qiling: har bir varaq asosga teng, qalinliklari yig‘indisi esa h.\n\nTo‘g‘ri prizmaning yon sirtini yoysak, bitta to‘g‘ri to‘rtburchak chiqadi. Uning eni asos perimetri P, bo‘yi h, demak yon sirt yuzi P·h. To‘la sirt uchun ikki asos yuzi ham qo‘shiladi.\n\n### Hayotiy misol\nAsalari uyasi olti burchakli prizmalardan iborat: teng yuzli uyachalar orasida oltiburchak devorga eng kam mum sarflaydi va bo‘sh joy qoldirmaydi. Qalamlar ham shu shaklda: ular stoldan dumalab ketmaydi va qutiga zich joylashadi.",
        "formulas": [
          {
            "latex": "V = S_{asos} \\cdot h",
            "label": "Prizma hajmi"
          },
          {
            "latex": "S_{yon} = P \\cdot h",
            "label": "Yon sirt: perimetr × balandlik"
          },
          {
            "latex": "S_{asos} = \\frac{n a^2}{4 \\tan(180°/n)}",
            "label": "Muntazam n burchak yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = S_{asos} \\cdot h",
          "paramA": {
            "key": "a",
            "label": "Asos tomoni a",
            "unit": "cm",
            "min": 2,
            "max": 6,
            "step": 0.5,
            "value": 4
          },
          "paramB": {
            "key": "h",
            "label": "Prizma balandligi h",
            "unit": "cm",
            "min": 2,
            "max": 10,
            "step": 0.5,
            "value": 7
          }
        }
      },
      {
        "code": "18.4",
        "slug": "piramida",
        "order": 4,
        "titleUz": "Piramida: muntazam va ixtiyoriy",
        "titleEn": "Pyramids: Regular and Oblique",
        "difficulty": "OSON",
        "summary": "Sahrodagi piramidaning asosini, balandligini va uchining o‘rnini o‘zgartiring. Uchi yonga siljisa, shakl qiyshayadi, hajm esa o‘zgarmaydi.",
        "keywords": [
          "piramida",
          "apofema",
          "balandlik",
          "muntazam piramida",
          "og‘ma piramida",
          "Xeops",
          "pyramids: regular and oblique"
        ],
        "theory": "**Piramida** — asosi ko‘pburchak, yon yoqlari esa umumiy uchga ega uchburchaklardan iborat jism. Uchidan asosga tushirilgan tik kesma **balandlik** deyiladi. Asosi muntazam ko‘pburchak bo‘lib, balandligi asos markaziga tushsa, piramida **muntazam** bo‘ladi.\n\nHajm V = S·h/3: piramida asosi va balandligi o‘ziga teng prizmaning roppa-rosa uchdan bir qismini egallaydi. Kubni uchta bir xil piramidaga bo‘lib, buni ko‘rsatish mumkin.\n\nUchini asosga parallel siljitsangiz, h o‘zgarmaydi, har bir balandlikdagi kesim yuzi ham o‘zgarmaydi. Shuning uchun hajm saqlanadi. Yon yoqlar esa cho‘ziladi va yon sirt kattalashadi. **Apofema** faqat muntazam piramidada hamma yon yoqda bir xil.\n\n### Hayotiy misol\nXeops piramidasining asos tomoni taxminan 230 m, dastlabki balandligi 147 m bo‘lgan. Formula bo‘yicha hajmi 2,6 million m³ chiqadi — har biri 2,5 tonnacha keladigan 2,3 million tosh blok shu hajmni to‘ldirgan.",
        "formulas": [
          {
            "latex": "V = \\frac{1}{3} S_{asos} h",
            "label": "Piramida hajmi"
          },
          {
            "latex": "l = \\sqrt{h^2 + k^2}",
            "label": "Apofema, k — asosga ichki chizilgan aylana radiusi"
          },
          {
            "latex": "S_{yon} = \\frac{1}{2} P l",
            "label": "Muntazam piramidaning yon sirti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = \\frac{1}{3} S_{asos} h",
          "paramA": {
            "key": "a",
            "label": "Asos tomoni a",
            "unit": "m",
            "min": 2,
            "max": 5,
            "step": 0.5,
            "value": 4
          },
          "paramB": {
            "key": "h",
            "label": "Piramida balandligi h",
            "unit": "m",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "value": 3
          }
        }
      },
      {
        "code": "18.5",
        "slug": "silindr",
        "order": 5,
        "titleUz": "Silindr",
        "titleEn": "Cylinder",
        "difficulty": "OSON",
        "summary": "Konserva bankasini kengaytiring yoki cho‘zing. Bir xil hajmga eng kam tunuka sarflanadigan shaklni o‘zingiz toping.",
        "keywords": [
          "silindr",
          "radius",
          "balandlik",
          "yon sirt",
          "o‘q kesimi",
          "konserva bankasi",
          "cylinder"
        ],
        "theory": "To‘g‘ri to‘rtburchakni bir tomoni atrofida aylantirsak, **silindr** hosil bo‘ladi. Uning ikki asosi teng doiralar, yon sirti esa egilgan, ammo cho‘zilmasdan tekislikka yoyiladi. O‘q orqali o‘tgan kesim — tomonlari 2r va h bo‘lgan to‘g‘ri to‘rtburchak.\n\nHajm asos yuzi bilan balandlik ko‘paytmasiga teng: V = πr²h. Radius kvadratda turibdi, shuning uchun bankani 2 marta kengaytirish hajmni 4 marta, 2 marta cho‘zish esa faqat 2 marta oshiradi.\n\nYon sirt yoyilsa, eni 2πr va bo‘yi h bo‘lgan to‘g‘ri to‘rtburchak chiqadi. Hajm berilganda eng kam sirt balandlik diametrga teng bo‘lganda, ya’ni h = 2r da olinadi.\n\n### Hayotiy misol\nBo‘yoq va konserva bankalari shu shaklga yaqin. Ichimlik bankasi esa balandroq: uni qo‘lda ushlash qulay, tubi va qopqog‘i qalinroq metalldan bo‘lgani uchun ularni kichikroq qilish foydali. Quvurlar va bosimli ballonlar ham silindr, chunki bosim devorga bir tekis tarqaladi.",
        "formulas": [
          {
            "latex": "V = \\pi r^2 h",
            "label": "Silindr hajmi"
          },
          {
            "latex": "S_{yon} = 2\\pi r h",
            "label": "Yon sirt yuzi"
          },
          {
            "latex": "S = 2\\pi r (r + h)",
            "label": "To‘la sirt yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = \\pi r^2 h",
          "paramA": {
            "key": "r",
            "label": "Asos radiusi r",
            "unit": "cm",
            "min": 2,
            "max": 8,
            "step": 0.5,
            "value": 3.5
          },
          "paramB": {
            "key": "h",
            "label": "Silindr balandligi h",
            "unit": "cm",
            "min": 4,
            "max": 18,
            "step": 0.5,
            "value": 12
          }
        }
      },
      {
        "code": "18.6",
        "slug": "konus",
        "order": 6,
        "titleUz": "Konus",
        "titleEn": "Cone",
        "difficulty": "OSON",
        "summary": "Vafli konusni suvga to‘ldirib, xuddi shunday asos va balandlikdagi silindrga quying. Necha marta quyish kerakligini o‘zingiz sanang.",
        "keywords": [
          "konus",
          "yasovchi",
          "hajm",
          "yon sirt",
          "uchdan bir",
          "cone"
        ],
        "theory": "To‘g‘ri burchakli uchburchakni bir kateti atrofida aylantirsak, **konus** hosil bo‘ladi. Bu katet — balandlik h, ikkinchisi — asos radiusi r, gipotenuza esa **yasovchi** l. Pifagor teoremasiga ko‘ra l = √(r² + h²).\n\nKonus hajmi asosi va balandligi bir xil silindr hajmining roppa-rosa **uchdan biri**. Sahnada buni quyib ko‘rasiz: uch marta quyilgan suyuqlik silindrni to‘ldiradi.\n\nYon sirt yoyilsa, doira sektori chiqadi: radiusi l, yoyi 2πr. Shundan S = πrl formulasi kelib chiqadi. O‘q kesimi — teng yonli uchburchak, o‘qqa tik kesimlar esa doiralardir.\n\n### Hayotiy misol\nTo‘kilgan qum, don yoki shag‘al uyumi o‘zi konus shaklini oladi: qiyalik burchagi donalar ishqalanishiga bog‘liq. Omborchi uyumning aylanasi va balandligini o‘lchab, shu formula bilan necha kub metr don borligini hisoblaydi. Voronka va yo‘l konuslari ham shu shaklda.",
        "formulas": [
          {
            "latex": "V = \\frac{1}{3}\\pi r^2 h",
            "label": "Konus hajmi"
          },
          {
            "latex": "l = \\sqrt{r^2 + h^2}",
            "label": "Yasovchi"
          },
          {
            "latex": "S_{yon} = \\pi r l",
            "label": "Yon sirt yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = \\frac{1}{3}\\pi r^2 h",
          "paramA": {
            "key": "r",
            "label": "Asos radiusi r",
            "unit": "cm",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 2.5
          },
          "paramB": {
            "key": "h",
            "label": "Konus balandligi h",
            "unit": "cm",
            "min": 1,
            "max": 6,
            "step": 0.5,
            "value": 5
          }
        }
      },
      {
        "code": "18.7",
        "slug": "shar-sfera",
        "order": 7,
        "titleUz": "Shar va sfera",
        "titleEn": "Ball and Sphere",
        "difficulty": "OSON",
        "summary": "Apelsinni tekislik bilan kesing: qayerdan kesmang, kesim doira chiqadi. Markazga yaqinlashgan sari doira kattalashadi.",
        "keywords": [
          "shar",
          "sfera",
          "radius",
          "kesim",
          "katta doira",
          "urinma tekislik",
          "ball and sphere"
        ],
        "theory": "Markazdan bir xil r masofadagi hamma nuqtalar **sferani** tashkil qiladi. Sfera va uning ichi birgalikda **shar** deyiladi. Demak sfera — po‘stloq, shar — butun meva.\n\nSharning har qanday tekis kesimi doiradir. Tekislik markazdan d masofada o‘tsa, Pifagor teoremasiga ko‘ra kesim radiusi ρ = √(r² − d²). Tekislik markazdan o‘tsa, eng katta — **katta doira** chiqadi. d = r bo‘lsa, tekislik sferaga bitta nuqtada urinadi, d > r da esa umumiy nuqta yo‘q.\n\nSfera yuzi to‘rtta katta doira yuziga teng: S = 4πr². Hajmi V = 4πr³/3. Radius 2 marta oshsa, yuzi 4 marta, hajmi 8 marta ortadi.\n\n### Hayotiy misol\nBerilgan hajm uchun eng kichik sirt aynan sharda bo‘ladi. Shuning uchun sovun pufagi va vaznsizlikdagi suv tomchisi yumaloq, sovuqda mushuk ham g‘ujanak bo‘lib oladi: sirti kichraysa, issiqlikni kamroq yo‘qotadi. Yerdagi ekvator va meridianlar esa katta doiralardir.",
        "formulas": [
          {
            "latex": "V = \\frac{4}{3}\\pi r^3",
            "label": "Shar hajmi"
          },
          {
            "latex": "S = 4\\pi r^2",
            "label": "Sfera yuzi"
          },
          {
            "latex": "\\rho = \\sqrt{r^2 - d^2}",
            "label": "Kesim radiusi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "V = \\frac{4}{3}\\pi r^3",
          "paramA": {
            "key": "r",
            "label": "Shar radiusi r",
            "unit": "dm",
            "min": 1,
            "max": 3,
            "step": 0.25,
            "value": 2.25
          },
          "paramB": {
            "key": "d",
            "label": "Markazdan tekislikkacha masofa d",
            "unit": "dm",
            "min": 0,
            "max": 3,
            "step": 0.25,
            "value": 1
          }
        }
      },
      {
        "code": "18.8",
        "slug": "kub-yoyilmasi",
        "order": 8,
        "titleUz": "Kub va parallelepiped yoyilmasi",
        "titleEn": "Net of a Cube and a Cuboid",
        "difficulty": "OSON",
        "summary": "Karton yoyilmaning chetini ko‘taring: oltita to‘rtburchak buklanib qutiga aylanadi. Teskarisiga tushirsangiz, quti yana tekis yotadi.",
        "keywords": [
          "yoyilma",
          "quti",
          "kub",
          "karton",
          "buklash",
          "sirt yuzi",
          "net of a cube and a cuboid"
        ],
        "theory": "Ko‘pyoq sirtini qirralari bo‘ylab qirqib, bitta tekislikka yotqizsak, uning **yoyilmasi** hosil bo‘ladi. Parallelepipedning yoyilmasi oltita to‘g‘ri to‘rtburchakdan iborat bo‘lib, ular juft-juft teng.\n\nYoyilmaning yuzi jismning to‘la sirtiga teng, chunki buklashda karton cho‘zilmaydi. Hajm esa faqat quti to‘liq yopilganda, ya’ni hamma yoqlar 90° ga burilganda ma’noga ega bo‘ladi.\n\nBitta jismning yoyilmasi bir nechta bo‘lishi mumkin: kubning roppa-rosa **11 xil** yoyilmasi bor. Ammo oltita kvadratning har qanday birikmasi yaramaydi: masalan, bir qatorga terilgan oltita kvadratdan kub chiqmaydi.\n\n### Hayotiy misol\nPoyabzal, pitsa va sharbat qutilari zavodda aynan shunday yassi kartondan qirqiladi. Yassi holda minglab dona bitta yuk mashinasiga sig‘adi, ularni do‘konda bir necha soniyada yig‘ishadi. Muhandis esa yoyilmalarni karton varag‘iga chiqindi kam qoladigan qilib joylashtiradi.",
        "formulas": [
          {
            "latex": "S = 2(ab + bc + ca)",
            "label": "Yoyilma yuzi"
          },
          {
            "latex": "S_{kub} = 6a^2",
            "label": "Kub yoyilmasining yuzi"
          },
          {
            "latex": "V = abc",
            "label": "Yig‘ilgan quti hajmi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "S = 2(ab + bc + ca)",
          "paramA": {
            "key": "a",
            "label": "Uzunligi a",
            "unit": "dm",
            "min": 1,
            "max": 3,
            "step": 0.5,
            "value": 2.5
          },
          "paramB": {
            "key": "f",
            "label": "Buklash burchagi",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 5,
            "value": 35
          }
        }
      },
      {
        "code": "18.9",
        "slug": "silindr-konus-yoyilmasi",
        "order": 9,
        "titleUz": "Silindr va konus yoyilmasi",
        "titleEn": "Unrolling a Cylinder and a Cone",
        "difficulty": "ORTA",
        "summary": "Qog‘oz naychaning chetidan ushlab yoying: silindrdan to‘g‘ri to‘rtburchak, konusdan esa doira sektori chiqadi.",
        "keywords": [
          "yoyilma",
          "sektor",
          "silindr",
          "konus",
          "yasovchi",
          "yon sirt",
          "unrolling a cylinder and a cone"
        ],
        "theory": "Silindr va konusning yon sirti egri bo‘lsa ham, ularni cho‘zmasdan tekislikka yoyish mumkin. Bunday sirtlar **yoyiladigan** sirtlar deyiladi. Shar sirti esa yoyilmaydi: apelsin po‘stlog‘ini tekislasangiz, u albatta yirtiladi.\n\nSilindrning yon sirti **to‘g‘ri to‘rtburchak** bo‘lib yoyiladi. Bir tomoni balandlik h, ikkinchisi asos aylanasining uzunligi 2πr. Shuning uchun yuzi 2πrh.\n\nKonusning yon sirti **doira sektoriga** yoyiladi. Sektor radiusi yasovchi l ga, yoyi esa 2πr ga teng. To‘la aylana 2πl bo‘lgani uchun sektor burchagi φ = 360°·r/l, yuzi esa πrl. Masalan l = 2r bo‘lsa, yoyilma yarim doira bo‘ladi.\n\n### Hayotiy misol\nTunukasoz mo‘ri yoki voronka yasashdan oldin avval qog‘ozda yoyilmasini chizadi, keyin metalldan qirqib o‘raydi. Bayram qalpoqchasi ham sektordan o‘raladi, banka yorlig‘i esa ochilganda to‘g‘ri to‘rtburchak bo‘ladi.",
        "formulas": [
          {
            "latex": "S_{sil} = 2\\pi r h",
            "label": "Silindr yon sirti: to‘rtburchak yuzi"
          },
          {
            "latex": "S_{kon} = \\pi r l",
            "label": "Konus yon sirti: sektor yuzi"
          },
          {
            "latex": "\\varphi = 360° \\cdot \\frac{r}{l}",
            "label": "Sektor burchagi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "S_{sil} = 2\\pi r h",
          "paramA": {
            "key": "r",
            "label": "Asos radiusi r",
            "unit": "dm",
            "min": 0.5,
            "max": 1.5,
            "step": 0.25,
            "value": 0.75
          },
          "paramB": {
            "key": "l",
            "label": "Balandlik yoki yasovchi",
            "unit": "dm",
            "min": 1,
            "max": 3,
            "step": 0.25,
            "value": 2
          }
        }
      },
      {
        "code": "18.10",
        "slug": "ikki-nuqta-masofasi",
        "order": 10,
        "titleUz": "Ikki nuqta orasidagi masofa",
        "titleEn": "Distance Between Two Points",
        "difficulty": "OSON",
        "summary": "Yuk dronining yo‘lini belgilang: ikkinchi uyni suring va qavatlarini oshiring. Tomdan tomgacha masofa uch o‘qdagi farqlardan yig‘iladi.",
        "keywords": [
          "masofa",
          "koordinatalar",
          "Pifagor teoremasi",
          "dron",
          "kesma uzunligi",
          "distance between two points"
        ],
        "theory": "Tekislikda ikki nuqta orasidagi masofa Pifagor teoremasi bilan topiladi. Fazoda shu teorema **ikki marta** ishlaydi: avval yerdagi masofa, keyin balandliklar farqi bilan birga.\n\nNatijada AB = √(Δx² + Δy² + Δz²). Bu yerda Δx, Δy, Δz — koordinatalar farqi. Farqning ishorasi muhim emas, chunki u kvadratga ko‘tariladi: A dan B gacha va B dan A gacha masofa teng.\n\nGeometrik jihatdan bu — qirralari Δx, Δy va Δz bo‘lgan parallelepipedning **diagonali**. Farqlardan ikkitasi nol bo‘lsa, masofa uchinchisining moduliga teng bo‘ladi. Diagonal har doim har bir farqdan uzun yoki unga teng, uchala farq yig‘indisidan esa oshmaydi.\n\n### Hayotiy misol\nYetkazib beruvchi dron batareyasini shu masofa bo‘yicha rejalashtiradi, telefon esa GPS sun’iy yo‘ldoshlarigacha bo‘lgan masofalardan o‘z o‘rnini topadi. O‘yin dasturlari ham har kadrda shu formula bilan qahramon va raqib qanchalik yaqinligini tekshiradi.",
        "formulas": [
          {
            "latex": "AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}",
            "label": "Ikki nuqta orasidagi masofa"
          },
          {
            "latex": "\\Delta x = x_2 - x_1",
            "label": "O‘q bo‘yicha farq"
          },
          {
            "latex": "d_{xy} = \\sqrt{\\Delta x^2 + \\Delta y^2}",
            "label": "Yer bo‘ylab masofa"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}",
          "paramA": {
            "key": "x",
            "label": "B uyning x koordinatasi",
            "unit": "",
            "min": -4,
            "max": 4,
            "step": 0.5,
            "value": 2
          },
          "paramB": {
            "key": "y",
            "label": "B uyning y koordinatasi",
            "unit": "",
            "min": -3,
            "max": 3,
            "step": 0.5,
            "value": 1
          }
        }
      },
      {
        "code": "18.11",
        "slug": "kesma-ortasi",
        "order": 11,
        "titleUz": "Kesmaning o‘rtasi",
        "titleEn": "Midpoint of a Segment",
        "difficulty": "OSON",
        "summary": "Ikki ustun orasiga arqon torting: fonar doimo qoq o‘rtada osilib turadi. Ilgaklarni suring va fonarni kerakli joyga olib boring.",
        "keywords": [
          "kesma o‘rtasi",
          "o‘rta nuqta",
          "koordinatalar",
          "o‘rtacha arifmetik",
          "fonar",
          "midpoint of a segment"
        ],
        "theory": "Kesmaning **o‘rtasi** uni ikkita teng bo‘lakka ajratadi. Koordinatalari juda sodda topiladi: har bir koordinata uchlar koordinatalarining **o‘rtacha arifmetigiga** teng.\n\nNega shunday? A dan B ga borishda x, y va z bir tekis o‘zgaradi. Yo‘lning yarmida har biri o‘z farqining yarmini o‘tgan bo‘ladi: x₁ + (x₂ − x₁)/2 = (x₁ + x₂)/2. Uch o‘q bir-biriga bog‘liq emas, shuning uchun ularni alohida hisoblash mumkin.\n\nXuddi shu usul bilan kesmani istalgan nisbatda bo‘lish mumkin: masalan, A dan boshlab uchdan bir qismi A + (B − A)/3 nuqtada. Uchburchak uchlari koordinatalarining o‘rtachasi esa og‘irlik markazini beradi.\n\n### Hayotiy misol\nKo‘cha chiroqlari va kanat yo‘li tayanchlari orasidagi o‘rta nuqta shunday topiladi. Kompyuter grafikasida ham sirt silliqlanayotganda har bir qirraning o‘rtasiga yangi nuqta qo‘yiladi, ikki do‘st uchrashadigan joyni esa xaritada ularning koordinatalari o‘rtachasidan topish mumkin.",
        "formulas": [
          {
            "latex": "M = \\left(\\frac{x_1+x_2}{2};\\, \\frac{y_1+y_2}{2};\\, \\frac{z_1+z_2}{2}\\right)",
            "label": "O‘rta nuqta koordinatalari"
          },
          {
            "latex": "AM = MB = \\frac{AB}{2}",
            "label": "O‘rta nuqtadan uchlargacha"
          },
          {
            "latex": "\\vec{OM} = \\frac{\\vec{OA} + \\vec{OB}}{2}",
            "label": "Vektor ko‘rinishi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "M = \\left(\\frac{x_1+x_2}{2};\\, \\frac{y_1+y_2}{2};\\, \\frac{z_1+z_2}{2}\\right)",
          "paramA": {
            "key": "a",
            "label": "A ilgakning y koordinatasi",
            "unit": "m",
            "min": -2,
            "max": 2,
            "step": 0.5,
            "value": -1
          },
          "paramB": {
            "key": "b",
            "label": "B ilgakning y koordinatasi",
            "unit": "m",
            "min": -2,
            "max": 2,
            "step": 0.5,
            "value": 1.5
          }
        }
      },
      {
        "code": "18.12",
        "slug": "yoq-qirra-uch-sanash",
        "order": 12,
        "titleUz": "Ko‘pyoqning yoqlari, qirralari va uchlari",
        "titleEn": "Faces, Edges and Vertices of a Polyhedron",
        "difficulty": "OSON",
        "summary": "Jismni aylantiring va elementlarini birma-bir belgilab sanang: har bir yoq, qirra yoki uch o‘z raqamini oladi. Hech biri ikki marta sanalmaydi.",
        "keywords": [
          "ko‘pyoq",
          "yoq",
          "qirra",
          "uch",
          "sanash",
          "kub",
          "prizma",
          "faces, edges and vertices of a polyhedron"
        ],
        "theory": "Ko‘pyoq tekis ko‘pburchaklar bilan chegaralangan jismdir. Bu ko‘pburchaklar — **yoqlar**, ikki yoq tutashgan kesma — **qirra**, qirralar uchrashadigan nuqta — **uch**.\n\nSanashda adashmaslik uchun tartib kerak: masalan, avval yuqoridagilar, keyin yondagilar, oxirida pastdagilar. Kubda qirralar 4 + 4 + 4 = 12 ta, uchlar 4 + 4 = 8 ta, yoqlar esa 6 ta.\n\nQirralarni aqlli usulda ham topish mumkin: har bir yoqning tomonlari sonini qo‘shib, **ikkiga bo‘lamiz**, chunki har bir qirra roppa-rosa ikki yoqqa tegishli. Kub uchun 6·4/2 = 12. Kubooktaedrda 8 ta uchburchak va 6 ta kvadrat bor: (8·3 + 6·4)/2 = 24 ta qirra.\n\n### Hayotiy misol\nBu sonlar amalda ham kerak: chodir karkasiga nechta naycha va nechta biriktirgich kerakligini qirra va uchlar soni aytadi. 3D modellashtirish dasturi har bir obyekt yonida uning uchlar, qirralar va yoqlar sonini ko‘rsatib turadi.",
        "formulas": [
          {
            "latex": "E = \\frac{n_1 + n_2 + \\dots + n_F}{2}",
            "label": "Har bir qirra ikki yoqqa tegishli"
          },
          {
            "latex": "F = n + 2,\\; E = 3n,\\; V = 2n",
            "label": "n burchakli prizma uchun"
          },
          {
            "latex": "F = n + 1,\\; E = 2n,\\; V = n + 1",
            "label": "n burchakli piramida uchun"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "E = \\frac{n_1 + n_2 + \\dots + n_F}{2}",
          "paramA": {
            "key": "n",
            "label": "Ko‘pyoq raqami",
            "unit": "",
            "min": 1,
            "max": 6,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "t",
            "label": "Nima sanaladi (1 — yoq, 2 — qirra, 3 — uch)",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "18.13",
        "slug": "simmetriya-tekisliklari",
        "order": 13,
        "titleUz": "Simmetriya tekisliklari",
        "titleEn": "Planes of Symmetry",
        "difficulty": "ORTA",
        "summary": "Ko‘zguni jism ichidan o‘tkazib aylantiring. Pushti aks jismning o‘zi bilan ustma-ust tushsa, simmetriya tekisligi topildi.",
        "keywords": [
          "simmetriya",
          "ko‘zgu",
          "simmetriya tekisligi",
          "kapalak",
          "akslantirish",
          "planes of symmetry"
        ],
        "theory": "Nuqtaning tekislikka nisbatan **aksi** xuddi ko‘zgudagidek topiladi: nuqtadan tekislikka tik tushiriladi va narigi tomonga xuddi shuncha masofa qo‘yiladi. Jismning har bir nuqtasi o‘zining boshqa nuqtasiga akslansa, bu tekislik jismning **simmetriya tekisligi** deyiladi.\n\nHar xil o‘lchamli qutida bunday tekislik 3 ta: har biri qarama-qarshi yoqlar o‘rtasidan o‘tadi. Kubda 9 ta: 3 tasi yoqlarga parallel, 6 tasi diagonal bo‘ylab. Muntazam to‘rtburchakli piramidada 4 ta, sharda esa cheksiz ko‘p.\n\nSimmetriya tekisligi doim jismning og‘irlik markazidan o‘tadi. Shuning uchun ko‘zguni yonga sursangiz, moslik darhol buziladi.\n\n### Hayotiy misol\nKapalak, barg, odam yuzi va samolyotda bitta simmetriya tekisligi bor: chap va o‘ng tomon bir-birining aksi. Samolyot shunday bo‘lmasa, bir tomonga tortib ketardi. Me’morlar ham Registondagi peshtoqlarda aynan shu tartibdan foydalangan.",
        "formulas": [
          {
            "latex": "AA' \\perp \\alpha,\\; AO = OA'",
            "label": "Nuqta va uning aksi"
          },
          {
            "latex": "A' = A - 2(\\vec n \\cdot \\vec A - d)\\vec n",
            "label": "Aksning koordinatalari"
          },
          {
            "latex": "3 + 6 = 9",
            "label": "Kubning simmetriya tekisliklari soni"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "AA' \\perp \\alpha,\\; AO = OA'",
          "paramA": {
            "key": "f",
            "label": "Ko‘zgu normalining burchagi φ",
            "unit": "°",
            "min": 0,
            "max": 175,
            "step": 5,
            "value": 130
          },
          "paramB": {
            "key": "d",
            "label": "Ko‘zguning siljishi d",
            "unit": "",
            "min": -1,
            "max": 1,
            "step": 0.1,
            "value": 0.4
          }
        }
      },
      {
        "code": "18.14",
        "slug": "uch-korinish",
        "order": 14,
        "titleUz": "Old, yon va yuqori ko‘rinishlar",
        "titleEn": "Front, Side and Top Views",
        "difficulty": "OSON",
        "summary": "Kubiklardan ustunlar quring: orqadagi, yondagi va pastdagi ekranlarda jismning uch ko‘rinishi darhol chiziladi.",
        "keywords": [
          "ortogonal proyeksiya",
          "old ko‘rinish",
          "yon ko‘rinish",
          "yuqori ko‘rinish",
          "chizmachilik",
          "front, side and top views"
        ],
        "theory": "Hajmli buyumni qog‘ozda aniq ko‘rsatish uchun uni uch tomondan chizamiz: **oldidan**, **yonidan** va **yuqoridan**. Har bir nuqtadan ekranga tik nur tushiriladi, shuning uchun bu usul **ortogonal proyeksiya** deyiladi.\n\nHar bir ko‘rinishda bitta koordinata yo‘qoladi. Old ko‘rinishda chuqurlik, yon ko‘rinishda en, yuqori ko‘rinishda balandlik ko‘rinmaydi. O‘lchamlar esa buzilmaydi: nur ekranga tik bo‘lgani uchun ekranga parallel kesmalar o‘z uzunligida chiqadi.\n\nBitta ko‘rinish yetarli emas: turli jismlar bir xil soya berishi mumkin. Hatto uch ko‘rinish ham ba’zan bir nechta javob beradi: orqadagi pastroq ustun oldidagi baland ustun ortida yashirinib qoladi.\n\n### Hayotiy misol\nZavodda detal, me’morlikda bino, mebel yig‘ish qo‘llanmasida shkaf aynan shu uch ko‘rinishda chiziladi. Usta ularni solishtirib, buyumni xayolida yig‘adi. Bu usulni XVIII asr oxirida fransuz olimi Gaspar Monj tartibga solgan.",
        "formulas": [
          {
            "latex": "(x;\\, y;\\, z) \\to (x;\\, z)",
            "label": "Old ko‘rinish"
          },
          {
            "latex": "(x;\\, y;\\, z) \\to (y;\\, z)",
            "label": "Yon ko‘rinish"
          },
          {
            "latex": "(x;\\, y;\\, z) \\to (x;\\, y)",
            "label": "Yuqori ko‘rinish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#C2410C",
          "formula": "(x;\\, y;\\, z) \\to (x;\\, z)",
          "paramA": {
            "key": "a",
            "label": "Old chap ustun",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "Old o‘ng ustun",
            "unit": "",
            "min": 0,
            "max": 3,
            "step": 1,
            "value": 3
          }
        }
      }
    ]
  },
  {
    "subject": "matematika",
    "code": "19",
    "slug": "geometriya-orta",
    "order": 19,
    "titleUz": "Geometriya: o‘rta",
    "titleEn": "Geometry: intermediate",
    "description": "Platon jismlari, kesimlar, burchak va masofalar, aylanma jismlar, almashtirishlar, soyalar va yulduzsimon ko‘pyoqlar.",
    "icon": "solid",
    "color": "#BE185D",
    "topics": [
      {
        "code": "19.1",
        "slug": "kesik-piramida-konus",
        "order": 1,
        "titleUz": "Kesik piramida va kesik konus",
        "titleEn": "Frustum of a Pyramid and of a Cone",
        "difficulty": "ORTA",
        "summary": "Konusning uchini asosga parallel kesib oling. Pastki va ustki o‘lchamni o‘zgartiring: olib tashlangan uchi shaffof bo‘lib ko‘rinib turadi.",
        "keywords": [
          "kesik konus",
          "kesik piramida",
          "chelak",
          "hajm",
          "o‘xshashlik",
          "frustum of a pyramid and of a cone"
        ],
        "theory": "Piramida yoki konusni asosga parallel tekislik bilan kessak, ikki bo‘lak chiqadi: tepada kichik o‘xshash jism, pastda esa **kesik** piramida yoki konus. Uning ikki asosi parallel va bir-biriga o‘xshash.\n\nHajmni ikki yo‘l bilan topish mumkin. Birinchisi — butun jism hajmidan kesib olingan uchining hajmini ayirish. Ikkinchisi — tayyor formula: V = h(S₁ + S₂ + √(S₁S₂))/3. O‘rtadagi √(S₁S₂) — ikki asos yuzining **o‘rta geometrigi**.\n\nFormulani chegarada tekshiramiz. S₂ = 0 bo‘lsa, piramida hajmi Sh/3 chiqadi. S₂ = S₁ bo‘lsa, prizma hajmi Sh hosil bo‘ladi. Demak bitta formula uchta jismga xizmat qiladi.\n\n### Hayotiy misol\nChelak, stakan, gultuvak va abajur — kesik konuslar: ular bir-birining ichiga kiradi va oson taxlanadi. Qadimgi misrliklar kesik piramida hajmini to‘rt ming yil avval bilishgan, bu Moskva papirusida yozilgan. Muhandislar bu formula bilan kotlovandan qancha tuproq chiqishini hisoblaydi.",
        "formulas": [
          {
            "latex": "V = \\frac{h}{3}(S_1 + S_2 + \\sqrt{S_1 S_2})",
            "label": "Kesik jism hajmi"
          },
          {
            "latex": "V = \\frac{\\pi h}{3}(R^2 + r^2 + Rr)",
            "label": "Kesik konus hajmi"
          },
          {
            "latex": "H = \\frac{h a}{a - b}",
            "label": "To‘liq jism balandligi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V = \\frac{h}{3}(S_1 + S_2 + \\sqrt{S_1 S_2})",
          "paramA": {
            "key": "a",
            "label": "Pastki asos o‘lchami a",
            "unit": "dm",
            "min": 1,
            "max": 4,
            "step": 0.5,
            "value": 3.5
          },
          "paramB": {
            "key": "b",
            "label": "Ustki asos o‘lchami b",
            "unit": "dm",
            "min": 0.5,
            "max": 4,
            "step": 0.5,
            "value": 1.5
          }
        }
      },
      {
        "code": "19.2",
        "slug": "qiya-prizma-silindr",
        "order": 2,
        "titleUz": "Qiya prizma va qiya silindr",
        "titleEn": "Oblique Prism and Oblique Cylinder",
        "difficulty": "ORTA",
        "summary": "Kartalar yoki tangalar taxlamini yonga suring. Shakli qiyshayadi, ammo balandlik o‘zgarmasa, hajm ham o‘zgarmaydi.",
        "keywords": [
          "qiya prizma",
          "qiya silindr",
          "balandlik",
          "yon qirra",
          "taxlam",
          "oblique prism and oblique cylinder"
        ],
        "theory": "Yon qirralari asosga tik bo‘lmagan prizma **qiya prizma** deyiladi. Yasovchilari og‘ma silindr esa **qiya silindr**. Ularning ikki asosi teng va parallel, faqat biri ikkinchisining ustida turmaydi.\n\nHajm formulasi o‘zgarmaydi: V = S·h. Ammo h — yon qirra uzunligi emas, asoslar orasidagi **tik masofa**. Yon qirra l har doim h dan uzun yoki unga teng, ular h = l·sin α bilan bog‘langan.\n\nNega hajm saqlanadi? Taxlamni siljitganda har bir karta o‘z shaklini ham, qalinligini ham saqlaydi. Barcha kartalar hajmining yig‘indisi esa o‘zgarmaydi. Bu fikr Kavaleri prinsipi deb ataladi. Yon sirt esa kattalashadi, chunki yon yoqlar cho‘zilgan parallelogrammlarga aylanadi.\n\n### Hayotiy misol\nKitoblar yonboshlab qolgan tokchani yoki suruvchi konveyerdagi taxta taxlamini ko‘z oldingizga keltiring. Piza minorasi ham og‘ma silindrga o‘xshaydi: og‘gani bilan ichidagi joy kamaymagan. Eskalator yo‘lagi va qiya shaxtalar hajmi ham shu qoida bilan topiladi.",
        "formulas": [
          {
            "latex": "V = S_{asos} \\cdot h",
            "label": "Hajm: balandlik tik o‘lchanadi"
          },
          {
            "latex": "l = \\sqrt{h^2 + x^2}",
            "label": "Yon qirra uzunligi"
          },
          {
            "latex": "h = l \\cdot \\sin \\alpha",
            "label": "Qirra va balandlik bog‘lanishi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V = S_{asos} \\cdot h",
          "paramA": {
            "key": "h",
            "label": "Taxlam balandligi h",
            "unit": "dm",
            "min": 1,
            "max": 4,
            "step": 0.25,
            "value": 2.5
          },
          "paramB": {
            "key": "x",
            "label": "Yuqori asosning siljishi x",
            "unit": "dm",
            "min": -2.5,
            "max": 2.5,
            "step": 0.25,
            "value": 0.5
          }
        }
      },
      {
        "code": "19.3",
        "slug": "platon-jismlari",
        "order": 3,
        "titleUz": "Platon jismlari",
        "titleEn": "Platonic Solids",
        "difficulty": "ORTA",
        "summary": "Beshta muntazam ko‘pyoqni qo‘lga oling, qirrasini cho‘zing va yoqlarini gul kabi oching. Nega ular aynan beshta ekanini uchidagi burchaklar aytadi.",
        "keywords": [
          "Platon jismlari",
          "muntazam ko‘pyoq",
          "tetraedr",
          "kub",
          "oktaedr",
          "dodekaedr",
          "ikosaedr",
          "platonic solids"
        ],
        "theory": "Barcha yoqlari bir xil muntazam ko‘pburchak, har bir uchida bir xil sondagi yoq uchrashadigan qavariq jism **muntazam ko‘pyoq** deyiladi. Bunday jismlar atigi beshta: tetraedr, kub, oktaedr, dodekaedr va ikosaedr.\n\nSababi sodda. Uchda kamida uchta yoq uchrashadi va ular yassi burchaklarining yig‘indisi 360° dan **kichik** bo‘lishi shart, aks holda uch tekis bo‘lib qoladi. Uchburchakdan 3, 4 yoki 5 ta (180°, 240°, 300°), kvadratdan 3 ta (270°), beshburchakdan 3 ta (324°) yaraydi. Oltiburchakda 3 · 120° = 360° — u faqat pol qoplamasiga yaraydi.\n\nKub bilan oktaedr, dodekaedr bilan ikosaedr bir-biriga **dual**: birining yoqlari soni ikkinchisining uchlari soniga teng. Tetraedr o‘ziga dual.\n\n### Hayotiy misol\nO‘yin soqqalari, osh tuzi kristallari (kub), olmos va kvars bilan bog‘liq oktaedr shakllari, ko‘plab viruslarning ikosaedr qobig‘i — tabiat va texnikadagi muntazam ko‘pyoqlar. Virus uchun bu qulay: qobiq bir xil oqsil bo‘laklaridan yig‘iladi.",
        "formulas": [
          {
            "latex": "q \\cdot \\frac{180°(p - 2)}{p} < 360°",
            "label": "Bir uchda q ta p burchak uchrashadi"
          },
          {
            "latex": "pF = 2E = qV",
            "label": "Qirralarni ikki usulda sanash"
          },
          {
            "latex": "V_{kub} = a^3,\\; V_{tetr} = \\frac{a^3}{6\\sqrt{2}}",
            "label": "Kub va tetraedr hajmi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "q \\cdot \\frac{180°(p - 2)}{p} < 360°",
          "paramA": {
            "key": "n",
            "label": "Jism raqami",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "a",
            "label": "Qirra uzunligi a",
            "unit": "dm",
            "min": 1,
            "max": 3,
            "step": 0.25,
            "value": 2
          }
        }
      },
      {
        "code": "19.4",
        "slug": "eyler-teoremasi",
        "order": 4,
        "titleUz": "Eyler teoremasi: V − E + F = 2",
        "titleEn": "Euler's Formula: V − E + F = 2",
        "difficulty": "ORTA",
        "summary": "Jismning burchaklarini pichoq bilan birma-bir kesing. Uchlar, qirralar va yoqlar soni o‘zgaradi, lekin V − E + F joyidan qimirlamaydi.",
        "keywords": [
          "Eyler teoremasi",
          "Eyler soni",
          "ko‘pyoq",
          "topologiya",
          "teshik",
          "tor",
          "euler's formula: v − e + f = 2"
        ],
        "theory": "Har qanday qavariq ko‘pyoqning uchlarini (V), qirralarini (E) va yoqlarini (F) sanang. V − E + F har doim **2** chiqadi. Buni XVIII asrda Leonard Eyler payqagan.\n\nNega shunday ekanini kesish orqali ko‘ramiz. Kubning bir burchagini kessangiz, bitta uch o‘rniga uchta yangi uch paydo bo‘ladi (V ga +2), uchta yangi qirra (E ga +3) va bitta yangi yoq (F ga +1) qo‘shiladi. Yig‘indi: 2 − 3 + 1 = 0. Demak son o‘zgarmaydi.\n\nBu son shakl yoki o‘lchamga bog‘liq emas, faqat jismning **tuzilishiga** bog‘liq. Romda teshik bor, shuning uchun uning Eyler soni 0. Teshiklar g ta bo‘lsa, 2 − 2g chiqadi. Shu kashfiyotdan topologiya fani o‘sib chiqqan.\n\n### Hayotiy misol\nFutbol to‘pi 12 ta beshburchak va 20 ta oltiburchakdan tikiladi. Eyler formulasi beshburchaklar aynan 12 ta bo‘lishini isbotlaydi! Kompyuter dasturlari ham 3D modelda yirtiq yoki ortiqcha teshik bor-yo‘qligini shu son bilan tekshiradi.",
        "formulas": [
          {
            "latex": "V - E + F = 2",
            "label": "Har qanday qavariq ko‘pyoq uchun"
          },
          {
            "latex": "\\Delta V = 2,\\; \\Delta E = 3,\\; \\Delta F = 1",
            "label": "Uch qirrali uch kesilganda"
          },
          {
            "latex": "V - E + F = 2 - 2g",
            "label": "g ta teshikli jism uchun"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V - E + F = 2",
          "paramA": {
            "key": "n",
            "label": "Tanlangan jism",
            "unit": "",
            "min": 1,
            "max": 5,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "k",
            "label": "Kesilgan burchaklar soni",
            "unit": "",
            "min": 0,
            "max": 8,
            "step": 1,
            "value": 0
          }
        }
      },
      {
        "code": "19.5",
        "slug": "shar-bolaklari",
        "order": 5,
        "titleUz": "Shar segmenti, qatlami va sektori",
        "titleEn": "Spherical Cap, Zone and Sector",
        "difficulty": "ORTA",
        "summary": "Tarvuzdan bo‘lak kesib oling: qalpoqcha, o‘rtadagi halqa yoki uchi markazdagi konus. Hajm va po‘stloq yuzi darhol hisoblanadi.",
        "keywords": [
          "shar segmenti",
          "shar qatlami",
          "shar sektori",
          "sferik kamar",
          "tarvuz",
          "spherical cap, zone and sector"
        ],
        "theory": "Sharni bitta tekislik bilan kessak, **segment** — qalpoqcha hosil bo‘ladi. Ikkita parallel tekislik orasidagi qism — **shar qatlami**. Segmentga uchi shar markazida bo‘lgan konusni qo‘shsak, **shar sektori** chiqadi, u muzqaymoqli vaflini eslatadi.\n\nSegment hajmi πh²(3R − h)/3. h = R bo‘lsa, yarim shar, h = 2R bo‘lsa, butun shar hajmi 4πR³/3 chiqadi. Sektor hajmi yanada sodda: 2πR²h/3.\n\nEng ajoyibi — sferik qism yuzi. U S = 2πRh ga teng va kesim **qayerdan** olinganiga bog‘liq emas, faqat balandlikka bog‘liq. Bir xil qalinlikda kesilgan apelsin halqalarining po‘stlog‘i teng yuzli: chetidagisi ham, o‘rtadagisi ham. Buni Arximed topgan.\n\n### Hayotiy misol\nGumbaz qoplamasiga ketadigan material, sharsimon idishdagi suyuqlik miqdori, sisternaning dumaloq tubi — hammasi segment formulasi bilan hisoblanadi. Yer yuzida ham shimoliy kenglikning 30° gacha bo‘lgan qismi yarim sharning roppa-rosa yarmini egallaydi.",
        "formulas": [
          {
            "latex": "V_{seg} = \\frac{\\pi h^2 (3R - h)}{3}",
            "label": "Segment hajmi"
          },
          {
            "latex": "V_{sek} = \\frac{2}{3}\\pi R^2 h",
            "label": "Sektor hajmi"
          },
          {
            "latex": "S = 2\\pi R h",
            "label": "Sferik qismining yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V_{seg} = \\frac{\\pi h^2 (3R - h)}{3}",
          "paramA": {
            "key": "h",
            "label": "Bo‘lak balandligi h",
            "unit": "dm",
            "min": 0.25,
            "max": 4,
            "step": 0.25,
            "value": 1
          },
          "paramB": {
            "key": "r",
            "label": "Shar radiusi R",
            "unit": "dm",
            "min": 1,
            "max": 2,
            "step": 0.25,
            "value": 1.75
          }
        }
      },
      {
        "code": "19.6",
        "slug": "tor",
        "order": 6,
        "titleUz": "Tor",
        "titleEn": "Torus",
        "difficulty": "ORTA",
        "summary": "Ponchikning yo‘g‘onligi va halqasini o‘zgartiring, so‘ng uni to‘g‘rilab silindrga aylantiring: hajm formulasi o‘z-o‘zidan chiqadi.",
        "keywords": [
          "tor",
          "ponchik",
          "halqa",
          "Pappus-Gulden teoremasi",
          "qutqaruv chambaragi",
          "torus"
        ],
        "theory": "Doirani uni kesmaydigan o‘q atrofida aylantirsak, **tor** hosil bo‘ladi. Uni ikki son belgilaydi: R — o‘qdan naycha markazigacha masofa, r — naychaning radiusi. R > r bo‘lsa, o‘rtasida teshik qoladi.\n\nTorni qirqib to‘g‘rilaymiz: asosi πr², uzunligi 2πR bo‘lgan silindr chiqadi. Egilganda tashqi tomon cho‘ziladi, ichki tomon esa xuddi shuncha qisqaradi, shuning uchun hajm va sirt o‘zgarmaydi. V = 2π²Rr² va S = 4π²Rr shundan kelib chiqadi.\n\nBu **Pappus–Gulden teoremasining** bir holi: aylanma jism hajmi — shakl yuzi bilan uning og‘irlik markazi bosib o‘tgan yo‘l ko‘paytmasi. Tor topologiyada ham muhim: uning Eyler soni 0, sharda esa 2.\n\n### Hayotiy misol\nPonchik, velosiped shinasi, qutqaruv chambaragi va uzuk — torlar. Transformator o‘zaklari ham tor shaklida: magnit maydon ichida qoladi. Termoyadro reaktori — tokamakda juda qaynoq plazma ham torsimon kamerada aylanib yuradi.",
        "formulas": [
          {
            "latex": "V = \\pi r^2 \\cdot 2\\pi R = 2\\pi^2 R r^2",
            "label": "Hajm: kesim yuzi × markaz yo‘li"
          },
          {
            "latex": "S = 2\\pi r \\cdot 2\\pi R = 4\\pi^2 R r",
            "label": "Sirt: aylana uzunligi × markaz yo‘li"
          },
          {
            "latex": "(\\sqrt{x^2 + y^2} - R)^2 + z^2 = r^2",
            "label": "Tor tenglamasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V = \\pi r^2 \\cdot 2\\pi R = 2\\pi^2 R r^2",
          "paramA": {
            "key": "R",
            "label": "Halqa radiusi R",
            "unit": "cm",
            "min": 2,
            "max": 5,
            "step": 0.25,
            "value": 3.5
          },
          "paramB": {
            "key": "r",
            "label": "Naycha radiusi r",
            "unit": "cm",
            "min": 0.5,
            "max": 2.5,
            "step": 0.25,
            "value": 1.25
          }
        }
      },
      {
        "code": "19.7",
        "slug": "konus-kesimlari",
        "order": 7,
        "titleUz": "Konus kesimlari",
        "titleEn": "Conic Sections",
        "difficulty": "ORTA",
        "summary": "Qo‘sh konusni shisha tekislik bilan kesing va uni asta qiyalating. Doskada aylana ellipsga, ellips parabolaga, parabola giperbolaga aylanadi.",
        "keywords": [
          "konus kesimlari",
          "aylana",
          "ellips",
          "parabola",
          "giperbola",
          "ekssentrisitet",
          "conic sections"
        ],
        "theory": "Konusni tekislik bilan kessak, tekislikning og‘ishiga qarab turli chiziqlar chiqadi. Tekislik o‘qqa tik bo‘lsa — **aylana**, biroz og‘sa — **ellips**.\n\nTekislik konus yasovchisiga **parallel** bo‘lgan yagona holatda **parabola** hosil bo‘ladi: u ochiq, bitta tarmoqli. Bundan ham tik tekislik konusning ikkala yarmini kesadi va ikki tarmoqli **giperbola** chiqadi.\n\nUchala chiziqni bitta son — **ekssentrisitet** e birlashtiradi: aylana uchun 0, ellips uchun 1 dan kichik, parabola uchun 1, giperbola uchun 1 dan katta. Bu yerda e = sin φ/cos α. Bu chiziqlarni ikki ming yil avval Apolloniy o‘rgangan.\n\n### Hayotiy misol\nFonarni devorga qaratib buni uyda ko‘rish mumkin: nur — konus, devor — tekislik. Sayyoralar ellips bo‘ylab, otilgan to‘p parabola bo‘ylab yuradi, Quyosh yonidan bir marta uchib o‘tadigan kometalar esa giperbola chizadi. Sun’iy yo‘ldosh antennasi paraboloid shaklida: barcha nurlarni bitta nuqtaga yig‘adi.",
        "formulas": [
          {
            "latex": "e = \\frac{\\sin \\varphi}{\\cos \\alpha}",
            "label": "Kesim ekssentrisiteti"
          },
          {
            "latex": "e < 1,\\; e = 1,\\; e > 1",
            "label": "Ellips, parabola, giperbola"
          },
          {
            "latex": "r = \\frac{p}{1 + e\\cos\\theta}",
            "label": "Uchala chiziqning umumiy tenglamasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "e = \\frac{\\sin \\varphi}{\\cos \\alpha}",
          "paramA": {
            "key": "f",
            "label": "Tekislikning og‘ishi φ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 5,
            "value": 35
          },
          "paramB": {
            "key": "d",
            "label": "Konus uchigacha masofa d",
            "unit": "dm",
            "min": 0.25,
            "max": 1.75,
            "step": 0.25,
            "value": 0.75
          }
        }
      },
      {
        "code": "19.8",
        "slug": "kopyoq-kesimlari",
        "order": 8,
        "titleUz": "Ko‘pyoqlarning tekislik bilan kesimlari",
        "titleEn": "Plane Sections of Polyhedra",
        "difficulty": "ORTA",
        "summary": "Pishloq bo‘lagini istalgan burchak ostida kesing. Kubdan uchburchak, to‘rtburchak, beshburchak va hatto muntazam oltiburchak chiqarish mumkin.",
        "keywords": [
          "kesim",
          "tekislik",
          "kub",
          "oltiburchak",
          "izlar usuli",
          "ko‘pyoq",
          "plane sections of polyhedra"
        ],
        "theory": "Ko‘pyoqni tekislik kesib o‘tsa, kesimda **ko‘pburchak** chiqadi. Uning har bir tomoni — tekislikning bitta yoq bilan kesishgan kesmasi. Shuning uchun kesim tomonlari soni yoqlar sonidan oshmaydi.\n\nKubda 6 ta yoq bor, demak kesim uchburchakdan oltiburchakkacha bo‘lishi mumkin, yettiburchak chiqmaydi. Tekislik kub markazidan fazoviy diagonalga tik o‘tsa, **muntazam oltiburchak** hosil bo‘ladi.\n\nKesimni chizishda ikki qoida yordam beradi. Birinchisi: bir yoqdagi ikki nuqta to‘g‘ri chiziq bilan tutashtiriladi. Ikkinchisi: tekislik ikki parallel yoqni **parallel** kesmalar bo‘ylab kesadi. Yetishmagan nuqtalar yoq tekisliklari kesishgan chiziqda topiladi, bu izlar usulidir.\n\n### Hayotiy misol\nMe’morlar uyning ichki tuzilishini ko‘rsatish uchun uni xayolan kesadi, shifokorlar esa kompyuter tomografiyasida tanani yupqa kesimlarga ajratib ko‘radi. Geologlar ham konni kesimlar orqali tasvirlaydi. Duradgor taxtani qiya arralaganda chiqadigan shakl ham kesimdir.",
        "formulas": [
          {
            "latex": "n_{kesim} \\le F",
            "label": "Kesim tomonlari yoqlar sonidan oshmaydi"
          },
          {
            "latex": "\\vec n \\cdot \\vec r = d",
            "label": "Kesuvchi tekislik tenglamasi"
          },
          {
            "latex": "\\alpha \\parallel \\beta \\Rightarrow a \\parallel b",
            "label": "Parallel yoqlar parallel kesmalar beradi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "n_{kesim} \\le F",
          "paramA": {
            "key": "t",
            "label": "Tekislikning qiyaligi θ",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 5,
            "value": 30
          },
          "paramB": {
            "key": "d",
            "label": "Markazdan masofa d",
            "unit": "dm",
            "min": -1,
            "max": 1,
            "step": 0.05,
            "value": 0.2
          }
        }
      },
      {
        "code": "19.9",
        "slug": "chiziqlar-joylashuvi",
        "order": 9,
        "titleUz": "Ikki to‘g‘ri chiziq: kesishuvchi, parallel, ayqash",
        "titleEn": "Two Lines: Intersecting, Parallel and Skew",
        "difficulty": "ORTA",
        "summary": "Yo‘l ustidan ko‘prik o‘tkazing. Ko‘prikni ko‘taring va burang: ikki yo‘l qachon kesishadi, qachon parallel, qachon ayqash bo‘lishini ko‘ring.",
        "keywords": [
          "kesishuvchi chiziqlar",
          "parallel chiziqlar",
          "ayqash chiziqlar",
          "ko‘prik",
          "yo‘l o‘tkazgich",
          "two lines: intersecting, parallel and skew"
        ],
        "theory": "Tekislikda ikki to‘g‘ri chiziq yo kesishadi, yo parallel bo‘ladi. Fazoda uchinchi hol ham bor: chiziqlar uchrashmaydi, lekin parallel ham emas. Bunday chiziqlar **ayqash** deyiladi.\n\nFarqni bitta savol hal qiladi: ikkala chiziq orqali **bitta tekislik** o‘tkazish mumkinmi? Kesishuvchi va parallel chiziqlar uchun mumkin. Ayqash chiziqlar uchun esa bunday tekislik yo‘q.\n\nAyqash chiziqlar orasida ham burchak bor: birini o‘ziga parallel ko‘chirib, ikkinchisi bilan kesishtiramiz va burchakni o‘lchaymiz. Ular orasidagi eng qisqa masofa esa ikkalasiga ham tik bo‘lgan yagona kesmadir, sahnada u sariq rangda.\n\n### Hayotiy misol\nYo‘l o‘tkazgichlar aynan shuning uchun quriladi: ayqash yo‘llarda mashinalar to‘xtamay o‘tadi, chorrahada esa svetofor kerak bo‘ladi. Xonaga qarang: shipdagi bir qirra va poldagi unga parallel bo‘lmagan qirra — ayqash chiziqlar. Samolyot yo‘laklari ham balandlik bo‘yicha ajratilgan ayqash chiziqlardir.",
        "formulas": [
          {
            "latex": "a \\cap b = M",
            "label": "Bitta umumiy nuqta"
          },
          {
            "latex": "a \\parallel b",
            "label": "Bir tekislikda, umumiy nuqta yo‘q"
          },
          {
            "latex": "(\\vec{AB},\\; \\vec a,\\; \\vec b) \\ne 0",
            "label": "Ayqashlik sharti: aralash ko‘paytma noldan farqli"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "a \\cap b = M",
          "paramA": {
            "key": "f",
            "label": "Yo‘llar orasidagi burchak",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 5,
            "value": 40
          },
          "paramB": {
            "key": "h",
            "label": "Ko‘prik balandligi h",
            "unit": "m",
            "min": 0,
            "max": 6,
            "step": 0.5,
            "value": 3
          }
        }
      },
      {
        "code": "19.10",
        "slug": "ikki-yoqli-burchak",
        "order": 10,
        "titleUz": "Ikki yoqli burchak",
        "titleEn": "Dihedral Angle",
        "difficulty": "ORTA",
        "summary": "Noutbukni oching va burchagini transportir bilan o‘lchang. Transportir qirraga tik turmasa, u noto‘g‘ri burchakni ko‘rsatadi.",
        "keywords": [
          "ikki yoqli burchak",
          "chiziqli burchak",
          "qirra",
          "yarim tekislik",
          "noutbuk",
          "dihedral angle"
        ],
        "theory": "Umumiy qirradan chiqqan ikki yarim tekislik **ikki yoqli burchak** hosil qiladi. Uni qanday o‘lchaymiz? Qirraning istalgan O nuqtasidan har bir tekislikda qirraga **tik** nur o‘tkazamiz. Shu ikki nur orasidagi burchak — **chiziqli burchak** — ikki yoqli burchakning o‘lchovidir.\n\nTiklik shart. Nurlar qirraga qiya o‘tkazilsa, ular orasidagi burchak kichikroq chiqadi va har xil qiyalikda har xil bo‘ladi. Tik nurlar uchun esa natija O nuqtaning o‘rniga bog‘liq emas.\n\nBir tekislikdagi A nuqtadan ikkinchi tekislikkacha masofa a·sin φ. Ikki tekislik orasidagi burchakni ularning normallari orqali ham topish mumkin: normallar orasidagi burchak shu burchakka teng yoki uni 180° ga to‘ldiradi.\n\n### Hayotiy misol\nNoutbuk ekrani, ochiq kitob, eshik va devor, tom nishablari — hammasi ikki yoqli burchak. Tomchi tomda qor turib qolmasligi uchun nishab burchagini hisoblaydi, kimyogar esa molekuladagi bog‘lar buralishini aynan ikki yoqli burchak bilan ifodalaydi.",
        "formulas": [
          {
            "latex": "\\varphi = \\angle AOB,\\; OA \\perp c,\\; OB \\perp c",
            "label": "Chiziqli burchak"
          },
          {
            "latex": "\\cos \\varphi = \\frac{|\\vec n_1 \\cdot \\vec n_2|}{|\\vec n_1||\\vec n_2|}",
            "label": "Tekisliklar normallari orqali"
          },
          {
            "latex": "S_{pr} = S \\cos \\varphi",
            "label": "Proyeksiya yuzi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\varphi = \\angle AOB,\\; OA \\perp c,\\; OB \\perp c",
          "paramA": {
            "key": "f",
            "label": "Noutbuk ochilishi φ",
            "unit": "°",
            "min": 0,
            "max": 180,
            "step": 5,
            "value": 110
          },
          "paramB": {
            "key": "a",
            "label": "A nuqtaning qirradan masofasi a",
            "unit": "cm",
            "min": 4,
            "max": 20,
            "step": 1,
            "value": 12
          }
        }
      },
      {
        "code": "19.11",
        "slug": "chiziq-tekislik-burchagi",
        "order": 11,
        "titleUz": "To‘g‘ri chiziq va tekislik orasidagi burchak",
        "titleEn": "Angle Between a Line and a Plane",
        "difficulty": "ORTA",
        "summary": "Varrakni balandga uchiring. Ip bilan yer orasidagi burchak — ip va uning soyasi orasidagi burchakdir, yerdagi boshqa chiziqlar bilan burchak esa undan katta.",
        "keywords": [
          "to‘g‘ri chiziq va tekislik burchagi",
          "proyeksiya",
          "uch perpendikulyar",
          "varrak",
          "angle between a line and a plane"
        ],
        "theory": "To‘g‘ri chiziq tekislikni kesib o‘tsa, ular orasidagi burchak qanday aniqlanadi? Chiziqning har bir nuqtasidan tekislikka tik tushiramiz, natijada uning **proyeksiyasi** — «soyasi» hosil bo‘ladi. Chiziq va proyeksiyasi orasidagi burchak chiziq bilan tekislik orasidagi burchakdir.\n\nNega aynan proyeksiya? Chunki tekislikdagi barcha chiziqlar orasida proyeksiya bilan burchak **eng kichik**. Boshqa yo‘nalish uchun cos θ = cos φ·cos ψ, bu yerda ψ — o‘sha yo‘nalishning proyeksiyadan og‘ishi. ψ = 0 bo‘lsa, θ = φ.\n\nOg‘ma uzunligi l, balandligi h va proyeksiyasi c to‘g‘ri burchakli uchburchak hosil qiladi: h² + c² = l². Chiziq tekislikka tik bo‘lsa, burchak 90°, parallel bo‘lsa, 0°.\n\n### Hayotiy misol\nQuyosh tik tepada turganda varrak ipining soyasi aynan proyeksiya bo‘ladi. Narvon qo‘yishda yer bilan burchak 75° atrofida bo‘lishi tavsiya etiladi, eskalatorlar esa 30° qiyalikda quriladi. Quyosh panelini o‘rnatuvchi usta ham nur bilan panel orasidagi burchakni hisoblaydi.",
        "formulas": [
          {
            "latex": "\\sin \\varphi = \\frac{h}{l}",
            "label": "Og‘ma va balandlik"
          },
          {
            "latex": "\\cos \\theta = \\cos \\varphi \\cdot \\cos \\psi",
            "label": "Uch kosinus teoremasi"
          },
          {
            "latex": "\\sin \\varphi = \\frac{|\\vec a \\cdot \\vec n|}{|\\vec a||\\vec n|}",
            "label": "Yo‘naltiruvchi vektor va normal orqali"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\sin \\varphi = \\frac{h}{l}",
          "paramA": {
            "key": "h",
            "label": "Varrak balandligi h",
            "unit": "m",
            "min": 5,
            "max": 28,
            "step": 1,
            "value": 12
          },
          "paramB": {
            "key": "c",
            "label": "Gorizontal masofa c",
            "unit": "m",
            "min": 5,
            "max": 28,
            "step": 1,
            "value": 20
          }
        }
      },
      {
        "code": "19.12",
        "slug": "nuqta-tekislik-masofasi",
        "order": 12,
        "titleUz": "Nuqtadan tekislikkacha masofa",
        "titleEn": "Distance from a Point to a Plane",
        "difficulty": "ORTA",
        "summary": "Dron tom ustida uchib, lazer bilan masofani o‘lchaydi. Eng qisqa yo‘l tik pastga emas, tomga perpendikulyar bo‘ladi.",
        "keywords": [
          "nuqtadan tekislikkacha masofa",
          "perpendikulyar",
          "og‘ma",
          "normal vektor",
          "dron",
          "distance from a point to a plane"
        ],
        "theory": "Nuqtadan tekislikka cheksiz ko‘p kesma o‘tkazish mumkin, ammo ularning eng qisqasi bitta — tekislikka **perpendikulyar** kesma. Uning uzunligi nuqtadan tekislikkacha **masofa** deyiladi.\n\nQolgan kesmalar **og‘malar** deyiladi va ular har doim uzunroq: og‘ma — gipotenuza, perpendikulyar esa katet. Tik pastga tushirilgan ip ham tekislik qiya bo‘lsa, og‘ma bo‘lib qoladi: masofa ρ = v·cos φ.\n\nTekislik Ax + By + Cz + D = 0 tenglama bilan berilsa, masofani darhol hisoblash mumkin: nuqta koordinatalarini tenglamaga qo‘yamiz va normal uzunligiga bo‘lamiz. Ishora esa nuqta tekislikning qaysi tomonida ekanini aytadi.\n\n### Hayotiy misol\nTomni tekshiruvchi dron, avtomobildagi to‘xtash sensori va yerga qo‘nayotgan samolyot shu masofani o‘lchaydi. Kompyuter o‘yinlarida qahramon devor ichiga kirib ketmasligi uchun dastur har kadrda undan devor tekisligigacha masofani hisoblaydi.",
        "formulas": [
          {
            "latex": "\\rho = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}",
            "label": "Masofa formulasi"
          },
          {
            "latex": "\\rho = |\\vec n \\cdot \\vec{MP}|",
            "label": "Birlik normal orqali"
          },
          {
            "latex": "\\rho = v \\cos \\varphi",
            "label": "Tik masofa v bilan bog‘lanishi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\rho = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}",
          "paramA": {
            "key": "f",
            "label": "Tom qiyaligi φ",
            "unit": "°",
            "min": 0,
            "max": 45,
            "step": 5,
            "value": 25
          },
          "paramB": {
            "key": "z",
            "label": "Dron balandligi z",
            "unit": "m",
            "min": 1.5,
            "max": 3,
            "step": 0.25,
            "value": 2
          }
        }
      },
      {
        "code": "19.13",
        "slug": "ayqash-masofa",
        "order": 13,
        "titleUz": "Ayqash chiziqlar orasidagi eng qisqa masofa",
        "titleEn": "Shortest Distance Between Skew Lines",
        "difficulty": "ORTA",
        "summary": "Ikki quvur orasiga teleskopik tirgak qo‘ying va uchlarini suring. Tirgak ikkala quvurga tik bo‘lganda eng qisqa bo‘ladi.",
        "keywords": [
          "ayqash chiziqlar",
          "umumiy perpendikulyar",
          "eng qisqa masofa",
          "aralash ko‘paytma",
          "quvur",
          "shortest distance between skew lines"
        ],
        "theory": "Ikki ayqash chiziq hech qachon uchrashmaydi, lekin bir joyda bir-biriga **eng yaqin** keladi. Shu joyda ularni tutashtiruvchi kesma ikkala chiziqqa ham tik bo‘ladi va **umumiy perpendikulyar** deyiladi. U yagona.\n\nNega aynan tik? Agar kesma chiziqlardan biriga qiya bo‘lsa, uning uchini shu chiziq bo‘ylab sal surib, kesmani qisqartirish mumkin. Qisqartirib bo‘lmaydigan yagona holat — ikkala burchak ham 90° bo‘lgan holat.\n\nMasofani hisoblash uchun a va b yo‘nalishlarning vektor ko‘paytmasi olinadi: u ikkalasiga ham tik yo‘nalishni beradi. Chiziqlardagi istalgan ikki nuqtani tutashtiruvchi vektorning shu yo‘nalishga proyeksiyasi izlangan masofadir. Boshqa usul: bir chiziqdan ikkinchisiga parallel tekislik o‘tkaziladi va unga qadar masofa topiladi.\n\n### Hayotiy misol\nZavod va uylarda quvurlar, kabellar orasidagi xavfsiz masofa shunday tekshiriladi. Aviadispetcher dasturi ikki samolyot yo‘lining eng yaqin nuqtasini, robot qo‘li esa bo‘g‘inlari bir-biriga tegib ketmasligini shu usulda hisoblaydi.",
        "formulas": [
          {
            "latex": "\\rho = \\frac{|(\\vec r_2 - \\vec r_1) \\cdot (\\vec a \\times \\vec b)|}{|\\vec a \\times \\vec b|}",
            "label": "Masofa formulasi"
          },
          {
            "latex": "AB \\perp a,\\; AB \\perp b",
            "label": "Umumiy perpendikulyar"
          },
          {
            "latex": "|AB| \\ge \\rho",
            "label": "Boshqa har qanday kesma uzunroq"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\rho = \\frac{|(\\vec r_2 - \\vec r_1) \\cdot (\\vec a \\times \\vec b)|}{|\\vec a \\times \\vec b|}",
          "paramA": {
            "key": "u",
            "label": "Qizil quvurdagi uch o‘rni",
            "unit": "m",
            "min": -2,
            "max": 3,
            "step": 0.1,
            "value": 0
          },
          "paramB": {
            "key": "v",
            "label": "Ko‘k quvurdagi uch o‘rni",
            "unit": "m",
            "min": -2,
            "max": 3,
            "step": 0.1,
            "value": 0
          }
        }
      },
      {
        "code": "19.14",
        "slug": "ichki-tashqi-shar",
        "order": 14,
        "titleUz": "Ko‘pyoqqa ichki va tashqi chizilgan shar",
        "titleEn": "Inscribed and Circumscribed Spheres",
        "difficulty": "ORTA",
        "summary": "Ko‘pyoq ichidagi sharni puflang. U avval barcha yoqlarga tegadi, keyin barcha uchlardan o‘tadi: shu ikki lahzani aniq toping.",
        "keywords": [
          "ichki chizilgan shar",
          "tashqi chizilgan shar",
          "muntazam ko‘pyoq",
          "radius",
          "urinish",
          "inscribed and circumscribed spheres"
        ],
        "theory": "Shar ko‘pyoqning **barcha yoqlariga** urinsa, u **ichki chizilgan** deyiladi. Ko‘pyoqning **barcha uchlari** sharda yotsa, shar **tashqi chizilgan** bo‘ladi. Muntazam ko‘pyoqda ikkala sharning markazi bitta nuqtada.\n\nIchki radiusni hajm orqali topish mumkin. Markazni uchlar bilan tutashtirsak, ko‘pyoq piramidalarga bo‘linadi: har birining asosi — yoq, balandligi — r. Hajmlarni qo‘shsak, V = S·r/3 chiqadi.\n\nUchinchi shar ham bor: u barcha **qirralarga** urinadi va radiusi oraliqda bo‘ladi. Kub uchun uch radius a/2, a√2/2 va a√3/2. Jism yoqlari ko‘paygan sari r va R bir-biriga yaqinlashadi: ikosaedrda ular nisbati atigi 1,26, tetraedrda esa 3.\n\n### Hayotiy misol\nKepler sayyoralar orbitalarini aynan shunday, ichma-ich joylashgan Platon jismlari va sharlar bilan tushuntirmoqchi bo‘lgan. Bugun bu hisob sovg‘ani qutiga joylashda, qimmatbaho toshni silliqlashda va g‘ovak materialdagi eng katta bo‘shliqni topishda kerak bo‘ladi.",
        "formulas": [
          {
            "latex": "V = \\frac{1}{3} S r",
            "label": "Hajm, sirt va ichki radius"
          },
          {
            "latex": "r_{kub} = \\frac{a}{2},\\; R_{kub} = \\frac{a\\sqrt{3}}{2}",
            "label": "Kub uchun radiuslar"
          },
          {
            "latex": "r_{tetr} = \\frac{a\\sqrt{6}}{12},\\; R = 3r",
            "label": "Tetraedr uchun radiuslar"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V = \\frac{1}{3} S r",
          "paramA": {
            "key": "r",
            "label": "Shar radiusi ρ",
            "unit": "dm",
            "min": 0.2,
            "max": 3,
            "step": 0.05,
            "value": 0.6
          },
          "paramB": {
            "key": "a",
            "label": "Ko‘pyoq qirrasi a",
            "unit": "dm",
            "min": 1,
            "max": 2.5,
            "step": 0.25,
            "value": 2
          }
        }
      },
      {
        "code": "19.15",
        "slug": "kavaleri-prinsipi",
        "order": 15,
        "titleUz": "Kavaleri prinsipi",
        "titleEn": "Cavalieri's Principle",
        "difficulty": "ORTA",
        "summary": "Bitta gorizontal tekislik ikki jismni birga kesadi. Har qanday balandlikda kesimlar yuzi teng chiqadi, demak hajmlar ham teng.",
        "keywords": [
          "Kavaleri prinsipi",
          "kesim yuzi",
          "yarim shar",
          "shar hajmi",
          "tangalar",
          "cavalieri's principle"
        ],
        "theory": "Ikki jismni bir xil balandlikda parallel tekisliklar bilan kesamiz. Agar **har bir** balandlikda kesimlar yuzi teng bo‘lsa, jismlarning hajmi ham teng. Buni XVII asrda italiyalik Bonaventura Kavaleri asosiy qoidaga aylantirgan.\n\nPrinsip shar hajmini hiylasiz topib beradi. Chapda radiusi R bo‘lgan yarim shar, o‘ngda esa o‘rtasidan konus o‘yib olingan silindr turibdi. z balandlikda chapda doira yuzi π(R² − z²), o‘ngda halqa yuzi πR² − πz². Ular teng!\n\nDemak yarim shar hajmi silindrdan konusni ayirganiga teng: πR³ − πR³/3 = 2πR³/3. Butun shar uchun 4πR³/3 chiqadi. Bu usulni Arximed ham sezgan, u shar va silindr rasmini qabr toshiga o‘yishni vasiyat qilgan.\n\n### Hayotiy misol\nTangalar taxlamini qiyshaytiring: shakli o‘zgaradi, hajmi yo‘q. Tomograf ham a’zo hajmini shu fikr bilan o‘lchaydi: yupqa kesimlar yuzini qo‘shib chiqadi. Kemasozlar esa korpus hajmini ko‘ndalang kesimlar bo‘yicha hisoblaydi.",
        "formulas": [
          {
            "latex": "S_1(z) = S_2(z) \\Rightarrow V_1 = V_2",
            "label": "Kavaleri prinsipi"
          },
          {
            "latex": "\\pi(R^2 - z^2) = \\pi R^2 - \\pi z^2",
            "label": "Doira va halqa yuzi teng"
          },
          {
            "latex": "V_{shar} = 2\\left(\\pi R^3 - \\frac{1}{3}\\pi R^3\\right) = \\frac{4}{3}\\pi R^3",
            "label": "Shar hajmining isboti"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "S_1(z) = S_2(z) \\Rightarrow V_1 = V_2",
          "paramA": {
            "key": "z",
            "label": "Kesimning nisbiy balandligi",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0.4
          },
          "paramB": {
            "key": "r",
            "label": "Radius va balandlik R",
            "unit": "dm",
            "min": 1,
            "max": 2,
            "step": 0.25,
            "value": 1.75
          }
        }
      },
      {
        "code": "19.16",
        "slug": "aylanma-jismlar",
        "order": 16,
        "titleUz": "Aylanma jismlar",
        "titleEn": "Solids of Revolution",
        "difficulty": "ORTA",
        "summary": "Kulol charxida ko‘za yasang: yon chiziqni torting, u o‘q atrofida aylanib tayyor idishga aylanadi. Hajmi darhol hisoblanadi.",
        "keywords": [
          "aylanma jism",
          "kulolchilik",
          "ko‘za",
          "yon chiziq",
          "integral",
          "Gulden teoremasi",
          "solids of revolution"
        ],
        "theory": "Tekis shakl o‘q atrofida to‘liq aylansa, **aylanma jism** hosil bo‘ladi. To‘g‘ri to‘rtburchakdan silindr, uchburchakdan konus, yarim doiradan shar, chetdagi doiradan esa tor chiqadi.\n\nHajmni topish uchun jismni yupqa disklarga bo‘lamiz. z balandlikdagi disk radiusi r(z), yuzi πr², qalinligi dz. Hammasini qo‘shsak, **integral** chiqadi: V = π∫r²dz. Yon chiziq sal o‘zgarsa ham, qayta hisoblash qiyin emas.\n\n**Gulden teoremasi** boshqa yo‘l beradi: hajm — shakl yuzi bilan uning og‘irlik markazi yurgan aylana uzunligi ko‘paytmasi. To‘liq bo‘lmagan burilishda hajm burchakka mutanosib bo‘ladi.\n\n### Hayotiy misol\nG‘ijduvon va Rishton kulollari aynan shu geometriya bilan ishlaydi: qo‘l yon chiziqni beradi, charx esa uni aylantiradi. Tokar dastgohida ishlangan ustun, stol oyog‘i, raketa uchi va shisha butilkalar ham aylanma jismlardir.",
        "formulas": [
          {
            "latex": "V = \\pi \\int_0^H r^2(z)\\,dz",
            "label": "Aylanma jism hajmi"
          },
          {
            "latex": "S = 2\\pi \\int_0^H r\\sqrt{1 + r'^2}\\,dz",
            "label": "Yon sirt yuzi"
          },
          {
            "latex": "V = A \\cdot 2\\pi \\rho",
            "label": "Gulden teoremasi: yuza × og‘irlik markazi yo‘li"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V = \\pi \\int_0^H r^2(z)\\,dz",
          "paramA": {
            "key": "a",
            "label": "Tag radiusi",
            "unit": "dm",
            "min": 0.5,
            "max": 2,
            "step": 0.25,
            "value": 1
          },
          "paramB": {
            "key": "b",
            "label": "Qorin radiusi",
            "unit": "dm",
            "min": 0.5,
            "max": 2.5,
            "step": 0.25,
            "value": 1.75
          }
        }
      },
      {
        "code": "19.17",
        "slug": "koordinata-sistemalari",
        "order": 17,
        "titleUz": "Dekart, silindrik va sferik koordinatalar",
        "titleEn": "Cartesian, Cylindrical and Spherical Coordinates",
        "difficulty": "ORTA",
        "summary": "Bitta dronning o‘rnini uch xil usulda yozing. Sistemani almashtirsangiz, uni o‘rab turgan sirtlar ham o‘zgaradi: tekislik, silindr, shar va konus.",
        "keywords": [
          "dekart koordinatalari",
          "silindrik koordinatalar",
          "sferik koordinatalar",
          "azimut",
          "qutb burchagi",
          "cartesian, cylindrical and spherical coordinates"
        ],
        "theory": "Fazodagi nuqtani uch xil usulda yozish mumkin. **Dekart** sistemasida uchta tik masofa: x, y, z. **Silindrik** sistemada o‘qdan masofa ρ, burilish burchagi φ va balandlik z. **Sferik** sistemada markazdan masofa r, qutb burchagi θ va azimut φ.\n\nHar bir koordinatani o‘zgarmas qilib qo‘ysak, sirt hosil bo‘ladi. x = 2 — tekislik, ρ = 2 — silindr, r = 2 — shar, θ = 40° — konus, φ = 40° esa yarim tekislik. Nuqta uchta shunday sirt kesishgan joyda turadi.\n\nQaysi sistema qulay? Masalada o‘q bo‘lsa — silindrik (quvur, sim), markaz bo‘lsa — sferik (sayyora, zaryad), qolgan hollarda dekart. To‘g‘ri tanlov formulani bir necha barobar qisqartiradi.\n\n### Hayotiy misol\nYer yuzidagi kenglik va uzunlik — sferik koordinatalar: kenglik 90° − θ ga teng. Minora krani silindrik sistemada ishlaydi: o‘qi buriladi, aravachasi suriladi, ilgagi tushadi. Radar samolyotgacha masofa va ikki burchakni o‘lchab, sferik koordinatalarni beradi.",
        "formulas": [
          {
            "latex": "x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z",
            "label": "Silindrik sistemadan"
          },
          {
            "latex": "x = r\\sin\\theta\\cos\\varphi,\\; y = r\\sin\\theta\\sin\\varphi,\\; z = r\\cos\\theta",
            "label": "Sferik sistemadan"
          },
          {
            "latex": "r = \\sqrt{x^2 + y^2 + z^2},\\; \\rho = r\\sin\\theta",
            "label": "Teskari bog‘lanish"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z",
          "paramA": {
            "key": "r",
            "label": "Masofa r",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 0.25,
            "value": 3
          },
          "paramB": {
            "key": "f",
            "label": "Azimut φ",
            "unit": "°",
            "min": 0,
            "max": 355,
            "step": 5,
            "value": 40
          }
        }
      },
      {
        "code": "19.18",
        "slug": "parallel-kochirish",
        "order": 18,
        "titleUz": "Parallel ko‘chirish",
        "titleEn": "Translation",
        "difficulty": "OSON",
        "summary": "Kran yordamida konteynerni yuk mashinasiga qo‘ying. Konteynerning hamma nuqtasi bir xil vektorga siljiydi: burilish ham, cho‘zilish ham yo‘q.",
        "keywords": [
          "parallel ko‘chirish",
          "vektor",
          "siljish",
          "kran",
          "konteyner",
          "translation"
        ],
        "theory": "**Parallel ko‘chirish** jismning har bir nuqtasini bir xil yo‘nalishda va bir xil masofaga siljitadi. Uni bitta **vektor** a to‘liq belgilaydi: A nuqta A′ = A + a ga o‘tadi.\n\nBunday siljishda masofalar, burchaklar, yuzlar va hajm o‘zgarmaydi, chiziqlar esa o‘ziga parallel chiziqlarga o‘tadi. Shuning uchun ko‘chirish — **harakat**, ya’ni masofani saqlaydigan almashtirish. Jism burilmaydi ham, ko‘zgudagi aksiga ham aylanmaydi.\n\nKetma-ket ikki ko‘chirish ham ko‘chirish bo‘ladi: vektorlar qo‘shiladi. Tartib muhim emas, avval o‘ngga, keyin yuqoriga yoki aksincha yursangiz ham bir joyga borasiz. Teskari ko‘chirish esa −a vektor bilan bajariladi.\n\n### Hayotiy misol\nLift, konveyer, tokchadagi suriladigan eshik va kran yuki parallel ko‘chadi. Gulqog‘oz va kafel naqshlari bitta bo‘lakni ko‘chirib takrorlashdan hosil bo‘ladi. Kristall panjarasi ham shunday: bitta katak uch yo‘nalishda ko‘chirilib, butun kristallni to‘ldiradi.",
        "formulas": [
          {
            "latex": "A' = A + \\vec a",
            "label": "Har bir nuqta bir xil vektorga siljiydi"
          },
          {
            "latex": "(x;\\, y;\\, z) \\to (x + a_1;\\, y + a_2;\\, z + a_3)",
            "label": "Koordinatalarda"
          },
          {
            "latex": "\\vec a + \\vec b = \\vec b + \\vec a",
            "label": "Ko‘chirishlar tartibi muhim emas"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "A' = A + \\vec a",
          "paramA": {
            "key": "x",
            "label": "a₁ — x bo‘ylab siljish",
            "unit": "m",
            "min": 0,
            "max": 5,
            "step": 0.5,
            "value": 1.5
          },
          "paramB": {
            "key": "y",
            "label": "a₂ — y bo‘ylab siljish",
            "unit": "m",
            "min": 0,
            "max": 3,
            "step": 0.5,
            "value": 1
          }
        }
      },
      {
        "code": "19.19",
        "slug": "oq-atrofida-burish",
        "order": 19,
        "titleUz": "O‘q atrofida burish",
        "titleEn": "Rotation About an Axis",
        "difficulty": "ORTA",
        "summary": "Rangli kubni uch xil o‘q atrofida aylantiring. Qaysi burchakda kub o‘zining dastlabki o‘rniga ustma-ust tushishini toping.",
        "keywords": [
          "burish",
          "aylanish o‘qi",
          "simmetriya o‘qi",
          "Rodrig formulasi",
          "kub",
          "rotation about an axis"
        ],
        "theory": "Fazoda burish uchun **o‘q** va **burchak** kerak. O‘qdagi nuqtalar joyida qoladi, qolganlari esa o‘qqa tik tekislikda aylana bo‘ylab yuradi. Masofalar saqlanadi, demak burish ham harakatdir.\n\nAgar jism φ < 360° burchakka burilganda o‘ziga o‘tsa, o‘q **simmetriya o‘qi** bo‘ladi. 360°/φ soni uning **tartibini** beradi. Kubning yoqlari o‘rtasidan o‘tgan o‘q 4-tartibli (90°), diagonali 3-tartibli (120°), qirralari o‘rtasidan o‘tgani 2-tartibli (180°).\n\nKubda bunday o‘qlar soni 3 + 4 + 6 = 13 ta. Ular kubni o‘z joyiga jami 24 xil usulda qo‘yish imkonini beradi. Istalgan burishni Rodrig formulasi hisoblaydi. Eyler teoremasiga ko‘ra esa ketma-ket ikki burish ham bitta o‘q atrofidagi burishdir.\n\n### Hayotiy misol\nRubik kubi yoqlari 4-tartibli o‘q atrofida aylanadi. Eshik, g‘ildirak, shamol tegirmoni va robot bo‘g‘ini — o‘q atrofida burish. Kristallarda faqat 2, 3, 4 va 6-tartibli o‘qlar uchraydi, qor uchquni shuning uchun olti qirrali.",
        "formulas": [
          {
            "latex": "\\vec r' = \\vec r\\cos\\varphi + (\\vec n \\times \\vec r)\\sin\\varphi + \\vec n(\\vec n \\cdot \\vec r)(1 - \\cos\\varphi)",
            "label": "Rodrig formulasi"
          },
          {
            "latex": "\\varphi_m = \\frac{360°}{m}",
            "label": "m-tartibli simmetriya o‘qi"
          },
          {
            "latex": "3 \\cdot 4 + 4 \\cdot 3 + 6 \\cdot 2 \\to 24",
            "label": "Kubni 24 xil qo‘yish mumkin"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\vec r' = \\vec r\\cos\\varphi + (\\vec n \\times \\vec r)\\sin\\varphi + \\vec n(\\vec n \\cdot \\vec r)(1 - \\cos\\varphi)",
          "paramA": {
            "key": "f",
            "label": "Burilish burchagi φ",
            "unit": "°",
            "min": 0,
            "max": 360,
            "step": 5,
            "value": 35
          },
          "paramB": {
            "key": "n",
            "label": "O‘q turi",
            "unit": "",
            "min": 1,
            "max": 3,
            "step": 1,
            "value": 1
          }
        }
      },
      {
        "code": "19.20",
        "slug": "gomotetiya",
        "order": 20,
        "titleUz": "Gomotetiya va o‘xshashlik",
        "titleEn": "Homothety and Similarity",
        "difficulty": "ORTA",
        "summary": "Markazdan chiqqan nurlar bo‘ylab uychani kattalashtiring, kichraytiring yoki ag‘daring. Uzunlik k marta, yuz k² marta, hajm k³ marta o‘zgaradi.",
        "keywords": [
          "gomotetiya",
          "o‘xshashlik",
          "koeffitsient",
          "masshtab",
          "maket",
          "o‘xshash jismlar",
          "homothety and similarity"
        ],
        "theory": "O nuqta va k soni berilgan. Har bir A nuqtani OA nurda OA′ = k·OA bo‘ladigan A′ nuqtaga o‘tkazamiz. Bu almashtirish **gomotetiya** deyiladi: O — markaz, k — koeffitsient.\n\nk > 1 bo‘lsa, jism kattalashadi, 0 < k < 1 bo‘lsa, kichrayadi. **Manfiy** k da tasvir markazning narigi tomoniga o‘tadi va ag‘dariladi. Burchaklar saqlanadi, har bir chiziq o‘ziga parallel chiziqqa o‘tadi. Gomotetiya va harakat birga **o‘xshashlikni** beradi.\n\nUzunliklar |k| marta, yuzlar k² marta, hajmlar |k|³ marta o‘zgaradi. Bu katta farq: haykalni 2 marta kattalashtirsangiz, bo‘yoq 4 marta, bronza esa 8 marta ko‘p ketadi.\n\n### Hayotiy misol\nShu sababli ulkan chumoli yashay olmaydi: og‘irligi k³ ga, oyoq kesimi esa k² ga o‘sadi va oyoqlari sinadi. Fotoapparat linzasi manfiy k bilan ishlaydi, sensorda tasvir teskari chiqadi. Me’moriy maketlar, xaritalar va 3D printerdagi masshtab ham o‘xshashlikdir.",
        "formulas": [
          {
            "latex": "\\vec{OA'} = k \\cdot \\vec{OA}",
            "label": "Gomotetiya ta’rifi"
          },
          {
            "latex": "\\frac{S'}{S} = k^2,\\; \\frac{V'}{V} = |k|^3",
            "label": "Yuz va hajm nisbati"
          },
          {
            "latex": "k < 0",
            "label": "Tasvir markazning narigi tomonida"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\vec{OA'} = k \\cdot \\vec{OA}",
          "paramA": {
            "key": "k",
            "label": "Koeffitsient k",
            "unit": "",
            "min": -2,
            "max": 2.5,
            "step": 0.25,
            "value": 1.5
          },
          "paramB": {
            "key": "c",
            "label": "Jismning markazdan masofasi",
            "unit": "dm",
            "min": 1,
            "max": 2,
            "step": 0.25,
            "value": 1.25
          }
        }
      },
      {
        "code": "19.21",
        "slug": "aksonometriya-perspektiva",
        "order": 21,
        "titleUz": "Aksonometrik va perspektiv proyeksiyalar",
        "titleEn": "Axonometric and Perspective Projections",
        "difficulty": "ORTA",
        "summary": "Kamerani uycha atrofida yuring: doskada uning chizmasi darhol o‘zgaradi. Parallel nurlar bilan ko‘zdagi tasvir farqini solishtiring.",
        "keywords": [
          "aksonometriya",
          "izometriya",
          "perspektiva",
          "proyeksiya",
          "chizma",
          "qochish nuqtasi",
          "axonometric and perspective projections"
        ],
        "theory": "Hajmli jismni tekis qog‘ozga tushirishning ikki yo‘li bor. **Aksonometriyada** nurlar o‘zaro parallel, shuning uchun parallel chiziqlar rasmda ham parallel qoladi. **Perspektivada** barcha nurlar ko‘zda uchrashadi va uzoqdagi narsa kichikroq ko‘rinadi.\n\nAksonometriyada o‘qlar qiya ko‘ringani uchun qisqaradi. Uch qisqarish koeffitsienti kvadratlarining yig‘indisi doim 2 ga teng. Uchalasi teng bo‘lsa, **izometriya** chiqadi: har biri 0,82, o‘qlar orasidagi burchaklar esa 120°. Bu φ = 45° va balandlik 35° atrofida bo‘ladi.\n\nPerspektivada parallel chiziqlar **qochish nuqtasida** uchrashadi, temir yo‘l relslari ufqda birlashganidek. Ko‘z uzoqlashsa, perspektiva asta-sekin parallel proyeksiyaga aylanadi.\n\n### Hayotiy misol\nMebel yig‘ish qo‘llanmasi, texnik chizma va ko‘p kompyuter o‘yinlari izometriyada chiziladi, chunki undan o‘lcham olish mumkin. Rassomlar, me’morlar va fotoapparat esa perspektivadan foydalanadi: u ko‘z ko‘rganiga yaqin.",
        "formulas": [
          {
            "latex": "k_x^2 + k_y^2 + k_z^2 = 2",
            "label": "Tik aksonometriyada qisqarishlar"
          },
          {
            "latex": "k_x = k_y = k_z \\approx 0{,}82",
            "label": "Izometriya"
          },
          {
            "latex": "m = \\frac{d}{d - w}",
            "label": "Perspektivada yaqin narsa katta"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "k_x^2 + k_y^2 + k_z^2 = 2",
          "paramA": {
            "key": "f",
            "label": "Ko‘zning azimuti φ",
            "unit": "°",
            "min": -180,
            "max": 180,
            "step": 5,
            "value": -60
          },
          "paramB": {
            "key": "t",
            "label": "Ko‘zning balandlik burchagi",
            "unit": "°",
            "min": 0,
            "max": 90,
            "step": 5,
            "value": 20
          }
        }
      },
      {
        "code": "19.22",
        "slug": "soyalar-geometriyasi",
        "order": 22,
        "titleUz": "Soyalar geometriyasi",
        "titleEn": "Geometry of Shadows",
        "difficulty": "ORTA",
        "summary": "Minoraga chiqmasdan uning balandligini toping: tayoq soyasi va minora soyasini solishtirish kifoya. Fonar yonganda esa soyalar boshqacha uzayadi.",
        "keywords": [
          "soya",
          "o‘xshash uchburchaklar",
          "Fales",
          "minora",
          "quyosh balandligi",
          "fonar",
          "geometry of shadows"
        ],
        "theory": "Quyosh juda uzoqda, shuning uchun uning nurlari Yerda deyarli **parallel** keladi. Bir vaqtda turgan barcha tik jismlar soyasi bilan **o‘xshash** uchburchaklar hosil qiladi: H/L nisbat hammasi uchun bir xil.\n\nDemak balandlikni o‘lchash uchun unga chiqish shart emas. Uzunligi ma’lum tayoqni yerga qadang, ikkala soyani o‘lchang va proporsiya tuzing: H = L·h₀/l₀. Miloddan avvalgi VI asrda Fales Misr piramidasi balandligini shunday topgan.\n\nFonar yaqin turadi va nurlari bitta nuqtadan **tarqaladi**. Soya uzunligi endi masofaga ham bog‘liq: L = Hd/(H_f − H). Fonardan uzoqlashsangiz, soyangiz uzayadi, uning ostida esa deyarli yo‘qoladi.\n\n### Hayotiy misol\nQuyosh soati, bino soyasi qo‘shni hovliga tushmasligini tekshiruvchi me’mor, arxeologlarning havodan olingan suratlardagi soyalar bo‘yicha qidiruvi — hammasi shu geometriya. Kino yorituvchisi ham soyani cho‘zish uchun chiroqni pastga tushiradi.",
        "formulas": [
          {
            "latex": "\\frac{H}{L} = \\frac{h_0}{l_0}",
            "label": "Quyosh soyalari: o‘xshash uchburchaklar"
          },
          {
            "latex": "L = \\frac{H}{\\tan \\varphi}",
            "label": "Quyosh balandligi φ bo‘lganda"
          },
          {
            "latex": "L = \\frac{H d}{H_f - H}",
            "label": "Fonar ostidagi soya"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\frac{H}{L} = \\frac{h_0}{l_0}",
          "paramA": {
            "key": "f",
            "label": "Quyosh balandligi φ",
            "unit": "°",
            "min": 25,
            "max": 75,
            "step": 5,
            "value": 35
          },
          "paramB": {
            "key": "h",
            "label": "Minora balandligi H",
            "unit": "m",
            "min": 1,
            "max": 4,
            "step": 0.25,
            "value": 3
          }
        }
      },
      {
        "code": "19.23",
        "slug": "arximed-jismlari",
        "order": 23,
        "titleUz": "Arximed jismlari",
        "titleEn": "Archimedean Solids",
        "difficulty": "ORTA",
        "summary": "Diskni burab 13 ta yarim muntazam jismni ko‘rib chiqing va yoqlarini gul kabi oching. Ularning biri — futbol to‘pi.",
        "keywords": [
          "Arximed jismlari",
          "yarim muntazam ko‘pyoq",
          "futbol to‘pi",
          "kubooktaedr",
          "fulleren",
          "archimedean solids"
        ],
        "theory": "**Arximed jismlari** yoqlari **ikki yoki uch xil** muntazam ko‘pburchakdan iborat qavariq jismlardir. Barcha qirralari teng va har bir uch atrofida yoqlar bir xil tartibda keladi. Ular roppa-rosa **13 ta**.\n\nKo‘pini Platon jismlaridan kesib olish mumkin. Kubning burchaklarini kessak, kesik kub, qirralarning o‘rtasigacha kessak, kubooktaedr chiqadi. Ikosaedrdan esa 12 ta beshburchak va 20 ta oltiburchakli kesik ikosaedr hosil bo‘ladi.\n\nIkkitasi — burama kub va burama dodekaedr — alohida: ularning o‘ng va chap turi bor, xuddi qo‘lqop kabi, ko‘zguda bir-biriga aylanadi. Barcha 13 jism uchun V − E + F = 2 bajariladi.\n\n### Hayotiy misol\nKesik ikosaedr — klassik futbol to‘pi va C₆₀ fulleren molekulasi: 60 ta uglerod atomi uchlarda turadi. Uni kashf qilganlar 1996-yilda Nobel mukofotini olgan. Kubooktaedr shaklida esa sharlar eng zich taxlanadi: har bir apelsinga 12 ta qo‘shni tegib turadi.",
        "formulas": [
          {
            "latex": "V - E + F = 2",
            "label": "Eyler teoremasi bu yerda ham bajariladi"
          },
          {
            "latex": "\\sum \\alpha_i = 360° - \\frac{720°}{V}",
            "label": "Bir uchdagi burchaklar yig‘indisi"
          },
          {
            "latex": "12 \\cdot 5 + 20 \\cdot 6 = 2 \\cdot 90",
            "label": "Futbol to‘pining 90 qirrasi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "V - E + F = 2",
          "paramA": {
            "key": "n",
            "label": "Arximed jismi",
            "unit": "",
            "min": 1,
            "max": 13,
            "step": 1,
            "value": 2
          },
          "paramB": {
            "key": "u",
            "label": "Yoqlarni ajratish",
            "unit": "",
            "min": 0,
            "max": 1,
            "step": 0.05,
            "value": 0
          }
        }
      },
      {
        "code": "19.24",
        "slug": "katalan-dual",
        "order": 24,
        "titleUz": "Katalan jismlari va dual ko‘pyoqlar",
        "titleEn": "Catalan Solids and Dual Polyhedra",
        "difficulty": "ORTA",
        "summary": "Arximed jismining har bir yog‘i ustiga uch qo‘ying: yangi jism — dual chiqadi. Kattaligini moslang, shunda qirralar aniq tik kesishadi.",
        "keywords": [
          "Katalan jismlari",
          "dual ko‘pyoq",
          "rombik dodekaedr",
          "granat",
          "asalari uyasi",
          "catalan solids and dual polyhedra"
        ],
        "theory": "Har bir ko‘pyoqning **dual** jufti bor. Uni yasash uchun har bir yoq ustiga bittadan uch qo‘yamiz va qo‘shni yoqlardagi uchlarni tutashtiramiz. Natijada yoqlar uchlarga, uchlar yoqlarga aylanadi, qirralar soni esa o‘zgarmaydi.\n\nArximed jismlarining duallari **Katalan jismlari** deyiladi, ularni 1865-yilda belgiyalik Ejen Katalan tasvirlagan. Arximed jismida barcha uchlar bir xil, shuning uchun Katalan jismida barcha **yoqlar** bir xil, lekin ular muntazam emas.\n\nAgar ikkala jism qirralarga urinuvchi bitta sharga moslansa, har bir qirra dual qirra bilan **tik burchak ostida** kesishadi. Bir jism yoq va uchigacha bo‘lgan masofalar h·h* = ρ² bilan bog‘langan.\n\n### Hayotiy misol\nKubooktaedrning duali — rombik dodekaedr. Granat kristalli aynan shu shaklda o‘sadi, asalari uyasining tubi ham uch romb bilan yopiladi. Yoqlari bir xil bo‘lgani uchun Katalan jismlaridan 24, 30, 60 va hatto 120 yoqli adolatli o‘yin soqqalari yasaladi.",
        "formulas": [
          {
            "latex": "F^* = V,\\; V^* = F,\\; E^* = E",
            "label": "Yoqlar va uchlar o‘rin almashadi"
          },
          {
            "latex": "h \\cdot h^* = \\rho^2",
            "label": "Yoq va dual uch masofalari"
          },
          {
            "latex": "(P^*)^* = P",
            "label": "Dualning duali — jismning o‘zi"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "F^* = V,\\; V^* = F,\\; E^* = E",
          "paramA": {
            "key": "n",
            "label": "Arximed jismi",
            "unit": "",
            "min": 1,
            "max": 13,
            "step": 1,
            "value": 4
          },
          "paramB": {
            "key": "k",
            "label": "Dual jism o‘lchami",
            "unit": "",
            "min": 0.5,
            "max": 1.25,
            "step": 0.05,
            "value": 0.7
          }
        }
      },
      {
        "code": "19.25",
        "slug": "kepler-puanso",
        "order": 25,
        "titleUz": "Kepler–Puanso jismlari",
        "titleEn": "Kepler–Poinsot Polyhedra",
        "difficulty": "ORTA",
        "summary": "Yulduzsimon jismni yoqma-yoq yig‘ing. Beshburchakli yulduzlar bir-birini kesib o‘tadi, lekin jism baribir muntazam bo‘lib chiqadi.",
        "keywords": [
          "Kepler-Puanso jismlari",
          "yulduzsimon ko‘pyoq",
          "pentagramma",
          "zichlik",
          "muntazam",
          "kepler–poinsot polyhedra"
        ],
        "theory": "Muntazam ko‘pyoqlarda yoqlarning bir-birini **kesib o‘tishiga** ruxsat bersak, beshta Platon jismiga yana to‘rttasi qo‘shiladi. Ikkitasini Kepler (1619), qolgan ikkitasini Puanso (1809) topgan. Koshi 1812-yilda boshqasi yo‘qligini isbotlagan.\n\nIkki xil hol bor. Kichik va katta yulduzli dodekaedrda yoqlar — **pentagrammalar**, ya’ni besh qirrali yulduzlar. Katta dodekaedrda yoqlar oddiy beshburchak, katta ikosaedrda esa uchburchak, ammo uchlaridagi kesimlar yulduz shaklida.\n\nYoqlar ichkarida kesishgan chiziqlar **qirra hisoblanmaydi**. Shunday sanasak, ikki jism uchun V − E + F = −6 chiqadi, chunki yoqlar markazni bir necha marta o‘raydi. O‘rashlar soni **zichlik** deyiladi: 3 yoki 7.\n\n### Hayotiy misol\nVenetsiyadagi San-Marko cherkovi polida XV asr mozaikasida kichik yulduzli dodekaedr bor, demak rassom uni Keplerdan ancha avval chizgan. Bugun ular haykallar, chiroqlar va Rojdestvo yulduzlari shaklida uchraydi. Yulduz naqshlari O‘zbekiston girihlarida ham keng tarqalgan.",
        "formulas": [
          {
            "latex": "\\tfrac{5}{2}\\,5;\\; 5\\,\\tfrac{5}{2};\\; \\tfrac{5}{2}\\,3;\\; 3\\,\\tfrac{5}{2}",
            "label": "To‘rt jismning belgilari"
          },
          {
            "latex": "V - E + F = -6",
            "label": "Ikki jismda Eyler soni 2 emas"
          },
          {
            "latex": "d_V V - E + d_F F = 2D",
            "label": "Keli formulasi, D — zichlik"
          }
        ],
        "sim": {
          "demoType": "vector",
          "accent": "#BE185D",
          "formula": "\\tfrac{5}{2}\\,5;\\; 5\\,\\tfrac{5}{2};\\; \\tfrac{5}{2}\\,3;\\; 3\\,\\tfrac{5}{2}",
          "paramA": {
            "key": "n",
            "label": "Yulduzsimon jism",
            "unit": "",
            "min": 1,
            "max": 4,
            "step": 1,
            "value": 1
          },
          "paramB": {
            "key": "k",
            "label": "Qo‘yilgan yoqlar soni",
            "unit": "",
            "min": 1,
            "max": 20,
            "step": 1,
            "value": 4
          }
        }
      }
    ]
  }
];
