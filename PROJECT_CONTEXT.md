# AsterionDB Corporate Website — Project Context

## Overview

This is the corporate marketing website and content management system for **AsterionDB**, a database security company. The site serves two purposes:

1. **Public marketing site** — Promoting AsterionDB's products to enterprise customers
2. **Lightweight CMS** — Admin dashboard for managing blog posts, news articles, and social media feed caches

---

## Company & Products

### AsterionDB Platform

A **converged computing architecture** built on **Oracle Database** that migrates unstructured data (files, images, videos, documents) FROM the file system INTO the database. This eliminates attack surfaces that ransomware and hackers exploit (they scan file systems to find/encrypt files). Uses Zero-Trust security architecture.

**Architecture Components:**

- **DbTwig** — Node.js middle-tier for protocol transformation (stateless)
- **DbPluginServer** — Adds intelligence to the database
- **DbObscura** — File system gateway
- **DbStreamer** — Direct HTTP streaming of database objects from the database

### AI Data Trace by AsterionDB

An **LLM data provenance platform** for tracking and auditing unstructured data sources in AI/ML training pipelines. Targets Fortune 1000 companies needing transparency in their generative AI systems.

### Target Industries

- **Government & Defense** (briefed to DISA, U.S. Dept of Navy)
- **Banking & Finance** (ATM video, check OCR, PCI DSS compliance)
- **Healthcare** (DICOM/MRI imaging, HIPAA compliance)
- **Courts & Law** (evidence management, document tagging)

### Pricing Tiers

| Tier | Price | Details |
|------|-------|---------|
| Dev & Evaluation | Free | Oracle Always Free compatibility |
| Proof-of-Concept | $25,000 one-time | 6-month license, 40hrs consulting |
| Monthly Subscription | $4,000/mo per OCPU | Flexible monthly terms |
| Perpetual License | $40,000/year per OCPU | Full enterprise support |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router v7 (DOM) |
| Icons | Lucide React |
| Video Player | ReactPlayer |
| Date/Time | Moment.js + moment-timezone |
| Backend | Supabase (PostgreSQL + Auth + Edge Functions) |
| Email Service | Resend API |
| Social APIs | Twitter API v2, RapidAPI (LinkedIn scraper) |

---

## Application Architecture

```
┌──────────────────────────────────────────────────────┐
│                    React SPA (Vite)                   │
│     React Router + Tailwind CSS + TypeScript          │
├──────────────────────────────────────────────────────┤
│  Contexts: AuthContext, BlogContext, NewsContext      │
│  Components: Header, Footer, ProtectedRoute,         │
│              ScrollToTop, TwitterFeed, LinkedInFeed   │
├──────────────────────────────────────────────────────┤
│                 Supabase Backend                      │
│  ┌──────────────────┐  ┌──────────────────────────┐ │
│  │    PostgreSQL     │  │  Edge Functions (Deno)   │ │
│  │  - blog_posts     │  │  - send-contact-email    │ │
│  │  - news_articles  │  │  - fetch-tweets          │ │
│  │  - tweets_cache   │  │  - fetch-linkedin-posts  │ │
│  │  - linkedin_posts │  │  - fetch-news-articles   │ │
│  │  - admin_users    │  └──────────────────────────┘ │
│  │  + RLS + Auth     │                               │
│  └──────────────────┘                                │
├──────────────────────────────────────────────────────┤
│  External APIs: Resend, Twitter v2, RapidAPI (LI)    │
└──────────────────────────────────────────────────────┘
```

### Provider Hierarchy

```
AuthProvider → BlogProvider → NewsProvider → Router → AppContent
```

---

## Route Map

