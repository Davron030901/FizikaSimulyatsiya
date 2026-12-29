import type { SectionSeed } from './types';

const ACCENT = '#BE185D';

export const geometriyaOrta: SectionSeed = {
  subject: 'matematika',
  code: '19',
  slug: 'geometriya-orta',
  order: 19,
  titleUz: 'Geometriya: o‘rta',
  titleEn: 'Geometry: intermediate',
  description:
    'Platon jismlari, kesimlar, burchak va masofalar, aylanma jismlar, almashtirishlar, soyalar va yulduzsimon ko‘pyoqlar.',
  icon: 'solid',
  color: ACCENT,
  topics: [
    {
      code: '19.1',
      slug: 'kesik-piramida-konus',
      order: 1,
      titleUz: 'Kesik piramida va kesik konus',
      titleEn: 'Frustum of a Pyramid and of a Cone',
      difficulty: 'ORTA',
      summary: 'Konusning uchini asosga parallel kesib oling. Pastki va ustki o‘lchamni o‘zgartiring: olib tashlangan uchi shaffof bo‘lib ko‘rinib turadi.',
      keywords: ['kesik konus', 'kesik piramida', 'chelak', 'hajm', 'o‘xshashlik', 'frustum of a pyramid and of a cone'],
      theory: `Piramida yoki konusni asosga parallel tekislik bilan kessak, ikki bo‘lak chiqadi: tepada kichik o‘xshash jism, pastda esa **kesik** piramida yoki konus. Uning ikki asosi parallel va bir-biriga o‘xshash.

Hajmni ikki yo‘l bilan topish mumkin. Birinchisi — butun jism hajmidan kesib olingan uchining hajmini ayirish. Ikkinchisi — tayyor formula: V = h(S₁ + S₂ + √(S₁S₂))/3. O‘rtadagi √(S₁S₂) — ikki asos yuzining **o‘rta geometrigi**.

Formulani chegarada tekshiramiz. S₂ = 0 bo‘lsa, piramida hajmi Sh/3 chiqadi. S₂ = S₁ bo‘lsa, prizma hajmi Sh hosil bo‘ladi. Demak bitta formula uchta jismga xizmat qiladi.

### Hayotiy misol
Chelak, stakan, gultuvak va abajur — kesik konuslar: ular bir-birining ichiga kiradi va oson taxlanadi. Qadimgi misrliklar kesik piramida hajmini to‘rt ming yil avval bilishgan, bu Moskva papirusida yozilgan. Muhandislar bu formula bilan kotlovandan qancha tuproq chiqishini hisoblaydi.`,
      formulas: [
        { latex: 'V = \\frac{h}{3}(S_1 + S_2 + \\sqrt{S_1 S_2})', label: 'Kesik jism hajmi' },
        { latex: 'V = \\frac{\\pi h}{3}(R^2 + r^2 + Rr)', label: 'Kesik konus hajmi' },
        { latex: 'H = \\frac{h a}{a - b}', label: 'To‘liq jism balandligi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\frac{h}{3}(S_1 + S_2 + \\sqrt{S_1 S_2})',
        paramA: { key: 'a', label: 'Pastki asos o‘lchami a', unit: 'dm', min: 1, max: 4, step: 0.5, value: 3.5 },
        paramB: { key: 'b', label: 'Ustki asos o‘lchami b', unit: 'dm', min: 0.5, max: 4, step: 0.5, value: 1.5 },
      },
    },
    {
      code: '19.2',
      slug: 'qiya-prizma-silindr',
      order: 2,
      titleUz: 'Qiya prizma va qiya silindr',
      titleEn: 'Oblique Prism and Oblique Cylinder',
      difficulty: 'ORTA',
      summary: 'Kartalar yoki tangalar taxlamini yonga suring. Shakli qiyshayadi, ammo balandlik o‘zgarmasa, hajm ham o‘zgarmaydi.',
      keywords: ['qiya prizma', 'qiya silindr', 'balandlik', 'yon qirra', 'taxlam', 'oblique prism and oblique cylinder'],
      theory: `Yon qirralari asosga tik bo‘lmagan prizma **qiya prizma** deyiladi. Yasovchilari og‘ma silindr esa **qiya silindr**. Ularning ikki asosi teng va parallel, faqat biri ikkinchisining ustida turmaydi.

Hajm formulasi o‘zgarmaydi: V = S·h. Ammo h — yon qirra uzunligi emas, asoslar orasidagi **tik masofa**. Yon qirra l har doim h dan uzun yoki unga teng, ular h = l·sin α bilan bog‘langan.

Nega hajm saqlanadi? Taxlamni siljitganda har bir karta o‘z shaklini ham, qalinligini ham saqlaydi. Barcha kartalar hajmining yig‘indisi esa o‘zgarmaydi. Bu fikr Kavaleri prinsipi deb ataladi. Yon sirt esa kattalashadi, chunki yon yoqlar cho‘zilgan parallelogrammlarga aylanadi.

### Hayotiy misol
Kitoblar yonboshlab qolgan tokchani yoki suruvchi konveyerdagi taxta taxlamini ko‘z oldingizga keltiring. Piza minorasi ham og‘ma silindrga o‘xshaydi: og‘gani bilan ichidagi joy kamaymagan. Eskalator yo‘lagi va qiya shaxtalar hajmi ham shu qoida bilan topiladi.`,
      formulas: [
        { latex: 'V = S_{asos} \\cdot h', label: 'Hajm: balandlik tik o‘lchanadi' },
        { latex: 'l = \\sqrt{h^2 + x^2}', label: 'Yon qirra uzunligi' },
        { latex: 'h = l \\cdot \\sin \\alpha', label: 'Qirra va balandlik bog‘lanishi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = S_{asos} \\cdot h',
        paramA: { key: 'h', label: 'Taxlam balandligi h', unit: 'dm', min: 1, max: 4, step: 0.25, value: 2.5 },
        paramB: { key: 'x', label: 'Yuqori asosning siljishi x', unit: 'dm', min: -2.5, max: 2.5, step: 0.25, value: 0.5 },
      },
    },
    {
      code: '19.3',
      slug: 'platon-jismlari',
      order: 3,
      titleUz: 'Platon jismlari',
      titleEn: 'Platonic Solids',
      difficulty: 'ORTA',
      summary: 'Beshta muntazam ko‘pyoqni qo‘lga oling, qirrasini cho‘zing va yoqlarini gul kabi oching. Nega ular aynan beshta ekanini uchidagi burchaklar aytadi.',
      keywords: ['Platon jismlari', 'muntazam ko‘pyoq', 'tetraedr', 'kub', 'oktaedr', 'dodekaedr', 'ikosaedr', 'platonic solids'],
      theory: `Barcha yoqlari bir xil muntazam ko‘pburchak, har bir uchida bir xil sondagi yoq uchrashadigan qavariq jism **muntazam ko‘pyoq** deyiladi. Bunday jismlar atigi beshta: tetraedr, kub, oktaedr, dodekaedr va ikosaedr.

Sababi sodda. Uchda kamida uchta yoq uchrashadi va ular yassi burchaklarining yig‘indisi 360° dan **kichik** bo‘lishi shart, aks holda uch tekis bo‘lib qoladi. Uchburchakdan 3, 4 yoki 5 ta (180°, 240°, 300°), kvadratdan 3 ta (270°), beshburchakdan 3 ta (324°) yaraydi. Oltiburchakda 3 · 120° = 360° — u faqat pol qoplamasiga yaraydi.

Kub bilan oktaedr, dodekaedr bilan ikosaedr bir-biriga **dual**: birining yoqlari soni ikkinchisining uchlari soniga teng. Tetraedr o‘ziga dual.

### Hayotiy misol
O‘yin soqqalari, osh tuzi kristallari (kub), olmos va kvars bilan bog‘liq oktaedr shakllari, ko‘plab viruslarning ikosaedr qobig‘i — tabiat va texnikadagi muntazam ko‘pyoqlar. Virus uchun bu qulay: qobiq bir xil oqsil bo‘laklaridan yig‘iladi.`,
      formulas: [
        { latex: 'q \\cdot \\frac{180°(p - 2)}{p} < 360°', label: 'Bir uchda q ta p burchak uchrashadi' },
        { latex: 'pF = 2E = qV', label: 'Qirralarni ikki usulda sanash' },
        { latex: 'V_{kub} = a^3,\\; V_{tetr} = \\frac{a^3}{6\\sqrt{2}}', label: 'Kub va tetraedr hajmi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'q \\cdot \\frac{180°(p - 2)}{p} < 360°',
        paramA: { key: 'n', label: 'Jism raqami', unit: '', min: 1, max: 5, step: 1, value: 2 },
        paramB: { key: 'a', label: 'Qirra uzunligi a', unit: 'dm', min: 1, max: 3, step: 0.25, value: 2 },
      },
    },
    {
      code: '19.4',
      slug: 'eyler-teoremasi',
      order: 4,
      titleUz: 'Eyler teoremasi: V − E + F = 2',
      titleEn: "Euler's Formula: V − E + F = 2",
      difficulty: 'ORTA',
      summary: 'Jismning burchaklarini pichoq bilan birma-bir kesing. Uchlar, qirralar va yoqlar soni o‘zgaradi, lekin V − E + F joyidan qimirlamaydi.',
      keywords: ['Eyler teoremasi', 'Eyler soni', 'ko‘pyoq', 'topologiya', 'teshik', 'tor', "euler's formula: v − e + f = 2"],
      theory: `Har qanday qavariq ko‘pyoqning uchlarini (V), qirralarini (E) va yoqlarini (F) sanang. V − E + F har doim **2** chiqadi. Buni XVIII asrda Leonard Eyler payqagan.

Nega shunday ekanini kesish orqali ko‘ramiz. Kubning bir burchagini kessangiz, bitta uch o‘rniga uchta yangi uch paydo bo‘ladi (V ga +2), uchta yangi qirra (E ga +3) va bitta yangi yoq (F ga +1) qo‘shiladi. Yig‘indi: 2 − 3 + 1 = 0. Demak son o‘zgarmaydi.

Bu son shakl yoki o‘lchamga bog‘liq emas, faqat jismning **tuzilishiga** bog‘liq. Romda teshik bor, shuning uchun uning Eyler soni 0. Teshiklar g ta bo‘lsa, 2 − 2g chiqadi. Shu kashfiyotdan topologiya fani o‘sib chiqqan.

### Hayotiy misol
Futbol to‘pi 12 ta beshburchak va 20 ta oltiburchakdan tikiladi. Eyler formulasi beshburchaklar aynan 12 ta bo‘lishini isbotlaydi! Kompyuter dasturlari ham 3D modelda yirtiq yoki ortiqcha teshik bor-yo‘qligini shu son bilan tekshiradi.`,
      formulas: [
        { latex: 'V - E + F = 2', label: 'Har qanday qavariq ko‘pyoq uchun' },
        { latex: '\\Delta V = 2,\\; \\Delta E = 3,\\; \\Delta F = 1', label: 'Uch qirrali uch kesilganda' },
        { latex: 'V - E + F = 2 - 2g', label: 'g ta teshikli jism uchun' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V - E + F = 2',
        paramA: { key: 'n', label: 'Tanlangan jism', unit: '', min: 1, max: 5, step: 1, value: 2 },
        paramB: { key: 'k', label: 'Kesilgan burchaklar soni', unit: '', min: 0, max: 8, step: 1, value: 0 },
      },
    },
    {
      code: '19.5',
      slug: 'shar-bolaklari',
      order: 5,
      titleUz: 'Shar segmenti, qatlami va sektori',
      titleEn: 'Spherical Cap, Zone and Sector',
      difficulty: 'ORTA',
      summary: 'Tarvuzdan bo‘lak kesib oling: qalpoqcha, o‘rtadagi halqa yoki uchi markazdagi konus. Hajm va po‘stloq yuzi darhol hisoblanadi.',
      keywords: ['shar segmenti', 'shar qatlami', 'shar sektori', 'sferik kamar', 'tarvuz', 'spherical cap, zone and sector'],
      theory: `Sharni bitta tekislik bilan kessak, **segment** — qalpoqcha hosil bo‘ladi. Ikkita parallel tekislik orasidagi qism — **shar qatlami**. Segmentga uchi shar markazida bo‘lgan konusni qo‘shsak, **shar sektori** chiqadi, u muzqaymoqli vaflini eslatadi.

Segment hajmi πh²(3R − h)/3. h = R bo‘lsa, yarim shar, h = 2R bo‘lsa, butun shar hajmi 4πR³/3 chiqadi. Sektor hajmi yanada sodda: 2πR²h/3.

Eng ajoyibi — sferik qism yuzi. U S = 2πRh ga teng va kesim **qayerdan** olinganiga bog‘liq emas, faqat balandlikka bog‘liq. Bir xil qalinlikda kesilgan apelsin halqalarining po‘stlog‘i teng yuzli: chetidagisi ham, o‘rtadagisi ham. Buni Arximed topgan.

### Hayotiy misol
Gumbaz qoplamasiga ketadigan material, sharsimon idishdagi suyuqlik miqdori, sisternaning dumaloq tubi — hammasi segment formulasi bilan hisoblanadi. Yer yuzida ham shimoliy kenglikning 30° gacha bo‘lgan qismi yarim sharning roppa-rosa yarmini egallaydi.`,
      formulas: [
        { latex: 'V_{seg} = \\frac{\\pi h^2 (3R - h)}{3}', label: 'Segment hajmi' },
        { latex: 'V_{sek} = \\frac{2}{3}\\pi R^2 h', label: 'Sektor hajmi' },
        { latex: 'S = 2\\pi R h', label: 'Sferik qismining yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V_{seg} = \\frac{\\pi h^2 (3R - h)}{3}',
        paramA: { key: 'h', label: 'Bo‘lak balandligi h', unit: 'dm', min: 0.25, max: 4, step: 0.25, value: 1 },
        paramB: { key: 'r', label: 'Shar radiusi R', unit: 'dm', min: 1, max: 2, step: 0.25, value: 1.75 },
      },
    },
    {
      code: '19.6',
      slug: 'tor',
      order: 6,
      titleUz: 'Tor: hajmi va yuzi',
      titleEn: 'Torus: Volume and Surface',
      difficulty: 'ORTA',
      summary: 'Ponchikning yo‘g‘onligi va halqasini o‘zgartiring, so‘ng uni to‘g‘rilab silindrga aylantiring: hajm formulasi o‘z-o‘zidan chiqadi.',
      keywords: ['tor', 'ponchik', 'halqa', 'Pappus-Gulden teoremasi', 'qutqaruv chambaragi', 'torus: volume and surface'],
      theory: `Doirani uni kesmaydigan o‘q atrofida aylantirsak, **tor** hosil bo‘ladi. Uni ikki son belgilaydi: R — o‘qdan naycha markazigacha masofa, r — naychaning radiusi. R > r bo‘lsa, o‘rtasida teshik qoladi.

Torni qirqib to‘g‘rilaymiz: asosi πr², uzunligi 2πR bo‘lgan silindr chiqadi. Egilganda tashqi tomon cho‘ziladi, ichki tomon esa xuddi shuncha qisqaradi, shuning uchun hajm va sirt o‘zgarmaydi. V = 2π²Rr² va S = 4π²Rr shundan kelib chiqadi.

Bu **Pappus–Gulden teoremasining** bir holi: aylanma jism hajmi — shakl yuzi bilan uning og‘irlik markazi bosib o‘tgan yo‘l ko‘paytmasi. Tor topologiyada ham muhim: uning Eyler soni 0, sharda esa 2.

### Hayotiy misol
Ponchik, velosiped shinasi, qutqaruv chambaragi va uzuk — torlar. Transformator o‘zaklari ham tor shaklida: magnit maydon ichida qoladi. Termoyadro reaktori — tokamakda juda qaynoq plazma ham torsimon kamerada aylanib yuradi.`,
      formulas: [
        { latex: 'V = \\pi r^2 \\cdot 2\\pi R = 2\\pi^2 R r^2', label: 'Hajm: kesim yuzi × markaz yo‘li' },
        { latex: 'S = 2\\pi r \\cdot 2\\pi R = 4\\pi^2 R r', label: 'Sirt: aylana uzunligi × markaz yo‘li' },
        { latex: '(\\sqrt{x^2 + y^2} - R)^2 + z^2 = r^2', label: 'Tor tenglamasi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\pi r^2 \\cdot 2\\pi R = 2\\pi^2 R r^2',
        paramA: { key: 'R', label: 'Halqa radiusi R', unit: 'cm', min: 2, max: 5, step: 0.25, value: 3.5 },
        paramB: { key: 'r', label: 'Naycha radiusi r', unit: 'cm', min: 0.5, max: 2.5, step: 0.25, value: 1.25 },
      },
    },
    {
      code: '19.7',
      slug: 'konus-kesimlari',
      order: 7,
      titleUz: 'Konus kesimlari',
      titleEn: 'Conic Sections',
      difficulty: 'ORTA',
      summary: 'Qo‘sh konusni shisha tekislik bilan kesing va uni asta qiyalating. Doskada aylana ellipsga, ellips parabolaga, parabola giperbolaga aylanadi.',
      keywords: ['konus kesimlari', 'aylana', 'ellips', 'parabola', 'giperbola', 'ekssentrisitet', 'conic sections'],
      theory: `Konusni tekislik bilan kessak, tekislikning og‘ishiga qarab turli chiziqlar chiqadi. Tekislik o‘qqa tik bo‘lsa — **aylana**, biroz og‘sa — **ellips**.

Tekislik konus yasovchisiga **parallel** bo‘lgan yagona holatda **parabola** hosil bo‘ladi: u ochiq, bitta tarmoqli. Bundan ham tik tekislik konusning ikkala yarmini kesadi va ikki tarmoqli **giperbola** chiqadi.

Uchala chiziqni bitta son — **ekssentrisitet** e birlashtiradi: aylana uchun 0, ellips uchun 1 dan kichik, parabola uchun 1, giperbola uchun 1 dan katta. Bu yerda e = sin φ/cos α. Bu chiziqlarni ikki ming yil avval Apolloniy o‘rgangan.

### Hayotiy misol
Fonarni devorga qaratib buni uyda ko‘rish mumkin: nur — konus, devor — tekislik. Sayyoralar ellips bo‘ylab, otilgan to‘p parabola bo‘ylab yuradi, Quyosh yonidan bir marta uchib o‘tadigan kometalar esa giperbola chizadi. Sun’iy yo‘ldosh antennasi paraboloid shaklida: barcha nurlarni bitta nuqtaga yig‘adi.`,
      formulas: [
        { latex: 'e = \\frac{\\sin \\varphi}{\\cos \\alpha}', label: 'Kesim ekssentrisiteti' },
        { latex: 'e < 1,\\; e = 1,\\; e > 1', label: 'Ellips, parabola, giperbola' },
        { latex: 'r = \\frac{p}{1 + e\\cos\\theta}', label: 'Uchala chiziqning umumiy tenglamasi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'e = \\frac{\\sin \\varphi}{\\cos \\alpha}',
        paramA: { key: 'f', label: 'Tekislikning og‘ishi φ', unit: '°', min: 0, max: 90, step: 5, value: 35 },
        paramB: { key: 'd', label: 'Konus uchigacha masofa d', unit: 'dm', min: 0.25, max: 1.75, step: 0.25, value: 0.75 },
      },
    },
    {
      code: '19.8',
      slug: 'kopyoq-kesimlari',
      order: 8,
      titleUz: 'Ko‘pyoqlarning tekislik bilan kesimlari',
      titleEn: 'Plane Sections of Polyhedra',
      difficulty: 'ORTA',
      summary: 'Pishloq bo‘lagini istalgan burchak ostida kesing. Kubdan uchburchak, to‘rtburchak, beshburchak va hatto muntazam oltiburchak chiqarish mumkin.',
      keywords: ['kesim', 'tekislik', 'kub', 'oltiburchak', 'izlar usuli', 'ko‘pyoq', 'plane sections of polyhedra'],
      theory: `Ko‘pyoqni tekislik kesib o‘tsa, kesimda **ko‘pburchak** chiqadi. Uning har bir tomoni — tekislikning bitta yoq bilan kesishgan kesmasi. Shuning uchun kesim tomonlari soni yoqlar sonidan oshmaydi.

Kubda 6 ta yoq bor, demak kesim uchburchakdan oltiburchakkacha bo‘lishi mumkin, yettiburchak chiqmaydi. Tekislik kub markazidan fazoviy diagonalga tik o‘tsa, **muntazam oltiburchak** hosil bo‘ladi.

Kesimni chizishda ikki qoida yordam beradi. Birinchisi: bir yoqdagi ikki nuqta to‘g‘ri chiziq bilan tutashtiriladi. Ikkinchisi: tekislik ikki parallel yoqni **parallel** kesmalar bo‘ylab kesadi. Yetishmagan nuqtalar yoq tekisliklari kesishgan chiziqda topiladi, bu izlar usulidir.

### Hayotiy misol
Me’morlar uyning ichki tuzilishini ko‘rsatish uchun uni xayolan kesadi, shifokorlar esa kompyuter tomografiyasida tanani yupqa kesimlarga ajratib ko‘radi. Geologlar ham konni kesimlar orqali tasvirlaydi. Duradgor taxtani qiya arralaganda chiqadigan shakl ham kesimdir.`,
      formulas: [
        { latex: 'n_{kesim} \\le F', label: 'Kesim tomonlari yoqlar sonidan oshmaydi' },
        { latex: '\\vec n \\cdot \\vec r = d', label: 'Kesuvchi tekislik tenglamasi' },
        { latex: '\\alpha \\parallel \\beta \\Rightarrow a \\parallel b', label: 'Parallel yoqlar parallel kesmalar beradi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'n_{kesim} \\le F',
        paramA: { key: 't', label: 'Tekislikning qiyaligi θ', unit: '°', min: 0, max: 90, step: 5, value: 30 },
        paramB: { key: 'd', label: 'Markazdan masofa d', unit: 'dm', min: -1, max: 1, step: 0.05, value: 0.2 },
      },
    },
    {
      code: '19.9',
      slug: 'chiziqlar-joylashuvi',
      order: 9,
      titleUz: 'Ikki to‘g‘ri chiziq: kesishuvchi, parallel, ayqash',
      titleEn: 'Two Lines: Intersecting, Parallel and Skew',
      difficulty: 'ORTA',
      summary: 'Yo‘l ustidan ko‘prik o‘tkazing. Ko‘prikni ko‘taring va burang: ikki yo‘l qachon kesishadi, qachon parallel, qachon ayqash bo‘lishini ko‘ring.',
      keywords: ['kesishuvchi chiziqlar', 'parallel chiziqlar', 'ayqash chiziqlar', 'ko‘prik', 'yo‘l o‘tkazgich', 'two lines: intersecting, parallel and skew'],
      theory: `Tekislikda ikki to‘g‘ri chiziq yo kesishadi, yo parallel bo‘ladi. Fazoda uchinchi hol ham bor: chiziqlar uchrashmaydi, lekin parallel ham emas. Bunday chiziqlar **ayqash** deyiladi.

Farqni bitta savol hal qiladi: ikkala chiziq orqali **bitta tekislik** o‘tkazish mumkinmi? Kesishuvchi va parallel chiziqlar uchun mumkin. Ayqash chiziqlar uchun esa bunday tekislik yo‘q.

Ayqash chiziqlar orasida ham burchak bor: birini o‘ziga parallel ko‘chirib, ikkinchisi bilan kesishtiramiz va burchakni o‘lchaymiz. Ular orasidagi eng qisqa masofa esa ikkalasiga ham tik bo‘lgan yagona kesmadir, sahnada u sariq rangda.

### Hayotiy misol
Yo‘l o‘tkazgichlar aynan shuning uchun quriladi: ayqash yo‘llarda mashinalar to‘xtamay o‘tadi, chorrahada esa svetofor kerak bo‘ladi. Xonaga qarang: shipdagi bir qirra va poldagi unga parallel bo‘lmagan qirra — ayqash chiziqlar. Samolyot yo‘laklari ham balandlik bo‘yicha ajratilgan ayqash chiziqlardir.`,
      formulas: [
        { latex: 'a \\cap b = M', label: 'Bitta umumiy nuqta' },
        { latex: 'a \\parallel b', label: 'Bir tekislikda, umumiy nuqta yo‘q' },
        { latex: '(\\vec{AB},\\; \\vec a,\\; \\vec b) \\ne 0', label: 'Ayqashlik sharti: aralash ko‘paytma noldan farqli' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'a \\cap b = M',
        paramA: { key: 'f', label: 'Yo‘llar orasidagi burchak', unit: '°', min: 0, max: 90, step: 5, value: 40 },
        paramB: { key: 'h', label: 'Ko‘prik balandligi h', unit: 'm', min: 0, max: 6, step: 0.5, value: 3 },
      },
    },
    {
      code: '19.10',
      slug: 'ikki-yoqli-burchak',
      order: 10,
      titleUz: 'Ikki yoqli burchak',
      titleEn: 'Dihedral Angle',
      difficulty: 'ORTA',
      summary: 'Noutbukni oching va burchagini transportir bilan o‘lchang. Transportir qirraga tik turmasa, u noto‘g‘ri burchakni ko‘rsatadi.',
      keywords: ['ikki yoqli burchak', 'chiziqli burchak', 'qirra', 'yarim tekislik', 'noutbuk', 'dihedral angle'],
      theory: `Umumiy qirradan chiqqan ikki yarim tekislik **ikki yoqli burchak** hosil qiladi. Uni qanday o‘lchaymiz? Qirraning istalgan O nuqtasidan har bir tekislikda qirraga **tik** nur o‘tkazamiz. Shu ikki nur orasidagi burchak — **chiziqli burchak** — ikki yoqli burchakning o‘lchovidir.

Tiklik shart. Nurlar qirraga qiya o‘tkazilsa, ular orasidagi burchak kichikroq chiqadi va har xil qiyalikda har xil bo‘ladi. Tik nurlar uchun esa natija O nuqtaning o‘rniga bog‘liq emas.

Bir tekislikdagi A nuqtadan ikkinchi tekislikkacha masofa a·sin φ. Ikki tekislik orasidagi burchakni ularning normallari orqali ham topish mumkin: normallar orasidagi burchak shu burchakka teng yoki uni 180° ga to‘ldiradi.

### Hayotiy misol
Noutbuk ekrani, ochiq kitob, eshik va devor, tom nishablari — hammasi ikki yoqli burchak. Tomchi tomda qor turib qolmasligi uchun nishab burchagini hisoblaydi, kimyogar esa molekuladagi bog‘lar buralishini aynan ikki yoqli burchak bilan ifodalaydi.`,
      formulas: [
        { latex: '\\varphi = \\angle AOB,\\; OA \\perp c,\\; OB \\perp c', label: 'Chiziqli burchak' },
        { latex: '\\cos \\varphi = \\frac{|\\vec n_1 \\cdot \\vec n_2|}{|\\vec n_1||\\vec n_2|}', label: 'Tekisliklar normallari orqali' },
        { latex: 'S_{pr} = S \\cos \\varphi', label: 'Proyeksiya yuzi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\varphi = \\angle AOB,\\; OA \\perp c,\\; OB \\perp c',
        paramA: { key: 'f', label: 'Noutbuk ochilishi φ', unit: '°', min: 0, max: 180, step: 5, value: 110 },
        paramB: { key: 'a', label: 'A nuqtaning qirradan masofasi a', unit: 'cm', min: 4, max: 20, step: 1, value: 12 },
      },
    },
    {
      code: '19.11',
      slug: 'chiziq-tekislik-burchagi',
      order: 11,
      titleUz: 'To‘g‘ri chiziq va tekislik orasidagi burchak',
      titleEn: 'Angle Between a Line and a Plane',
      difficulty: 'ORTA',
      summary: 'Varrakni balandga uchiring. Ip bilan yer orasidagi burchak — ip va uning soyasi orasidagi burchakdir, yerdagi boshqa chiziqlar bilan burchak esa undan katta.',
      keywords: ['to‘g‘ri chiziq va tekislik burchagi', 'proyeksiya', 'uch perpendikulyar', 'varrak', 'angle between a line and a plane'],
      theory: `To‘g‘ri chiziq tekislikni kesib o‘tsa, ular orasidagi burchak qanday aniqlanadi? Chiziqning har bir nuqtasidan tekislikka tik tushiramiz, natijada uning **proyeksiyasi** — «soyasi» hosil bo‘ladi. Chiziq va proyeksiyasi orasidagi burchak chiziq bilan tekislik orasidagi burchakdir.

Nega aynan proyeksiya? Chunki tekislikdagi barcha chiziqlar orasida proyeksiya bilan burchak **eng kichik**. Boshqa yo‘nalish uchun cos θ = cos φ·cos ψ, bu yerda ψ — o‘sha yo‘nalishning proyeksiyadan og‘ishi. ψ = 0 bo‘lsa, θ = φ.

Og‘ma uzunligi l, balandligi h va proyeksiyasi c to‘g‘ri burchakli uchburchak hosil qiladi: h² + c² = l². Chiziq tekislikka tik bo‘lsa, burchak 90°, parallel bo‘lsa, 0°.

### Hayotiy misol
Quyosh tik tepada turganda varrak ipining soyasi aynan proyeksiya bo‘ladi. Narvon qo‘yishda yer bilan burchak 75° atrofida bo‘lishi tavsiya etiladi, eskalatorlar esa 30° qiyalikda quriladi. Quyosh panelini o‘rnatuvchi usta ham nur bilan panel orasidagi burchakni hisoblaydi.`,
      formulas: [
        { latex: '\\sin \\varphi = \\frac{h}{l}', label: 'Og‘ma va balandlik' },
        { latex: '\\cos \\theta = \\cos \\varphi \\cdot \\cos \\psi', label: 'Uch kosinus teoremasi' },
        { latex: '\\sin \\varphi = \\frac{|\\vec a \\cdot \\vec n|}{|\\vec a||\\vec n|}', label: 'Yo‘naltiruvchi vektor va normal orqali' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\sin \\varphi = \\frac{h}{l}',
        paramA: { key: 'h', label: 'Varrak balandligi h', unit: 'm', min: 5, max: 28, step: 1, value: 12 },
        paramB: { key: 'c', label: 'Gorizontal masofa c', unit: 'm', min: 5, max: 28, step: 1, value: 20 },
      },
    },
    {
      code: '19.12',
      slug: 'nuqta-tekislik-masofasi',
      order: 12,
      titleUz: 'Nuqtadan tekislikkacha masofa',
      titleEn: 'Distance from a Point to a Plane',
      difficulty: 'ORTA',
      summary: 'Dron tom ustida uchib, lazer bilan masofani o‘lchaydi. Eng qisqa yo‘l tik pastga emas, tomga perpendikulyar bo‘ladi.',
      keywords: ['nuqtadan tekislikkacha masofa', 'perpendikulyar', 'og‘ma', 'normal vektor', 'dron', 'distance from a point to a plane'],
      theory: `Nuqtadan tekislikka cheksiz ko‘p kesma o‘tkazish mumkin, ammo ularning eng qisqasi bitta — tekislikka **perpendikulyar** kesma. Uning uzunligi nuqtadan tekislikkacha **masofa** deyiladi.

Qolgan kesmalar **og‘malar** deyiladi va ular har doim uzunroq: og‘ma — gipotenuza, perpendikulyar esa katet. Tik pastga tushirilgan ip ham tekislik qiya bo‘lsa, og‘ma bo‘lib qoladi: masofa ρ = v·cos φ.

Tekislik Ax + By + Cz + D = 0 tenglama bilan berilsa, masofani darhol hisoblash mumkin: nuqta koordinatalarini tenglamaga qo‘yamiz va normal uzunligiga bo‘lamiz. Ishora esa nuqta tekislikning qaysi tomonida ekanini aytadi.

### Hayotiy misol
Tomni tekshiruvchi dron, avtomobildagi to‘xtash sensori va yerga qo‘nayotgan samolyot shu masofani o‘lchaydi. Kompyuter o‘yinlarida qahramon devor ichiga kirib ketmasligi uchun dastur har kadrda undan devor tekisligigacha masofani hisoblaydi.`,
      formulas: [
        { latex: '\\rho = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}', label: 'Masofa formulasi' },
        { latex: '\\rho = |\\vec n \\cdot \\vec{MP}|', label: 'Birlik normal orqali' },
        { latex: '\\rho = v \\cos \\varphi', label: 'Tik masofa v bilan bog‘lanishi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\rho = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}',
        paramA: { key: 'f', label: 'Tom qiyaligi φ', unit: '°', min: 0, max: 45, step: 5, value: 25 },
        paramB: { key: 'z', label: 'Dron balandligi z', unit: 'm', min: 1.5, max: 3, step: 0.25, value: 2 },
      },
    },
    {
      code: '19.13',
      slug: 'ayqash-masofa',
      order: 13,
      titleUz: 'Ayqash chiziqlar orasidagi eng qisqa masofa',
      titleEn: 'Shortest Distance Between Skew Lines',
      difficulty: 'ORTA',
      summary: 'Ikki quvur orasiga teleskopik tirgak qo‘ying va uchlarini suring. Tirgak ikkala quvurga tik bo‘lganda eng qisqa bo‘ladi.',
      keywords: ['ayqash chiziqlar', 'umumiy perpendikulyar', 'eng qisqa masofa', 'aralash ko‘paytma', 'quvur', 'shortest distance between skew lines'],
      theory: `Ikki ayqash chiziq hech qachon uchrashmaydi, lekin bir joyda bir-biriga **eng yaqin** keladi. Shu joyda ularni tutashtiruvchi kesma ikkala chiziqqa ham tik bo‘ladi va **umumiy perpendikulyar** deyiladi. U yagona.

Nega aynan tik? Agar kesma chiziqlardan biriga qiya bo‘lsa, uning uchini shu chiziq bo‘ylab sal surib, kesmani qisqartirish mumkin. Qisqartirib bo‘lmaydigan yagona holat — ikkala burchak ham 90° bo‘lgan holat.

Masofani hisoblash uchun a va b yo‘nalishlarning vektor ko‘paytmasi olinadi: u ikkalasiga ham tik yo‘nalishni beradi. Chiziqlardagi istalgan ikki nuqtani tutashtiruvchi vektorning shu yo‘nalishga proyeksiyasi izlangan masofadir. Boshqa usul: bir chiziqdan ikkinchisiga parallel tekislik o‘tkaziladi va unga qadar masofa topiladi.

### Hayotiy misol
Zavod va uylarda quvurlar, kabellar orasidagi xavfsiz masofa shunday tekshiriladi. Aviadispetcher dasturi ikki samolyot yo‘lining eng yaqin nuqtasini, robot qo‘li esa bo‘g‘inlari bir-biriga tegib ketmasligini shu usulda hisoblaydi.`,
      formulas: [
        { latex: '\\rho = \\frac{|(\\vec r_2 - \\vec r_1) \\cdot (\\vec a \\times \\vec b)|}{|\\vec a \\times \\vec b|}', label: 'Masofa formulasi' },
        { latex: 'AB \\perp a,\\; AB \\perp b', label: 'Umumiy perpendikulyar' },
        { latex: '|AB| \\ge \\rho', label: 'Boshqa har qanday kesma uzunroq' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\rho = \\frac{|(\\vec r_2 - \\vec r_1) \\cdot (\\vec a \\times \\vec b)|}{|\\vec a \\times \\vec b|}',
        paramA: { key: 'u', label: 'Qizil quvurdagi uch o‘rni', unit: 'm', min: -2, max: 3, step: 0.1, value: 0 },
        paramB: { key: 'v', label: 'Ko‘k quvurdagi uch o‘rni', unit: 'm', min: -2, max: 3, step: 0.1, value: 0 },
      },
    },
    {
      code: '19.14',
      slug: 'ichki-tashqi-shar',
      order: 14,
      titleUz: 'Ko‘pyoqqa ichki va tashqi chizilgan shar',
      titleEn: 'Inscribed and Circumscribed Spheres',
      difficulty: 'ORTA',
      summary: 'Ko‘pyoq ichidagi sharni puflang. U avval barcha yoqlarga tegadi, keyin barcha uchlardan o‘tadi: shu ikki lahzani aniq toping.',
      keywords: ['ichki chizilgan shar', 'tashqi chizilgan shar', 'muntazam ko‘pyoq', 'radius', 'urinish', 'inscribed and circumscribed spheres'],
      theory: `Shar ko‘pyoqning **barcha yoqlariga** urinsa, u **ichki chizilgan** deyiladi. Ko‘pyoqning **barcha uchlari** sharda yotsa, shar **tashqi chizilgan** bo‘ladi. Muntazam ko‘pyoqda ikkala sharning markazi bitta nuqtada.

Ichki radiusni hajm orqali topish mumkin. Markazni uchlar bilan tutashtirsak, ko‘pyoq piramidalarga bo‘linadi: har birining asosi — yoq, balandligi — r. Hajmlarni qo‘shsak, V = S·r/3 chiqadi.

Uchinchi shar ham bor: u barcha **qirralarga** urinadi va radiusi oraliqda bo‘ladi. Kub uchun uch radius a/2, a√2/2 va a√3/2. Jism yoqlari ko‘paygan sari r va R bir-biriga yaqinlashadi: ikosaedrda ular nisbati atigi 1,26, tetraedrda esa 3.

### Hayotiy misol
Kepler sayyoralar orbitalarini aynan shunday, ichma-ich joylashgan Platon jismlari va sharlar bilan tushuntirmoqchi bo‘lgan. Bugun bu hisob sovg‘ani qutiga joylashda, qimmatbaho toshni silliqlashda va g‘ovak materialdagi eng katta bo‘shliqni topishda kerak bo‘ladi.`,
      formulas: [
        { latex: 'V = \\frac{1}{3} S r', label: 'Hajm, sirt va ichki radius' },
        { latex: 'r_{kub} = \\frac{a}{2},\\; R_{kub} = \\frac{a\\sqrt{3}}{2}', label: 'Kub uchun radiuslar' },
        { latex: 'r_{tetr} = \\frac{a\\sqrt{6}}{12},\\; R = 3r', label: 'Tetraedr uchun radiuslar' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\frac{1}{3} S r',
        paramA: { key: 'r', label: 'Shar radiusi ρ', unit: 'dm', min: 0.2, max: 3, step: 0.05, value: 0.6 },
        paramB: { key: 'a', label: 'Ko‘pyoq qirrasi a', unit: 'dm', min: 1, max: 2.5, step: 0.25, value: 2 },
      },
    },
    {
      code: '19.15',
      slug: 'kavaleri-prinsipi',
      order: 15,
      titleUz: 'Kavaleri prinsipi',
      titleEn: "Cavalieri's Principle",
      difficulty: 'ORTA',
      summary: 'Bitta gorizontal tekislik ikki jismni birga kesadi. Har qanday balandlikda kesimlar yuzi teng chiqadi, demak hajmlar ham teng.',
      keywords: ['Kavaleri prinsipi', 'kesim yuzi', 'yarim shar', 'shar hajmi', 'tangalar', "cavalieri's principle"],
      theory: `Ikki jismni bir xil balandlikda parallel tekisliklar bilan kesamiz. Agar **har bir** balandlikda kesimlar yuzi teng bo‘lsa, jismlarning hajmi ham teng. Buni XVII asrda italiyalik Bonaventura Kavaleri asosiy qoidaga aylantirgan.

Prinsip shar hajmini hiylasiz topib beradi. Chapda radiusi R bo‘lgan yarim shar, o‘ngda esa o‘rtasidan konus o‘yib olingan silindr turibdi. z balandlikda chapda doira yuzi π(R² − z²), o‘ngda halqa yuzi πR² − πz². Ular teng!

Demak yarim shar hajmi silindrdan konusni ayirganiga teng: πR³ − πR³/3 = 2πR³/3. Butun shar uchun 4πR³/3 chiqadi. Bu usulni Arximed ham sezgan, u shar va silindr rasmini qabr toshiga o‘yishni vasiyat qilgan.

### Hayotiy misol
Tangalar taxlamini qiyshaytiring: shakli o‘zgaradi, hajmi yo‘q. Tomograf ham a’zo hajmini shu fikr bilan o‘lchaydi: yupqa kesimlar yuzini qo‘shib chiqadi. Kemasozlar esa korpus hajmini ko‘ndalang kesimlar bo‘yicha hisoblaydi.`,
      formulas: [
        { latex: 'S_1(z) = S_2(z) \\Rightarrow V_1 = V_2', label: 'Kavaleri prinsipi' },
        { latex: '\\pi(R^2 - z^2) = \\pi R^2 - \\pi z^2', label: 'Doira va halqa yuzi teng' },
        { latex: 'V_{shar} = 2\\left(\\pi R^3 - \\frac{1}{3}\\pi R^3\\right) = \\frac{4}{3}\\pi R^3', label: 'Shar hajmining isboti' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'S_1(z) = S_2(z) \\Rightarrow V_1 = V_2',
        paramA: { key: 'z', label: 'Kesimning nisbiy balandligi', unit: '', min: 0, max: 1, step: 0.05, value: 0.4 },
        paramB: { key: 'r', label: 'Radius va balandlik R', unit: 'dm', min: 1, max: 2, step: 0.25, value: 1.75 },
      },
    },
    {
      code: '19.16',
      slug: 'aylanma-jismlar',
      order: 16,
      titleUz: 'Aylanma jismlar',
      titleEn: 'Solids of Revolution',
      difficulty: 'ORTA',
      summary: 'Kulol charxida ko‘za yasang: yon chiziqni torting, u o‘q atrofida aylanib tayyor idishga aylanadi. Hajmi darhol hisoblanadi.',
      keywords: ['aylanma jism', 'kulolchilik', 'ko‘za', 'yon chiziq', 'integral', 'Gulden teoremasi', 'solids of revolution'],
      theory: `Tekis shakl o‘q atrofida to‘liq aylansa, **aylanma jism** hosil bo‘ladi. To‘g‘ri to‘rtburchakdan silindr, uchburchakdan konus, yarim doiradan shar, chetdagi doiradan esa tor chiqadi.

Hajmni topish uchun jismni yupqa disklarga bo‘lamiz. z balandlikdagi disk radiusi r(z), yuzi πr², qalinligi dz. Hammasini qo‘shsak, **integral** chiqadi: V = π∫r²dz. Yon chiziq sal o‘zgarsa ham, qayta hisoblash qiyin emas.

**Gulden teoremasi** boshqa yo‘l beradi: hajm — shakl yuzi bilan uning og‘irlik markazi yurgan aylana uzunligi ko‘paytmasi. To‘liq bo‘lmagan burilishda hajm burchakka mutanosib bo‘ladi.

### Hayotiy misol
G‘ijduvon va Rishton kulollari aynan shu geometriya bilan ishlaydi: qo‘l yon chiziqni beradi, charx esa uni aylantiradi. Tokar dastgohida ishlangan ustun, stol oyog‘i, raketa uchi va shisha butilkalar ham aylanma jismlardir.`,
      formulas: [
        { latex: 'V = \\pi \\int_0^H r^2(z)\\,dz', label: 'Aylanma jism hajmi' },
        { latex: "S = 2\\pi \\int_0^H r\\sqrt{1 + r'^2}\\,dz", label: 'Yon sirt yuzi' },
        { latex: 'V = A \\cdot 2\\pi \\rho', label: 'Gulden teoremasi: yuza × og‘irlik markazi yo‘li' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V = \\pi \\int_0^H r^2(z)\\,dz',
        paramA: { key: 'a', label: 'Tag radiusi', unit: 'dm', min: 0.5, max: 2, step: 0.25, value: 1 },
        paramB: { key: 'b', label: 'Qorin radiusi', unit: 'dm', min: 0.5, max: 2.5, step: 0.25, value: 1.75 },
      },
    },
    {
      code: '19.17',
      slug: 'koordinata-sistemalari',
      order: 17,
      titleUz: 'Dekart, silindrik va sferik koordinatalar',
      titleEn: 'Cartesian, Cylindrical and Spherical Coordinates',
      difficulty: 'ORTA',
      summary: 'Bitta dronning o‘rnini uch xil usulda yozing. Sistemani almashtirsangiz, uni o‘rab turgan sirtlar ham o‘zgaradi: tekislik, silindr, shar va konus.',
      keywords: ['dekart koordinatalari', 'silindrik koordinatalar', 'sferik koordinatalar', 'azimut', 'qutb burchagi', 'cartesian, cylindrical and spherical coordinates'],
      theory: `Fazodagi nuqtani uch xil usulda yozish mumkin. **Dekart** sistemasida uchta tik masofa: x, y, z. **Silindrik** sistemada o‘qdan masofa ρ, burilish burchagi φ va balandlik z. **Sferik** sistemada markazdan masofa r, qutb burchagi θ va azimut φ.

Har bir koordinatani o‘zgarmas qilib qo‘ysak, sirt hosil bo‘ladi. x = 2 — tekislik, ρ = 2 — silindr, r = 2 — shar, θ = 40° — konus, φ = 40° esa yarim tekislik. Nuqta uchta shunday sirt kesishgan joyda turadi.

Qaysi sistema qulay? Masalada o‘q bo‘lsa — silindrik (quvur, sim), markaz bo‘lsa — sferik (sayyora, zaryad), qolgan hollarda dekart. To‘g‘ri tanlov formulani bir necha barobar qisqartiradi.

### Hayotiy misol
Yer yuzidagi kenglik va uzunlik — sferik koordinatalar: kenglik 90° − θ ga teng. Minora krani silindrik sistemada ishlaydi: o‘qi buriladi, aravachasi suriladi, ilgagi tushadi. Radar samolyotgacha masofa va ikki burchakni o‘lchab, sferik koordinatalarni beradi.`,
      formulas: [
        { latex: 'x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z', label: 'Silindrik sistemadan' },
        { latex: 'x = r\\sin\\theta\\cos\\varphi,\\; y = r\\sin\\theta\\sin\\varphi,\\; z = r\\cos\\theta', label: 'Sferik sistemadan' },
        { latex: 'r = \\sqrt{x^2 + y^2 + z^2},\\; \\rho = r\\sin\\theta', label: 'Teskari bog‘lanish' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z',
        paramA: { key: 'r', label: 'Masofa r', unit: '', min: 1, max: 4, step: 0.25, value: 3 },
        paramB: { key: 'f', label: 'Azimut φ', unit: '°', min: 0, max: 355, step: 5, value: 40 },
      },
    },
    {
      code: '19.18',
      slug: 'parallel-kochirish',
      order: 18,
      titleUz: 'Parallel ko‘chirish',
      titleEn: 'Translation',
      difficulty: 'OSON',
      summary: 'Kran yordamida konteynerni yuk mashinasiga qo‘ying. Konteynerning hamma nuqtasi bir xil vektorga siljiydi: burilish ham, cho‘zilish ham yo‘q.',
      keywords: ['parallel ko‘chirish', 'vektor', 'siljish', 'kran', 'konteyner', 'translation'],
      theory: `**Parallel ko‘chirish** jismning har bir nuqtasini bir xil yo‘nalishda va bir xil masofaga siljitadi. Uni bitta **vektor** a to‘liq belgilaydi: A nuqta A′ = A + a ga o‘tadi.

Bunday siljishda masofalar, burchaklar, yuzlar va hajm o‘zgarmaydi, chiziqlar esa o‘ziga parallel chiziqlarga o‘tadi. Shuning uchun ko‘chirish — **harakat**, ya’ni masofani saqlaydigan almashtirish. Jism burilmaydi ham, ko‘zgudagi aksiga ham aylanmaydi.

Ketma-ket ikki ko‘chirish ham ko‘chirish bo‘ladi: vektorlar qo‘shiladi. Tartib muhim emas, avval o‘ngga, keyin yuqoriga yoki aksincha yursangiz ham bir joyga borasiz. Teskari ko‘chirish esa −a vektor bilan bajariladi.

### Hayotiy misol
Lift, konveyer, tokchadagi suriladigan eshik va kran yuki parallel ko‘chadi. Gulqog‘oz va kafel naqshlari bitta bo‘lakni ko‘chirib takrorlashdan hosil bo‘ladi. Kristall panjarasi ham shunday: bitta katak uch yo‘nalishda ko‘chirilib, butun kristallni to‘ldiradi.`,
      formulas: [
        { latex: "A' = A + \\vec a", label: 'Har bir nuqta bir xil vektorga siljiydi' },
        { latex: '(x;\\, y;\\, z) \\to (x + a_1;\\, y + a_2;\\, z + a_3)', label: 'Koordinatalarda' },
        { latex: '\\vec a + \\vec b = \\vec b + \\vec a', label: 'Ko‘chirishlar tartibi muhim emas' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: "A' = A + \\vec a",
        paramA: { key: 'x', label: 'a₁ — x bo‘ylab siljish', unit: 'm', min: 0, max: 5, step: 0.5, value: 1.5 },
        paramB: { key: 'y', label: 'a₂ — y bo‘ylab siljish', unit: 'm', min: 0, max: 3, step: 0.5, value: 1 },
      },
    },
    {
      code: '19.19',
      slug: 'oq-atrofida-burish',
      order: 19,
      titleUz: 'O‘q atrofida burish',
      titleEn: 'Rotation About an Axis',
      difficulty: 'ORTA',
      summary: 'Rangli kubni uch xil o‘q atrofida aylantiring. Qaysi burchakda kub o‘zining dastlabki o‘rniga ustma-ust tushishini toping.',
      keywords: ['burish', 'aylanish o‘qi', 'simmetriya o‘qi', 'Rodrig formulasi', 'kub', 'rotation about an axis'],
      theory: `Fazoda burish uchun **o‘q** va **burchak** kerak. O‘qdagi nuqtalar joyida qoladi, qolganlari esa o‘qqa tik tekislikda aylana bo‘ylab yuradi. Masofalar saqlanadi, demak burish ham harakatdir.

Agar jism φ < 360° burchakka burilganda o‘ziga o‘tsa, o‘q **simmetriya o‘qi** bo‘ladi. 360°/φ soni uning **tartibini** beradi. Kubning yoqlari o‘rtasidan o‘tgan o‘q 4-tartibli (90°), diagonali 3-tartibli (120°), qirralari o‘rtasidan o‘tgani 2-tartibli (180°).

Kubda bunday o‘qlar soni 3 + 4 + 6 = 13 ta. Ular kubni o‘z joyiga jami 24 xil usulda qo‘yish imkonini beradi. Istalgan burishni Rodrig formulasi hisoblaydi. Eyler teoremasiga ko‘ra esa ketma-ket ikki burish ham bitta o‘q atrofidagi burishdir.

### Hayotiy misol
Rubik kubi yoqlari 4-tartibli o‘q atrofida aylanadi. Eshik, g‘ildirak, shamol tegirmoni va robot bo‘g‘ini — o‘q atrofida burish. Kristallarda faqat 2, 3, 4 va 6-tartibli o‘qlar uchraydi, qor uchquni shuning uchun olti qirrali.`,
      formulas: [
        { latex: "\\vec r' = \\vec r\\cos\\varphi + (\\vec n \\times \\vec r)\\sin\\varphi + \\vec n(\\vec n \\cdot \\vec r)(1 - \\cos\\varphi)", label: 'Rodrig formulasi' },
        { latex: '\\varphi_m = \\frac{360°}{m}', label: 'm-tartibli simmetriya o‘qi' },
        { latex: '3 \\cdot 4 + 4 \\cdot 3 + 6 \\cdot 2 \\to 24', label: 'Kubni 24 xil qo‘yish mumkin' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: "\\vec r' = \\vec r\\cos\\varphi + (\\vec n \\times \\vec r)\\sin\\varphi + \\vec n(\\vec n \\cdot \\vec r)(1 - \\cos\\varphi)",
        paramA: { key: 'f', label: 'Burilish burchagi φ', unit: '°', min: 0, max: 360, step: 5, value: 35 },
        paramB: { key: 'n', label: 'O‘q turi', unit: '', min: 1, max: 3, step: 1, value: 1 },
      },
    },
    {
      code: '19.20',
      slug: 'gomotetiya',
      order: 20,
      titleUz: 'Gomotetiya va o‘xshashlik',
      titleEn: 'Homothety and Similarity',
      difficulty: 'ORTA',
      summary: 'Markazdan chiqqan nurlar bo‘ylab uychani kattalashtiring, kichraytiring yoki ag‘daring. Uzunlik k marta, yuz k² marta, hajm k³ marta o‘zgaradi.',
      keywords: ['gomotetiya', 'o‘xshashlik', 'koeffitsient', 'masshtab', 'maket', 'o‘xshash jismlar', 'homothety and similarity'],
      theory: `O nuqta va k soni berilgan. Har bir A nuqtani OA nurda OA′ = k·OA bo‘ladigan A′ nuqtaga o‘tkazamiz. Bu almashtirish **gomotetiya** deyiladi: O — markaz, k — koeffitsient.

k > 1 bo‘lsa, jism kattalashadi, 0 < k < 1 bo‘lsa, kichrayadi. **Manfiy** k da tasvir markazning narigi tomoniga o‘tadi va ag‘dariladi. Burchaklar saqlanadi, har bir chiziq o‘ziga parallel chiziqqa o‘tadi. Gomotetiya va harakat birga **o‘xshashlikni** beradi.

Uzunliklar |k| marta, yuzlar k² marta, hajmlar |k|³ marta o‘zgaradi. Bu katta farq: haykalni 2 marta kattalashtirsangiz, bo‘yoq 4 marta, bronza esa 8 marta ko‘p ketadi.

### Hayotiy misol
Shu sababli ulkan chumoli yashay olmaydi: og‘irligi k³ ga, oyoq kesimi esa k² ga o‘sadi va oyoqlari sinadi. Fotoapparat linzasi manfiy k bilan ishlaydi, sensorda tasvir teskari chiqadi. Me’moriy maketlar, xaritalar va 3D printerdagi masshtab ham o‘xshashlikdir.`,
      formulas: [
        { latex: "\\vec{OA'} = k \\cdot \\vec{OA}", label: 'Gomotetiya ta’rifi' },
        { latex: "\\frac{S'}{S} = k^2,\\; \\frac{V'}{V} = |k|^3", label: 'Yuz va hajm nisbati' },
        { latex: 'k < 0', label: 'Tasvir markazning narigi tomonida' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: "\\vec{OA'} = k \\cdot \\vec{OA}",
        paramA: { key: 'k', label: 'Koeffitsient k', unit: '', min: -2, max: 2.5, step: 0.25, value: 1.5 },
        paramB: { key: 'c', label: 'Jismning markazdan masofasi', unit: 'dm', min: 1, max: 2, step: 0.25, value: 1.25 },
      },
    },
    {
      code: '19.21',
      slug: 'aksonometriya-perspektiva',
      order: 21,
      titleUz: 'Aksonometrik va perspektiv proyeksiyalar',
      titleEn: 'Axonometric and Perspective Projections',
      difficulty: 'ORTA',
      summary: 'Kamerani uycha atrofida yuring: doskada uning chizmasi darhol o‘zgaradi. Parallel nurlar bilan ko‘zdagi tasvir farqini solishtiring.',
      keywords: ['aksonometriya', 'izometriya', 'perspektiva', 'proyeksiya', 'chizma', 'qochish nuqtasi', 'axonometric and perspective projections'],
      theory: `Hajmli jismni tekis qog‘ozga tushirishning ikki yo‘li bor. **Aksonometriyada** nurlar o‘zaro parallel, shuning uchun parallel chiziqlar rasmda ham parallel qoladi. **Perspektivada** barcha nurlar ko‘zda uchrashadi va uzoqdagi narsa kichikroq ko‘rinadi.

Aksonometriyada o‘qlar qiya ko‘ringani uchun qisqaradi. Uch qisqarish koeffitsienti kvadratlarining yig‘indisi doim 2 ga teng. Uchalasi teng bo‘lsa, **izometriya** chiqadi: har biri 0,82, o‘qlar orasidagi burchaklar esa 120°. Bu φ = 45° va balandlik 35° atrofida bo‘ladi.

Perspektivada parallel chiziqlar **qochish nuqtasida** uchrashadi, temir yo‘l relslari ufqda birlashganidek. Ko‘z uzoqlashsa, perspektiva asta-sekin parallel proyeksiyaga aylanadi.

### Hayotiy misol
Mebel yig‘ish qo‘llanmasi, texnik chizma va ko‘p kompyuter o‘yinlari izometriyada chiziladi, chunki undan o‘lcham olish mumkin. Rassomlar, me’morlar va fotoapparat esa perspektivadan foydalanadi: u ko‘z ko‘rganiga yaqin.`,
      formulas: [
        { latex: 'k_x^2 + k_y^2 + k_z^2 = 2', label: 'Tik aksonometriyada qisqarishlar' },
        { latex: 'k_x = k_y = k_z \\approx 0{,}82', label: 'Izometriya' },
        { latex: 'm = \\frac{d}{d - w}', label: 'Perspektivada yaqin narsa katta' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'k_x^2 + k_y^2 + k_z^2 = 2',
        paramA: { key: 'f', label: 'Ko‘zning azimuti φ', unit: '°', min: -180, max: 180, step: 5, value: -60 },
        paramB: { key: 't', label: 'Ko‘zning balandlik burchagi', unit: '°', min: 0, max: 90, step: 5, value: 20 },
      },
    },
    {
      code: '19.22',
      slug: 'soyalar-geometriyasi',
      order: 22,
      titleUz: 'Soyalar geometriyasi',
      titleEn: 'Geometry of Shadows',
      difficulty: 'ORTA',
      summary: 'Minoraga chiqmasdan uning balandligini toping: tayoq soyasi va minora soyasini solishtirish kifoya. Fonar yonganda esa soyalar boshqacha uzayadi.',
      keywords: ['soya', 'o‘xshash uchburchaklar', 'Fales', 'minora', 'quyosh balandligi', 'fonar', 'geometry of shadows'],
      theory: `Quyosh juda uzoqda, shuning uchun uning nurlari Yerda deyarli **parallel** keladi. Bir vaqtda turgan barcha tik jismlar soyasi bilan **o‘xshash** uchburchaklar hosil qiladi: H/L nisbat hammasi uchun bir xil.

Demak balandlikni o‘lchash uchun unga chiqish shart emas. Uzunligi ma’lum tayoqni yerga qadang, ikkala soyani o‘lchang va proporsiya tuzing: H = L·h₀/l₀. Miloddan avvalgi VI asrda Fales Misr piramidasi balandligini shunday topgan.

Fonar yaqin turadi va nurlari bitta nuqtadan **tarqaladi**. Soya uzunligi endi masofaga ham bog‘liq: L = Hd/(H_f − H). Fonardan uzoqlashsangiz, soyangiz uzayadi, uning ostida esa deyarli yo‘qoladi.

### Hayotiy misol
Quyosh soati, bino soyasi qo‘shni hovliga tushmasligini tekshiruvchi me’mor, arxeologlarning havodan olingan suratlardagi soyalar bo‘yicha qidiruvi — hammasi shu geometriya. Kino yorituvchisi ham soyani cho‘zish uchun chiroqni pastga tushiradi.`,
      formulas: [
        { latex: '\\frac{H}{L} = \\frac{h_0}{l_0}', label: 'Quyosh soyalari: o‘xshash uchburchaklar' },
        { latex: 'L = \\frac{H}{\\tan \\varphi}', label: 'Quyosh balandligi φ bo‘lganda' },
        { latex: 'L = \\frac{H d}{H_f - H}', label: 'Fonar ostidagi soya' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\frac{H}{L} = \\frac{h_0}{l_0}',
        paramA: { key: 'f', label: 'Quyosh balandligi φ', unit: '°', min: 25, max: 75, step: 5, value: 35 },
        paramB: { key: 'h', label: 'Minora balandligi H', unit: 'm', min: 1, max: 4, step: 0.25, value: 3 },
      },
    },
    {
      code: '19.23',
      slug: 'arximed-jismlari',
      order: 23,
      titleUz: 'Arximed jismlari',
      titleEn: 'Archimedean Solids',
      difficulty: 'ORTA',
      summary: 'Diskni burab 13 ta yarim muntazam jismni ko‘rib chiqing va yoqlarini gul kabi oching. Ularning biri — futbol to‘pi.',
      keywords: ['Arximed jismlari', 'yarim muntazam ko‘pyoq', 'futbol to‘pi', 'kubooktaedr', 'fulleren', 'archimedean solids'],
      theory: `**Arximed jismlari** yoqlari **ikki yoki uch xil** muntazam ko‘pburchakdan iborat qavariq jismlardir. Barcha qirralari teng va har bir uch atrofida yoqlar bir xil tartibda keladi. Ular roppa-rosa **13 ta**.

Ko‘pini Platon jismlaridan kesib olish mumkin. Kubning burchaklarini kessak, kesik kub, qirralarning o‘rtasigacha kessak, kubooktaedr chiqadi. Ikosaedrdan esa 12 ta beshburchak va 20 ta oltiburchakli kesik ikosaedr hosil bo‘ladi.

Ikkitasi — burama kub va burama dodekaedr — alohida: ularning o‘ng va chap turi bor, xuddi qo‘lqop kabi, ko‘zguda bir-biriga aylanadi. Barcha 13 jism uchun V − E + F = 2 bajariladi.

### Hayotiy misol
Kesik ikosaedr — klassik futbol to‘pi va C₆₀ fulleren molekulasi: 60 ta uglerod atomi uchlarda turadi. Uni kashf qilganlar 1996-yilda Nobel mukofotini olgan. Kubooktaedr shaklida esa sharlar eng zich taxlanadi: har bir apelsinga 12 ta qo‘shni tegib turadi.`,
      formulas: [
        { latex: 'V - E + F = 2', label: 'Eyler teoremasi bu yerda ham bajariladi' },
        { latex: '\\sum \\alpha_i = 360° - \\frac{720°}{V}', label: 'Bir uchdagi burchaklar yig‘indisi' },
        { latex: '12 \\cdot 5 + 20 \\cdot 6 = 2 \\cdot 90', label: 'Futbol to‘pining 90 qirrasi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'V - E + F = 2',
        paramA: { key: 'n', label: 'Arximed jismi', unit: '', min: 1, max: 13, step: 1, value: 2 },
        paramB: { key: 'u', label: 'Yoqlarni ajratish', unit: '', min: 0, max: 1, step: 0.05, value: 0 },
      },
    },
    {
      code: '19.24',
      slug: 'katalan-dual',
      order: 24,
      titleUz: 'Katalan jismlari va dual ko‘pyoqlar',
      titleEn: 'Catalan Solids and Dual Polyhedra',
      difficulty: 'ORTA',
      summary: 'Arximed jismining har bir yog‘i ustiga uch qo‘ying: yangi jism — dual chiqadi. Kattaligini moslang, shunda qirralar aniq tik kesishadi.',
      keywords: ['Katalan jismlari', 'dual ko‘pyoq', 'rombik dodekaedr', 'granat', 'asalari uyasi', 'catalan solids and dual polyhedra'],
      theory: `Har bir ko‘pyoqning **dual** jufti bor. Uni yasash uchun har bir yoq ustiga bittadan uch qo‘yamiz va qo‘shni yoqlardagi uchlarni tutashtiramiz. Natijada yoqlar uchlarga, uchlar yoqlarga aylanadi, qirralar soni esa o‘zgarmaydi.

Arximed jismlarining duallari **Katalan jismlari** deyiladi, ularni 1865-yilda belgiyalik Ejen Katalan tasvirlagan. Arximed jismida barcha uchlar bir xil, shuning uchun Katalan jismida barcha **yoqlar** bir xil, lekin ular muntazam emas.

Agar ikkala jism qirralarga urinuvchi bitta sharga moslansa, har bir qirra dual qirra bilan **tik burchak ostida** kesishadi. Bir jism yoq va uchigacha bo‘lgan masofalar h·h* = ρ² bilan bog‘langan.

### Hayotiy misol
Kubooktaedrning duali — rombik dodekaedr. Granat kristalli aynan shu shaklda o‘sadi, asalari uyasining tubi ham uch romb bilan yopiladi. Yoqlari bir xil bo‘lgani uchun Katalan jismlaridan 24, 30, 60 va hatto 120 yoqli adolatli o‘yin soqqalari yasaladi.`,
      formulas: [
        { latex: 'F^* = V,\\; V^* = F,\\; E^* = E', label: 'Yoqlar va uchlar o‘rin almashadi' },
        { latex: 'h \\cdot h^* = \\rho^2', label: 'Yoq va dual uch masofalari' },
        { latex: '(P^*)^* = P', label: 'Dualning duali — jismning o‘zi' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: 'F^* = V,\\; V^* = F,\\; E^* = E',
        paramA: { key: 'n', label: 'Arximed jismi', unit: '', min: 1, max: 13, step: 1, value: 4 },
        paramB: { key: 'k', label: 'Dual jism o‘lchami', unit: '', min: 0.5, max: 1.25, step: 0.05, value: 0.7 },
      },
    },
    {
      code: '19.25',
      slug: 'kepler-puanso',
      order: 25,
      titleUz: 'Kepler–Puanso jismlari',
      titleEn: 'Kepler–Poinsot Polyhedra',
      difficulty: 'ORTA',
      summary: 'Yulduzsimon jismni yoqma-yoq yig‘ing. Beshburchakli yulduzlar bir-birini kesib o‘tadi, lekin jism baribir muntazam bo‘lib chiqadi.',
      keywords: ['Kepler-Puanso jismlari', 'yulduzsimon ko‘pyoq', 'pentagramma', 'zichlik', 'muntazam', 'kepler–poinsot polyhedra'],
      theory: `Muntazam ko‘pyoqlarda yoqlarning bir-birini **kesib o‘tishiga** ruxsat bersak, beshta Platon jismiga yana to‘rttasi qo‘shiladi. Ikkitasini Kepler (1619), qolgan ikkitasini Puanso (1809) topgan. Koshi 1812-yilda boshqasi yo‘qligini isbotlagan.

Ikki xil hol bor. Kichik va katta yulduzli dodekaedrda yoqlar — **pentagrammalar**, ya’ni besh qirrali yulduzlar. Katta dodekaedrda yoqlar oddiy beshburchak, katta ikosaedrda esa uchburchak, ammo uchlaridagi kesimlar yulduz shaklida.

Yoqlar ichkarida kesishgan chiziqlar **qirra hisoblanmaydi**. Shunday sanasak, ikki jism uchun V − E + F = −6 chiqadi, chunki yoqlar markazni bir necha marta o‘raydi. O‘rashlar soni **zichlik** deyiladi: 3 yoki 7.

### Hayotiy misol
Venetsiyadagi San-Marko cherkovi polida XV asr mozaikasida kichik yulduzli dodekaedr bor, demak rassom uni Keplerdan ancha avval chizgan. Bugun ular haykallar, chiroqlar va Rojdestvo yulduzlari shaklida uchraydi. Yulduz naqshlari O‘zbekiston girihlarida ham keng tarqalgan.`,
      formulas: [
        { latex: '\\tfrac{5}{2}\\,5;\\; 5\\,\\tfrac{5}{2};\\; \\tfrac{5}{2}\\,3;\\; 3\\,\\tfrac{5}{2}', label: 'To‘rt jismning belgilari' },
        { latex: 'V - E + F = -6', label: 'Ikki jismda Eyler soni 2 emas' },
        { latex: 'd_V V - E + d_F F = 2D', label: 'Keli formulasi, D — zichlik' },
      ],
      sim: {
        demoType: 'vector',
        accent: ACCENT,
        formula: '\\tfrac{5}{2}\\,5;\\; 5\\,\\tfrac{5}{2};\\; \\tfrac{5}{2}\\,3;\\; 3\\,\\tfrac{5}{2}',
        paramA: { key: 'n', label: 'Yulduzsimon jism', unit: '', min: 1, max: 4, step: 1, value: 1 },
        paramB: { key: 'k', label: 'Qo‘yilgan yoqlar soni', unit: '', min: 1, max: 20, step: 1, value: 4 },
      },
    },
  ],
};
