# PhysicsLab UZ

O'zbekcha interaktiv 3D laboratoriya: 20 bo'lim, 410 mavzu (1–14 fizika, 15–20 matematika), uch tilda (UZ/RU/EN).
Bu fayl har yangi chatda o'qiladi, shuning uchun qisqa. Tafsilot `README.md` da: kerakli bo'limni
`grep -n '^#' README.md` bilan topib, faqat o'shani o'qing.

## Qayerda nima

| Yo'l | Nima |
|------|------|
| `apps/web/public/lab3d/` | **Asosiy sayt**: Three.js, oddiy JS, build'siz va internetsiz ishlaydi. `/` ham shu yerga yo'naltiradi |
| `apps/api/prisma/data/NN-*.ts` | Mavzular manbai: nom, nazariya, formula, parametrlar. Lab ham, baza ham shundan olinadi |
| `tools/` | `build-labs.mjs` (sahifalarni yig'adi), lokal server, lab testlari, `i18n/` (RU/EN tarjimalar) |
| `apps/web/src/` | Next.js 14: admin panel, `/haqida`, sitemap, Telegram bot (`/api/telegram`) |
| `apps/api/src/` | Express + Prisma + PostgreSQL: API va admin |
| `docker/`, `docker-compose.yml` | VPS uchun; yo'riqnoma `docker/README.md` |
| `scripts/` | Sayt, API va baza tekshiruvlari |

Eski, saytda ishlatilmaydi: `simulations_html/`, `simulations/`, `simulation_website/`, `templates/`, ildizdagi `*.py`.

## Mavzu kodini topish

Fayllarni boshidan oxirigacha o'qimang, mavzu raqami bilan qidiring (`cut` shart: qatorlar juda uzun):

```bash
cd apps/web/public/lab3d
grep -n --exclude='catalog*' "'1.5'" *.js | cut -c1-200   # d(...) model va sahna turi, T(...) topshiriq, Q(...) savol, *-score.js tovush
grep -n "S.add('projectile'" scenes-*.js | cut -c1-200     # sahna: turi yuqoridagi d('1.5','projectile',...) dan
```

Umumiy qismlar: `scene-kit.js` (jismlar), `hands.js` (ushlash), `viewer.js` (kamera), `app.js` va `lab.css` (sahifa),
`panel.js` (parametrlar paneli), `sound.js` (ovoz), `i18n.js` (til). To'liq jadval: README, «3D laboratoriya».

**Butunlay o'qimang** (katta yoki avtomatik yaratilgan): `catalog.*`, `coverage.json`, `lab3d/i18n/*`, `lab3d/*.html`
(`shell.html` dan tashqari), `vendor/`, `thumbs/`, `tools/i18n/{phrases,topics}.txt`, `MANIFEST.sha256`, `lab-index.json`.

## O'zgartirish tartibi

1. Manbani o'zgartiring. `lab3d/<mavzu>.html`, `index.html`, `catalog.*`, `coverage.json`, `lab3d/i18n/{ru,en,search}.js` va
   `apps/web/src/lib/lab-index.json` qo'lda tahrirlanmaydi, ularni `build-labs.mjs` yozadi.
2. Yangi o'zbekcha matnning RU va EN tarjimasini `tools/i18n/` ga yozing, bo'lmasa yig'ish yoki test to'xtaydi.
3. Yig'ing va tekshiring (Node 22.13+):

```bash
npm install                      # npm ci ishlamaydi. Keyin: git checkout package-lock.json
node tools/build-labs.mjs        # mavzu, play.js, shell.html yoki tarjima o'zgarsa
node tools/serve-labs.mjs        # http://127.0.0.1:4173/lab3d/index.html
node --test tools/test-labs.mjs tools/test-lab-ui.mjs tools/test-lab-i18n.mjs tools/test-lab-sound.mjs   # 5 daqiqacha
npm test && npm run typecheck    # apps/ o'zgarsa
npm run build:web && npm run test:web   # Next.js qismi o'zgarsa; API va baza kerak emas
rm -f apps/web/tsconfig.tsbuildinfo && npm run verify:write   # eng oxirida, commit'dan oldin: MANIFEST.sha256 ni yangilaydi
```

- Sahna o'zgarsa, rasmini yangilang: `node tools/make-thumbs.mjs 1.5` (server va Playwright kerak).
- Yangi mavzu: `prisma/data` dagi yozuv + model + sahna + topshiriq va savol + tovush + tarjima + rasm. Keyin bazada seed kerak.
- Sahifani `?pauza` siz ham ochib ko'ring: u ba'zi xatolarni yashiradi.

## Qoidalar

- Har bir simulyatsiya: 3D, istalgan burchak va zoom, qo'l bilan ushlab bajariladi, o'yindek qiziqarli, haqiqiyga o'xshash,
  uch tilda, o'z tovushi bilan, telefondan proyektorgacha moslashadi. «Hammasi» deyilsa, namuna emas, hammasi qilinadi.
- `apps/web/public/laboratoriya/` ga tegmang va u yerga fayl qo'shmang: ko'p fayli `.gitignore` da, `git pull` asl nusxalarni bosib ketishi mumkin.
- Parol, token va baza manzilini kodga, commit'ga yoki chatga yozmang: ular Vercel, Render yoki serverdagi `.env` da turadi.

Ataylab shunday, «soddalashtirmang»:

- son maydonlari `type=text` (`type=number` «0,35» dagi vergulni yo'qotadi); pol to'ri bir katakli chiziqlardan iborat (WebKit uchun);
- ovoz fayllari yo'q, tovush kodda hisoblanadi; o'zgarmas tok jim; pauzada va birinchi bosishgacha tovush chiqmaydi;
- sahnadagi hodisa tovushi `k.say` da, uzluksiz va ritmik tovush `*-score.js` da: ikkalasida yozilsa, ikki marta eshitiladi;
- birinchi ochilishda til o'zbekcha, Telegram ichida ham;
- `/lab3d` da `X-Frame-Options` yo'q: Telegram Web saytni iframe'da ochadi.

## Deploy

`master` ga merge qilinsa, Vercel saytni (`apps/web`) o'zi yangilaydi. API Render'da (`apps/api`), baza Neon'da.
`prisma/data` o'zgarsa, bazada seed qayta ishlashi kerak; u takror ishlasa ham admin joylagan kodga tegmaydi.
Admin panelda joylangan HTML ochiq saytda ko'rinmaydi, chunki mavzu havolalari statik `lab3d` sahifasini ochadi.