| Route | Page | Auth Required | Description |
|-------|------|---------------|-------------|
| `/` | HomePage | No | Hero, features, social feeds, CTAs |
| `/platform` | PlatformPage | No | Technical architecture details |
| `/solutions` | SolutionsPage | No | Industry-specific use cases |
| `/security` | SecurityPage | No | Zero-trust security approach |
| `/pricing` | PricingPage | No | Pricing tiers and comparison |
| `/resources` | ResourcesPage | No | Whitepapers and downloadable PDFs |
| `/videos` | ProductVideoPage | No | Product demo videos (ReactPlayer) |
| `/trace` | TracePage | No | AI Data Trace product page |
| `/about` | AboutPage | No | Team bios, company history |
| `/contact` | ContactPage | No | Contact form (sends via Resend) |
| `/blog` | BlogPage | No | Published blog posts listing |
| `/blog/:slug` | BlogPostPage | No | Individual blog post |
| `/news` | NewsPage | No | News articles listing |
| `/login` | LoginPage | No | Admin login form |
| `/admin` | AdminDashboard | **Yes** | Manage blog posts and news |
| `/admin/blog/new` | BlogEditor | **Yes** | Create new blog post |
| `/admin/blog/edit/:id` | BlogEditor | **Yes** | Edit existing blog post |
| `/admin/news/new` | NewsEditor | **Yes** | Create new news article |
| `/admin/news/edit/:id` | NewsEditor | **Yes** | Edit existing news article |

---

## Database Schema

### `blog_posts`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Auto-generated |
| title | text | NOT NULL |
| slug | text (UNIQUE) | URL-friendly identifier |
| content | text | Markdown body |
| excerpt | text | Preview/summary text |
| author | text | Author name |
| category | text | Post category |
| published_date | date | Publication date |
| featured | boolean | Show in featured section |
| image_url | text | Hero/cover image |
| tags | jsonb | Array of tag strings |
| status | text | 'draft' or 'published' |
| created_at | timestamptz | Auto-set |
| updated_at | timestamptz | Auto-updated via trigger |

### `news_articles`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Auto-generated |
| title | text | NOT NULL |
| content | text | Markdown body |
| excerpt | text | Preview text |
| keywords | text[] | GIN indexed for search |
| published_date | timestamptz | Publication date |
| author | text | Author name |
| image_url | text | Optional cover image |
| external_url | text | Link to external source |
| source | text | Origin source name |
| created_at | timestamptz | Auto-set |
| updated_at | timestamptz | Auto-set |

### `tweets_cache`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Auto-generated |
| tweet_id | text (UNIQUE) | Original Twitter ID |
| author_username | text | e.g., "dbAsterion" |
| author_name | text | Display name |
| author_profile_image | text | Avatar URL |
| text | text | Tweet content |
| created_at | timestamptz | Original post time |
| like_count | integer | Engagement metrics |
| retweet_count | integer | |
| reply_count | integer | |
| tweet_url | text | Link to original tweet |
| media_urls | jsonb | Attached media |
| cached_at | timestamptz | When cached locally |
| is_visible | boolean | Show/hide toggle |

### `linkedin_posts_cache`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Auto-generated |
| post_id | text (UNIQUE) | Original LinkedIn post ID |
| company_name | text | "AsterionDB" |
| company_url | text | Company page URL |
| author_name | text | Post author |
| author_title | text | Author's job title |
| author_profile_image | text | Author avatar |
| text | text | Post content |
| created_at | timestamptz | Original post time |
| like_count | integer | Engagement metrics |
| comment_count | integer | |
| share_count | integer | |
| post_url | text | Link to original post |
| media_urls | jsonb | Attached media |
| media_type | text | Type of media |
| cached_at | timestamptz | When cached locally |
| is_visible | boolean | Show/hide toggle |

### `admin_users`

| Column | Type | Notes |
|--------|------|-------|
| id | uuid (PK) | Auto-generated |
| email | text (UNIQUE) | Admin email address |
| created_at | timestamptz | When added |
| created_by | text | Who added them |

### Helper Functions

- **`is_admin()`** — `SECURITY DEFINER` function that checks if the current authenticated user's email exists in the `admin_users` table
- **`update_updated_at_column()`** — Trigger function that auto-updates `updated_at` on row changes

### RLS (Row Level Security) Policies

- **All tables** have RLS enabled
- **Public read** — Anyone can SELECT published content
- **Admin write** — Only users passing `is_admin()` can INSERT, UPDATE, DELETE
- Blog posts filter `status = 'published'` for public SELECT

### Indexes

