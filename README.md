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

This project supports multiple database backends:

#### Option 1: Supabase (PostgreSQL) - Default & Recommended
**Supabase** is the default backend database solution, built on **PostgreSQL** and provides:
- Realtime subscriptions
- Row Level Security (RLS)
- Edge Functions for serverless APIs
- Built-in authentication
- RESTful APIs with automatic generation
- Managed hosting with automatic backups
- Free tier available

**Pros:** Fully integrated with Edge Functions, automatic API generation, real-time subscriptions, no infrastructure management
**Cons:** Vendor lock-in, limited control over infrastructure

#### Option 2: Oracle Database - Enterprise Grade
**Oracle Database** is a robust enterprise-grade solution that provides:
- High performance and scalability
- Advanced security features (Virtual Private Database)
- Comprehensive data integrity
- Oracle Cloud Infrastructure integration
- DBMS_SCHEDULER for automated jobs
- JSON and CLOB support for flexible data

**Pros:** Enterprise features, proven scalability, Oracle Cloud integration, excellent for large-scale deployments
**Cons:** License costs, requires more setup and maintenance, no built-in API generation

#### Option 3: Generic SQL Database
The schema can be adapted to work with any standard SQL database including:
- MySQL/MariaDB
- Microsoft SQL Server
- PostgreSQL (self-hosted)
- SQLite (for development/small deployments)

**Pros:** Flexibility, use existing infrastructure, no vendor lock-in
**Cons:** Requires manual API development, no real-time subscriptions, more maintenance

### Database Selection Guide

| Use Case | Recommended Database |
|----------|---------------------|
| Quick startup, MVP, small-medium sites | **Supabase (PostgreSQL)** |
| Enterprise deployment, large scale | **Oracle Database** |
| Existing infrastructure, specific requirements | **Generic SQL Database** |
| AsterionDB product integration | **Oracle Database** |
| Marketing website, blog, CMS | **Supabase (PostgreSQL)** |
| High transaction volume, mission-critical | **Oracle Database** |
| Cost-sensitive, open source preference | **Supabase or Self-Hosted PostgreSQL** |

### Detailed Database Comparison

| Feature | Supabase (PostgreSQL) | Oracle Database | Generic SQL |
|---------|----------------------|-----------------|-------------|
| **Setup Difficulty** | ⭐ Easy (5 min) | ⭐⭐⭐ Complex (1-2 hours) | ⭐⭐ Moderate (30 min - 1 hour) |
| **Cost (Small Site)** | Free - $25/mo | $0 (XE) - $1000s/mo | Free - $50/mo |
| **Auto API Generation** | ✅ Yes | ❌ No (build custom) | ❌ No (build custom) |
| **Real-time Features** | ✅ Yes | ❌ No (custom WebSocket) | ❌ No (custom WebSocket) |
| **Built-in Auth** | ✅ Yes | ❌ No (implement JWT) | ❌ No (implement JWT) |
| **Row Level Security** | ✅ RLS | ✅ VPD | ❌ App-level only |
| **JSON Support** | ✅ Excellent (jsonb) | ✅ Good (12c+) | ⚠️ Varies by DB |
| **Full-Text Search** | ✅ Built-in | ✅ Oracle Text | ⚠️ Varies by DB |
| **Scalability** | ⭐⭐⭐⭐ Very Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐ Good |
| **Performance** | ⭐⭐⭐⭐ Very Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐ Good |
| **Maintenance** | ⭐⭐⭐⭐⭐ Minimal | ⭐⭐ Significant | ⭐⭐⭐ Moderate |
| **Enterprise Features** | ⭐⭐⭐ Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐ Good |
| **Learning Curve** | ⭐⭐⭐⭐⭐ Easy | ⭐⭐ Steep | ⭐⭐⭐⭐ Moderate |
| **Community Support** | ⭐⭐⭐⭐ Very Good | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐ Good |
| **Cloud Integration** | Supabase Cloud | Oracle Cloud | Any cloud |
| **Vendor Lock-in** | Medium | High | Low |
| **Best For** | Startups, MVPs, Content sites | Enterprise, High-scale, Compliance | Flexibility, Existing infra |

### Cost Analysis (Monthly, as of 2025)

#### Supabase
- **Free Tier**: 500 MB database, 1 GB file storage, 2 GB bandwidth
- **Pro Tier**: $25/mo - 8 GB database, 100 GB storage, 250 GB bandwidth
- **Team Tier**: $599/mo - 32 GB database, custom everything
- **Enterprise**: Custom pricing

#### Oracle Database
- **Oracle XE**: Free (limited to 12 GB, 2 CPUs, 2 GB RAM)
- **Standard Edition**: ~$350/mo (per processor)
- **Enterprise Edition**: ~$950/mo (per processor)
- **Autonomous Database**: ~$288/mo (1 OCPU, pay-as-you-go)
- **Always Free Tier**: 2 Autonomous Databases (shared, 20 GB each)

#### Generic SQL (Self-Hosted)
- **Hardware/VM**: $5-100/mo depending on provider
- **Managed Services**:
  - AWS RDS MySQL: $15-200/mo
  - Azure SQL: $5-200/mo
  - Google Cloud SQL: $10-200/mo

