# Nifemi Osadare — Portfolio & Content Studio

A responsive portfolio for Nifemi, backed by a private owner-only content studio. The public site reads the published content snapshot from Supabase; owner edits stay in a private draft until they are previewed and published. Firebase Authentication handles Google sign-in, while Supabase continues to provide Postgres and Storage.

## Getting started

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The typed fallback content in `src/data/default-portfolio.ts` keeps the local public site useful if Supabase's public environment variables are not set. The live site reads its published record when Supabase is configured.

## Content studio

- Visit `/login` and continue with the invited Google account `nifemiosadare26@gmail.com`. There is no public CMS sign-up; only that verified email with the Firebase `portfolio_admin` custom claim can access the editor.
- `/dashboard` lets the owner edit the homepage/profile, About, education, focus areas, skills, process, real project cards and detail stories, résumé/media, contact/social links, section visibility/order, preset themes, and SEO.
- **Preview** saves the draft first. Draft previews (including project detail previews) are private and excluded from indexing.
- **Publish** copies the saved draft to the public snapshot. Unsaved edits never change the public site.
- Project entries are authored by the owner; the initial database seed intentionally contains no fictional/sample project cards.
- Media uploads accept JPG, PNG, WebP, AVIF, GIF (up to 8 MB) and résumé PDFs (up to 20 MB). The server checks the Firebase session and creates a short-lived, single-use Supabase Storage upload URL; the file then uploads directly from the browser. The Storage bucket is public-read, so uploaded assets can be accessed by anyone with the URL immediately after upload, even before the portfolio content is published. Upload only media intended for public access.

## Authentication and owner bootstrap

The website uses Firebase Authentication's Google provider for sign-in. Supabase Auth is not used by the web app, and Supabase public signup can remain disabled. Google sign-in on Firebase's standard provider is generally available without a paid plan for a single-owner site; do not enable phone/SMS authentication or upgrade a project solely because a generic billing prompt appeared. If the console blocks the Google provider itself, identify the exact Firebase screen/feature before enabling billing.

1. In Firebase Console, create or select a project, then go to **Authentication → Sign-in method** and enable **Google**. Add `localhost` and the production site domain to **Authentication → Settings → Authorized domains**. Register a Firebase Web app and copy its API key, auth domain, project ID, and app ID into the `NEXT_PUBLIC_FIREBASE_*` values in `.env.local` and the Vercel project.
2. In Firebase project settings, create a service-account key for the Firebase Admin SDK. Keep it private. Set `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY` in `.env.local` and as server-only Vercel environment variables. The private key may be stored with escaped `\n` line breaks; the app converts those to newlines. Never use a `NEXT_PUBLIC_` prefix for these values or commit the downloaded JSON key.
3. Keep the existing public Supabase variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Also set `SUPABASE_SERVICE_ROLE_KEY` as a **server-only** Vercel variable and locally in `.env.local`. The server verifies Firebase before it uses this key for draft/publish operations or to mint upload URLs. The service-role key bypasses Supabase RLS, so it must never reach browser code, client props, or public source control.
4. Ensure the Supabase project still has the `portfolio_cms` migration applied and public signup disabled. No Supabase Google provider or Supabase Auth owner account is needed for this Firebase setup. Published reads remain public through the publishable key; drafts are accessed only through Firebase-guarded server routes.
5. After the Firebase project and local environment are configured, visit `/login` once with the owner Google account. The first login creates its Firebase Auth user but is intentionally denied until the owner claim is granted. Then run:

   ```bash
   npm run firebase:grant-owner
   ```

   The script reads the Firebase Admin credentials from `.env.local`, checks for the exact verified owner email, grants only the `portfolio_admin` custom claim, and revokes prior refresh tokens. Sign in again to receive the claim. To revoke the role later, run `npm run firebase:grant-owner -- --revoke`.
6. Add all required variables to the Vercel project for Production, Preview, and Development, then deploy the branch. Do not paste Firebase private keys or the Supabase service-role key into chat or source files.

Firebase may create an unprivileged Firebase Auth user record if someone attempts Google sign-in, but there is no registration flow in the site and no one other than the exact verified owner with the administrator claim can obtain the CMS session or read/change drafts.

## Environment variables

Public client configuration and server-only secrets:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SITE_URL=https://nifemi-livid.vercel.app

NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=...

FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_CLIENT_EMAIL=...
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
SUPABASE_SERVICE_ROLE_KEY=...
```

The existing Vercel project already has the three public Supabase/site values configured. The Firebase values and the two server-only credentials still need to be added before the Firebase sign-in flow can run.

## Supabase setup

The connected Supabase project is `nifemi-portfolio-cms` (ref `wghzgwjfpvygvbkfdcdb`, EU Central). Its schema, RLS policies, public media bucket, and initial draft/published records are defined in `supabase/migrations/20261220000100_portfolio_cms.sql`.

Public portfolio reads use the publishable key. The Firebase-verified Next.js server uses the private service-role key for CMS operations; never expose that key to the browser. The existing database RLS policies continue to deny anonymous access to drafts and permit public reads only for the published snapshot.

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
- `src/lib/firebase/` — Firebase browser setup, server verification, owner policy, and session settings.
- `src/lib/supabase/` — public and server-only Supabase clients.
- `src/app/api/auth/session/` — exchanges an owner Firebase ID token for a secure HTTP-only session cookie.
- `src/app/api/admin/` — Firebase-guarded draft, publish, and signed-upload endpoints.
- `supabase/migrations/` — database, RLS, storage, and seed migration.
- `src/app/fonts/` — locally hosted Plus Jakarta Sans font and its SIL Open Font License.
