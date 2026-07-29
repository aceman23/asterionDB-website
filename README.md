# AsterionDB Website

Marketing website for AsterionDB — a converged computing platform and AI data provenance solution built on Oracle Database. Built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Quick Start

```bash
npm install
npm run dev
```

The app reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from `.env`.

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM 7 |
| Icons | Lucide React |
| Backend | Supabase (PostgreSQL, Edge Functions, Auth) |
| Email | Resend API (via Edge Function) |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — hero, problem/solution, how it works, verticals, FAQ |
| `/platform` | Converged computing architecture deep dive |
| `/trace` | AI Data Trace product — provenance & RAG security |
| `/solutions` | Healthcare, Government, Finance, Legal verticals |
| `/security` | Zero-Trust architecture, post-quantum resilience |
| `/pricing` | Dev (free), POC, Subscription, Enterprise tiers |
| `/about` | Mission, leadership team, company story |
| `/resources` | White papers and technical documentation |
| `/blog` | Blog with admin CMS |
| `/news` | Press releases and industry news |
| `/videos` | Product demonstrations |
| `/contact` | Contact form with email delivery |
| `/admin` | Admin dashboard (authenticated) |

## Project Structure

```
src/
├── components/     Shared UI (Header, Footer, ScrollToTop, etc.)
├── contexts/       React contexts (Auth, Blog, News)
├── lib/            Supabase client
└── pages/          Route-level page components

public/             Static assets, images, white papers, robots.txt, sitemap.xml, llms.txt
supabase/
├── functions/      Edge Functions (contact email, content refresh)
└── migrations/     Database migrations (applied in order)
```

## Database

Supabase (PostgreSQL) with Row Level Security. Tables:

- **news_articles** — Press releases and industry news
- **blog_posts** — Blog content with draft/published workflow
- **admin_users** — Admin access control
- **tweets_cache** — Cached Twitter/X posts
- **linkedin_posts_cache** — Cached LinkedIn posts

Migrations live in `supabase/migrations/` and should be applied in chronological order via the Supabase SQL Editor or MCP tooling.

### First Admin Setup

After applying migrations and signing up on the site:

```sql
INSERT INTO admin_users (email, created_by)
VALUES ('your-email@example.com', 'system');
```

See [ADMIN_SETUP.md](./ADMIN_SETUP.md) for details.

## Edge Functions

| Function | Purpose | Trigger |
|----------|---------|---------|
| `send-contact-email` | Email contact form submissions via Resend | On demand |
| `fetch-news-articles` | Refresh news cache | Weekly (Mon 9:00 UTC) |
| `fetch-tweets` | Refresh Twitter cache | Weekly (Mon 9:15 UTC) |
| `fetch-linkedin-posts` | Refresh LinkedIn cache | Weekly (Mon 9:30 UTC) |

### Required Secrets (in Supabase Edge Function settings)

- `RESEND_API_KEY` — Required for contact form
- `TWITTER_BEARER_TOKEN` — Optional, for live Twitter feed
- `RAPIDAPI_KEY` — Optional, for live LinkedIn feed

## Content Refresh

Automated weekly via `pg_cron`. Manual commands:

```bash
npm run refresh:all        # All sources
npm run refresh:news       # News only
npm run refresh:twitter    # Twitter only
npm run refresh:linkedin   # LinkedIn only
```

See [CONTENT_REFRESH_GUIDE.md](./CONTENT_REFRESH_GUIDE.md) for monitoring details.

## Build & Deploy

```bash
npm run build    # Output in dist/
npm run preview  # Preview production build locally
```

The `dist/` folder contains a `_redirects` file for SPA routing on Netlify. For other hosts, configure catch-all to `index.html`.

## SEO & AI Discoverability

- `/sitemap.xml` — Standard XML sitemap with all public routes
- `/robots.txt` — Crawler directives, allows major AI crawlers, blocks admin routes
- `/llms.txt` — Structured context file for LLMs following the llms.txt specification

## Related Documentation

- [ADMIN_SETUP.md](./ADMIN_SETUP.md) — Admin user configuration
- [CONTENT_REFRESH_GUIDE.md](./CONTENT_REFRESH_GUIDE.md) — Content automation details
- [SECURITY_FIXES.md](./SECURITY_FIXES.md) — RLS policy documentation
- [INDEX_OPTIMIZATION.md](./INDEX_OPTIMIZATION.md) — Database index strategy
- [LINKEDIN_FEED_SETUP.md](./LINKEDIN_FEED_SETUP.md) — LinkedIn integration
- [TWITTER_FEED_SETUP.md](./TWITTER_FEED_SETUP.md) — Twitter integration
