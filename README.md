# CRM для юриста

Минималистичная CRM для учета клиентов и отслеживания статуса дел.

**Стек:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Supabase (PostgreSQL + Auth) · React Hook Form · Zod · TanStack Table

## Возможности

- Авторизация по Email/Password (Supabase Auth)
- Dashboard с карточками статистики: всего / новые / в работе / закрытые
- Таблица клиентов: поиск, сортировка, пагинация, адаптивность
- Добавление, редактирование и удаление клиентов (с подтверждением)
- Валидация форм (React Hook Form + Zod), toast-уведомления, skeleton-загрузка

## Почему Supabase, а не Firebase

- **PostgreSQL** — реляционная модель с constraint'ами (`check` на статусы), SQL-схема хранится в репозитории.
- **@supabase/ssr** — первоклассная поддержка Server Components и Server Actions в Next.js App Router.
- **Row Level Security** — декларативная защита данных на уровне БД.
- Открытый стек без vendor lock-in.

## Быстрый старт

### 1. Клонирование и установка

```bash
git clone <repository-url>
cd legal-dashaboard
npm install
```

### 2. Настройка Supabase

1. Создайте проект на [supabase.com](https://supabase.com).
2. Откройте **SQL Editor → New query**, вставьте содержимое `supabase/schema.sql` и нажмите **Run**.
3. Создайте пользователя: **Authentication → Users → Add user → Create new user** (email + пароль, включите "Auto Confirm User").
4. Скопируйте ключи из **Project Settings → API**.

### 3. Переменные окружения

```bash
cp .env.example .env.local
```

Заполните в `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Запуск

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) и войдите под созданным пользователем.

## Скрипты

| Команда | Описание |
| --- | --- |
| `npm run dev` | Dev-сервер (Turbopack) |
| `npm run build` | Production-сборка |
| `npm run start` | Запуск production-сборки |
| `npm run lint` | ESLint |

## Публикация на GitHub

```bash
git init # если репозиторий ещё не создан
git add .
git commit -m "feat: lawyer CRM"
gh repo create legal-dashboard --private --source=. --push
# или вручную:
# git remote add origin git@github.com:<username>/legal-dashboard.git
# git push -u origin main
```

`.env.local` в `.gitignore` — секреты в репозиторий не попадают.

## Деплой на Vercel

1. Зайдите на [vercel.com](https://vercel.com) → **Add New → Project** → импортируйте GitHub-репозиторий.
2. В **Environment Variables** добавьте:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Нажмите **Deploy** — Vercel сам определит Next.js и соберёт проект.

Либо через CLI:

```bash
npm i -g vercel
vercel
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel --prod
```

## Структура проекта

```
src/
  app/                  # маршруты App Router (/, /login, /dashboard)
  components/ui/        # примитивы shadcn/ui
  entities/client/      # домен «Клиент»: типы, Zod-схема, запросы, бейдж статуса
  features/
    auth/               # вход/выход: server actions + форма логина
    clients/            # CRUD клиентов: server actions + диалоги
  widgets/              # композиция: шапка, карточки статистики, таблица
  lib/supabase/         # клиенты Supabase (server/browser/middleware)
  middleware.ts         # защита маршрутов
supabase/schema.sql     # схема БД и RLS-политики
```