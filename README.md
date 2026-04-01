# ArcticFlow HVAC — Next.js 14 Website

A full homepage for a premium HVAC services company built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## 🏗 Project Structure

```
arcticflow/
├── app/
│   ├── globals.css          # Global styles + animation keyframes
│   ├── layout.tsx           # Root layout with metadata & fonts
│   └── page.tsx             # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx           # Sticky nav with scroll effect + mobile menu
│   ├── Footer.tsx           # Dark footer with columns
│   ├── sections/
│   │   ├── Hero.tsx         # Full-bleed hero with animated headline
│   │   ├── TrustBar.tsx     # Horizontal trust signals strip
│   │   ├── About.tsx        # Split layout with image + checklist
│   │   ├── Services.tsx     # 3×2 card grid with hover zoom
│   │   ├── WhyChooseUs.tsx  # 4 feature cards with hover lift
│   │   ├── Process.tsx      # 3-step process with connector line
│   │   ├── Gallery.tsx      # 3-column photo grid
│   │   ├── Testimonials.tsx # 3 review cards
│   │   └── CtaSection.tsx   # Orange gradient CTA banner
│   └── ui/
│       ├── ScrollRevealInit.tsx  # IntersectionObserver reveal hook
│       └── StickyMobileCta.tsx  # Mobile bottom sticky bar
├── lib/
│   └── data.ts              # All content data (services, testimonials, etc.)
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

## ✨ Features

- **Next.js 14 App Router** with TypeScript
- **Tailwind CSS** with custom color tokens and animations
- **Scroll-triggered reveal animations** via IntersectionObserver
- **Sticky nav** that becomes opaque + blurred on scroll
- **Mobile-responsive** — fully stacked layout on small screens
- **Sticky "Call Now" bar** on mobile
- **next/image** for optimized, lazy-loaded images
- **Service card hover effects** — image zoom + overlay darkening + text reveal
- **Hero Ken Burns zoom** animation on background image
- All content centralized in `lib/data.ts` for easy editing

## 🎨 Color System

| Token | Hex |
|---|---|
| Navy (dark sections) | `#0F172A` |
| Light (light sections) | `#F8FAFC` |
| Orange (CTA) | `#F97316` |
| Blue (highlights) | `#3B82F6` |

## 📝 Customization

- **Content**: Edit `lib/data.ts` to update services, testimonials, gallery images, etc.
- **Colors**: Modify `tailwind.config.ts` brand color tokens
- **Images**: Replace Unsplash URLs with your own in `lib/data.ts`
- **Phone number**: Search and replace `+18005551234` / `(800) 555-1234`
- **Fonts**: Swap `Barlow Condensed` + `DM Sans` in `app/globals.css` and `app/layout.tsx`
