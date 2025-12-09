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
  - Edge Functions for serverless API endpoints
  - Environment variable management
- **Resend API** - Email delivery service (via Edge Functions)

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

### 5. Build for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

### 6. Preview Production Build

```bash
npm run preview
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

## Supabase Edge Functions

### send-contact-email

This Edge Function handles contact form submissions and sends emails via Resend API.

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

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

**Features:**
- CORS headers for cross-origin requests
- Email validation
- Error handling
- Integration with Resend API
- Sends to: sales@asteriondb.com

### fetch-news-articles

Fetches and caches industry news articles related to databases, AI, and technology.

**Location:** `supabase/functions/fetch-news-articles/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-news-articles`

**Method:** POST

**Features:**
- Automatically populates news_articles table
- Uses sample articles for demonstration
- Called weekly via pg_cron scheduler

### fetch-tweets

Fetches and caches tweets from the AsterionDB Twitter/X account.

**Location:** `supabase/functions/fetch-tweets/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-tweets`

**Method:** POST

**Required Environment Variable:**
- `TWITTER_BEARER_TOKEN` - Twitter API v2 Bearer Token

**Features:**
- Fetches latest tweets with metrics
- Includes media attachments
- Caches in tweets_cache table
- Called weekly via pg_cron scheduler

### fetch-linkedin-posts

Fetches and caches LinkedIn posts from the AsterionDB company page.

**Location:** `supabase/functions/fetch-linkedin-posts/index.ts`

**Endpoint:** `https://[your-project-ref].supabase.co/functions/v1/fetch-linkedin-posts`

**Method:** POST

**Optional Environment Variable:**
- `RAPIDAPI_KEY` - RapidAPI key for LinkedIn Data API
- Falls back to mock data if not configured

**Features:**
- Fetches company posts with engagement metrics
- Includes media (images/videos)
- Caches in linkedin_posts_cache table
- Called weekly via pg_cron scheduler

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
- Verify Resend domain is verified
- Check browser console and network tab for errors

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
