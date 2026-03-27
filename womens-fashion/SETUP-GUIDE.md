# GlamStore - Women's Fashion E-Commerce
## Complete Setup & Deployment Guide

---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Supabase Setup (Free)](#supabase-setup)
3. [Local Development Setup](#local-development)
4. [Database Setup](#database-setup)
5. [Create Admin User](#create-admin-user)
6. [WhatsApp Configuration](#whatsapp-configuration)
7. [Deploy to Vercel (Free)](#deploy-to-vercel)
8. [Alternative Free Hosting (Netlify)](#deploy-to-netlify)
9. [Post-Deployment Checklist](#post-deployment-checklist)

---

## Prerequisites

Make sure you have the following installed:
- **Node.js** v18.18 or later → [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** → [Download](https://git-scm.com/)
- A **GitHub** account → [Sign up free](https://github.com/)
- A **Supabase** account → [Sign up free](https://supabase.com/)
- A **Vercel** account → [Sign up free](https://vercel.com/)

---

## Supabase Setup

Supabase is 100% free for small projects (500MB database, 1GB storage, 50K monthly active users).

### Step 1: Create a Supabase Project
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click **"New Project"**
3. Fill in:
   - **Name**: `glamstore` (or any name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose the nearest to your users
4. Click **"Create new project"** — wait 1-2 minutes for setup

### Step 2: Get Your API Keys
1. In your Supabase project, go to **Settings → API**
2. Copy these two values:
   - **Project URL** (looks like `https://abc123.supabase.co`)
   - **anon / public key** (a long string starting with `eyJ...`)
3. You'll use these in the `.env.local` file

---

## Local Development

### Step 1: Clone/Open the Project
```bash
cd womens-fashion
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
Copy the example env file and fill in your values:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your actual values:
```env
# Supabase (from Step 2 above)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# WhatsApp (your business WhatsApp number with country code, no + or spaces)
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=GlamStore
```

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Database Setup

### Step 1: Run the Migration SQL
1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Copy the entire contents of `supabase-migration.sql` from this project
4. Click **"Run"**
5. You should see "Success" — this creates:
   - `categories` table with 6 sample categories
   - `products` table with 10 sample products
   - Row Level Security policies (public read, authenticated write)
   - All necessary indexes

### Step 2: Verify
1. Go to **Table Editor** in Supabase
2. You should see `categories` (6 rows) and `products` (10 rows)
3. Visit your local site — products should now appear!

---

## Create Admin User

The admin panel requires authentication. You need to create a user in Supabase.

### Step 1: Create User
1. In Supabase dashboard, go to **Authentication → Users**
2. Click **"Add user"** → **"Create new user"**
3. Enter:
   - **Email**: your admin email (e.g., `admin@glamstore.com`)
   - **Password**: a strong password
   - Check **"Auto Confirm User"**
4. Click **"Create user"**

### Step 2: Login to Admin Panel
1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Enter the email and password you just created
3. You'll be redirected to the admin dashboard

---

## WhatsApp Configuration

This project uses the free WhatsApp Click-to-Chat API (no paid API needed).

### How It Works
- When a customer clicks "Order on WhatsApp", it opens WhatsApp with a pre-filled message
- The message includes the product name, price, and selected options
- The customer sends the message, and you receive it in your WhatsApp

### Setup
1. Get your WhatsApp Business number (or personal number)
2. Format: Country code + number, no spaces or symbols
   - India: `919876543210`
   - US: `12025551234`
   - UK: `447911123456`
3. Put this number in your `.env.local` as `NEXT_PUBLIC_WHATSAPP_NUMBER`

### Testing
1. Click any "Order on WhatsApp" button on the site
2. It should open WhatsApp (web or app) with the pre-filled message
3. On mobile, it opens the WhatsApp app directly

---

## Deploy to Vercel

Vercel offers a **free Hobby plan** — perfect for this project (100GB bandwidth/month, serverless functions, custom domains).

### Step 1: Push to GitHub
```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit - GlamStore women's fashion e-commerce"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/womens-fashion.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Click **"Import"** next to your `womens-fashion` repository
3. Vercel auto-detects Next.js — no framework changes needed
4. **Add Environment Variables** (click to expand):

   | Variable | Value |
   |----------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGci...your-key` |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | `919876543210` |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-app.vercel.app` |
   | `NEXT_PUBLIC_SITE_NAME` | `GlamStore` |

5. Click **"Deploy"** — wait 1-2 minutes
6. Your site is live at `https://your-app.vercel.app`!

### Step 3: Custom Domain (Optional)
1. In Vercel → Project Settings → **Domains**
2. Add your domain (e.g., `glamstore.in`)
3. Update DNS records as Vercel instructs
4. Update `NEXT_PUBLIC_SITE_URL` to your custom domain

---

## Deploy to Netlify

Netlify also has a **free plan** (100GB bandwidth/month, serverless functions).

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy on Netlify
1. Go to [https://app.netlify.com/start](https://app.netlify.com/start)
2. Click **"Import from Git"** → Select your repository
3. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
4. Click **"Show advanced"** → Add environment variables (same as Vercel table above)
5. Click **"Deploy site"**

### Important for Netlify
Install the Next.js plugin for full support:
```bash
npm install @netlify/plugin-nextjs
```

Create `netlify.toml` in root:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## Post-Deployment Checklist

After deploying, verify these:

- [ ] **Homepage loads** with hero section and product grid
- [ ] **Products page** shows all products from Supabase
- [ ] **Product detail** page opens correctly with images
- [ ] **WhatsApp buttons** open WhatsApp with pre-filled messages
- [ ] **Admin login** works at `/admin/login`
- [ ] **Admin dashboard** shows correct stats
- [ ] **Add product** works from admin panel
- [ ] **Edit/delete products** works from admin panel
- [ ] **Category management** works from admin panel
- [ ] **Mobile responsive** — test on phone or browser DevTools
- [ ] **SEO** — check `/sitemap.xml` and `/robots.txt` are accessible

---

## Project Structure

```
womens-fashion/
├── src/
│   ├── app/
│   │   ├── (shop)/           # Public pages with Navbar/Footer
│   │   │   ├── page.tsx      # Homepage
│   │   │   ├── products/     # Products listing & detail
│   │   │   ├── categories/   # Category pages
│   │   │   ├── about/        # About page
│   │   │   ├── contact/      # Contact page
│   │   │   └── layout.tsx    # Shop layout (Navbar + Footer)
│   │   ├── admin/            # Admin panel (protected)
│   │   │   ├── login/        # Admin login
│   │   │   ├── dashboard/    # Admin dashboard
│   │   │   ├── products/     # Product CRUD
│   │   │   ├── categories/   # Category CRUD
│   │   │   └── layout.tsx    # Admin layout (sidebar)
│   │   ├── globals.css       # Tailwind CSS v4 styles
│   │   ├── layout.tsx        # Root layout
│   │   ├── loading.tsx       # Loading spinner
│   │   ├── not-found.tsx     # 404 page
│   │   ├── sitemap.ts        # Dynamic sitemap
│   │   └── robots.ts         # Robots.txt
│   ├── components/           # Reusable components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductDetails.tsx
│   │   ├── ProductImageGallery.tsx
│   │   ├── HeroSection.tsx
│   │   ├── CategoryCard.tsx
│   │   └── WhatsAppButton.tsx
│   ├── lib/                  # Utilities
│   │   ├── supabase.ts       # Supabase client
│   │   ├── supabase-server.ts # Data fetching functions
│   │   └── config.ts         # Site config & WhatsApp helpers
│   └── types/                # TypeScript types
│       └── index.ts
├── supabase-migration.sql    # Database setup script
├── .env.local.example        # Environment variables template
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Technology Versions Used

| Technology | Version | Cost |
|-----------|---------|------|
| Next.js | 16.2.1 | Free |
| React | 19.2.4 | Free |
| TypeScript | 6.0.2 | Free |
| Tailwind CSS | 4.2.2 | Free |
| Supabase | 2.100.1 (JS client) | Free tier |
| Lucide React | 1.7.0 | Free |
| Vercel Hosting | - | Free tier |
| WhatsApp API | Click-to-Chat | Free |

**Total cost: ₹0 / $0** — Everything uses free tiers!

---

## Troubleshooting

### "supabaseUrl is required" error
→ Make sure `.env.local` exists with valid Supabase URL and key

### Products not showing
→ Run the `supabase-migration.sql` in Supabase SQL Editor

### Admin login not working
→ Create a user in Supabase → Authentication → Users → Add User

### WhatsApp button not working
→ Check `NEXT_PUBLIC_WHATSAPP_NUMBER` format (country code + number, no spaces)

### Build fails on Vercel
→ Make sure all environment variables are added in Vercel project settings

---

## Need Help?

- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Vercel Docs**: https://vercel.com/docs
