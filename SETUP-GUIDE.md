# LUXESCENT - Perfume E-Commerce Setup Guide

## Quick Start (Run Locally)

### Prerequisites
- Node.js 18+ installed ([download](https://nodejs.org))
- A Supabase account (free tier works perfectly)

### Step 1: Install & Run

```bash
cd perfume-shop
npm install
npm run dev
```

Open **http://localhost:3000** — the site works immediately with dummy data!

---

## Supabase Setup (For Production)

### Step 2: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Click **"New Project"**
3. Choose a name (e.g., `luxescent-shop`), set a database password, choose a region close to India
4. Wait for the project to be created (~2 minutes)

### Step 3: Get Your API Keys

1. In your Supabase dashboard, go to **Settings → API**
2. Copy:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon/public key** (long string starting with `eyJ...`)

### Step 4: Set Environment Variables

Edit the `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999
```

Replace `919999999999` with your actual WhatsApp number (country code + number, no `+`).

### Step 5: Create Database Tables

1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New Query"**
3. Copy-paste the entire contents of `supabase-schema.sql`
4. Click **"Run"** — this creates all tables + dummy data

### Step 6: Set Up Supabase Auth (for Admin Panel)

1. Go to **Authentication → Users**
2. Click **"Add User"** → **"Create New User"**
3. Enter your admin email and password
4. This user can now sign into the Admin Panel at `/admin`

---

## WhatsApp Setup

The "Order on WhatsApp" button uses the WhatsApp API (`wa.me` links).

1. Edit `src/lib/utils.ts`
2. Replace `919999999999` with your WhatsApp Business number
3. Customers click the button → WhatsApp opens with a pre-filled order message

---

## Deploy to Vercel (Free)

### Step 7: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - LUXESCENT perfume shop"
git remote add origin https://github.com/YOUR_USERNAME/perfume-shop.git
git push -u origin main
```

### Step 8: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` → your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → your Supabase anon key
5. Click **"Deploy"**
6. Your site is live! Vercel gives you a free `.vercel.app` domain

### Custom Domain (Optional)
1. In Vercel dashboard → Settings → Domains
2. Add your domain (e.g., `luxescent.in`)
3. Update DNS records as instructed

---

## Project Structure

```
perfume-shop/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with Navbar & Footer
│   │   ├── page.tsx            # Homepage
│   │   ├── globals.css         # Global styles
│   │   ├── products/
│   │   │   ├── page.tsx        # Product listing with filters
│   │   │   └── [id]/page.tsx   # Product detail page
│   │   ├── cart/page.tsx       # Shopping cart
│   │   ├── wishlist/page.tsx   # Wishlist
│   │   └── admin/page.tsx      # Admin panel
│   ├── components/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── Footer.tsx          # Footer
│   │   ├── HeroSection.tsx     # Hero banner
│   │   ├── CategorySection.tsx # Category cards
│   │   ├── FeaturedProducts.tsx# Bestsellers & New Arrivals
│   │   ├── ProductCard.tsx     # Reusable product card
│   │   ├── OffersSection.tsx   # Coupons & trust badges
│   │   └── TestimonialSection.tsx # Customer reviews
│   └── lib/
│       ├── supabase.ts         # Supabase client
│       ├── types.ts            # TypeScript types
│       ├── store.ts            # Zustand store (cart, wishlist)
│       ├── dummy-data.ts       # Dummy product data
│       └── utils.ts            # Helper functions
├── supabase-schema.sql         # Database schema + seed data
├── .env.local                  # Environment variables
└── next.config.ts              # Next.js configuration
```

---

## Features Overview

| Feature | Status | Details |
|---------|--------|---------|
| Homepage with Hero | ✅ | Animated hero, categories, featured products |
| Product Catalog | ✅ | 12 dummy perfumes with full details |
| Search & Filters | ✅ | By category, fragrance type, price, search |
| Product Details | ✅ | Images, description, fragrance notes (top/middle/base) |
| Cart | ✅ | Add/remove, quantity, coupon codes |
| Wishlist | ✅ | Save favorite perfumes |
| WhatsApp Ordering | ✅ | Pre-filled WhatsApp message with order details |
| Admin Panel | ✅ | Dashboard, product management, edit prices/discounts |
| Responsive Design | ✅ | Mobile-first, works on all devices |
| Animations | ✅ | Smooth Framer Motion animations |
| SEO Optimized | ✅ | Meta tags, semantic HTML |
| Coupon System | ✅ | WELCOME20, LUXURY15, BUNDLE10 |

---

## How to Add Your Own Products

### Option 1: Admin Panel (Recommended for Production)
1. Go to `/admin`
2. Sign in with your admin credentials
3. Click "Add Product" tab
4. Fill in all details and save

### Option 2: Edit Dummy Data (Quick Start)
1. Open `src/lib/dummy-data.ts`
2. Edit the `products` array
3. Change names, prices, descriptions, images etc.
4. Save and the site updates automatically

### Option 3: Supabase Dashboard
1. Go to Supabase → Table Editor → Products
2. Click "Insert Row"
3. Fill in product details directly in the database

---

## Updating WhatsApp Number

In `src/lib/utils.ts`, find:
```typescript
const phone = '919999999999';
```
Replace with your WhatsApp number (country code + number).

---

## Cost Breakdown (All Free!)

| Service | Plan | Cost |
|---------|------|------|
| Next.js | Open Source | FREE |
| Supabase | Free Tier (500MB DB, 1GB storage) | FREE |
| Vercel | Hobby Plan | FREE |
| WhatsApp Business | Standard | FREE |
| Tailwind CSS | Open Source | FREE |
| Unsplash Images | Free License | FREE |

**Total Monthly Cost: ₹0**

---

## Need Help?

- Update prices: Admin Panel → Products → Edit
- Add discounts: Set `discount_percent` and `original_price`
- Change WhatsApp number: Edit `src/lib/utils.ts`
- Add new products: Admin Panel → Add Product
- Custom domain: Vercel → Settings → Domains
