# Nifemi Osadare — Portfolio & Content Studio

A responsive portfolio for Nifemi, backed by an owner-only content studio. The public site reads a published content snapshot from Supabase; the dashboard keeps edits in a private draft until the owner previews and publishes them. It is built with Next.js, React, Tailwind CSS, Framer Motion, and Supabase Auth/Postgres/Storage.

## Getting started

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The typed fallback content in `src/data/default-portfolio.ts` keeps the local public site useful if Supabase environment variables are not set. The live site reads the seeded published record when those variables are configured.

## Content studio

- Visit `/login` and request an email sign-in link. There is **no public sign-up**.
- `/dashboard` lets the owner edit the homepage/profile, About, education, focus areas, skills, process, project cards and project-detail stories, résumé/media, contact/social links, section visibility/order, preset themes, and SEO.
- **Preview** saves the draft first. Draft previews (including project detail previews) are private and excluded from indexing.
- **Publish** copies the saved draft to the public snapshot. Unsaved edits never change the public site.
- Project entries are authored by the owner; the initial database seed intentionally contains no fictional/sample project cards.
- Media uploads go directly from the signed-in browser to Supabase Storage and accept JPG, PNG, WebP, AVIF, GIF (up to 8 MB) and résumé PDFs (up to 20 MB). The Storage bucket is public-read: uploaded assets can be accessed by anyone who has the URL immediately after upload, even before the portfolio content is published. Upload only media intended for public access.

## Owner access bootstrap

The Supabase project has Auth sign-up disabled and the database policies require the JWT app metadata role `portfolio_admin` for draft access, publishing, and uploads. No owner account was created automatically because the authorized sign-in email has not been supplied.

1. In Supabase **Authentication → Users**, invite the exact portfolio-owner email address.
2. In the Supabase SQL editor, assign that invited user the CMS role (replace the value with the invited address):

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
     || '{"role":"portfolio_admin"}'::jsonb
   where lower(email) = lower('OWNER_EMAIL');
   ```

   Confirm one row was updated. The owner should then request a fresh sign-in link at `/login` so the updated role is included in the session token.
3. If Supabase's default email sender does not deliver the sign-in email, configure a verified SMTP sender in the project's Auth settings.

The web app uses only the public publishable key; it does not use or expose a service-role key. RLS keeps the draft table private and limits storage writes to the owner role.

## Supabase setup

The connected Supabase project is `nifemi-portfolio-cms` (ref `wghzgwjfpvygvbkfdcdb`, EU Central). Its schema, RLS policies, public media bucket, and initial draft/published records are defined in `supabase/migrations/20261220000100_portfolio_cms.sql`.

Set these public environment variables for local development and the Vercel project:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SITE_URL=https://nifemi-livid.vercel.app
```

The Vercel project has these values configured for production, preview, and development; a new deployment is needed for the updated build to use them. For local development, `.env.example` points the auth redirect to `http://localhost:3000`, which is on the Supabase redirect allow-list. Do not add a service-role key to the browser or this repository.

## Useful commands

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Project structure

- `src/data/default-portfolio.ts` — typed fallback content and initial content shape.
- `src/types/portfolio.ts` — content schema for the full public portfolio.
- `src/components/sections/` — animated, data-driven public sections.
- `src/components/admin/AdminDashboard.tsx` — owner content studio.
- `src/app/dashboard/preview/` — owner-only draft and project-detail previews.
- `src/lib/portfolio-repository.ts` — published-content reads.
- `src/lib/supabase/` — public and authenticated Supabase clients.
- `supabase/migrations/` — database, RLS, storage, and seed migration.
- `src/app/fonts/` — locally hosted Plus Jakarta Sans font and its SIL Open Font License.
