#!/usr/bin/env bash
# Baza nusxasi bilan ishlash.
#   ./docker/db.sh backup           backups/ papkasiga nusxa oladi (oxirgi 14 tasi qoladi)
#   ./docker/db.sh restore FAYL     bazani nusxadan tiklaydi
#   ./docker/db.sh import           boshqa serverdagi bazani (masalan Neon) shu yerga ko'chiradi
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077

in_db() { docker compose exec -T db "$@"; }
sql() { in_db env PGOPTIONS='-c client_min_messages=warning' psql -q -v ON_ERROR_STOP=1 -U physicslab -d postgres -c "$1"; }

backup() {
  mkdir -p backups
  local file
  file="backups/physicslab-$(date +%Y%m%d-%H%M%S).dump"
  in_db pg_dump -U physicslab -Fc physicslab > "$file.part"
  mv "$file.part" "$file"
  ls -1t backups/physicslab-*.dump | tail -n +15 | xargs -r rm --
  echo "Nusxa olindi: $file"
}

# Avval alohida bazaga yuklanadi: fayl buzuq bo'lsa, ishlab turgan baza o'zgarmaydi.
restore() {
  sql 'DROP DATABASE IF EXISTS physicslab_new'
  sql 'CREATE DATABASE physicslab_new'
  in_db pg_restore -U physicslab -d physicslab_new -n public --no-owner --no-acl --exit-on-error < "$1"
  local topics
  topics="$(in_db psql -U physicslab -d physicslab_new -Atc 'SELECT count(*) FROM "Topic"')"
  if [ "$topics" = 0 ]; then
    sql 'DROP DATABASE physicslab_new'
    echo "Nusxada birorta ham mavzu yo'q, shuning uchun hozirgi baza o'zgartirilmadi." >&2
    exit 1
  fi

  docker compose stop api
  sql 'DROP DATABASE IF EXISTS physicslab_old WITH (FORCE)'
  sql 'ALTER DATABASE physicslab RENAME TO physicslab_old'
  sql 'ALTER DATABASE physicslab_new RENAME TO physicslab'
  docker compose up -d --wait api
  echo "Baza tiklandi, undagi mavzular: $topics. Avvalgi baza physicslab_old nomi bilan saqlandi."
}

case "${1:-}" in
  backup) backup ;;
  restore)
    [ -f "${2:-}" ] || { echo "Fayl topilmadi: ${2:-(yozilmagan)}" >&2; exit 1; }
    restore "$2"
    ;;
  import)
    # Manzil so'raladi, shunda parol buyruqlar tarixida qolmaydi.
    read -rsp "Eski bazaning manzili (DIRECT_URL, postgresql://...): " source; echo
    mkdir -p backups
    file="backups/import-$(date +%Y%m%d-%H%M%S).dump"
    printf '%s' "$source" | in_db sh -c 'pg_dump -Fc -d "$(cat)"' > "$file"
    restore "$file"
    ;;
  *) sed -n '2,5s/^# \{0,1\}//p' "$0"; exit 1 ;;
esac
