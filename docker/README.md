# Saytni VPS serverga ko'chirish

Bitta buyruq butun saytni bitta serverda ishga tushiradi:

| Qism | Vazifasi |
|------|----------|
| `proxy` (Caddy) | Tashqariga ochiq yagona qism. HTTPS sertifikatni o'zi oladi va yangilaydi |
| `web` | Sayt va 3D laboratoriya (Next.js) |
| `api` | Server (Express). Sayt bilan bitta domenda, `/api` ostida |
| `db` | PostgreSQL 18. Tashqaridan ulanib bo'lmaydi |
| `migrate` | Har ishga tushishda jadvallar va 410 ta mavzuni yangilaydi, keyin to'xtaydi |

Hozirgi Vercel, Render va Neon sozlamalariga bu fayllar ta'sir qilmaydi.

## Qanday server kerak

- Ubuntu 24.04 (yoki 22.04), kamida 2 GB xotira va 20 GB disk. Sayt oz xotira oladi,
  2 GB asosan yig'ish paytida kerak.
- 80 va 443-portlar ochiq bo'lsin.
- Domen (masalan `example.uz`). Uning DNS sozlamasida **A yozuvi** server IP manziliga qaratiladi.
  Domen hali bo'lmasa, IP manzil bilan ham ishlaydi, faqat HTTPS bo'lmaydi.

## Birinchi marta ishga tushirish

Serverga kiring (`ssh root@SERVER_IP`) va buyruqlarni ketma-ket bajaring:

```bash
# 1. Docker
curl -fsSL https://get.docker.com | sh

# 2. Loyiha
git clone https://github.com/davron030901/fizikasimulyatsiya.git
cd fizikasimulyatsiya

# 3. Ishga tushirish: o'z domeningizni yozing (domen yo'q bo'lsa, server IP manzilini)
./docker/deploy.sh example.uz
```

Birinchi yig'ish bir necha daqiqa davom etadi. Skript parollarni o'zi yaratib, `.env` fayliga yozadi.
Admin panelga kirish uchun email va parolni shu yerdan oling:

```bash
grep ADMIN .env
```

`.env` nusxasini xavfsiz joyda saqlang va hech qachon GitHub'ga yuklamang.

## Bazani Neon'dan ko'chirish

Mavzular o'zi yuklanadi. Bu qadam faqat admin panel orqali simulyatsiya joylagan bo'lsangiz kerak:

```bash
./docker/db.sh import
```

Skript manzilni so'raydi: Neon'dagi `DIRECT_URL` ni (poolersiz) qo'ying. Neon'dagi bazaga tegilmaydi.
Admin hisoblari ham ko'chadi, ya'ni eski email va parol bilan ham kirsa bo'ladi.

## Telegram Mini App

Mini App shu saytning o'zi, alohida server kerak emas. Telegram faqat HTTPS manzilni ochadi, shuning uchun
domen shart: IP manzil bilan o'rnatilgan saytda bot ulanmaydi.

1. Telegram'da [@BotFather](https://t.me/BotFather) ga `/newbot` yozib, token oling (Vercel uchun olgan bo'lsangiz, o'shaning o'zi).
2. Serverda `nano .env` bilan faylni oching va tokenni yozing: `TELEGRAM_BOT_TOKEN=...`
3. `./docker/deploy.sh` ni ishga tushiring. U botni saytga o'zi ulaydi va oxirida bot havolasini ko'rsatadi.

Bitta bot bir vaqtda bitta saytga ulanadi: shu qadamdan keyin u Vercel'dagi emas, serverdagi saytni ochadi.
BotFather'da «Configure Mini App» manzilini kiritgan bo'lsangiz, uni ham yangi domenga almashtiring.

## Kundalik ishlar

| Ish | Buyruq |
|-----|--------|
| Saytni yangi kodga yangilash | `git pull && ./docker/deploy.sh` |
| Domenni almashtirish yoki IP dan domenga o'tish | `./docker/deploy.sh yangi-domen.uz` (parollar saqlanadi) |
| Holatni ko'rish | `docker compose ps` |
| Xatolarni ko'rish | `docker compose logs --tail 100 api` (yoki `web`, `proxy`, `migrate`) |
| To'xtatish / qayta yoqish | `docker compose stop` / `docker compose start` |
| Bazadan nusxa olish | `./docker/db.sh backup` |
| Nusxadan tiklash | `./docker/db.sh restore backups/FAYL.dump` |

Server o'chib yonsa, sayt o'zi qayta ishga tushadi.

> `docker compose down -v` ni ishlatmang: `-v` bazani ham o'chiradi.

Har kecha soat 3 da avtomatik nusxa olish uchun (`crontab -e` ga qo'shing, yo'lni o'zingiznikiga moslang):

```
0 3 * * * cd /root/fizikasimulyatsiya && ./docker/db.sh backup
```

Oxirgi 14 ta nusxa `backups/` papkasida qoladi. Server buzilsa, ular ham yo'qoladi, shuning uchun
vaqti-vaqti bilan bittasini kompyuteringizga ko'chirib oling.

## Muammolar

| Belgi | Yechim |
|-------|--------|
| HTTPS ochilmayapti | Domenning A yozuvi server IP manziliga qaraganini va 80/443-portlar ochiqligini tekshiring, keyin `docker compose logs proxy` |
| Yig'ish `Killed` deb to'xtadi | Xotira yetmagan. Swap qo'shing: `fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile` |
| `port is already allocated` yoki `address already in use` | 80-portni boshqa dastur (nginx, apache) band qilgan. U boshqa saytga kerak bo'lmasa, to'xtating |
| API ishga tushmadi | `docker compose logs migrate` |
