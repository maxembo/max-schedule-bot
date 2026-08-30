#!/bin/sh
set -eu

psql \
   -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname postgres <<'SQL'
CREATE DATABASE schedule;
CREATE DATABASE bot_schedule;
SQL

pg_restore \
  --exit-on-error \
  --no-owner \
  --no-privileges \
  --username "$POSTGRES_USER" \
  --dbname schedule \
  /opt/backups/schedule.backup

  psql \
  -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname bot_schedule <<'SQL'
CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    currentstatus INTEGER NOT NULL DEFAULT 0,
    searchvalue TEXT
	);
SQL