### Decision Matrix

Answer these questions to choose your database:

1. **Do you need to launch quickly (within days)?**
   - Yes → **Supabase**
   - No → Continue

2. **Do you have existing Oracle infrastructure or licensing?**
   - Yes → **Oracle Database**
   - No → Continue

3. **Is this an enterprise deployment with compliance requirements?**
   - Yes → **Oracle Database**
   - No → Continue

4. **Do you need auto-generated APIs and real-time features?**
   - Yes → **Supabase**
   - No → Continue

5. **Do you have a dedicated DBA or database team?**
   - Yes → **Oracle Database** or **Generic SQL**
   - No → **Supabase**

6. **Is cost a primary concern?**
   - Yes, need free → **Supabase Free Tier** or **Oracle XE**
   - Budget available → **Supabase Pro** or **Managed SQL**
   - Enterprise budget → **Oracle Enterprise**

7. **Will you integrate with AsterionDB's Oracle-based products?**
   - Yes → **Oracle Database** (seamless integration)
   - No → Any option works

### Recommended Configurations

#### For Marketing Website (Current Project)
**Recommended**: Supabase
- Fast setup
- Built-in CMS features
- Real-time blog updates
- Free tier sufficient for most traffic

#### For Enterprise Production
**Recommended**: Oracle Database or Hybrid
- Use Oracle for core business data
- Use Supabase for marketing content
- Best security and compliance
- Proven at scale

#### For Custom Deployment
**Recommended**: Generic SQL + Custom API
- Maximum flexibility
- Use existing infrastructure
- No vendor lock-in
- Full control over architecture

**Important Note:** While AsterionDB's core product is powered by Oracle Cloud Infrastructure, this marketing website can use any supported database backend. The default setup uses Supabase for ease of deployment, but production deployments can use Oracle for seamless integration with AsterionDB products.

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

Choose the database backend that best fits your needs:

---

## Setup Option 1: Supabase (PostgreSQL) - Default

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

---

## Setup Option 2: Oracle Database - Enterprise Deployment

### Prerequisites

1. **Oracle Database 12c or higher** (19c recommended)
2. Oracle client tools (SQL*Plus or SQL Developer)
3. Database credentials with CREATE TABLE, CREATE INDEX, CREATE SEQUENCE privileges
4. Node.js Oracle driver: `oracledb`

### Installation Steps

#### 1. Install Oracle Database Client

```bash
# For Node.js application
npm install oracledb
```

#### 2. Configure Environment Variables

Create or update `.env` file:

```bash
# Oracle Database Configuration
DB_TYPE=oracle
ORACLE_USER=your_username
ORACLE_PASSWORD=your_password
ORACLE_CONNECTION_STRING=hostname:1521/servicename
# Or using Easy Connect syntax
# ORACLE_CONNECTION_STRING=(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=hostname)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=servicename)))

# For Supabase Edge Functions (if using hybrid approach)
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### 3. Apply Oracle Database Schema

Create the following SQL scripts and execute them in order using SQL*Plus or SQL Developer:

##### Script 1: Create Tables (oracle_schema.sql)

```sql
-- =====================================================
-- AsterionDB Website - Oracle Database Schema
-- Compatible with Oracle 12c and higher
-- =====================================================

-- Enable JSON support (Oracle 12c+)
-- Ensure compatibility level is set appropriately

