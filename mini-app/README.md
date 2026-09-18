# Mini-app

## Локальный запуск

Из корня репозитория запустите production-сборку через Docker Compose:

```bash
docker compose up --build mini-app
```

Откройте <http://localhost:8080>. Если порт занят, задайте другой, например:

```bash
MINI_APP_PORT=8081 docker compose up --build mini-app
```

Контейнер собирает приложение и раздаёт его через Nginx. Запросы `/kis/*` Nginx проксирует к `https://kis.vgltu.ru/*`; Vite proxy нужен только при локальной разработке с `npm run dev`.
