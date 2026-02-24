# AsterionDB Website

A modern, production-ready website for AsterionDB built with React, TypeScript, Vite, and Supabase. This website showcases AsterionDB's converged computing platform and AI Data Trace solution.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Environment Configuration](#environment-configuration)
- [Build and Deployment](#build-and-deployment)
- [Project Structure](#project-structure)
- [Supabase Edge Functions](#supabase-edge-functions)
- [Deployment Options](#deployment-options)
- [Troubleshooting](#troubleshooting)

## Technology Stack

### Frontend
- **React 18.3.1** - Modern UI library with hooks
- **TypeScript 5.5.3** - Type-safe JavaScript
- **Vite 5.4.2** - Fast build tool and dev server
- **React Router DOM 7.9.1** - Client-side routing
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Lucide React 0.344.0** - Modern icon library

### Backend & Services
- **Supabase** - Backend as a Service (BaaS)
  - PostgreSQL database with Row Level Security (RLS)
  - Edge Functions for serverless API endpoints
  - Real-time subscriptions
  - Built-in authentication
  - Automated backups and scaling
- **Resend API** - Email delivery service (via Edge Functions)

**Important:** This website uses **Supabase (PostgreSQL)** as its database, not Oracle Database. While AsterionDB's core product is powered by Oracle Cloud Infrastructure (see the "Powered by Oracle" logo), this marketing website uses Supabase for its content management system, blog, news, and social media feeds.

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Features

### Pages
- **Home** - Landing page with hero section, features, and call-to-action
- **Platform** - Technical deep dive into converged computing architecture
- **Trace** - AI Data Trace product page with FAQ section
- **Industries/Solutions** - Industry-specific solutions
- **Security** - Security features and compliance information
- **Pricing** - Pricing plans and comparison
- **About** - Company information and team profiles
- **Resources** - Documentation and resources hub
- **Blog** - Dynamic blog with admin dashboard
- **Contact** - Contact form with email integration
- **Product Video** - Product demonstration videos

### Key Features
- Responsive design for all device sizes
- Animated scroll effects and hover states
- Blog management system with admin dashboard
- Contact form with email delivery via Supabase Edge Function
- Dynamic routing with React Router
- SEO-friendly structure
- Professional gradients and modern UI design

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** for version control
- A **Supabase account** (free tier available)
- A **Resend account** for email functionality (free tier available)

## Local Development Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Where to find these values:**
- Log in to [Supabase Dashboard](https://app.supabase.com)
- Go to your project settings
- Navigate to "API" section
- Copy the Project URL and anon/public key

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Set Up Database

Follow the [Database Setup](#database-setup) section to:
1. Apply all migrations
2. Add your first admin user
3. Configure Edge Functions
4. Verify the setup

### 6. Build for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

### 7. Preview Production Build

```bash
npm run preview
```

## Quick Start Guide

For a rapid setup, follow these steps:

```bash
# 1. Clone and install
git clone <repository-url>
cd <project-directory>
npm install

# 2. Configure environment
cp .env.example .env  # Create .env with your Supabase credentials

# 3. Start development server
npm run dev

# 4. In Supabase Dashboard:
#    - Apply all migrations from supabase/migrations/
#    - Deploy Edge Functions
#    - Add your admin user email
#    - Configure Edge Function secrets (RESEND_API_KEY, etc.)

# 5. Test the application
#    - Visit http://localhost:5173
#    - Test contact form
#    - Login and access admin dashboard
```

## Environment Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://xxxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous/public key | `eyJhbGc...` |

### Supabase Edge Function Environment Variables

The Edge Functions require the following environment variables (configured in Supabase):

| Variable | Required | Description | How to Get |
|----------|----------|-------------|------------|
| `RESEND_API_KEY` | Yes | API key for Resend email service | Sign up at [resend.com](https://resend.com) and get your API key from the dashboard |
| `TWITTER_BEARER_TOKEN` | Optional | Twitter API v2 Bearer Token for fetching tweets | Create app at [developer.twitter.com](https://developer.twitter.com) and generate Bearer Token |
| `RAPIDAPI_KEY` | Optional | RapidAPI key for LinkedIn Data API | Sign up at [rapidapi.com](https://rapidapi.com) and subscribe to LinkedIn Data API |

**Setting Edge Function secrets:**
1. Go to Supabase Dashboard
2. Navigate to Edge Functions
3. Click on "Edge Functions" in the sidebar
4. Go to Settings → Secrets
5. Add your environment variables as secrets

**Note:** The Twitter and RapidAPI keys are optional. Without them:
- Twitter function will fail to fetch real tweets
- LinkedIn function will use mock/sample data

## Build and Deployment

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory with:
- Minified JavaScript and CSS
- Code splitting for optimal loading
- Asset optimization
- Source maps for debugging

### Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].css
│   └── index-[hash].js
└── [public assets]
```

## Project Structure

```
project/
├── public/                          # Static assets
│   ├── AsterionDBLogo350x75.png
│   ├── horizontalLogoTransparentBack.png
│   ├── PoweredbyOracle.png
│   └── [team member photos]
├── src/
│   ├── components/                  # Reusable components
│   │   ├── Header.tsx              # Navigation header
│   │   ├── Footer.tsx              # Site footer
│   │   ├── ScrollToTop.tsx         # Scroll restoration
│   │   └── useScrollAnimation.tsx  # Scroll animation hook
│   ├── contexts/                    # React contexts
│   │   └── BlogContext.tsx         # Blog state management
│   ├── pages/                       # Page components
│   │   ├── HomePage.tsx
│   │   ├── PlatformPage.tsx
│   │   ├── TracePage.tsx
│   │   ├── SolutionsPage.tsx
│   │   ├── SecurityPage.tsx
│   │   ├── PricingPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ResourcesPage.tsx
│   │   ├── BlogPage.tsx
│   │   ├── BlogPostPage.tsx
│   │   ├── BlogEditor.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── ContactPage.tsx
│   │   └── ProductVideoPage.tsx
│   ├── App.tsx                      # Main app component with routes
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles and Tailwind imports
├── supabase/
│   └── functions/
│       └── send-contact-email/      # Email sending Edge Function
│           └── index.ts
├── .env                             # Environment variables (not in git)
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
└── eslint.config.js                 # ESLint configuration
```

## Content Management

### Automated Weekly Content Refresh

The website includes an automated system that refreshes content from multiple sources every Monday at 9:00 AM UTC.

**Refresh Schedule:**
- **9:00 AM UTC** - News articles refresh
- **9:15 AM UTC** - Twitter/X posts refresh (@dbAsterion)
- **9:30 AM UTC** - LinkedIn posts refresh (AsterionDB company page)

**Manual Refresh Commands:**
```bash
# Refresh all content sources
npm run refresh:all

# Refresh individual sources
npm run refresh:news
npm run refresh:twitter
npm run refresh:linkedin
```

**Monitoring:**
For detailed information about monitoring and managing the content refresh system, see [CONTENT_REFRESH_GUIDE.md](./CONTENT_REFRESH_GUIDE.md)

### Client-Side Caching

The frontend implements intelligent caching:
- Content is cached in localStorage for 5 minutes
- Reduces database queries and improves performance
- Automatic cache invalidation after 5 minutes
- Manual refresh available via context methods

## Database Setup

### Database Architecture

This project uses **Supabase** as its backend database solution. Supabase is built on **PostgreSQL** and provides:
- Realtime subscriptions
- Row Level Security (RLS)
- Edge Functions for serverless APIs
- Built-in authentication
- RESTful APIs with automatic generation

**Important Note:** While AsterionDB's product may be powered by Oracle Cloud Infrastructure, this website uses Supabase (PostgreSQL) for its content management and backend services.

### Database Schema

The database consists of the following tables:

#### 1. news_articles
Stores news articles, press releases, and industry updates.

**Columns:**
- `id` (uuid, PK) - Unique identifier
- `title` (text) - Article title
- `content` (text) - Full article content (supports markdown)
- `excerpt` (text) - Short summary for previews
- `keywords` (text[]) - Array of keywords for filtering
- `published_date` (timestamptz) - Publication date
- `author` (text) - Article author
- `image_url` (text) - Optional featured image
- `external_url` (text) - Link to external source or PDF
- `source` (text) - Source identifier (e.g., "Press Release", "TechCrunch")
- `created_at`, `updated_at` (timestamptz) - Timestamps

**Security:**
- Public read access (anyone can view)
- Authenticated users can create, update, delete

**Indexes:**
- GIN index on keywords for fast filtering
- B-tree index on published_date for sorting

#### 2. blog_posts
Manages blog content with draft/published workflow.

**Columns:**
- `id` (uuid, PK) - Unique identifier
- `title` (text) - Blog post title
- `slug` (text, unique) - URL-friendly identifier
- `content` (text) - Full blog content (markdown)
- `excerpt` (text) - Post preview
- `author` (text) - Post author
- `category` (text) - Post category
- `published_date` (date) - Publication date
- `featured` (boolean) - Featured post flag
- `image_url` (text) - Optional featured image
- `tags` (jsonb) - Array of tags
- `status` (text) - "draft" or "published"
- `created_at`, `updated_at` (timestamptz) - Timestamps

**Security:**
- Public can view published posts only
- Authenticated users can manage all posts

**Indexes:**
- Unique index on slug
- Indexes on status, published_date, featured

#### 3. admin_users
Manages administrative access to the dashboard.

**Columns:**
- `id` (uuid, PK) - Unique identifier
- `email` (text, unique) - Admin email address
- `created_at` (timestamptz) - Creation timestamp
- `created_by` (text) - Email of admin who added this user

**Security:**
- Authenticated users can read (to check admin status)
- Only existing admins can add/remove admins

#### 4. tweets_cache
Caches Twitter/X posts from @dbAsterion account.

**Columns:**
- `id` (text, PK) - Tweet ID
- `text` (text) - Tweet content
- `created_at` (timestamptz) - Tweet timestamp
- `metrics` (jsonb) - Engagement metrics
- `media` (jsonb) - Media attachments
- `cached_at` (timestamptz) - Cache timestamp

**Security:**
- Public read access
- Edge functions can insert/update

#### 5. linkedin_posts_cache
Caches LinkedIn posts from AsterionDB company page.

**Columns:**
- `id` (text, PK) - Post ID
- `text` (text) - Post content
- `created_at` (timestamptz) - Post timestamp
- `likes` (integer) - Like count
- `comments` (integer) - Comment count
- `shares` (integer) - Share count
- `media` (jsonb) - Media attachments
- `cached_at` (timestamptz) - Cache timestamp

**Security:**
- Public read access
- Edge functions can insert/update

### Setting Up the Database

#### Prerequisites
1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key to `.env`

#### Applying Migrations

All database migrations are located in `supabase/migrations/`. They are numbered chronologically and should be applied in order.

**Option 1: Using Supabase Dashboard (Recommended)**

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy and paste each migration file in order:
   - `20251204194413_create_news_articles_table.sql`
   - `20251204200802_create_tweets_cache_table.sql`
   - `20251204204354_create_linkedin_posts_cache_table.sql`
   - `20251205013710_setup_linkedin_weekly_refresh.sql`
   - `20251205014758_add_source_to_news_articles.sql`
   - `20251206221409_create_blog_posts_table.sql`
   - `20251209010344_create_admin_users_table.sql`
   - `20251209153030_setup_weekly_content_refresh.sql`
   - `20251209153122_fix_security_issues.sql`
   - `20251209153603_fix_security_issues.sql`
5. Run each migration by clicking **Run**

**Option 2: Using Supabase CLI**

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push
```

#### Adding Your First Admin User

After setting up the database, you need to add your first admin user manually:

1. Sign up for an account on your website
2. Go to Supabase Dashboard → SQL Editor
3. Run the following query (replace with your email):

```sql
INSERT INTO admin_users (email, created_by)
VALUES ('your-email@example.com', 'system');
```

Alternatively, use the provided SQL file:

```bash
# Edit add_first_admin.sql with your email
# Then run in SQL Editor
```

For detailed instructions, see [ADMIN_SETUP.md](./ADMIN_SETUP.md)

#### Verifying Database Setup

Run these queries in SQL Editor to verify:

```sql
-- Check all tables exist
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';

-- Verify RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';

-- Check pg_cron jobs (automated content refresh)
SELECT * FROM cron.job;
```

### Database Maintenance

#### Automated Jobs

The database includes automated pg_cron jobs for content refresh:

- **News Refresh** - Mondays at 9:00 AM UTC
- **Twitter Refresh** - Mondays at 9:15 AM UTC
- **LinkedIn Refresh** - Mondays at 9:30 AM UTC

These jobs call Edge Functions to update cached content.

#### Manual Database Operations

```sql
-- View recent news articles
SELECT title, source, published_date
FROM news_articles
ORDER BY published_date DESC
LIMIT 10;

-- View all blog posts
SELECT title, status, published_date
FROM blog_posts
ORDER BY published_date DESC;

-- Check admin users
SELECT email, created_at, created_by
FROM admin_users;

-- Clear cached social media content
DELETE FROM tweets_cache;
DELETE FROM linkedin_posts_cache;

-- Check database size
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- View active connections
SELECT count(*) FROM pg_stat_activity;
```

#### Database Backups

Supabase provides automatic daily backups:

**Free Tier:**
- Daily backups retained for 7 days
- Point-in-time recovery not available

**Pro Tier:**
- Daily backups retained for 30 days
- Point-in-time recovery available
- Custom backup schedules

**Manual Backup:**
```bash
# Using Supabase CLI
supabase db dump -f backup.sql

# Restore from backup
supabase db reset --db-url "postgresql://..."
```

**Export Data:**
```bash
# Export specific table to CSV
psql -h db.xxxxx.supabase.co -U postgres -d postgres \
  -c "COPY news_articles TO STDOUT CSV HEADER" > news_articles.csv
```

#### Database Performance Optimization

**Monitoring Slow Queries:**
```sql
-- View slow queries (execution time > 1s)
SELECT
  query,
  calls,
  total_time / 1000 as total_seconds,
  mean_time / 1000 as mean_seconds
FROM pg_stat_statements
WHERE mean_time > 1000
ORDER BY mean_time DESC
LIMIT 10;
```

**Index Usage:**
```sql
-- Check index usage
SELECT
  schemaname,
  tablename,
  indexname,
  idx_scan as index_scans
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

**Vacuum and Analyze:**
```sql
-- Manually vacuum tables (usually automatic)
VACUUM ANALYZE news_articles;
VACUUM ANALYZE blog_posts;
```

## Supabase Edge Functions

Edge Functions are serverless functions that run on Supabase's global infrastructure. They handle API integrations, email sending, and automated content updates.

### Overview of All Edge Functions

| Function | Purpose | Schedule | Required Env Vars |
|----------|---------|----------|-------------------|
| `send-contact-email` | Send contact form submissions via email | On-demand | `RESEND_API_KEY` |
| `fetch-news-articles` | Update news articles cache | Weekly (Mon 9:00 AM UTC) | None |
| `fetch-tweets` | Update Twitter feed cache | Weekly (Mon 9:15 AM UTC) | `TWITTER_BEARER_TOKEN` |
| `fetch-linkedin-posts` | Update LinkedIn posts cache | Weekly (Mon 9:30 AM UTC) | `RAPIDAPI_KEY` (optional) |

### Deploying Edge Functions

Edge Functions are automatically deployed and configured in the Supabase project. To update or redeploy:

**Using Supabase Dashboard:**
1. Navigate to **Edge Functions** in your project
2. Click on the function you want to update
3. Paste the function code from `supabase/functions/[function-name]/index.ts`
4. Click **Deploy**

**Using Supabase CLI:**
```bash
# Deploy all functions
supabase functions deploy

# Deploy specific function
supabase functions deploy send-contact-email
```

### Configuring Edge Function Secrets

Set environment variables for Edge Functions:

1. Go to **Edge Functions** → **Settings** → **Secrets** in Supabase Dashboard
2. Add the following secrets:

```bash
# Required for contact form
RESEND_API_KEY=re_xxxxxxxxxxxx

# Optional: Required for Twitter feed to work
TWITTER_BEARER_TOKEN=AAAAAAAAAAAAAAAAAAAAAxxxxxxx

# Optional: Required for LinkedIn posts (otherwise uses mock data)
RAPIDAPI_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 1. send-contact-email

Handles contact form submissions and sends professional emails via Resend API.

**Location:** `supabase/functions/send-contact-email/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/send-contact-email`

**Method:** POST

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Example Corp",
  "phone": "+1 555-123-4567",
  "message": "I'm interested in AsterionDB"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

**Response (Error):**
```json
{
  "error": "Failed to send email",
  "details": "Invalid API key"
}
```

**Features:**
- Full CORS support for cross-origin requests
- Email validation
- Comprehensive error handling
- Professional HTML email template
- Sends to: sales@asteriondb.com
- CC to sender for confirmation
- Retry logic for failed sends

**Setup Requirements:**
1. Sign up at [resend.com](https://resend.com)
2. Verify your sending domain
3. Generate an API key
4. Add `RESEND_API_KEY` to Edge Function secrets

### 2. fetch-news-articles

Automatically fetches and caches industry news articles about databases, AI, and technology.

**Location:** `supabase/functions/fetch-news-articles/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-news-articles`

**Method:** POST

**Triggered:** Automatically every Monday at 9:00 AM UTC via pg_cron

**Manual Trigger:**
```bash
npm run refresh:news
```

**Features:**
- Populates news_articles table with curated content
- Includes keywords for filtering and search
- Supports external links and local PDFs
- Automatically categorizes by source
- Handles duplicates gracefully

**Customization:**
Edit the function to integrate with real news APIs:
- NewsAPI
- Google News API
- RSS feeds
- Custom news aggregators

### 3. fetch-tweets

Fetches and caches tweets from the @dbAsterion Twitter/X account.

**Location:** `supabase/functions/fetch-tweets/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-tweets`

**Method:** POST

**Triggered:** Automatically every Monday at 9:15 AM UTC via pg_cron

**Manual Trigger:**
```bash
npm run refresh:twitter
```

**Required Environment Variable:**
- `TWITTER_BEARER_TOKEN` - Twitter API v2 Bearer Token

**How to Get Twitter Bearer Token:**
1. Go to [developer.twitter.com](https://developer.twitter.com)
2. Create a new app or use existing one
3. Navigate to **Keys and tokens**
4. Generate **Bearer Token**
5. Add to Edge Function secrets

**Features:**
- Fetches latest tweets with full metrics
- Includes like, retweet, reply counts
- Handles media attachments (images, videos)
- Caches in tweets_cache table
- Automatic duplicate detection
- Rate limit handling

**Data Structure:**
```json
{
  "id": "1234567890",
  "text": "Tweet content here",
  "created_at": "2025-12-01T10:00:00Z",
  "metrics": {
    "likes": 42,
    "retweets": 15,
    "replies": 8
  },
  "media": [
    {
      "type": "photo",
      "url": "https://..."
    }
  ]
}
```

### 4. fetch-linkedin-posts

Fetches and caches LinkedIn posts from the AsterionDB company page.

**Location:** `supabase/functions/fetch-linkedin-posts/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-linkedin-posts`

**Method:** POST

**Triggered:** Automatically every Monday at 9:30 AM UTC via pg_cron

**Manual Trigger:**
```bash
npm run refresh:linkedin
```

**Optional Environment Variable:**
- `RAPIDAPI_KEY` - RapidAPI key for LinkedIn Data API

**How to Get RapidAPI Key:**
1. Sign up at [rapidapi.com](https://rapidapi.com)
2. Subscribe to **LinkedIn Data API**
3. Copy your API key from dashboard
4. Add to Edge Function secrets

**Fallback Behavior:**
- If `RAPIDAPI_KEY` is not set, uses mock sample data
- Graceful degradation for development/testing
- No errors thrown if API unavailable

**Features:**
- Fetches company posts with engagement metrics
- Includes like, comment, share counts
- Handles media attachments (images, videos, documents)
- Caches in linkedin_posts_cache table
- Automatic duplicate detection
- Supports both real API and mock data

**Data Structure:**
```json
{
  "id": "activity:123456789",
  "text": "Post content here",
  "created_at": "2025-12-01T10:00:00Z",
  "likes": 156,
  "comments": 23,
  "shares": 12,
  "media": [
    {
      "type": "image",
      "url": "https://..."
    }
  ]
}
```

### Testing Edge Functions

Test Edge Functions locally or in production:

**Local Testing (Deno):**
```bash
# Install Deno
curl -fsSL https://deno.land/install.sh | sh

# Test function
deno run --allow-net --allow-env supabase/functions/send-contact-email/index.ts
```

**Testing via cURL:**
```bash
# Test contact form
curl -X POST https://your-project.supabase.co/functions/v1/send-contact-email \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "company": "Test Corp",
    "phone": "555-1234",
    "message": "Test message"
  }'

# Test news refresh
curl -X POST https://your-project.supabase.co/functions/v1/fetch-news-articles \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```

**Monitoring Edge Functions:**
1. Go to **Edge Functions** in Supabase Dashboard
2. Click on a function
3. View **Logs** tab for execution history
4. Check **Metrics** for performance data
5. Monitor **Invocations** and **Errors**

## Deployment Options

### Option 1: Vercel (Recommended for Vite/React)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Configure Environment Variables in Vercel Dashboard:**
   - Go to your project settings
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

4. **Production Deployment:**
```bash
vercel --prod
```

### Option 2: Netlify

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Build the project:**
```bash
npm run build
```

3. **Deploy:**
```bash
netlify deploy --prod --dir=dist
```

4. **Configure Environment Variables:**
   - Go to Netlify dashboard > Site settings > Environment variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Option 3: Self-Hosted Server (Apache/Nginx)

#### Requirements:
- Ubuntu 20.04 or higher (or equivalent Linux distribution)
- Node.js 18+ installed
- Apache 2.4+ or Nginx 1.18+
- SSL certificate (Let's Encrypt recommended)

#### Steps:

1. **Build the project locally or on the server:**
```bash
npm install
npm run build
```

2. **Copy build files to server:**
```bash
scp -r dist/* user@your-server:/var/www/asteriondb/
```

#### Nginx Configuration:

Create `/etc/nginx/sites-available/asteriondb`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Root directory
    root /var/www/asteriondb;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Handle React Router (SPA routing)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/asteriondb /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### Apache Configuration:

Create `/etc/apache2/sites-available/asteriondb.conf`:

```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    ServerAlias www.yourdomain.com

    # Redirect to HTTPS
    Redirect permanent / https://yourdomain.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName yourdomain.com
    ServerAlias www.yourdomain.com

    DocumentRoot /var/www/asteriondb

    # SSL Configuration
    SSLEngine on
    SSLCertificateFile /etc/letsencrypt/live/yourdomain.com/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/yourdomain.com/privkey.pem

    # Enable compression
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
    </IfModule>

    # Handle React Router
    <Directory /var/www/asteriondb>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted

        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>

    # Cache static assets
    <FilesMatch "\.(jpg|jpeg|png|gif|ico|css|js)$">
        Header set Cache-Control "max-age=31536000, public, immutable"
    </FilesMatch>
</VirtualHost>
```

Enable required modules and site:
```bash
sudo a2enmod rewrite ssl headers deflate
sudo a2ensite asteriondb.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
```

### Option 4: Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

Build and run:

```bash
docker build -t asteriondb-website .
docker run -p 80:80 asteriondb-website
```

## Troubleshooting

### Common Issues

#### Build Errors

**Issue:** `Module not found` errors
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Issue:** TypeScript errors
```bash
# Solution: Check TypeScript version and configuration
npm list typescript
# Ensure tsconfig.json is properly configured
```

#### Runtime Errors

**Issue:** Environment variables not loading
- Ensure `.env` file is in the root directory
- Verify all variables are prefixed with `VITE_`
- Restart the dev server after changing `.env`

**Issue:** Contact form not sending emails
- Verify Supabase Edge Function is deployed
- Check `RESEND_API_KEY` is set in Supabase Edge Function secrets
- Verify Resend domain is verified at [resend.com/domains](https://resend.com/domains)
- Check browser console and network tab for errors
- Test Edge Function directly via cURL (see Edge Functions section)
- View Edge Function logs in Supabase Dashboard

**Issue:** Database connection errors
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct
- Check that database is not paused (Supabase free tier pauses after 7 days inactivity)
- Verify RLS policies are correctly configured
- Check browser console for CORS errors
- Ensure you're using the correct API keys (anon key for client, service role for admin operations)

**Issue:** Edge Functions not triggering automatically
- Verify pg_cron extension is enabled: `SELECT * FROM pg_extension WHERE extname = 'pg_cron';`
- Check cron jobs are scheduled: `SELECT * FROM cron.job;`
- View cron job history: `SELECT * FROM cron.job_run_details ORDER BY start_time DESC LIMIT 10;`
- Manually trigger functions to test: `npm run refresh:all`
- Check Edge Function logs for errors

**Issue:** Admin dashboard not accessible
- Verify you've added your email to admin_users table
- Check authentication is working (can you log in?)
- Verify RLS policies on admin_users table
- Clear browser localStorage and try again
- Check browser console for authentication errors

**Issue:** Social media feeds not updating
- Twitter: Verify `TWITTER_BEARER_TOKEN` is set correctly
- LinkedIn: Check `RAPIDAPI_KEY` or confirm mock data is acceptable
- Verify Edge Functions are deployed
- Check Edge Function logs for API errors
- Manually trigger refresh: `npm run refresh:twitter` or `npm run refresh:linkedin`
- Verify cache tables exist: `tweets_cache`, `linkedin_posts_cache`

#### Deployment Issues

**Issue:** 404 errors on page refresh (SPA routing)
- Configure server to serve `index.html` for all routes
- See Nginx/Apache configuration examples above

**Issue:** Assets not loading
- Check that base path is correct in `vite.config.ts`
- Verify asset paths in code are correct
- Check build output in `dist/` directory

### Performance Optimization

1. **Enable Gzip/Brotli compression** on your server
2. **Configure CDN** for static assets (Cloudflare, AWS CloudFront)
3. **Lazy load images** for better initial page load
4. **Code splitting** is already configured with Vite
5. **Monitor bundle size** with `npm run build` output

### Security Best Practices

1. **Never commit `.env` file** to version control
2. **Use HTTPS** in production (SSL/TLS)
3. **Keep dependencies updated:** `npm audit` and `npm update`
4. **Use environment-specific keys** (don't use production keys in development)
5. **Configure CORS** properly for API endpoints
6. **Implement rate limiting** for Edge Functions

## Common Tasks Reference

### Adding a New Blog Post
1. Login to the admin dashboard
2. Navigate to Blog section
3. Click "Create New Post"
4. Write content in markdown
5. Set status to "published" when ready
6. The post will appear on `/blog`

### Adding a News Article
1. Login to the admin dashboard
2. Navigate to News section
3. Click "Add Article"
4. Fill in title, content, keywords
5. For press releases, set source to "Press Release" and link to PDF

### Adding Press Releases
1. Upload PDF to `/public/` directory
2. Create news article with:
   - Source: "Press Release"
   - External URL: `/your-press-release.pdf`
3. The PDF link will appear on the news card

### Refreshing Social Media Content
```bash
# Refresh all content sources
npm run refresh:all

# Refresh specific sources
npm run refresh:news
npm run refresh:twitter
npm run refresh:linkedin
```

### Adding a New Admin User
```sql
-- In Supabase SQL Editor
INSERT INTO admin_users (email, created_by)
VALUES ('newadmin@example.com', 'current-admin@example.com');
```

### Updating Edge Function Secrets
1. Go to Supabase Dashboard
2. Navigate to Edge Functions → Settings → Secrets
3. Add or update environment variables
4. Redeploy affected Edge Functions

### Checking Automated Job Status
```sql
-- View all scheduled jobs
SELECT * FROM cron.job;

-- View recent job executions
SELECT
  jobid,
  runid,
  job_pid,
  database,
  username,
  command,
  status,
  return_message,
  start_time,
  end_time
FROM cron.job_run_details
ORDER BY start_time DESC
LIMIT 20;
```

### Migrating to a New Supabase Project
1. Export data from old project:
```bash
supabase db dump -f backup.sql
```

2. Create new project and apply migrations

3. Import data:
```bash
psql -h new-db.supabase.co -U postgres -f backup.sql
```

4. Update `.env` with new credentials

5. Redeploy Edge Functions to new project

## Database Best Practices

### Security Considerations

1. **Always Enable RLS**
   - Every table must have Row Level Security enabled
   - Create specific policies for each operation (SELECT, INSERT, UPDATE, DELETE)
   - Never use `USING (true)` in production for authenticated operations

2. **Use Proper Authentication**
   - Always use `auth.uid()` to identify users
   - Never trust client-side user IDs
   - Validate all user input in Edge Functions

3. **Protect Sensitive Data**
   - Never expose service role keys in client code
   - Use environment variables for all secrets
   - Regularly rotate API keys
   - Use HTTPS only in production

4. **API Key Management**
   - Use anon key for public client access
   - Use service role key only in secure Edge Functions
   - Never commit keys to version control
   - Use different keys for development and production

### Performance Best Practices

1. **Indexing Strategy**
   - Add indexes on frequently queried columns
   - Use GIN indexes for array/JSONB columns
   - Monitor slow queries and optimize

2. **Query Optimization**
   - Use `SELECT` with specific columns instead of `SELECT *`
   - Implement pagination for large datasets
   - Use database views for complex queries
   - Cache frequently accessed data

3. **Connection Management**
   - Use connection pooling (built into Supabase)
   - Close unused connections
   - Monitor connection limits

4. **Caching Strategy**
   - Implement client-side caching (localStorage)
   - Cache social media feeds (5-minute TTL)
   - Use Edge Functions for expensive operations
   - Consider CDN for static assets

### Data Management

1. **Backup Strategy**
   - Enable automatic daily backups
   - Test restore procedures regularly
   - Export critical data periodically
   - Document backup and recovery procedures

2. **Data Validation**
   - Use NOT NULL constraints where appropriate
   - Implement CHECK constraints for data integrity
   - Validate data in Edge Functions before insertion
   - Use FOREIGN KEY constraints for relationships

3. **Migration Management**
   - Always test migrations in development first
   - Use descriptive migration names with timestamps
   - Document breaking changes
   - Keep migrations idempotent (use IF NOT EXISTS)
   - Never modify existing migrations in production

## Support and Maintenance

### Updating Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all dependencies
npm update

# Update specific package
npm update package-name
```

### Monitoring

Consider implementing:
- **Error tracking:** Sentry, LogRocket
- **Analytics:** Google Analytics, Plausible
- **Performance monitoring:** Web Vitals, Lighthouse CI
- **Uptime monitoring:** Pingdom, UptimeRobot

## License

All rights reserved. AsterionDB © 2024

## Contact

For technical support or questions:
- Email: sales@asteriondb.com
- Website: [Your Production URL]

---

**Built with ❤️ using React, TypeScript, and Supabase**