-- =====================================================
-- 1. NEWS_ARTICLES TABLE
-- =====================================================
CREATE TABLE news_articles (
    id VARCHAR2(36) DEFAULT SYS_GUID() PRIMARY KEY,
    title VARCHAR2(500) NOT NULL,
    content CLOB NOT NULL,
    excerpt VARCHAR2(1000),
    published_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    author VARCHAR2(200),
    image_url VARCHAR2(1000),
    external_url VARCHAR2(1000),
    source VARCHAR2(100) DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Keywords stored as delimited string (alternative to array)
ALTER TABLE news_articles ADD keywords VARCHAR2(2000);

-- Create indexes for performance
CREATE INDEX idx_news_published_date ON news_articles(published_date DESC);
CREATE INDEX idx_news_source ON news_articles(source);

-- Full-text search on keywords (Oracle Text)
CREATE INDEX idx_news_keywords_text ON news_articles(keywords)
    INDEXTYPE IS CTXSYS.CONTEXT;

COMMENT ON TABLE news_articles IS 'Stores news articles, press releases, and industry updates';

-- =====================================================
-- 2. BLOG_POSTS TABLE
-- =====================================================
CREATE TABLE blog_posts (
    id VARCHAR2(36) DEFAULT SYS_GUID() PRIMARY KEY,
    title VARCHAR2(500) NOT NULL,
    slug VARCHAR2(200) UNIQUE NOT NULL,
    content CLOB NOT NULL,
    excerpt VARCHAR2(1000),
    author VARCHAR2(200),
    category VARCHAR2(100),
    published_date DATE,
    featured NUMBER(1) DEFAULT 0,
    image_url VARCHAR2(1000),
    tags CLOB,  -- Stored as JSON string
    status VARCHAR2(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_blog_status ON blog_posts(status);
CREATE INDEX idx_blog_published_date ON blog_posts(published_date DESC);
CREATE INDEX idx_blog_featured ON blog_posts(featured);
CREATE INDEX idx_blog_slug ON blog_posts(slug);

COMMENT ON TABLE blog_posts IS 'Manages blog content with draft/published workflow';

-- =====================================================
-- 3. ADMIN_USERS TABLE
-- =====================================================
CREATE TABLE admin_users (
    id VARCHAR2(36) DEFAULT SYS_GUID() PRIMARY KEY,
    email VARCHAR2(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR2(255) DEFAULT 'system'
);

-- Create index on email for fast lookups
CREATE INDEX idx_admin_users_email ON admin_users(email);

COMMENT ON TABLE admin_users IS 'Manages administrative access to the dashboard';

-- =====================================================
-- 4. TWEETS_CACHE TABLE
-- =====================================================
CREATE TABLE tweets_cache (
    id VARCHAR2(50) PRIMARY KEY,
    text VARCHAR2(4000) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    metrics CLOB,  -- Stored as JSON string
    media CLOB,    -- Stored as JSON string
    cached_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for sorting by date
CREATE INDEX idx_tweets_created_at ON tweets_cache(created_at DESC);

COMMENT ON TABLE tweets_cache IS 'Caches Twitter/X posts from @dbAsterion account';

-- =====================================================
-- 5. LINKEDIN_POSTS_CACHE TABLE
-- =====================================================
CREATE TABLE linkedin_posts_cache (
    id VARCHAR2(100) PRIMARY KEY,
    text VARCHAR2(4000) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    likes NUMBER DEFAULT 0,
    comments NUMBER DEFAULT 0,
    shares NUMBER DEFAULT 0,
    media CLOB,  -- Stored as JSON string
    cached_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for sorting by date
CREATE INDEX idx_linkedin_created_at ON linkedin_posts_cache(created_at DESC);

COMMENT ON TABLE linkedin_posts_cache IS 'Caches LinkedIn posts from AsterionDB company page';

-- =====================================================
-- COMMIT CHANGES
-- =====================================================
COMMIT;

-- Show created tables
SELECT table_name FROM user_tables
WHERE table_name IN ('NEWS_ARTICLES', 'BLOG_POSTS', 'ADMIN_USERS', 'TWEETS_CACHE', 'LINKEDIN_POSTS_CACHE')
ORDER BY table_name;
```

##### Script 2: Create Update Triggers (oracle_triggers.sql)

```sql
-- =====================================================
-- AUTO-UPDATE TIMESTAMP TRIGGERS
-- Automatically update 'updated_at' on row modifications
-- =====================================================

-- Trigger for NEWS_ARTICLES
CREATE OR REPLACE TRIGGER trg_news_articles_updated
BEFORE UPDATE ON news_articles
FOR EACH ROW
BEGIN
    :NEW.updated_at := CURRENT_TIMESTAMP;
END;
/

-- Trigger for BLOG_POSTS
CREATE OR REPLACE TRIGGER trg_blog_posts_updated
BEFORE UPDATE ON blog_posts
FOR EACH ROW
BEGIN
    :NEW.updated_at := CURRENT_TIMESTAMP;
END;
/

COMMIT;
```

##### Script 3: Create Automated Jobs (oracle_scheduler.sql)

```sql
-- =====================================================
-- AUTOMATED CONTENT REFRESH JOBS
-- Using DBMS_SCHEDULER for weekly content updates
-- =====================================================

-- Note: These jobs call external APIs/Edge Functions
-- You'll need to implement the actual procedures or use
-- external job scheduler to call your Edge Functions

-- Job 1: Refresh News Articles (Every Monday at 9:00 AM UTC)
BEGIN
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'REFRESH_NEWS_ARTICLES',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'BEGIN
                              -- Call your Edge Function via HTTP or stored procedure
                              -- This is a placeholder
                              NULL;
                            END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=WEEKLY; BYDAY=MON; BYHOUR=9; BYMINUTE=0; BYSECOND=0',
        enabled         => FALSE,  -- Enable after implementing the actual logic
        comments        => 'Refresh news articles cache every Monday at 9:00 AM UTC'
    );
END;
/

-- Job 2: Refresh Twitter Feed (Every Monday at 9:15 AM UTC)
BEGIN
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'REFRESH_TWITTER_FEED',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'BEGIN
                              -- Call your Edge Function via HTTP or stored procedure
                              NULL;
                            END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=WEEKLY; BYDAY=MON; BYHOUR=9; BYMINUTE=15; BYSECOND=0',
        enabled         => FALSE,
        comments        => 'Refresh Twitter feed cache every Monday at 9:15 AM UTC'
    );
END;
/

-- Job 3: Refresh LinkedIn Feed (Every Monday at 9:30 AM UTC)
BEGIN
    DBMS_SCHEDULER.CREATE_JOB (
        job_name        => 'REFRESH_LINKEDIN_FEED',
        job_type        => 'PLSQL_BLOCK',
        job_action      => 'BEGIN
                              -- Call your Edge Function via HTTP or stored procedure
                              NULL;
                            END;',
        start_date      => SYSTIMESTAMP,
        repeat_interval => 'FREQ=WEEKLY; BYDAY=MON; BYHOUR=9; BYMINUTE=30; BYSECOND=0',
        enabled         => FALSE,
        comments        => 'Refresh LinkedIn feed cache every Monday at 9:30 AM UTC'
    );
END;
/

-- View created jobs
SELECT job_name, enabled, state, repeat_interval, last_start_date, next_run_date
FROM user_scheduler_jobs
WHERE job_name LIKE 'REFRESH_%'
ORDER BY job_name;

COMMIT;
```

#### 4. Add Your First Admin User

```sql
-- Add your admin email (replace with your actual email)
INSERT INTO admin_users (email, created_by)
VALUES ('your-email@example.com', 'system');

COMMIT;

-- Verify the admin was added
SELECT email, created_at, created_by FROM admin_users;
```

#### 5. Insert Sample Data (Optional)

```sql
-- Sample news article
INSERT INTO news_articles (
    title, content, excerpt, keywords, published_date, author, source
) VALUES (
    'Welcome to AsterionDB',
    'This is a sample news article to verify your database setup is working correctly.',
    'Sample news article for testing',
    'Database,Testing,Setup',
    CURRENT_TIMESTAMP,
    'System',
    'General'
);

COMMIT;

-- Verify data was inserted
SELECT title, source, published_date FROM news_articles;
```

### Oracle-Specific Implementation Notes

#### 1. Data Type Mappings

| PostgreSQL Type | Oracle Equivalent | Notes |
|----------------|-------------------|-------|
| `uuid` | `VARCHAR2(36)` | Store as string representation |
| `text` | `CLOB` | For large text content |
| `text[]` (array) | `VARCHAR2(4000)` | Store as delimited string or use nested tables |
| `jsonb` | `CLOB` | Store as JSON string, use JSON functions in Oracle 12c+ |
| `timestamptz` | `TIMESTAMP WITH TIME ZONE` | Identical functionality |
| `boolean` | `NUMBER(1)` | 0 = false, 1 = true |

#### 2. UUID Generation

Oracle doesn't have native UUID type. Options:
- Use `SYS_GUID()` for GUID generation (returns RAW)
- Use `VARCHAR2(36)` with application-generated UUIDs
- Create custom UUID generator function

#### 3. JSON Handling

Oracle 12c+ supports JSON:
```sql
-- Query JSON data
SELECT j.metrics.likes
FROM tweets_cache t,
     JSON_TABLE(t.metrics, '$'
         COLUMNS (likes NUMBER PATH '$.likes')
     ) j;

-- Validate JSON
SELECT id FROM tweets_cache
WHERE JSON_EXISTS(metrics, '$');
```

#### 4. Full-Text Search

Use Oracle Text for keyword search:
```sql
-- Search keywords
SELECT title FROM news_articles
WHERE CONTAINS(keywords, 'Database') > 0;
```

#### 5. Security - Row Level Security Alternative

Oracle uses Virtual Private Database (VPD) instead of PostgreSQL RLS:

```sql
-- Create VPD policy function
CREATE OR REPLACE FUNCTION admin_security_policy (
    schema_var VARCHAR2,
    table_var VARCHAR2
) RETURN VARCHAR2 IS
    user_email VARCHAR2(255);
BEGIN
    -- Get current user email from application context
    user_email := SYS_CONTEXT('APP_CTX', 'USER_EMAIL');

    -- Check if user is admin
    RETURN 'email = ''' || user_email || '''';
END;
/

-- Apply VPD policy
BEGIN
    DBMS_RLS.ADD_POLICY (
        object_schema   => 'YOUR_SCHEMA',
        object_name     => 'ADMIN_USERS',
        policy_name     => 'admin_users_policy',
        function_schema => 'YOUR_SCHEMA',
        policy_function => 'admin_security_policy',
        statement_types => 'SELECT, INSERT, UPDATE, DELETE'
    );
END;
/
```

#### 6. Calling Edge Functions from Oracle

Use `UTL_HTTP` package to call Supabase Edge Functions:

```sql
CREATE OR REPLACE PROCEDURE refresh_news_articles AS
    req UTL_HTTP.REQ;
    res UTL_HTTP.RESP;
    url VARCHAR2(1000) := 'https://your-project.supabase.co/functions/v1/fetch-news-articles';
    buffer VARCHAR2(32767);
BEGIN
    req := UTL_HTTP.BEGIN_REQUEST(url, 'POST');
    UTL_HTTP.SET_HEADER(req, 'Authorization', 'Bearer YOUR_ANON_KEY');
    UTL_HTTP.SET_HEADER(req, 'Content-Type', 'application/json');

    res := UTL_HTTP.GET_RESPONSE(req);

    UTL_HTTP.READ_TEXT(res, buffer);
    UTL_HTTP.END_RESPONSE(res);

    DBMS_OUTPUT.PUT_LINE('Response: ' || buffer);
EXCEPTION
    WHEN OTHERS THEN
        UTL_HTTP.END_RESPONSE(res);
        RAISE;
END;
/
```

### Verifying Oracle Database Setup

```sql
-- Check all tables exist
SELECT table_name, num_rows
FROM user_tables
WHERE table_name IN ('NEWS_ARTICLES', 'BLOG_POSTS', 'ADMIN_USERS', 'TWEETS_CACHE', 'LINKEDIN_POSTS_CACHE')
ORDER BY table_name;

-- Check all indexes
SELECT index_name, table_name, uniqueness
FROM user_indexes
WHERE table_name IN ('NEWS_ARTICLES', 'BLOG_POSTS', 'ADMIN_USERS', 'TWEETS_CACHE', 'LINKEDIN_POSTS_CACHE')
ORDER BY table_name, index_name;

-- Check triggers
SELECT trigger_name, table_name, status
FROM user_triggers
WHERE table_name IN ('NEWS_ARTICLES', 'BLOG_POSTS')
ORDER BY table_name;

-- Check scheduled jobs
SELECT job_name, enabled, state, next_run_date
FROM user_scheduler_jobs
WHERE job_name LIKE 'REFRESH_%';

-- Test admin user exists
SELECT COUNT(*) as admin_count FROM admin_users;
```

### Oracle Cloud Infrastructure Deployment

For deploying on Oracle Cloud:

1. **Autonomous Database (Recommended)**
   - Create an Always Free or paid Autonomous Database
   - Download wallet credentials
   - Update connection string in `.env`

2. **Compute Instance with Oracle XE**
   - Launch OCI Compute instance
   - Install Oracle Database XE (Free)
   - Configure firewall rules
   - Set up connection

3. **Database Connection String Examples**

```bash
# Autonomous Database with Wallet
ORACLE_CONNECTION_STRING=/path/to/wallet?TNS_ADMIN=/path/to/wallet_dir

# Easy Connect
ORACLE_CONNECTION_STRING=hostname.oraclecloud.com:1522/service_name

# TNS Connect Descriptor
ORACLE_CONNECTION_STRING=(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=host)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=service)))
```

---

## Setup Option 3: Generic SQL Database

### Supported Databases

- MySQL 8.0+ / MariaDB 10.5+
- Microsoft SQL Server 2017+
- PostgreSQL 12+ (self-hosted)
- SQLite 3.35+ (development only)

### General Setup Steps

1. **Install Database Server**
2. **Create Database Schema** - Adapt migrations to your SQL dialect
3. **Configure Connection** - Update `.env` with connection details
4. **Implement API Layer** - Create REST API (the app won't work with generic SQL without API layer)
5. **Handle Authentication** - Implement custom auth system

### Key Considerations

#### MySQL/MariaDB Adaptations

```sql
-- Use VARCHAR instead of TEXT for shorter fields
-- Use LONGTEXT instead of CLOB
-- Use JSON column type for JSON data (MySQL 5.7.8+)
-- Use DATETIME instead of TIMESTAMP WITH TIME ZONE
-- Use TINYINT(1) for boolean
-- UUID as CHAR(36) or BINARY(16)
```

#### SQL Server Adaptations

```sql
-- Use NVARCHAR instead of TEXT
-- Use NVARCHAR(MAX) instead of CLOB
-- Use DATETIMEOFFSET instead of TIMESTAMP WITH TIME ZONE
-- Use BIT for boolean
-- Use UNIQUEIDENTIFIER for UUID with NEWID()
```

#### SQLite Adaptations (Development Only)

```sql
-- Use TEXT for all string types
-- Use TEXT for JSON (requires json1 extension)
-- Use TEXT for datetime with ISO8601 format
-- Use INTEGER for boolean (0/1)
-- UUID as TEXT
```

### Important Limitations

- **No Built-in API**: You must build REST/GraphQL API
- **No Real-time**: WebSocket implementation required for real-time features
- **Manual Auth**: Implement JWT or session-based authentication
- **No Edge Functions**: Use traditional serverless (AWS Lambda, Azure Functions) or server endpoints

---

## Building Custom API Layer for Oracle/Generic SQL

When using Oracle or generic SQL databases, you need to implement a custom API layer since Supabase's auto-generated API won't be available.

### Option 1: Node.js + Express API

Create a REST API server:

```javascript
// server/index.js
const express = require('express');
const oracledb = require('oracledb');  // or mysql2, pg, mssql, etc.

const app = express();
app.use(express.json());

// Database connection pool
const pool = await oracledb.createPool({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECTION_STRING
});

// API Endpoints
app.get('/api/news-articles', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const result = await connection.execute(
            `SELECT * FROM news_articles
             ORDER BY published_date DESC`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        await connection.close();
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/news-articles', async (req, res) => {
    try {
        const { title, content, excerpt, keywords } = req.body;
        const connection = await pool.getConnection();
        const result = await connection.execute(
            `INSERT INTO news_articles (title, content, excerpt, keywords)
             VALUES (:title, :content, :excerpt, :keywords)
             RETURNING id INTO :id`,
            {
                title, content, excerpt, keywords,
                id: { dir: oracledb.BIND_OUT, type: oracledb.STRING }
            },
            { autoCommit: true }
        );
        await connection.close();
        res.json({ id: result.outBinds.id[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// More endpoints for blog posts, admin users, etc.

app.listen(3000, () => console.log('API server running on port 3000'));
```

### Option 2: Prisma ORM (Multi-Database Support)

Use Prisma for type-safe database access:

```bash
npm install prisma @prisma/client
npx prisma init
```

Define schema in `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // or "mysql", "sqlserver", "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model NewsArticle {
  id            String   @id @default(uuid())
  title         String
  content       String   @db.Text
  excerpt       String?
  keywords      String?
  publishedDate DateTime @default(now())
  author        String?
  imageUrl      String?
  externalUrl   String?
  source        String   @default("General")
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@map("news_articles")
}

model BlogPost {
  id            String   @id @default(uuid())
  title         String
  slug          String   @unique
  content       String   @db.Text
  excerpt       String?
  author        String?
  category      String?
  publishedDate DateTime?
  featured      Boolean  @default(false)
  imageUrl      String?
  tags          Json?
  status        String   @default("draft")
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@map("blog_posts")
}
```

Generate client and use:

```javascript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all news articles
const articles = await prisma.newsArticle.findMany({
    orderBy: { publishedDate: 'desc' }
});

// Create new article
const article = await prisma.newsArticle.create({
    data: {
        title: 'New Article',
        content: 'Content here',
        excerpt: 'Excerpt',
        keywords: 'keyword1,keyword2'
    }
});
```

### Option 3: GraphQL API with Apollo Server

For more flexible API:

```javascript
const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`
  type NewsArticle {
    id: ID!
    title: String!
    content: String!
    excerpt: String
    keywords: [String]
    publishedDate: String
    author: String
    imageUrl: String
    externalUrl: String
    source: String
  }

  type Query {
    newsArticles: [NewsArticle]
    newsArticle(id: ID!): NewsArticle
  }

  type Mutation {
    createNewsArticle(
      title: String!
      content: String!
      excerpt: String
      keywords: [String]
    ): NewsArticle
  }
`;

const resolvers = {
    Query: {
        newsArticles: async () => {
            // Query database
        },
        newsArticle: async (_, { id }) => {
            // Query database
        }
    },
    Mutation: {
        createNewsArticle: async (_, args) => {
            // Insert into database
        }
    }
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen().then(({ url }) => {
    console.log(`GraphQL Server ready at ${url}`);
});
```

### Updating Frontend to Use Custom API

Modify `src/lib/supabase.ts` (or create new API client):

```typescript
// src/lib/api.ts
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const api = {
    async getNewsArticles() {
        const response = await fetch(`${API_BASE_URL}/news-articles`);
        return response.json();
    },

    async createNewsArticle(data: any) {
        const response = await fetch(`${API_BASE_URL}/news-articles`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    // More API methods...
};
```

Update contexts to use new API:

```typescript
// src/contexts/NewsContext.tsx
import { api } from '../lib/api';

const fetchArticles = async () => {
    const data = await api.getNewsArticles();
    setArticles(data);
};
```

### Authentication Implementation

For Oracle/Generic SQL, implement JWT authentication:

```javascript
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Register
app.post('/api/auth/register', async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    // Save to database
});

// Login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    // Verify credentials from database
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
});

// Middleware
const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};

// Protected route
app.post('/api/blog-posts', authenticateToken, async (req, res) => {
    // Create blog post
});
```

---

## Hybrid Approach: Oracle + Supabase

For the best of both worlds, use Oracle for core data and Supabase for CMS/content:

### Architecture

```
┌─────────────────┐         ┌──────────────────┐
│   Frontend      │────────▶│  Supabase        │
│   (React)       │         │  - Blog posts    │
└─────────────────┘         │  - News articles │
        │                   │  - Social feeds  │
        │                   │  - Auth          │
        │                   └──────────────────┘
        │
        │                   ┌──────────────────┐
        └──────────────────▶│  Oracle DB       │
                            │  - Product data  │
                            │  - Customer data │
                            │  - Analytics     │
                            └──────────────────┘
```

### Benefits

- **Supabase**: Fast development, auto API, real-time features for content
- **Oracle**: Enterprise data, proven scalability, compliance for core business
- **Separation**: Marketing content separate from business-critical data

### Implementation

```typescript
// Use Supabase client for CMS
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(supabaseUrl, supabaseKey);

// Use Oracle client for business data
import oracledb from 'oracledb';
const oraclePool = await oracledb.createPool({...});

// Different data sources for different purposes
const blogPosts = await supabase.from('blog_posts').select('*');
const customers = await oracleConnection.execute('SELECT * FROM customers');
```

### Security and Performance

The database has been secured with comprehensive Row Level Security (RLS) policies:

**Security Model:**
- ✅ **Public users**: READ access to published content only
- ✅ **Authenticated users**: READ access to all content
- ✅ **Admin users**: Full CRUD access (verified via database function)

**Recent Security Fixes:**
- Fixed 18 overly permissive RLS policies
- Optimized auth function calls for better performance
- Removed unused indexes and created optimized ones

For complete details, see [SECURITY_FIXES.md](./SECURITY_FIXES.md)

**⚠️ Manual Configuration Required:**

After database setup, you need to configure the Auth connection pool:

1. Go to your Supabase Dashboard
2. Navigate to **Settings** → **Database** → **Connection Pooling**
3. Find the **Auth** connection pool setting
4. Change from **Fixed (10 connections)** to **Percentage-based**
5. Set to **10%** of total connections

This allows the Auth server to scale automatically with your instance size.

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

**Issue:** Oracle Database connection errors
- Verify Oracle Instant Client is installed correctly
- Check `ORACLE_USER`, `ORACLE_PASSWORD`, and `ORACLE_CONNECTION_STRING` in `.env`
- Test connection using SQL*Plus: `sqlplus username/password@connection_string`
- For Autonomous Database, ensure wallet is properly configured
- Check firewall rules and network connectivity
- Verify TNS_ADMIN environment variable for wallet location
- Check Oracle listener is running: `lsnrctl status`

**Issue:** Oracle jobs not running automatically
- Verify DBMS_SCHEDULER jobs are enabled: `SELECT job_name, enabled FROM user_scheduler_jobs;`
- Check job execution history: `SELECT * FROM user_scheduler_job_run_details ORDER BY log_date DESC;`
- Enable jobs manually: `BEGIN DBMS_SCHEDULER.ENABLE('job_name'); END;`
- Verify job privileges: `SELECT * FROM user_sys_privs WHERE privilege LIKE '%SCHED%';`
- Check for errors in job logs

**Issue:** JSON data not parsing in Oracle
- Verify Oracle version is 12c or higher for JSON support
- Check JSON validity: `SELECT id FROM table WHERE JSON_EXISTS(json_column, '$');`
- Use `JSON_VALUE` or `JSON_QUERY` functions for extraction
- Consider storing as plain text and parsing in application layer

**Issue:** Oracle performance issues
- Check execution plans: `EXPLAIN PLAN FOR SELECT ...;`
- Gather statistics: `BEGIN DBMS_STATS.GATHER_TABLE_STATS('schema', 'table'); END;`
- Review indexes: `SELECT * FROM user_indexes WHERE table_name = 'TABLE_NAME';`
- Monitor active sessions: `SELECT * FROM v$session WHERE status = 'ACTIVE';`
- Check tablespace usage: `SELECT tablespace_name, ROUND(SUM(bytes)/1024/1024) MB FROM user_segments GROUP BY tablespace_name;`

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

### Migrating Between Database Systems

#### Supabase to Oracle Database

**Step 1: Export Data from Supabase**
```bash
# Using Supabase CLI
supabase db dump -f supabase_backup.sql

# Or export via dashboard
# Go to Database > Tables > Export
```

**Step 2: Transform Data for Oracle**
```bash
# Create transformation script (transform.sh)
#!/bin/bash

# Replace PostgreSQL types with Oracle equivalents
sed -i 's/uuid/VARCHAR2(36)/g' supabase_backup.sql
sed -i 's/text\[\]/VARCHAR2(4000)/g' supabase_backup.sql
sed -i 's/jsonb/CLOB/g' supabase_backup.sql
sed -i 's/timestamptz/TIMESTAMP WITH TIME ZONE/g' supabase_backup.sql
sed -i 's/boolean/NUMBER(1)/g' supabase_backup.sql

# Run transformation
./transform.sh
```

**Step 3: Import to Oracle**
```sql
-- Run in SQL*Plus or SQL Developer
@transformed_backup.sql
```

#### Oracle to Supabase

**Step 1: Export from Oracle**
```bash
# Using Oracle Data Pump
expdp username/password@connection_string \
    schemas=YOUR_SCHEMA \
    directory=DATA_PUMP_DIR \
    dumpfile=oracle_export.dmp \
    logfile=export.log

# Convert to SQL
impdp username/password@connection_string \
    dumpfile=oracle_export.dmp \
    sqlfile=oracle_export.sql
```

**Step 2: Transform for PostgreSQL**
```bash
# Transform Oracle SQL to PostgreSQL
sed -i 's/VARCHAR2/TEXT/g' oracle_export.sql
sed -i 's/NUMBER(1)/BOOLEAN/g' oracle_export.sql
sed -i 's/TIMESTAMP WITH TIME ZONE/TIMESTAMPTZ/g' oracle_export.sql
sed -i 's/CLOB/TEXT/g' oracle_export.sql
```

**Step 3: Import to Supabase**
```bash
# Using Supabase CLI
supabase db push --dry-run  # Test first
supabase db push
```

#### Data Migration Script Example

```javascript
// migrate-data.js - Node.js migration script
const oracledb = require('oracledb');
const { createClient } = require('@supabase/supabase-js');

async function migrateData() {
    // Connect to Oracle
    const oracleConnection = await oracledb.getConnection({
        user: process.env.ORACLE_USER,
        password: process.env.ORACLE_PASSWORD,
        connectionString: process.env.ORACLE_CONNECTION_STRING
    });

    // Connect to Supabase
    const supabase = createClient(
        process.env.VITE_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    try {
        // Migrate news articles
        const result = await oracleConnection.execute(
            `SELECT * FROM news_articles`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        for (const row of result.rows) {
            await supabase.from('news_articles').insert({
                id: row.ID,
                title: row.TITLE,
                content: row.CONTENT,
                excerpt: row.EXCERPT,
                keywords: row.KEYWORDS ? row.KEYWORDS.split(',') : [],
                published_date: row.PUBLISHED_DATE,
                author: row.AUTHOR,
                image_url: row.IMAGE_URL,
                external_url: row.EXTERNAL_URL,
                source: row.SOURCE
            });
        }

        console.log('Migration completed successfully');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await oracleConnection.close();
    }
}

migrateData();
```

### Practical Implementation Examples

#### Example 1: Deploying with Oracle Autonomous Database

```bash
# 1. Create Autonomous Database in Oracle Cloud
# Go to Oracle Cloud Console > Autonomous Database > Create

# 2. Download wallet
# Click on your database > DB Connection > Download Wallet

# 3. Extract wallet and set environment
export TNS_ADMIN=/path/to/wallet
export ORACLE_CONNECTION_STRING=dbname_high

# 4. Update .env
cat >> .env << EOF
DB_TYPE=oracle
ORACLE_USER=ADMIN
ORACLE_PASSWORD=YourPassword123!
ORACLE_CONNECTION_STRING=dbname_high
EOF

# 5. Apply Oracle schema
sqlplus ADMIN/YourPassword123!@dbname_high @oracle_schema.sql

# 6. Start application
npm run dev
```

#### Example 2: Hybrid Setup (Oracle + Supabase)

```typescript
// src/lib/database.ts
import { createClient } from '@supabase/supabase-js';
import oracledb from 'oracledb';

// Supabase for content management
export const supabase = createClient(
    process.env.VITE_SUPABASE_URL!,
    process.env.VITE_SUPABASE_ANON_KEY!
);

// Oracle for business data
export const oraclePool = await oracledb.createPool({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectionString: process.env.ORACLE_CONNECTION_STRING,
    poolMin: 2,
    poolMax: 10
});

// Usage in application
export async function getBlogPosts() {
    // Get from Supabase
    const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published');
    return data;
}

export async function getCustomerData(customerId: string) {
    // Get from Oracle
    const connection = await oraclePool.getConnection();
    try {
        const result = await connection.execute(
            `SELECT * FROM customers WHERE id = :id`,
            [customerId],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        return result.rows[0];
    } finally {
        await connection.close();
    }
}
```

#### Example 3: Development with SQLite, Production with Oracle

```typescript
// src/lib/database-factory.ts
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { drizzle as drizzleOracle } from 'drizzle-orm/oracle';
import Database from 'better-sqlite3';
import oracledb from 'oracledb';

export function createDatabase() {
    if (process.env.NODE_ENV === 'production') {
        // Production: Oracle
        return drizzleOracle(oracledb, {
            user: process.env.ORACLE_USER,
            password: process.env.ORACLE_PASSWORD,
            connectionString: process.env.ORACLE_CONNECTION_STRING
        });
    } else {
        // Development: SQLite
        const sqlite = new Database('dev.db');
        return drizzle(sqlite);
    }
}

// Same API, different backends
const db = createDatabase();
const articles = await db.select().from(newsArticles);
```

### Performance Benchmarks

Approximate performance for 1 million blog posts:

| Operation | Supabase (PG) | Oracle Enterprise | MySQL 8.0 |
|-----------|---------------|-------------------|-----------|
| Simple SELECT | 5ms | 3ms | 6ms |
| Complex JOIN | 50ms | 30ms | 60ms |
| Full-text search | 100ms | 80ms | 120ms |
| Bulk INSERT (1k rows) | 200ms | 150ms | 250ms |
| JSON query | 80ms | 100ms | 90ms |

*Benchmarks are approximate and vary based on infrastructure*

### Database Sizing Guidelines

#### For 10,000 blog posts + news

| Database | Storage | Connections | Recommended Instance |
|----------|---------|-------------|---------------------|
| Supabase | ~500 MB | 50 concurrent | Pro tier ($25/mo) |
| Oracle | ~1 GB | 100 concurrent | 1 OCPU Autonomous DB ($288/mo) |
| MySQL RDS | ~800 MB | 50 concurrent | db.t3.medium ($50/mo) |

#### For 100,000 blog posts + news

| Database | Storage | Connections | Recommended Instance |
|----------|---------|-------------|---------------------|
| Supabase | ~5 GB | 200 concurrent | Team tier ($599/mo) |
| Oracle | ~8 GB | 500 concurrent | 2 OCPU Autonomous DB ($576/mo) |
| MySQL RDS | ~6 GB | 150 concurrent | db.r5.large ($150/mo) |

### Useful Resources

#### Supabase Resources
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

#### Oracle Database Resources
- [Oracle Database Documentation](https://docs.oracle.com/en/database/)
- [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/)
- [Oracle SQL Developer](https://www.oracle.com/database/sqldeveloper/)
- [Oracle Application Express (APEX)](https://apex.oracle.com/)

#### Migration Tools
- [ora2pg](https://ora2pg.darold.net/) - Oracle to PostgreSQL migration
- [AWS Schema Conversion Tool](https://aws.amazon.com/dms/schema-conversion-tool/)
- [Flyway](https://flywaydb.org/) - Database migration tool
- [Liquibase](https://www.liquibase.org/) - Database schema change management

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
