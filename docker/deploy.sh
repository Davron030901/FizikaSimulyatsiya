#!/usr/bin/env bash
# Saytni shu serverda ishga tushiradi yoki yangilaydi.
#   ./docker/deploy.sh example.uz     birinchi marta yoki domen o'zgarganda
#   ./docker/deploy.sh 203.0.113.10   domen hali yo'q bo'lsa, server IP manzili bilan (HTTPS'siz)
#   ./docker/deploy.sh                kod yangilanganda (git pull dan keyin)
set -euo pipefail
cd "$(dirname "$0")/.."

host="${1:-}"
host="${host#http://}"; host="${host#https://}"; host="${host%%/*}"

if [ -z "$host" ] && [ ! -f .env ]; then
  echo "Domen yoki server IP manzilini yozing: ./docker/deploy.sh example.uz" >&2
  exit 1
fi

if [ -n "$host" ]; then
  if [[ "$host" =~ ^[0-9.]+$ || "$host" == localhost ]]; then
    address=":80"; url="http://$host"
  elif [[ "$host" =~ ^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$ ]]; then
    address="$host"; url="https://$host"
  else
    echo "Manzil noto'g'ri: $host" >&2
    exit 1
  fi

  umask 077
  if [ -f .env ]; then
    # Parollar saqlanadi, faqat manzil almashadi.
    sed -i -e "s|^SITE_ADDRESS=.*|SITE_ADDRESS=$address|" -e "s|^SITE_URL=.*|SITE_URL=$url|" .env
  else
    secret() { od -An -N"$1" -tx1 /dev/urandom | tr -d ' \n'; }
    cat > .env <<ENV
SITE_ADDRESS=$address
SITE_URL=$url
POSTGRES_PASSWORD=$(secret 24)
JWT_SECRET=$(secret 32)
ADMIN_EMAIL=admin@physicslab.uz
ADMIN_PASSWORD=$(secret 8)
TELEGRAM_BOT_TOKEN=
ENV
    echo "Parollar yaratildi va .env fayliga yozildi. Uning nusxasini xavfsiz joyda saqlang."
  fi
fi

# Kichik serverda xotira yetishi uchun obrazlar navbat bilan yig'iladi.
docker compose build api
docker compose build web
docker compose up -d --wait --wait-timeout 300 db api web
# Qayta yaratiladi: aks holda git pull dan keyin eski Caddyfile bilan ishlayveradi.
docker compose up -d --wait --no-deps --force-recreate proxy
docker image prune -f >/dev/null

url="$(sed -n 's/^SITE_URL=//p' .env)"
echo
echo "Tayyor: $url"
echo "Admin:  $url/admin/login (email va parol .env faylida)"

if grep -q '^TELEGRAM_BOT_TOKEN=.' .env; then
  echo
  echo "Telegram bot:"
  docker compose exec -T web node -e \
    "fetch('http://127.0.0.1:3000/api/telegram/setup').then(r=>r.text()).then(console.log,e=>console.log('Bot ulanmadi:',e.message))"
fi
