# PhysicsLab UZ

O'zbek tilidagi interaktiv fizika va matematika simulyatsiyalari platformasi.
**20 ta bo'lim** va **410 ta mavzu** — har biri uchun alohida sahifa va
alohida simulyatsiya: Fizika (14 bo'lim, 283 mavzu) va Matematika (6 bo'lim, 127 mavzu).

| Qism | Texnologiya | Deployment |
|------|-------------|------------|
| Frontend | Next.js 14 (App Router) + TypeScript + Tailwind | Vercel |
| Backend | Node 20 + Express + TypeScript | Render |
| Baza | PostgreSQL + Prisma | Render |

---

## Loyiha strukturasi

```
physicslab/
├── apps/
│   ├── api/                 # Express backend (Render)
│   │   ├── prisma/
│   │   │   ├── schema.prisma        # Section / Topic / Simulation / AdminUser
│   │   │   ├── seed.ts              # idempotent seed (upsert)
│   │   │   └── data/
│   │   │       ├── types.ts         # SectionSeed, TopicSeed, SimConfigSeed
│   │   │       ├── 01-kinematika.ts ... 14-nisbiylik.ts
│   │   │       ├── index.ts         # 20 bo'lim / 410 mavzu birlashtiriladi
│   │   │       └── validate.ts      # bazasiz butunlik tekshiruvi
│   │   ├── src/
│   │   │   ├── config/env.ts        # zod bilan env validatsiya
│   │   │   ├── lib/prisma.ts        # PrismaClient singleton
│   │   │   ├── lib/db.ts            # ulanish holati + kontent statistikasi
│   │   │   ├── middleware/          # error handler, 404, rate limit, validate
│   │   │   ├── schemas/             # zod query/param sxemalari
│   │   │   ├── services/            # section, topic, simulation, stats + mappers
│   │   │   ├── simulations/         # demo generator (config, styles, script, template)
│   │   │   ├── routes/              # sections, topics, simulations, search, stats
│   │   │   ├── types/               # ApiResponse, DTO'lar
│   │   │   ├── utils/               # AppError, response, html escape
│   │   │   ├── app.ts               # Express app + middleware
│   │   │   └── index.ts             # server + graceful shutdown
│   │   ├── .env.example
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── tsconfig.seed.json
│   └── web/                 # Next.js frontend (Vercel)
│       ├── src/
│       │   ├── app/
│       │   │   ├── page.tsx                    # bosh sahifa
│       │   │   ├── bolimlar/                   # ro'yxat + [section]
│       │   │   ├── simulyatsiya/[topic]/       # asosiy sahifa
│       │   │   ├── qidiruv/ · haqida/
│       │   │   ├── error.tsx · not-found.tsx
│       │   │   └── sitemap.ts · robots.ts
│       │   ├── components/
│       │   │   ├── layout/          # Header, NavLinks, MobileBottomNav, Footer
│       │   │   ├── sections/        # SectionCard, SectionIcon
│       │   │   ├── topics/          # TopicCard, TopicFilters, PrevNextNav
│       │   │   ├── simulation/      # SimulationFrame (iframe + postMessage)
│       │   │   ├── theory/          # TheoryTabs, MathJax
│       │   │   ├── search/          # SearchBar
│       │   │   ├── system/          # ApiStatus, ApiErrorState
│       │   │   └── ui/              # Button, Card, Badge, Skeleton, EmptyState
│       │   ├── lib/                 # api.ts, markdown.tsx, format.ts, useTheme.ts
│       │   └── types/
│       ├── .env.example
│       ├── next.config.mjs
│       ├── tailwind.config.ts
│       └── package.json
├── docker/                  # VPS: deploy.sh, db.sh, Caddyfile, yo'riqnoma
├── docker-compose.yml       # VPS: sayt + API + baza + HTTPS
├── render.yaml              # Render blueprint
├── package.json             # npm workspaces + skriptlar
└── README.md
```

> **Eslatma:** har bir app o'z `node_modules` va o'z `tsconfig` iga ega — shu sabab
> Render (`rootDir: apps/api`) va Vercel (`Root Directory: apps/web`) hech qanday
> qo'shimcha sozlamasiz ishlaydi. Root'dagi workspaces faqat lokal qulaylik uchun.

---

## 3D laboratoriya

