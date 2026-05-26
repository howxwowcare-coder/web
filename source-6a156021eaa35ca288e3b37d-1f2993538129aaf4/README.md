# JUSTDOWOW — Digital Marketing Agency Website

A premium, cinematic digital marketing agency website built for **JUSTDOWOW**. Designed with a dark, futuristic aesthetic featuring neon accents, glassmorphism, particle animations, and smooth scroll interactions.

## Tech Stack

- **Framework**: TanStack Start (React 19 + Vite)
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind CSS v4 + custom CSS animations
- **Fonts**: Syne (headings) + DM Sans (body) via Google Fonts
- **Deployment**: Netlify

## Key Sections

1. **Hero** — Full-screen cinematic hero with particle canvas, floating gradient orbs, and animated headline
2. **Services** — 6 glassmorphism service cards with neon hover effects
3. **Growth Showcase** — Animated counters and before/after analytics bars
4. **Why JUSTDOWOW** — Sticky-left feature list with scroll-triggered animations
5. **Portfolio** — Cinematic hover project grid
6. **Testimonials** — Auto-sliding testimonial carousel
7. **Contact** — Form + WhatsApp/Instagram CTAs
8. **Floating WhatsApp Button** — Fixed bottom-right on all pages

## Content Customization

All website content lives in a single file:

```
src/data/siteConfig.ts
```

Edit that file to update:
- Brand name, logo, tagline
- WhatsApp number and message
- Instagram/email links
- Hero headline, subheadline, CTAs
- Stats, services, portfolio, testimonials
- Navigation links

No component changes needed for content updates.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