- `blog_posts`: published_date DESC (where status='published'), slug, featured
- `news_articles`: published_date DESC, keywords (GIN)
- `tweets_cache`: created_at DESC
- `linkedin_posts_cache`: created_at DESC

---

## Edge Functions (Supabase Deno Runtime)

### `send-contact-email`

- **Purpose:** Sends contact form submissions via Resend API
- **Recipient:** `sales@asteriondb.com`
- **Input:** `{ name, email, company?, phone?, message }`
- **Secret:** `RESEND_API_KEY`
- **Method:** POST only

### `fetch-tweets`

- **Purpose:** Fetches tweets from Twitter/X API for `@dbAsterion` and caches them
- **Secret:** `TWITTER_BEARER_TOKEN`
- **API:** Twitter API v2 user timeline endpoint
- **Fallback:** Returns mock data if no API key configured

### `fetch-linkedin-posts`

- **Purpose:** Fetches LinkedIn company posts via RapidAPI scraper and caches them
- **Secret:** `RAPIDAPI_KEY`
- **Target:** `https://www.linkedin.com/company/asterion-db`
- **Fallback:** Returns mock data if no API key

### `fetch-news-articles`

- **Purpose:** Seeds/refreshes sample news articles in the database
- **No external API key required** (uses hardcoded sample data)

### Scheduled Refresh

A weekly cron job is configured via `pg_cron` + `pg_net` to invoke fetch functions automatically.

---

## Authentication

- **Provider:** Supabase Auth (email/password only)
- **No email confirmation** required
- **AuthContext** exposes: `user`, `session`, `loading`, `signIn`, `signUp`, `signOut`
- **ProtectedRoute** component wraps admin routes
- **Admin determination:** Checked via `is_admin()` database function (not a role in Supabase Auth)
- **First admin setup:** Manual SQL insert into `admin_users` table required

---

## Key Components

### Header

- Sticky top navigation with AsterionDB logo
- Desktop: Trace, Platform, Industries, Security, Pricing, About + Resources dropdown
- Resources dropdown: Resources, FAQ, Blog, News, Contact
- CTA button: "Contact Sales" (mailto link)
- Mobile: Hamburger menu with full navigation
- Active route highlighting

### Footer

- Dark themed (bg-gray-900)
- 4-column grid: Company info, Products links, Industries links, Resources links
- Contact email: `sales@asteriondb.com`
- Dynamic copyright year

### TwitterFeed & LinkedInFeed

- Display cached social media posts on the home page
- Pull from Supabase cache tables
- Show engagement metrics (likes, retweets, comments)
- Fallback states when no data available

### ScrollToTop

- Scrolls to top on route changes

### useScrollAnimation

- Custom hook for scroll-triggered CSS animations on page sections

---

## Content & Assets

### Public Images

- Company logo variants (horizontal, favicon)
- Team member photos (Anton, Colonel Mike Morgan, Paul Lesniewski, Graydon Harrah, Rick Kahn, Steve Guilford, Tim Robertson, Kubie)
- Product images (AsterionDB_Quantum.jpg)
- Partner logos (PoweredbyOracle.png)
- Blog background images

### Whitepapers (PDFs in `/public/whitepapers/`)

- AsterionDB Oracle OCI AI WhitePaper
- FortiBleed Response (security incident response)
- Volt Typhoon (APT threat analysis)
- PQC HNDL WhitePaper (Post-Quantum Cryptography)
- Oracle Customer ROI Brief
- BC Automation Partnership Announcement

### Product Videos

