# DEED — AI-First Real Estate Compliance & Content Platform

Monorepo:
- `apps/web`: Next.js frontend (UI preserved from legacy `index.html`)
- `apps/api`: Node/Fastify API (Supabase, Groq, Paddle webhooks, rate limiting)
- `packages/shared`: shared types/schemas

## Quick start

1. Copy env examples:
   - `cp apps/api/.env.example apps/api/.env`
   - `cp apps/web/.env.example apps/web/.env.local`
2. Fill in Supabase + Groq env vars.
3. Install deps: `pnpm i`
4. Run dev: `pnpm dev`

## Supabase

Schema and RLS suggestions live in:
- `supabase/schema.sql`
- `supabase/rls.sql`

## Subscriptions (Paddle-ready)

- API checkout scaffolding: `POST /billing/paddle/checkout` (returns a placeholder URL until you wire Paddle Checkout creation).
- Webhook receiver: `POST /webhooks/paddle` (maps `custom_data.user_id` to `profiles.user_id` and flips `profiles.plan` to `pro` when status is `active`).

