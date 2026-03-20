# Dota 2 Boost

Минимальный маркетплейс анкет бустеров на Next.js + Prisma + PostgreSQL.

## Что реализовано

- `GET /` - лендинг с кнопками `Стать бустером` и `Заказать бустера`
- `GET /register`, `GET /login` - регистрация и логин
- `GET /offers` - список всех анкет
- `GET /offers/[id]` - детальная страница анкеты
- `GET /offers/new` - создание/редактирование своей анкеты
- `GET /admin` - админ панель (доступ только у роли `ADMIN`)
- простая cookie-сессия через таблицу `Session`
- данные анкеты: `id`, `name` (из профиля пользователя), `description`, `mmr`, `price`, `contactUrl`

## Стек

- Next.js 16 (App Router)
- Prisma ORM 7
- PostgreSQL
- Tailwind CSS 4

## Локальный запуск

1. Установить зависимости:

```bash
npm install
```

2. Указать `DATABASE_URL` в `.env`.

3. Применить миграции и сгенерировать Prisma Client:

```bash
npx prisma migrate deploy
npx prisma generate
```

4. Запустить приложение:

```bash
npm run dev
```

## Админ доступ

После применения миграций в БД автоматически создаётся администратор:

- `email`: `admin@dotaboost.local`
- `password`: `Admin123!`

Рекомендуется сменить пароль после первого входа.

## Деплой на Vercel

1. Подключить репозиторий к Vercel.
2. В `Environment Variables` добавить `DATABASE_URL`.
3. Добавить команду миграции в Build Step (или выполнять отдельно в CI/CD):

```bash
npx prisma migrate deploy && npx prisma generate && npm run build
```

4. Проверить, что проект собирается с Node.js версии, совместимой с Next 16.

## Prisma модели

- `User` - аккаунт пользователя (с ролью `USER`/`ADMIN`)
- `BoostOffer` - анкета бустера (одна анкета на пользователя)
- `Session` - серверная сессия по токену в cookie
