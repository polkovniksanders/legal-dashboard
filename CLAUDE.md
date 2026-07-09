# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

CRM for a lawyer: client accounting with case status tracking. UI language is **Russian** — all user-facing strings, toasts, and validation messages must be in Russian. Light theme only.

Stack: Next.js 15 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS v4 · shadcn/ui · Supabase (PostgreSQL + Auth) · React Hook Form + Zod v4 · TanStack Table.

## Commands

```bash
npm run dev     # dev server (Turbopack)
npm run build   # production build — also runs type-check and lint; use as the main verification step
npm run start   # serve production build
npm run lint    # ESLint only
```

There are no tests. Requires `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see `.env.example`); the build itself passes without them since all Supabase access happens at request time.

## Architecture

Feature-Sliced-style layering under `src/`, dependencies point downward only (app → widgets → features → entities → shared libs):

- `entities/client/` — the Client domain: `ClientStatus` enum + Russian labels + camelCase `Client` type and snake_case `ClientRow` DB type with `mapClientRow` converter (`model/types.ts`), Zod form schema (`model/schema.ts`), server-only Supabase read query (`api/get-clients.ts`), status badge (`ui/`). Public API re-exported via `entities/client/index.ts`.
- `features/auth/` and `features/clients/` — server actions (`actions.ts`, all mutations) plus the client components that call them (login form, add/edit dialogs, delete confirmation).
- `widgets/` — composition: `header`, `stats-cards`, `clients-table` (TanStack Table with client-side search/sort/pagination and the edit/delete dialog state).
- `components/ui/` — shadcn/ui primitives. **These are built on Base UI, not Radix**: triggers take `render={<Button />}` instead of `asChild`; `Select` root accepts an `items` record for value→label display; `AlertDialogAction` is a plain `Button` (attach `onClick` directly); `DropdownMenuItem` supports `variant="destructive"`. `form.tsx` is a hand-written classic RHF wrapper (the new registry no longer ships it) using `cloneElement` instead of Radix Slot.
- `lib/supabase/` — three clients: `server.ts` (Server Components/Actions, per-request, cookie-based), `client.ts` (browser), `middleware.ts` (session refresh + route guarding). Env access goes through `env.ts`, which throws a descriptive Russian error when vars are missing.

## Data flow

Reads happen in the `/dashboard` Server Component (`getClients` → stats computed from the same list). Mutations are Server Actions in `features/*/actions.ts` that validate input with the shared Zod schema, write to Supabase, then `revalidatePath("/dashboard")` — that is what refreshes the table and stats cards; there is no client-side data store (no Redux/Context for data, per project constraints). Actions return `{ success } | { success: false, error }` and the calling component shows a sonner toast.

Auth: `src/middleware.ts` → `lib/supabase/middleware.ts` redirects unauthenticated users to `/login` and authenticated users away from it; `/` just redirects based on session. Sign-in/out are server actions that end in `redirect()`.

## Database

Single `clients` table defined in `supabase/schema.sql` (id, name, phone, status with CHECK constraint, created_at, updated_at auto-set by trigger). RLS grants full CRUD to any authenticated user. Schema changes are applied manually via the Supabase SQL Editor — there is no migration tooling. Keep the `ClientStatus` enum, the Zod schema, and the SQL CHECK constraint in sync when touching statuses.