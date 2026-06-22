# Derek Dsouza — Portfolio

A production-grade software engineering portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Design system

- **Background:** `#0B0E14` near-black navy, with raised surfaces at `#11151D` / `#161B25`
- **Accent:** `#5B8DEF` indigo, used sparingly for links, the live-status dot, and emphasis
- **Status colors:** `#3DDC97` live/green, `#F5A623` warn, `#F2545B` error — used in the hero's terminal window
- **Type:** Inter (display/body) + JetBrains Mono (labels, eyebrows, code-style copy)
- **Signature element:** the hero's animated `deploy.log` terminal panel, and section eyebrows written as code comments (`// 02 — projects`) — both reinforce the engineering-first positioning instead of generic numbered badges

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # eslint
```

## Project structure

```
app/
  layout.tsx        # root layout, fonts, metadata, JSON-LD
  page.tsx           # assembles all sections
  globals.css         # design tokens / base styles
  sitemap.ts          # dynamic sitemap.xml
  robots.ts           # dynamic robots.txt
  not-found.tsx        # custom 404
  api/contact/route.ts # contact form handler (serverless)
components/
  layout/             # navbar, footer
  sections/           # hero, about, projects, experience, skills, infra, github, contact
  ui/                  # button, card, badge, input — shadcn-style primitives
content/
  data.ts              # single source of truth for all copy/data
lib/
  utils.ts             # cn() class-merge helper
```

All copy, project details, experience, and skills live in `content/data.ts`. Edit that one file to update the entire site.

## Wiring the contact form

`app/api/contact/route.ts` currently logs submissions. Connect a real provider by editing that file:

- **Resend:** `npm i resend`, then call `resend.emails.send(...)` inside the handler
- **SendGrid:** swap in `@sendgrid/mail`
- **Database:** insert into Postgres/Supabase instead of (or in addition to) sending email

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No environment variables required unless you wire up the contact form to a provider that needs an API key.
4. Update `SITE.url` in `content/data.ts` to your real domain once deployed, and regenerate `og-image.png` for social previews.

## Performance & SEO checklist

- [x] Static-first rendering — no client data fetching on the critical path
- [x] `next/font` for self-hosted, zero-layout-shift fonts
- [x] Metadata, Open Graph, Twitter cards, and JSON-LD `Person` schema in `app/layout.tsx`
- [x] Dynamic `sitemap.xml` and `robots.txt`
- [x] Semantic landmarks (`header`, `main`, `section`, `footer`) and skip-friendly heading order
- [x] Visible focus states and `prefers-reduced-motion` support in `globals.css`
- [ ] Add a real `public/og-image.png` (1200×630) before launch
- [ ] Run `npm run build && npx next start` and audit with Lighthouse before submitting applications