- Streamed from `cloud-eval.asteriondb.com` (AsterionDB's own cloud infrastructure)
- Uses ReactPlayer component

---

## Environment Variables

### Client-side (Vite — prefixed with `VITE_`)

- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous/public key

### Server-side (Edge Function Secrets)

- `SUPABASE_URL` — Auto-injected by Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — Auto-injected by Supabase
- `RESEND_API_KEY` — For contact form email delivery
- `TWITTER_BEARER_TOKEN` — For Twitter API v2 access
- `RAPIDAPI_KEY` — For LinkedIn post scraping

---

## File Structure

```
project/
├── public/
│   ├── images/blog/          # Blog cover images
│   ├── whitepapers/          # Downloadable PDF whitepapers
│   ├── *.jpg/png             # Team photos, logos, product images
│   ├── robots.txt            # SEO crawl rules
│   ├── sitemap.xml           # SEO sitemap
│   ├── llms.txt              # LLM context file
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── Header.tsx        # Site navigation
│   │   ├── Footer.tsx        # Site footer
│   │   ├── LinkedInFeed.tsx  # LinkedIn posts display
│   │   ├── TwitterFeed.tsx   # Twitter posts display
│   │   ├── ProtectedRoute.tsx# Auth guard for admin routes
│   │   ├── ScrollToTop.tsx   # Route change scroll reset
│   │   └── useScrollAnimation.tsx # Scroll animation hook
│   ├── contexts/
│   │   ├── AuthContext.tsx   # Supabase auth state management
│   │   ├── BlogContext.tsx   # Blog CRUD + caching
│   │   └── NewsContext.tsx   # News CRUD + caching
│   ├── lib/
│   │   └── supabase.ts      # Supabase client initialization
│   ├── pages/
│   │   ├── HomePage.tsx      # Landing page with hero + features
│   │   ├── PlatformPage.tsx  # Product architecture details
│   │   ├── SolutionsPage.tsx # Industry use cases
│   │   ├── SecurityPage.tsx  # Security approach
│   │   ├── PricingPage.tsx   # Pricing tiers
│   │   ├── ResourcesPage.tsx # Whitepapers + downloads
│   │   ├── ProductVideoPage.tsx # Demo videos
│   │   ├── TracePage.tsx     # AI Data Trace product
│   │   ├── AboutPage.tsx     # Team and company info
│   │   ├── ContactPage.tsx   # Contact form
│   │   ├── BlogPage.tsx      # Blog listing
│   │   ├── BlogPostPage.tsx  # Individual blog post
│   │   ├── NewsPage.tsx      # News listing
│   │   ├── LoginPage.tsx     # Admin login
│   │   ├── AdminDashboard.tsx# Admin content management
│   │   ├── BlogEditor.tsx    # Blog post create/edit
│   │   └── NewsEditor.tsx    # News article create/edit
│   ├── App.tsx               # Root component + routing
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles + Tailwind directives
├── supabase/
│   ├── functions/
│   │   ├── send-contact-email/index.ts
│   │   ├── fetch-tweets/index.ts
│   │   ├── fetch-linkedin-posts/index.ts
│   │   └── fetch-news-articles/index.ts
│   └── migrations/           # 12 SQL migration files
├── scripts/
│   └── trigger-content-refresh.js # Manual content refresh script
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── index.html
```

---

## Data Flow Patterns

### Blog/News Content

1. Admin logs in via Supabase Auth
2. Creates/edits content in BlogEditor or NewsEditor
3. Content saved to Supabase PostgreSQL
4. Public pages fetch from Supabase with 5-minute localStorage cache
5. RLS ensures only admins can write, anyone can read published content

### Social Media Feeds

1. Edge functions called on schedule (weekly cron) or manually
2. Functions fetch from Twitter API / RapidAPI LinkedIn
3. Posts cached in `tweets_cache` / `linkedin_posts_cache` tables
4. Frontend components read from cache tables
5. `is_visible` flag allows hiding unwanted posts

### Contact Form

1. User fills out form on Contact page
2. Frontend calls `send-contact-email` edge function
3. Edge function sends email via Resend API to `sales@asteriondb.com`
4. User sees success/error feedback

---

## Design Notes

- Professional enterprise aesthetic (dark headers, clean whites)
- Scroll-triggered animations for engagement
- Responsive design with mobile hamburger menu
- No purple/indigo — uses blues, grays, and neutral tones
- Consistent spacing and typography hierarchy
- Product videos stream from AsterionDB's own cloud infrastructure

---

## Key Conventions

- **camelCase** in TypeScript / React, **snake_case** in PostgreSQL
- Contexts handle the mapping between DB snake_case and frontend camelCase
- Blog content stored as Markdown in the database
- localStorage caching (5 minutes) reduces Supabase reads
- Edge functions always include CORS headers
- All tables have RLS enabled with `is_admin()` for write access