Saytdagi 410 ta mavzuning har biri `apps/web/public/lab3d/` papkasidagi 3D sahna bilan
ochiladi. Three.js shu papkaning ichida, shuning uchun sahifalar internetsiz ham ishlaydi.
Eski `/laboratoriya/...` havolalari shu mavzuning 3D sahifasiga yo'naltiriladi.
5.10, 10.19–10.21, 11.23–11.35, 12.16–12.17 va 13.21–13.23-mavzular
[davron030901/fizika](https://github.com/Davron030901/fizika) dagi laboratoriya ishlari asosida
qo'shilgan; modeli va sahnasi shu yerdagi vositalar bilan qaytadan yozilgan.

**Ikki fan.** Bo'limlar ikki fanga ajratilgan: Fizika (1–14) va Matematika (15–20: algebra va
analiz, keyin geometriya, har biri boshlang'ich, o'rta va yuqori darajada). Fan bo'lim faylidagi
`subject: 'matematika'` qatori bilan belgilanadi (qator bo'lmasa — fizika), katalogda «Fizika» va
«Matematika» tugmalari shu bo'yicha ishlaydi, `/lab3d/?fan=matematika` havolasi ham bor.
Matematika sahifalariga fizika sahnalari yuklanmaydi. Matematik koordinatalarda z o'qi tik
yuqoriga qaraydi.

Har bir mavzu — qo'l bilan bajariladigan tajriba. Belgilangan jismni sichqoncha yoki barmoq
bilan ushlab tortsangiz, parametr shu zahoti o'zgaradi: to'pni otasiz, mashinani itarasiz,
charxpalakni aylantirasiz, tarozi pallasiga yuk qo'yasiz. Kamera istalgan tomonga aylanadi,
yaqinlashadi va suriladi (tayyor rakurslar ham bor). Har mavzuda ikkita topshiriq va bitta savol
bor, ular uchun yulduz beriladi; yulduzlar, daraja va ovoz sozlamasi brauzerning o'zida saqlanadi.

Sahifa ekranga o'zi moslashadi (`lab.css`): keng ekranda model va slayderlar yonma-yon, tik
telefonda model tepada qoladi va slayderlar uning ostida suriladi, yotiq telefonda ikkalasi
yonma-yon, katta ekran va proyektorda hamma narsa kattalashadi. Sekin qurilmada tasvir sifati
o'zi pasayadi (aniqlik, soya). WebGL 2 kerak: Chrome 80+, Firefox 75+, Safari 15+,
Samsung Internet 13+.

**Parametrlar paneli** (`panel.js`) model ko'rinishini to'smasligi uchun yashiriladi yoki suriladi, oddiy
holatda ham, to'liq ekranda ham. Sarlavhadagi tugma yoki P uni chetga yashiradi, chetdagi «Parametrlar»
yorlig'i qaytaradi. Sarlavhasidan ushlab tortilsa, panel sahna ustida suriladi, chetga itarilsa — yashirinadi.
Tik telefonda panel pastga yig'iladi, to'liq ekranda balandligi tortib o'zgartiriladi. Tanlov brauzerda saqlanadi.

| Fayl | Vazifasi |
|------|----------|
| `engine.js`, `mechanics.js`, `fields-fluids.js`, `thermal-electric.js`, `optics-quantum.js`, `mechanics-2.js`, `modern-2.js`, `practicum.js`, `curriculum*.js` | Fizik modellar: formulalar, birliklar, model chegaralari |
| `math-core.js` | Vektor, matritsa, ko'pyoq, qavariq qobiq, kesim va kvaternion amallari |
| `math-algebra.js`, `math-calculus.js`, `math-geometry.js`, `math-topology.js` | Matematika modellari |
| `scenes-math.js`, `scenes-math-1.js` … `scenes-math-11.js` | Matematika sahnalari: birinchisida umumiy qismlar (koordinatalar qutisi, sirt, ko'pyoq), qolganlarida mavzular |
| `scene-kit.js` | Sahna qurish vositalari: jismlar, strelkalar, asboblar, ushlagichlar |
| `scenes-mechanics.js`, `scenes-mechanics-2.js`, `scenes-gravity.js`, `scenes-statics.js`, `scenes-fluids.js`, `scenes-thermal.js`, `scenes-electric.js`, `scenes-optics.js`, `scenes-atomic.js`, `scenes-electric-2.js`, `scenes-practicum.js`, `scenes-curriculum-*.js` | Fizika mavzularining 3D sahnalari |
| `worlds.js`, `textures.js` | Tajriba joylari (fizika xonasi, dala, yo'l, muz, fazo, mikrodunyo, suv osti) va naqshlar. Rasm fayllari yo'q, hammasi kodda hosil qilinadi |
| `sound-bank.js`, `sound.js` | Tovushlar: har birining fizik modeli (zarba, ishqalanish, pufak, alanga, dvigatel, tor…) va ularni chalish, ovozni o'chirib-yoqish. Ovoz fayllari yo'q |
| `score.js`, `scenes-score.js`, `math-score.js` | Tovush ssenariysi: qaysi tajribada nima, qachon va qanday kuch bilan eshitiladi |
| `hands.js` | Jismni ushlash, tortish, burash va bosish |
| `play.js`, `game.js` | Topshiriqlar va savollar matni; ularni tekshirish, yulduz va daraja |
| `panel.js` | Parametrlar panelini yashirish va surish |
| `telegram.js` | Sayt Telegram ichida ochilganda: «Orqaga» tugmasi, to'liq ekran, jadvalni nusxalash |
| `viewer.js`, `app.js`, `lab.css`, `shell.html` | Kamera, sahifa mantig'i va ko'rinishi |
| `i18n.js`, `i18n/ru.js`, `i18n/en.js` | Til qatlami va lug'atlar. Lug'atlarni `build-labs.mjs` `tools/i18n/` dan yig'adi |
| `search.js`, `i18n/search.js` | Uch tilli qidiruv va uning ro'yxati |
| `index.html`, `<mavzu>.html`, `catalog.*`, `coverage.json` | `build-labs.mjs` yaratadi, qo'lda tahrirlanmaydi |
| `thumbs/<mavzu>.webp` | Katalog kartalaridagi rasmlar, `make-thumbs.mjs` yaratadi |

```bash
node tools/build-labs.mjs     # mavzu ma'lumoti, play.js yoki shell.html o'zgarganda (Node 22.13+)
node tools/serve-labs.mjs     # http://127.0.0.1:4173/lab3d/index.html
node --test tools/test-labs.mjs tools/test-lab-ui.mjs tools/test-lab-i18n.mjs tools/test-lab-sound.mjs
node tools/make-thumbs.mjs 1.5  # 1.5-mavzu sahnasi o'zgargan bo'lsa, rasmini yangilash (server va Playwright kerak)
```

**Tillar.** Sahifa o'zbekcha, ruscha va inglizcha ochiladi; foydalanuvchi tilni yuqoridagi
«O'z / Рус / Eng» tugmasidan tanlaydi va tanlov brauzerda saqlanadi. `?til=ru` yoki `?til=en` qo'shilgan
havola shu tilda ochiladi. Kodda va bazada matn o'zbekcha yoziladi, tarjimasi `tools/i18n/` da turadi:

| Fayl | Mazmuni |
|------|---------|
| `ui.txt`, `phrases.txt` | Sahifa matnlari; modellar va sahnalardagi yozuvlar: `o'zbekcha¦ruscha¦inglizcha`, `{}` — son yoki o'zgaruvchi qism |
| `topics.txt`, `theory/<bo'lim>.<til>.md` | Mavzu va bo'lim nomi, tavsifi, kalit so'zlari, formula va parametr yozuvlari; nazariya |
| `missions.txt`, `quiz.txt`, `latex.txt` | Topshiriqlar, savollar, formulalardagi so'zli indekslar (`_` bor qatorlar formulaning o'sha bo'lagini butunlay almashtiradi) |

Yangi matn yoki mavzu qo'shilganda tarjimasini ham yozib, `build-labs.mjs` ni ishga tushiring: mavzu
tarjimasi yetishmasa, yig'ish to'xtaydi; sahna, topshiriq yoki tugmada o'zbekcha yozuv qolsa, test
aytadi. Birliklarni (m/s → м/с) va kasr belgisini `i18n.js` o'zi almashtiradi.

**Qidiruv.** Har bir mavzu sahifasining tepasida va katalogda bor («/» tugmasi ham ochadi). Sahifa qaysi
tilda bo'lmasin, o'zbekcha (lotin, kirill), ruscha va inglizcha so'z, mavzu raqami va formula topiladi,
kichik imlo xatosi xalaqit bermaydi.

**Sahna qo'shish yoki o'zgartirish.** Sahna `S.add('tur', (k, model) => { … return f => { … } })`
ko'rinishida yoziladi: birinchi qism jismlarni bir marta quradi, qaytarilgan funksiya har kadrda
ularni `f.p` (parametrlar), `f.s` (model holati), `f.m` (ko'rsatkichlar) va `f.t` (vaqt) bo'yicha
joylashtiradi. `k.grab(jism, 'parametr')` jismni ushlanadigan qiladi: qaysi qiymatda jism barmoq
ostiga tushishini `hands.js` sahnaning o'zidan topadi, shuning uchun jism har doim modeldagi
yo'li bo'ylab yuradi. Har bir parametrning sahnada ushlagichi bo'lishi kerak, buni test tekshiradi.

**Ovoz.** Har bir mavzuning o'z tovush ssenariysi bor: tovush modelning hozirgi holatidan olinadi,
shuning uchun sahnadagi hodisa bilan bir paytda, uning tezligi va kuchiga mos chiqadi; tajriba
to'xtasa, tovush ham tinadi. Foydalanuvchi ovozni yuqoridagi «Ovoz» tugmasi, sahnadagi karnay
belgisi yoki `M` tugmasi bilan o'chiradi, tanlov brauzerda saqlanadi. Brauzer tovushga faqat
birinchi bosishdan keyin ruxsat beradi. Ssenariy shunday yoziladi (kod tuzilishi `score.js` boshida):

```js
// parametr:tur — qo'l bilan o'zgartirilgandagi tovush; keyin — tajribaning o'zi chiqaradigan tovushlar
'6.1':['l:rope g:fine A:steelball', q => {
  q.loop('air', .35 * q.sat(q.s.w, 2), .8 + abs(q.s.w) / 6);       // shuvillash burchak tezlikka qarab kuchayadi
  q.back('chekka', q.s.angle, 'rope', .08 + .3 * q.s.amp, .9);     // chekka nuqtada ip g'irchillaydi
}],
```

**Topshiriq va savol.** `play.js` da `T('1.5', 'Otish', ['Koptokni *60 m* dagi nishonga tushiring', '0~60±1.5'])`:
shartda son — ko'rsatkichning tartib raqami, so'z — parametr kaliti, `~` — taxminan teng,
`< > =` — solishtirish, `&` — «va». Testlar har bir topshiriq boshida bajarilmagan
bo'lishini va uni parametrlar oralig'ida bajarish mumkinligini tekshiradi.

---

## Lokal ishga tushirish

**Talab:** Node.js 20+ (`.nvmrc` bor, `nvm use` ishlatsangiz bo'ladi).

> **Windows'da:** barcha buyruqlar PowerShell'da ishlaydi, lekin ko'p qatorli
> buyruqlarni `\` bilan ko'chirmang — PowerShell buni tushunmaydi. Quyidagi
> buyruqlarni bitta qatordan nusxalang.

```bash
# 1. Paketlarni o'rnatish (root'dan, ikkala app uchun birdan)
npm install

# 2. Env fayllarni tayyorlash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# 3. PostgreSQL tayyorlash — bittasini tanlang
#
#    a) Bepul bulutli baza (eng oson, Windows uchun ham):
#       neon.tech da loyiha oching -> connection string ni nusxalang ->
#       apps/api/.env dagi DATABASE_URL ga qo'ying.
#
#    b) Yoki lokal Docker — BITTA QATORDA (PowerShell qator ko'chirishni
#       "\" bilan tushunmaydi, shuning uchun ko'chirmang):
docker run --name physicslab-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=physicslab -p 5432:5432 -d postgres:16

# 4. Sxemani bazaga qo'llash va ma'lumotlarni yuklash
npm run prisma:migrate -w @physicslab/api   # birinchi marta: nom so'raydi -> "init"
npm run seed -w @physicslab/api             # 20 bo'lim + 410 mavzu

# 5. Ikkalasini birga ishga tushirish
npm run dev
```

- Backend → http://localhost:4000/api/health
- Frontend → http://localhost:3000

Alohida ishga tushirish: `npm run dev:api` yoki `npm run dev:web`.

### Skriptlar (root)

| Buyruq | Vazifasi |
|--------|----------|
| `npm run dev` | API + Web birga (concurrently) |
| `npm run dev:api` / `npm run dev:web` | Bittasini alohida |
| `npm run build` | Ikkalasini build qilish |
| `npm run typecheck` | Ikkala app'da `tsc --noEmit` |
| `npm run lint` | Frontend eslint |

### `.npmrc` nima uchun kerak

Render (va Heroku kabi platformalar) `NODE_ENV=production` o'rnatadi, npm esa bu
holatda **devDependencies'ni umuman o'rnatmaydi**. Lekin `typescript` va `@types/*`
aynan build uchun, `tsx` esa `seed` va `create:admin` uchun kerak. Repodagi
`.npmrc` (`include=dev`) shu paketlarni majburan yoqadi.

Fayl uch joyda: ildizda, `apps/api/` va `apps/web/` da — chunki Render
`rootDir: apps/api` ichida `npm install` bajaradi va npm konfiguratsiyani
joriy papkadan o'qiydi.

> Agar Render'da servisni **qo'lda** yaratgan bo'lsangiz, Build Command'ni
> `npm install --include=dev && npm run build` ga o'zgartiring. `.npmrc` bo'lsa
> eski buyruq bilan ham ishlaydi, lekin ikkalasi birga ishonchliroq.

### Versiyalar haqida

`typescript`, `prisma` va `@prisma/client` **aniq versiya** bilan qotirilgan va
`package-lock.json` repoda saqlanadi. Sabab: TypeScript 7 `moduleResolution: "node"`
ni butunlay olib tashladi, ya'ni erkin versiya diapazoni deploy paytida build'ni
kutilmaganda buzishi mumkin. `prisma` va `@prisma/client` esa bir xil versiyada
bo'lishi shart.

### Baza skriptlari (`-w @physicslab/api`)

| Buyruq | Vazifasi |
|--------|----------|
| `npm run create:admin` | Admin hisobini yaratish/yangilash (interaktiv yoki env orqali) |
| `npm run validate:data` | Seed ma'lumotlarini bazasiz tekshirish (410 mavzu, slug, formula) |
| `npm run prisma:migrate` | Migratsiya yaratish va qo'llash (dev) |
| `npm run prisma:deploy` | Mavjud migratsiyalarni qo'llash (prod) |
| `npm run seed` | Bo'lim va mavzularni yuklash (idempotent) |
| `npm run prisma:studio` | Bazani brauzerda ko'rish |
| `npm run db:reset` | Bazani tozalab, qaytadan migratsiya + seed |

---

## Environment o'zgaruvchilari

**`apps/api/.env`**

| Nomi | Majburiy | Izoh |
|------|----------|------|
| `NODE_ENV` | yo'q | `development` (default) |
| `PORT` | yo'q | `4000` (default). Render o'zi beradi |
| `FRONTEND_URL` | ha (prod) | CORS uchun frontend manzili |
| `CORS_EXTRA_ORIGINS` | yo'q | Qo'shimcha originlar, vergul bilan |
| `JWT_SECRET` | ha (prod) | Admin auth uchun, min 16 belgi (`openssl rand -base64 32`) |
| `JWT_EXPIRES_IN` | yo'q | Token muddati, default `7d` |
| `ADMIN_EMAIL` | yo'q | `create:admin` va seed uchun |
| `ADMIN_PASSWORD` | yo'q | Kamida 8 belgi |
| `DATABASE_URL` | **ha** | Ilova so'rovlari uchun (Supabase: port 6543) |
| `DIRECT_URL` | migratsiya uchun | Poolersiz ulanish (Supabase: port 5432) |

**`apps/web/.env.local`**

| Nomi | Izoh |
|------|------|
| `NEXT_PUBLIC_API_URL` | Backend manzili |
| `NEXT_PUBLIC_SITE_URL` | Saytning o'z manzili (SEO uchun) |

Env noto'g'ri bo'lsa API ishga tushmaydi va aniq xato ro'yxatini chiqaradi.

---

## Bazani to'ldirish

### 1. Supabase'da baza oching

Supabase bepul tarifida **2 ta faol loyiha** bo'lishi mumkin. PhysicsLab uchun
alohida loyiha oching — boshqa loyihangiz bilan aralashtirmang.

1. [supabase.com](https://supabase.com) → **New project**
2. Nom: `physicslab`, region: **Frankfurt (eu-central-1)** — Render ham shu yerda
3. **Database Password** ni o'ylab toping va saqlab qo'ying (keyin ko'rsatilmaydi)
4. Loyiha tayyor bo'lgach: yuqoridagi **Connect** tugmasi → **ORM** →
   **Prisma**

Supabase sizga aynan ikkita satr beradi:

```env
DATABASE_URL="postgresql://postgres.abcdefgh:PAROL@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres.abcdefgh:PAROL@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
```

**Nega ikkita?** Supabase uchta xil ulanish beradi va ular almashtirib
bo'lmaydi:

| Port | Nomi | Nima uchun |
|------|------|------------|
| `6543` | Transaction pooler | Ilova so'rovlari — `DATABASE_URL` |
| `5432` | Session pooler | Migratsiyalar — `DIRECT_URL` |
| `5432` | Direct connection (`db.xxx.supabase.co`) | Faqat IPv6 — Render'da **ishlamaydi** |

Eng ko'p uchraydigan xato — migratsiyani 6543 porti orqali bajarishga urinish.
PgBouncer transaction rejimi prepared statement'ni qo'llab-quvvatlamaydi,
Prisma Migrate esa aynan shunga tayanadi.

**Uchta tuzoq:**

- Supabase ba'zan `postgresql+asyncpg://` ko'rinishidagi satr ham ko'rsatadi —
  u SQLAlchemy uchun. Prisma'ga oddiy `postgresql://` kerak.
- Parolda `@`, `#`, `/` kabi belgilar bo'lsa, ularni URL-kodlang
  (`@` → `%40`, `#` → `%23`).
- Bepul loyiha **7 kun harakatsizlikdan keyin to'xtatiladi**. Ma'lumot
  yo'qolmaydi, lekin dashboard'dan qo'lda tiklash kerak bo'ladi. Saytingizga
  haftada bir necha marta kirilsa, bu muammo bo'lmaydi.

Ikkala satrni `apps/api/.env` ga va Render'ning Environment bo'limiga qo'ying.

### Xavfsizlik: Supabase jadvallarni ochiq tarqatadi

Bu muhim. Supabase `public` sxemadagi **har qanday** jadvalni avtomatik ravishda
Data API orqali ochadi. Prisma yaratgan jadvallarda Row Level Security o'chiq
bo'ladi — ya'ni loyihaning ochiq `anon` kaliti bilan istalgan odam
`AdminUser` jadvalidan parol hashlarini o'qib olishi mumkin edi.

Shuning uchun loyihada `20260102000000_enable_rls` migratsiyasi bor: u to'rtala
jadvalga RLS yoqadi va `anon` hamda `authenticated` rollaridan ruxsatni
olib tashlaydi. Ilova jadval egasi (`postgres`) sifatida ulangani uchun
RLS'ni chetlab o'tadi va hech narsa buzilmaydi.

Migratsiya Supabase'dan tashqarida ham xavfsiz: `anon` roli mavjud bo'lmasa,
REVOKE qismi o'tkazib yuboriladi.

Tekshirish uchun Supabase SQL Editor'da:

```sql
select tablename, rowsecurity from pg_tables where schemaname = 'public';
```

To'rtala jadvalda `rowsecurity = true` bo'lishi kerak.

### Muqobil: Neon

Neon'da pauza yo'q, lekin pooler ham talab qilinmaydi — `DATABASE_URL` va
`DIRECT_URL` bir xil bo'lishi mumkin:

```env
DATABASE_URL="postgresql://user:parol@ep-xxx.eu-central-1.aws.neon.tech/physicslab?sslmode=require"
DIRECT_URL="postgresql://user:parol@ep-xxx.eu-central-1.aws.neon.tech/physicslab?sslmode=require"
```

### 2. Jadvallarni yarating va to'ldiring

```bash
npm run prisma:deploy -w @physicslab/api   # jadvallar (migratsiya repoda tayyor)
npm run seed -w @physicslab/api            # 20 bo'lim + 410 mavzu + 410 simulyatsiya
npm run db:check                           # hammasi joyidami?
```

`db:check` shunday hisobot beradi:

```
  Bo'limlar:        13 / 13
  Mavzular:         410 / 410
  Simulyatsiyalar:  410 / 410

  OK   1   Kinematika                    8 mavzu
  OK   2   Dinamika                      8 mavzu
  ...
  OK   9   Suyuqlik mexanikasi          12 mavzu
  OK   10  Termodinamika                12 mavzu
  OK   11  Elektr va magnetizm          12 mavzu
  OK   12  Optika                       10 mavzu
  OK   13  Atom va yadro fizikasi       10 mavzu

  Demo (avtomatik)           PUBLISHED  410
```

### Baza qanday to'ldiriladi

Ma'lumot manbayi — `apps/api/prisma/data/` papkasidagi 9 ta TypeScript fayli.
Har bir mavzu shu yerda to'liq yozilgan: nomi, qisqa tavsifi, nazariyasi
(Markdown), formulalari (LaTeX), kalit so'zlari, qiyinlik darajasi va demo
simulyatsiya parametrlari.

```
prisma/data/01-kinematika.ts     ──┐
prisma/data/02-dinamika.ts         │
        ...                        ├──>  seed.ts  ──>  PostgreSQL
prisma/data/14-nisbiylik.ts     ──┘                    Section    (14)
                                                        Topic      (410)
                                                        Simulation (410)
```

Seed har bir mavzuga bitta `Simulation` yozuvi qo'shadi. Uning `kind` maydoni
`DEFAULT`, `config` maydonida esa demo parametrlari (`demoType`, sliderlar,
formula) saqlanadi. `/api/simulations/:slug/embed` so'ralganda HTML aynan shu
config'dan generatsiya qilinadi — ya'ni demolar bazada HTML sifatida emas,
parametrlar sifatida yotadi.

**Seed xavfsiz:** `upsert` ishlatiladi, shuning uchun uni xohlagancha marta qayta
ishga tushirish mumkin. Admin panel orqali joylangan haqiqiy simulyatsiyalar
(`kind = HTML` yoki `EXTERNAL`) hech qachon qayta yozilmaydi.

### Zaxira yo'l: Prisma'siz to'ldirish

Agar tarmoq Prisma engine'larini yuklab olishga ruxsat bermasa:

```bash
npm run db:export-sql                       # seed.sql yaratadi
psql "$DATABASE_URL" -f seed.sql            # to'g'ridan-to'g'ri yuklaydi
```

Bu fayl ham idempotent (`ON CONFLICT`) va admin qo'ygan kodni saqlaydi.

---

## Ma'lumotlar modeli

```
Section (20 ta) ──1:N──>  Topic (410 ta) ──1:1──>  Simulation
   slug, code,              slug, code, order,        kind: DEFAULT | HTML | EXTERNAL
   titleUz, color,          titleUz, summary,         htmlContent | externalUrl
   icon, order              theory (Markdown),        config (demo parametrlari)
                            formulas (JSON),          status: DRAFT | PUBLISHED
                            keywords, difficulty
```

Har bir mavzuga seed vaqtida `kind = DEFAULT` simulyatsiya biriktiriladi va uning
`config` maydonida demo shablon parametrlari saqlanadi:

```json
{
  "demoType": "fluid",
  "accent": "#0EA5E9",
  "formula": "P = \\rho g h",
  "paramA": { "key": "h", "label": "Chuqurlik h", "unit": "m", "min": 0, "max": 50, "step": 0.5, "value": 10 },
  "paramB": { "key": "rho", "label": "Zichlik ρ", "unit": "kg/m³", "min": 500, "max": 14000, "step": 50, "value": 1000 }
}
```

`demoType` bo'limga qarab tanlanadi: `motion`, `wave`, `orbit`, `vector`, `fluid`.
FAZA 3 dagi HTML generatori aynan shu konfiguratsiyani o'qiydi.

> **Seed xavfsizligi:** seed `upsert` ishlatadi, shuning uchun uni istalgancha marta
> qayta ishga tushirish mumkin. Admin joylagan simulyatsiyalar (`kind = HTML` yoki
> `EXTERNAL`) hech qachon qayta yozilmaydi.

---

## API endpointlar (FAZA 3)

| Metod | Yo'l | Tavsif |
|-------|------|--------|
| `GET` | `/api` | API haqida ma'lumot va endpointlar ro'yxati |
| `GET` | `/api/health` | `status`, `version`, `uptimeSeconds`, `database`, `content` |
| `GET` | `/api/sections` | 20 ta bo'lim + har birida nechta mavzu borligi |
| `GET` | `/api/sections/:slug` | Bo'lim va uning mavzulari |
| `GET` | `/api/topics` | `?section=&q=&difficulty=&page=&limit=` — sahifalangan ro'yxat |
| `GET` | `/api/topics/:slug` | Nazariya, formulalar, oldingi/keyingi mavzu, bog'liq mavzular |
| `GET` | `/api/simulations/:topicSlug` | Simulyatsiya metadatasi + `embedUrl` |
| `GET` | `/api/simulations/:topicSlug/embed` | **HTML** — iframe shu manzilni yuklaydi |
| `GET` | `/api/search?q=` | Sarlavha, tavsif, kod va kalit so'zlar bo'yicha qidiruv |
| `GET` | `/api/stats` | Bo'lim/mavzu/simulyatsiya sonlari |

### Admin endpointlar (JWT talab qilinadi)

| Metod | Yo'l | Tavsif |
|-------|------|--------|
| `POST` | `/api/auth/login` | Email + parol → JWT token |
| `GET` | `/api/auth/me` | Joriy admin ma'lumoti |
| `GET` | `/api/admin/topics` | 410 ta mavzu + simulyatsiya holati |
| `GET` | `/api/admin/simulations/:topicSlug` | HTML kod bilan birga |
| `PUT` | `/api/admin/simulations/:topicSlug` | Kod/manzil va holatni saqlash |
| `POST` | `/api/admin/simulations/:topicSlug/reset` | Demo holatiga qaytarish |

### `/embed` qanday ishlaydi

```
kind = EXTERNAL  ->  302 redirect (externalUrl)
kind = HTML      ->  bazadagi htmlContent
kind = DEFAULT   ->  config asosida demo sahifa generatsiya qilinadi
status = DRAFT   ->  tashqi foydalanuvchiga demo ko'rsatiladi
                     (?preview=1 bo'lsa admin uchun asl kod)
```

Query parametrlar: `?theme=light|dark`, `?preview=1`.

Sarlavhalar: `Content-Type: text/html`, `Cache-Control: public, max-age=300`,
`Content-Security-Policy` (skriptlar faqat jsDelivr va cdnjs dan), `X-Frame-Options`
ataylab **olib tashlangan** — aks holda iframe ishlamaydi.

### Demo simulyatsiya

Har bir mavzu uchun `config.demoType` ga qarab canvas animatsiyasi chiziladi:

| demoType | Nima chiziladi | Mavzular |
|----------|----------------|----------|
| `motion` | Trek bo'ylab harakat + tezlik vektori | 15 |
| `wave` | Sinusoidal to'lqin + marker | 19 |
| `orbit` | Aylanma harakat + urinma tezlik | 23 |
| `vector` | Ikki vektor + natijaviy (parallelogramm) | 20 |
| `fluid` | Idish, suyuqlik sathi, bosim gradiyenti | 12 |
| `particles` | Qutidagi molekulalar, devorga urilish | 15 |
| `field` | Ikki zaryad + maydon chiziqlari + sinov zaryadi | 12 |
| `ray` | Tushuvchi, qaytgan va singan nur (Snellius) | 7 |

Har bir sahifada: 2 ta slider + raqamli input + min/o'rta/max presetlari,
Play/Pauza/Reset, tezlik 0.25×–4×, vaqt bo'yicha jonli grafik, MathJax formulasi,
klaviatura boshqaruvi (Space, R) va ota-sahifaga `postMessage` orqali balandlik.

> **Muhim:** demo animatsiya parametrlarga javob beradi, lekin bu mavzuning to'liq fizik
> modeli emas — sahifada shu haqda ochiq yozilgan. To'liq simulyatsiyalar admin panel
> orqali almashtiriladi (FAZA 5).

Barcha javoblar bir xil formatda:

```json
{ "success": true, "data": { } }
{ "success": false, "error": { "code": "NOT_FOUND", "message": "Topilmadi" } }
```

---

## Deployment

> **O'z serveringizga (VPS)** ko'chirish uchun: `./docker/deploy.sh domen.uz`. Sayt, API, baza va HTTPS birga
> ishga tushadi. Yo'riqnoma: [docker/README.md](docker/README.md). Quyidagi qadamlar Render va Vercel uchun.

Ketma-ketlik muhim: avval baza, keyin backend, keyin frontend, oxirida CORS.

### 1. Repo'ni GitHub'ga joylang

```bash
git init && git add . && git commit -m "PhysicsLab UZ"
git remote add origin https://github.com/<siz>/physicslab.git
git push -u origin main
```

### 2. Backend + baza → Render

**Blueprint orqali (tavsiya etiladi):** Render → **New → Blueprint** → repo'ni tanlang.
`render.yaml` avtomatik o'qiladi va PostgreSQL bilan birga web service yaratadi.

**Qo'lda:**

1. **New → PostgreSQL** (Free) → nom: `physicslab-db`, region: Frankfurt
2. **New → Web Service** → repo → sozlamalar:
   - Root Directory: `apps/api`
   - Build Command: `npm install && npm run build`
   - Start Command: `npx prisma migrate deploy && npm run start`
   - Health Check Path: `/api/health`
3. **Environment** bo'limida:

   | Kalit | Qiymat |
   |-------|--------|
   | `NODE_ENV` | `production` |
   | `DATABASE_URL` | bazadan **Internal Connection String** |
   | `JWT_SECRET` | `openssl rand -base64 32` natijasi |
   | `FRONTEND_URL` | Vercel domeni (3-qadamdan keyin qo'shiladi) |
   | `ADMIN_EMAIL` / `ADMIN_PASSWORD` | admin hisobi uchun |

4. Deploy tugagach **Shell** ni oching va bir marta ishga tushiring:

   ```bash
   npm run seed        # 20 bo'lim + 410 mavzu + admin
   ```

   > Jadvallar `startCommand` ichidagi `prisma migrate deploy` orqali avtomatik
   > yaratiladi — boshlang'ich migratsiya `apps/api/prisma/migrations/` da commit
   > qilingan. Seed esa faqat ma'lumot to'ldiradi.

5. Tekshiring: `https://<servis>.onrender.com/api/health` → `"database": "connected"`,
   `"content": { "topics": 410 }`

### 3. Frontend → Vercel

1. **New Project** → repo'ni import qiling
2. **Root Directory:** `apps/web` (Vercel monorepo'ni o'zi aniqlaydi)
3. **Environment Variables:**

   | Kalit | Qiymat |
   |-------|--------|
   | `NEXT_PUBLIC_API_URL` | `https://<servis>.onrender.com` |
   | `NEXT_PUBLIC_SITE_URL` | `https://<loyiha>.vercel.app` |

4. Deploy

### 4. CORS ni yoping

Render'ga qaytib, `FRONTEND_URL` ni Vercel domeniga o'zgartiring va servisni qayta
ishga tushiring. Preview deploylar (`*.vercel.app`) allaqachon regex orqali ruxsat
etilgan.

### 5. Birinchi simulyatsiyani joylang

`https://<loyiha>.vercel.app/admin/login` → kiring → mavzuni tanlang → HTML kodni
joylang → **Nashr qilish**.

### Telegram Mini App (ixtiyoriy)

Sayt Telegram ichida ham ochiladi. Bu alohida ilova emas, o'sha 3D laboratoriyaning o'zi: sayt yangilansa,
Mini App ham yangilanadi. Bot serveri ham kerak emas, `/start` ga saytning o'zi javob beradi (`/api/telegram`).

1. Telegram'da [@BotFather](https://t.me/BotFather) ga `/newbot` yozing, bot nomi va username tanlang. U token beradi.
   Token — parol: uni kodga, chatga yoki GitHub'ga yozmang.
2. Vercel → loyiha → **Settings → Environment Variables**: `TELEGRAM_BOT_TOKEN` nomi bilan tokenni qo'shing (Production).
3. **Deployments** → oxirgi deploy → **Redeploy**.
4. Brauzerda bir marta `https://<sayt manzili>/api/telegram/setup` ni oching. «Tayyor!» yozuvi va bot havolasi chiqadi.

Shundan keyin botda «Ochish» tugmasi paydo bo'ladi. Domen yoki token almashsa, 4-qadamni takrorlang.
O'z serveringizda (VPS) 2–4-qadamlar boshqacha: [docker/README.md](docker/README.md). Vercel'dan tashqarida sayt manzili `NEXT_PUBLIC_SITE_URL` dan olinadi va `https://` bo'lishi shart.
Bot profilida ham «Open app» tugmasi chiqishi uchun: BotFather → `/mybots` → bot → **Bot Settings → Configure Mini App**
→ sayt manzilini (`https://<sayt manzili>/lab3d/index.html`) kiriting.

---

### To'liq bepul variant (tavsiya etiladi)

| Qism | Xizmat | Cheklov |
|------|--------|---------|
| Frontend | **Vercel Hobby** | Bepul, muddatsiz |
| Backend | **Render Free** | 15 daqiqadan keyin uxlaydi (~50 s sovuq start) |
| Baza | **Supabase Free** | 500 MB, 7 kun harakatsizlikda pauza |
| Baza (muqobil) | **Neon Free** | 0.5 GB, pauzasiz |

> **Muhim:** Render'ning bepul PostgreSQL'i **30 kundan keyin o'chiriladi**. Loyihani
> uzoq muddat bepul ushlab turish uchun bazani [neon.tech](https://neon.tech) da oching
> (bepul tarif muddatsiz) va `DATABASE_URL` ni Render'ning env'iga qo'ying:
>
> ```
> DATABASE_URL=postgresql://user:parol@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
> ```
>
> Neon Frankfurt regionida ochilsa, Render'dagi backend bilan kechikish minimal bo'ladi.
> Bazani almashtirgach bir marta `npm run prisma:deploy` va `npm run seed` ni ishga tushiring.

### Bepul tarif haqida

Render Free tier 15 daqiqa harakatsizlikdan keyin uxlaydi. Birinchi so'rov ~30
soniya oladi — frontend buni biladi va "Server uyg'onmoqda..." xabarini
ko'rsatadi. Agar bu qabul qilinmasa:

- Render'ni Starter tarifga o'tkazing (uxlamaydi), yoki
- tashqi cron (masalan cron-job.org) har 10 daqiqada `/api/health` ga so'rov yuborsin

### Muammolarni bartaraf etish

| Belgi | Sabab | Yechim |
|-------|-------|--------|
| Sahifada "Ma'lumotlarni yuklab bo'lmadi" | Render uxlagan yoki `NEXT_PUBLIC_API_URL` xato | 30 soniya kuting; Vercel env'ni tekshiring |
| Brauzer konsolida CORS xatosi | `FRONTEND_URL` Vercel domeniga mos emas | Render env'ni yangilang va qayta deploy qiling |
| Simulyatsiya iframe bo'sh | API `/embed` ga yetib bormayapti | `<API>/api/simulations/<slug>/embed` ni to'g'ridan-to'g'ri oching |
| `/api/health` da `"database": "error"` | Migratsiya o'tmagan | Render Shell: `npx prisma migrate deploy` |
| `npm install` da Prisma xatosi | Engine yuklab olinmadi (tarmoq) | Tarmoqni tekshiring yoki `npm install --ignore-scripts` + `npx prisma generate` |
| Build'da `TS5108: moduleResolution ... removed` | Global TypeScript ishlatilgan (devDeps o'rnatilmagan) | `.npmrc` commit qilinganini tekshiring |
| Build'da `TS7016: Could not find a declaration file for 'express'` | devDependencies o'rnatilmagan | `.npmrc` (`include=dev`) yoki Build Command'ga `--include=dev` |
| Render Shell'da `npm run seed` → `tsx: not found` | devDependencies o'rnatilmagan | Yuqoridagi bilan bir xil sabab |
| `TS2307: Cannot find module './xxx.route'` | Fayl ustiga boshqa fayl yozilgan | `npm run verify` — qaysi fayl buzilganini aytadi |
| `Cannot find module '../config/env'` (lokal `npm run dev`) | Yuqoridagi bilan bir xil sabab | `npm run verify` |
| `docker: invalid reference format` (PowerShell) | Buyruq `\` bilan ko'chirilgan | Buyruqni bitta qatorga yozing |
| `P1001: Can't reach database server` | Baza ishga tushmagan yoki `DATABASE_URL` xato | Neon connection string'ini `apps/api/.env` ga qo'ying |
| Baza to'satdan yo'qoldi | Render Free Postgres 30 kunda o'chadi | Supabase yoki Neon'ga o'ting |
| Supabase: `prepared statement ... already exists` | Migratsiya 6543 porti orqali ketyapti | `DIRECT_URL` ni 5432 portiga qo'ying |
| Supabase: `P1001 Can't reach database` | `db.xxx.supabase.co` faqat IPv6 | Pooler manzilini ishlating (`pooler.supabase.com`) |
| Supabase: loyiha `Paused` | 7 kun harakatsizlik | Dashboard → **Restore project** |
| `psql: invalid URI query parameter: "pgbouncer"` | psql Prisma parametrlarini tanimaydi | Skriptlar buni o'zi tozalaydi — `DIRECT_URL` qo'yilganini tekshiring |
| `/api/health` ishlaydi, lekin `/api/sections` 500 | Migratsiya qo'llanmagan | `npm run prisma:deploy -w @physicslab/api` |
| Admin panelga kira olmayapman | Hisob yaratilmagan | Render Shell: `npm run create:admin` |

---

## Testlar

### Arxivni to'g'ri chiqarish (Windows)

Fayllarni **birma-bir ko'chirmang**. Windows bir xil nomli fayllarni
(`page.tsx`, `index.ts`) ustma-ust yozib yuborishi mumkin — natijada kod
sintaktik jihatdan to'g'ri, lekin butunlay boshqa faylning mazmuni bo'lib qoladi.
Bunday xato faqat build paytida, tushunarsiz `TS2307` xatolari bilan chiqadi.

To'g'ri yo'l — eski kodni o'chirib, arxivni butunlay qayta chiqarish:

```powershell
# Repo papkasida turib:
Remove-Item -Recurse -Force apps, scripts
Expand-Archive -Path physicslab-v2.0.zip -DestinationPath temp -Force
Copy-Item -Recurse -Force temp\physicslab\* .
Remove-Item -Recurse -Force temp
npm run verify
```

`git status` bilan nima o'zgarganini ko'ring, so'ng commit qiling.

---

Fayllar to'g'ri ko'chirilganini tekshirish (**commit qilishdan oldin** shuni ishga tushiring):

```bash
npm run verify        # MANIFEST.sha256 bo'yicha barcha faylni solishtiradi
```

Bazasiz ishlaydigan tekshiruvlar (istalgan joyda, CI'da ham):

```bash
npm test              # sxema + seed ma'lumotlari + 410 demo sahifa
npm run test:schema   # schema.prisma strukturasi (engine talab qilmaydi)
npm run test:data     # 410 mavzu, slug, formula, slider chegaralari
npm run test:demos    # 410 ta demo HTML generatsiyasi va tuzilishi
npm run typecheck     # ikkala app
```

Baza va build talab qiladiganlar:

```bash
DATABASE_URL=... npm run test:migration   # migratsiya sxemaga mos keladimi (psql orqali)
DATABASE_URL=... npm run db:check          # baza to'liq to'ldirilganmi
npm run test:api                          # 51 ta public endpoint tekshiruvi
ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run test:admin   # login -> qoralama -> nashr -> reset
```

Faqat `npm run build:web` talab qiladiganlar (API va baza kerak emas):

```bash
npm run test:web      # yo'naltirishlar, 410 ta 3D sahifa va ular yuklaydigan barcha fayllar, sitemap, sarlavhalar
npm run audit         # a11y + SEO + WCAG kontrast
npm run test:symbols  # admin login sahifasidagi suzuvchi belgilar
```

3D laboratoriyaning o'z testlari yuqorida, «3D laboratoriya» bo'limida.

> `test:admin` ma'lumotni o'zgartiradi, lekin oxirida simulyatsiyani demo holatiga
> qaytaradi. `TEST_TOPIC_SLUG` bilan boshqa mavzuni tanlash mumkin.

`npm run audit` Next serverni ko'tarib, sayt yuboradigan HTML'ni (410 mavzu sahifasi ham) tekshiradi:
sarlavhalar ierarxiyasi, `alt` / `title` / `aria-label` atributlari, meta teglar,
OG rasmlar, `manifest.webmanifest`, `sitemap.xml`, hamda dizayn
tokenlarining WCAG kontrast nisbatlari (light va dark uchun alohida).

> **Eslatma:** bu Lighthouse emas. Brauzer talab qiladigan ko'rsatkichlar (LCP, CLS,
> TBT, haqiqiy tap-target o'lchamlari) o'lchanmaydi — ularni deploy qilingandan keyin
> PageSpeed Insights orqali tekshiring.

---

## SEO va accessibility

**SEO:**
- Har bir mavzu sahifasining o'z title va description'i bor (`tools/build-labs.mjs` yozadi)
- Dinamik OG rasmlar: umumiy (`/opengraph-image`) va har bir mavzu uchun alohida
  (bo'lim rangi, kodi va nomi bilan)
- `sitemap.xml` — laboratoriya, «Loyiha haqida» va 410 mavzu, `robots.txt` — `/admin` yopiq
- `manifest.webmanifest` + SVG ikonka (telefonga o'rnatish mumkin)

**Fon bezagi.** Admin login sahifasida fizika belgilari (`v`, `F`,
`ω`, `∫`) va qisqa formulalar (`F = ma`, `E = mc²`) sekin suzib yuradi —
`components/decor/FloatingSymbols.tsx`.

- Server komponenti: brauzerga JS ketmaydi, harakat butunlay CSS `@keyframes`
- Joylashuv urug'lantirilgan generatordan: SSR va klient bir xil natija beradi,
  shuning uchun hydration mos kelmasligi va titrash bo'lmaydi
- `aria-hidden` + `pointer-events-none` + `-z-10`
- `prefers-reduced-motion` da belgilar qoladi, lekin qimirlamaydi
- Mavzu sahifalarida ataylab yo'q — o'qishga xalaqit bermasligi uchun

```tsx
<FloatingSymbols count={16} seed={771} intensity={0.7} />
```

**Accessibility:**
- Sarlavhalar ierarxiyasi buzilmaydi — kartalar `headingLevel` propi orqali
  h2 yoki h3 bo'ladi, nazariya panellarida ko'rinmas h2 bor
- Tab paneli to'liq WAI-ARIA namunasi bo'yicha: `ArrowLeft/Right`, `Home`, `End`,
  `roving tabindex`
- Skip-link, `:focus-visible` ring, `aria-live` filtr natijalari uchun
- Barcha interaktiv element ≥ 44px (mobil tap-target)
- `prefers-reduced-motion` hurmat qilinadi
- WCAG AA kontrast: matn 17:1, ikkilamchi matn 5.9:1 (light) / 7.4:1 (dark)

**Xavfsizlik sarlavhalari:** `X-Content-Type-Options`, `Referrer-Policy`,
`Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`, `Strict-Transport-Security`.
`/lab3d/*` da `X-Frame-Options` o'rniga `frame-ancestors 'self' https://web.telegram.org`: Telegram Web Mini App'ni iframe ichida ochadi.
`/admin/*` uchun qo'shimcha `X-Robots-Tag: noindex` va `Cache-Control: no-store`.

---

## Bosqichlar

- [x] **FAZA 1** — Skelet: monorepo, Express + `/api/health`, Next.js + Tailwind, deploy konfiglari
- [x] **FAZA 2** — Prisma sxema, migratsiya, 20 bo'lim + 410 mavzu seed
- [x] **FAZA 3** — API: sections, topics, simulations, `/embed`, demo shablon generatori
- [x] **FAZA 4** — Frontend: bo'limlar, mavzular gridi, simulyatsiya sahifasi, qidiruv
- [x] **FAZA 5** — Admin panel: JWT auth, HTML editor + preview
- [x] **FAZA 6** — SEO, accessibility, xavfsizlik sarlavhalari, audit skripti
