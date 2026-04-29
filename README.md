# Dynasty Baseball Ranker (MVP)

League-customizable dynasty baseball ranking app built with Next.js and Supabase.

## What this MVP does

- Configure league-specific stat rules (enabled/disabled, weight, scoring direction)
- Calculate rankings based on normalized weighted scoring
- Use Supabase data when configured, or fallback demo data for instant testing
- Include GitHub-safe guardrails to avoid large-file repository issues

## Tech stack

- Next.js (App Router, JavaScript)
- Supabase (PostgreSQL)
- Vercel (recommended deployment)

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Database setup (Supabase)

Run the SQL in `supabase/schema.sql` in Supabase SQL editor.

Seed `players` table with rows including `stats_json`, for example:

```json
{
  "hr": 40,
  "sb": 20,
  "rbi": 100,
  "avg": 0.305,
  "era": 0
}
```

## GitHub size safety policy

This project avoids typical GitHub size issues by design:

- Do not commit `node_modules`, `.next`, build output, or raw large exports
- Keep raw datasets outside the repo (store in Supabase or object storage)
- Run size check before pushing:

```bash
npm run check:repo-size
```

The check fails if any tracked file exceeds 50MB.

## Verification commands

```bash
npm run check:repo-size
npm run lint
npm run build
```

## GitHub Actions

On every push to `main` and on pull requests, CI runs: repo size check, ESLint, and `next build`. You can also run it manually from the repository **Actions** tab (**CI** workflow → **Run workflow**).

## Deploy to Vercel

1. Push repository to GitHub
2. Import repository in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy
