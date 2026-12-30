# Nifemi Osadare — Personal Portfolio

![Screenshot of Nifemi's portfolio introduction, featuring the hero headline and portrait](docs/screenshots/portfolio-intro.png)

A responsive personal portfolio for **Nifemi Osadare**, a Computer Engineering student exploring embedded systems, artificial intelligence, robotics, and connected devices. The site pairs a public portfolio with a private, owner-only content studio so the content can grow alongside the work.

**Live site:** [nifemi-livid.vercel.app](https://nifemi-livid.vercel.app) · **Source code:** [github.com/Daniel-Joseph-web/NIFEMI](https://github.com/Daniel-Joseph-web/NIFEMI)

## About the project

This project gives Nifemi a polished place to introduce engineering interests, share a learning journey, and publish project write-ups as they are ready. The public experience is designed to feel personal and editorial, while the content studio makes it possible to update portfolio content without editing application code.

## Features

- Responsive portfolio with profile, about, education, areas of focus, toolkit, learning process, work, and contact sections, plus an optional résumé section.
- CMS support for project entries with dedicated detail pages, image galleries, technologies, and external links.
- Four visual themes: **Steel**, **Canopy**, **Atelier**, and **Midnight**.
- Private content studio for editing portfolio sections, projects, theme, media, and SEO details.
- Live preview of unsaved edits, so changes can be reviewed before saving a draft or publishing.
- Separate draft and published content: public visitors see the published snapshot, not work in progress.
- Owner-only Google sign-in verified on the server; there is no public CMS sign-up.
- Shared logo, self-hosted Plus Jakarta Sans font, and page-specific metadata.

> The initial content intentionally contains no fictional project cards. Add real project write-ups through the content studio when they are ready.

## Tech stack

| Technology | Role |
|---|---|
| Next.js 16 (App Router) | Application framework, routes, and page metadata |
| React 19 | User interface and interactive previews |
| TypeScript | Type-safe components and portfolio content |
| Tailwind CSS 4 and custom CSS | Responsive styling and theme variables |
| Supabase | PostgreSQL content storage and media storage |
| Firebase Authentication and Admin SDK | Google sign-in and server-side owner/session verification |
| Framer Motion | Interface and scroll animations |
| Plus Jakarta Sans | Self-hosted typography |

## Run locally

**Requirements:** Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without Supabase configuration, the public site uses typed fallback content from `src/data/default-portfolio.ts`.

### Run the content studio

The CMS needs a configured Firebase project and Supabase project. To set it up locally:

1. Copy `.env.example` to `.env.local` and replace the example values with your project configuration.
2. Apply `supabase/migrations/20261220000100_portfolio_cms.sql` to the Supabase project.
3. Enable Google as a Firebase Authentication provider and add your local and production domains to Firebase's authorized domains.
4. Configure the single allowed owner email in `src/lib/firebase/config.ts`. Only a verified Google sign-in for that account can access the dashboard.
5. Set the Firebase Admin and Supabase service-role credentials in `.env.local` and the deployment environment. Keep these server-side: never add a `NEXT_PUBLIC_` prefix, commit them, or expose them to browser code.

The portfolio's media bucket is public-read so published images can load on the public site. Uploaded files may be accessible to anyone with their URL; only upload assets intended for public use.

## Useful commands

```bash
npm run dev          # Start the local development server
npm run lint         # Run ESLint
npx tsc --noEmit     # Check TypeScript types
npm run build        # Create a production build
npm run start        # Serve the production build locally
```

## Project structure

```text
public/images/                 Portfolio imagery and logo
src/app/                       Next.js routes, metadata, icons, and global styles
src/components/admin/           Private content studio and editor fields
src/components/brand/           Shared brand mark and social icons
src/components/layout/          Site navigation
src/components/motion/          Animation and scroll-reveal components
src/components/portfolio/       Portfolio renderer, project pages, and live preview
src/components/sections/        Public portfolio sections
src/data/default-portfolio.ts   Typed fallback portfolio content
src/lib/firebase/               Firebase client and server authentication
src/lib/supabase/               Supabase clients and configuration
src/types/portfolio.ts          Portfolio content types and theme presets
supabase/migrations/            CMS schema, access policies, and seed data
```

## Developer

**Joseph Daniel** — Computer Engineering | Web Development | Embedded Systems | IoT · GitHub: [@Daniel-Joseph-web](https://github.com/Daniel-Joseph-web)

## License and assets

No project-wide open-source license has been added yet, so reuse of the portfolio source code and assets is not granted by this README. The bundled Plus Jakarta Sans font is separately licensed under the SIL Open Font License 1.1; see [`src/app/fonts/OFL.txt`](src/app/fonts/OFL.txt).
