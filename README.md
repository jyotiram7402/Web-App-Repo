# Prestige Estates - Premium Real Estate Website

A modern, production-ready real estate website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Sanity CMS.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion + GSAP
- **CMS:** Sanity (Headless CMS)
- **Slider:** Swiper.js
- **Icons:** React Icons
- **Deployment:** Vercel-ready

## Features

- Fullscreen hero with video background
- Featured projects slider with auto-play
- Parallax scroll effects (GSAP ScrollTrigger)
- Scroll-reveal animations (Framer Motion)
- Dynamic project detail pages (`/projects/[slug]`)
- Image gallery with lightbox
- Amenities grid with icons
- Google Maps embed
- Enquiry form (name, email, phone, message)
- Download brochure button
- WhatsApp floating chat button
- SEO meta tags + sitemap
- Sticky navbar with blur effect
- Fully responsive (mobile-first)
- 404 page

## Quick Start

### 1. Install Dependencies

```bash
cd real-estate
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> The app works immediately with **demo data** - no Sanity setup required to preview the site.

### 3. Build for Production

```bash
npm run build
npm start
```

## Sanity CMS Setup (Optional)

The site runs with built-in demo data out of the box. To connect your own Sanity CMS:

### Step 1: Create a Sanity Project

1. Go to [sanity.io](https://www.sanity.io/) and create a free account
2. Create a new project
3. Note your **Project ID** from the project dashboard

### Step 2: Set Up Sanity Studio

```bash
npm create sanity@latest -- --project <your-project-id> --dataset production
```

### Step 3: Add the Schema

Copy the schema from `src/sanity/project.ts` into your Sanity Studio's schema configuration. The schema includes fields for:

- Title, slug, location, description
- Status (live / upcoming)
- Price, size, property type
- Images (array with hotspot)
- Amenities (name + icon identifier)
- Floor plans (image array)
- Brochure (PDF file)
- Google Maps embed URL

### Step 4: Configure Environment Variables

Edit `.env.local` in the project root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

### Step 5: Add Content

1. Open your Sanity Studio
2. Create new "Project" documents
3. Fill in details, upload images, add amenities
4. Projects automatically appear on the homepage and generate individual pages

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID | No (uses demo data) |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | No (defaults to `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version | No (defaults to `2024-01-01`) |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Google Maps API key | No |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (with country code) | No |
| `NEXT_PUBLIC_SITE_URL` | Site URL for sitemap | No |

## Project Structure

```
real-estate/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Navbar + Footer)
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles + Tailwind config
│   │   ├── not-found.tsx       # 404 page
│   │   ├── sitemap.ts          # Auto-generated sitemap
│   │   └── projects/
│   │       └── [slug]/
│   │           ├── page.tsx              # Project page (server)
│   │           └── ProjectDetailClient.tsx # Project page (client)
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky navbar with mobile menu
│   │   ├── HeroSection.tsx      # Fullscreen video hero
│   │   ├── ProjectSlider.tsx    # Featured projects carousel
│   │   ├── ProjectCard.tsx      # Project card with hover effects
│   │   ├── HighlightSection.tsx # About section with parallax
│   │   ├── BenefitsSection.tsx  # Why Choose Us grid
│   │   ├── AllProjects.tsx      # All projects grid
│   │   ├── Gallery.tsx          # Image gallery + lightbox
│   │   ├── Amenities.tsx        # Amenities icon grid
│   │   ├── EnquiryForm.tsx      # Contact form
│   │   ├── Footer.tsx           # Footer with newsletter
│   │   ├── WhatsAppButton.tsx   # Floating WhatsApp button
│   │   └── ScrollReveal.tsx     # Scroll animation wrapper
│   ├── lib/
│   │   ├── sanity.ts            # Sanity client + queries
│   │   ├── types.ts             # TypeScript interfaces
│   │   └── demo-data.ts         # Demo projects data
│   └── sanity/
│       └── project.ts           # Sanity CMS schema
├── .env.local                   # Environment variables
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json
```

## Amenity Icon Reference

When adding amenities in Sanity, use these icon identifiers:

| Icon ID | Amenity Type |
|---------|-------------|
| `pool` | Swimming Pool |
| `fitness` | Gym / Fitness |
| `garden` | Garden / Landscaping |
| `club` | Clubhouse |
| `kids` | Kids Play Area |
| `security` | Security |
| `concierge` | Concierge |
| `lounge` | Lounge |
| `yoga` | Yoga / Meditation |
| `ev` | EV Charging / Solar |
| `smart` | Smart Home |
| `spa` | Spa / Sauna |
| `theater` | Theater / Cinema |
| `business` | Business Center |
| `jogging` | Jogging Track |
| `tennis` | Tennis / Squash |

## Deployment on Vercel

1. Push the code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Set the **Root Directory** to `real-estate` (if applicable)
4. Add environment variables in Vercel dashboard
5. Deploy

## Free Services Used

- **Next.js** - Free, open-source framework
- **Tailwind CSS** - Free, open-source
- **Framer Motion** - Free, open-source
- **GSAP** - Free for non-commercial use
- **Sanity CMS** - Free tier (generous limits)
- **Vercel** - Free hobby tier for deployment
- **Google Fonts** - Free (Playfair Display + Inter)
- **React Icons** - Free, open-source
- **Swiper.js** - Free, open-source
- **Mixkit** - Free stock video for hero

## License

MIT
