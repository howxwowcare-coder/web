# AGENTS.md

This document provides an overview of the JUSTDOWOW digital marketing agency website for developers and AI agents.

## Project Overview

Premium marketing agency website for JUSTDOWOW. Single-page cinematic dark UI with neon accents, glassmorphism, particle animations, and scroll-triggered effects. Built with TanStack Start + React 19, deployed on Netlify.

## Content Customization — START HERE

**All website content is in one file**: `src/data/siteConfig.ts`

Edit this file to update brand name, WhatsApp number (+919990066953), Instagram link, hero text, stats, service cards, portfolio projects, testimonials, contact details, and nav links — without touching any component.

## Key Directories

```
src/
  data/
    siteConfig.ts    ← SINGLE SOURCE OF TRUTH for all content
  components/
    Navbar.tsx            ← Fixed responsive nav with scroll-aware styling
    HeroSection.tsx       ← Full-screen hero with Canvas particle system
    ServicesSection.tsx   ← 6 glassmorphism service cards
    GrowthSection.tsx     ← Animated counters + before/after analytics bars
    WhyUsSection.tsx      ← Sticky-left layout, scroll-triggered
    PortfolioSection.tsx  ← Hover-animated project grid
    TestimonialsSection.tsx ← Auto-sliding testimonial carousel
    ContactSection.tsx    ← Form + WhatsApp/Instagram CTAs
    WhatsAppButton.tsx    ← Fixed floating WhatsApp button
    Footer.tsx
  routes/
    __root.tsx    ← HTML shell, SEO meta, Google Fonts preconnect
    index.tsx     ← Page assembly + loading screen + cursor glow
  styles.css      ← Global CSS: Syne/DM Sans fonts, keyframes, scrollbar
```

## Architecture Decisions

- **`siteConfig.ts` as single source of truth**: All text, links, numbers, and colors in one file.
- **No external animation library**: All animations use CSS `@keyframes` + `requestAnimationFrame`. Particle canvas uses vanilla Canvas 2D API.
- **IntersectionObserver for scroll animations**: Each component manages own visibility via `useEffect`.
- **Tailwind v4**: Uses `@import "tailwindcss"` syntax — no config file needed.
- **Google Fonts via CSS `@import`** in `styles.css` (Syne for headings, DM Sans for body).

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| Base | `#050508` | Background |
| Cyan | `#00d4ff` | Primary accent, CTAs |
| Violet | `#7b2fff` | Secondary accent |
| Lime | `#00ff88` | Growth/positive metrics |
| Amber | `#ffd93d` | Portfolio, testimonials |
| WhatsApp | `#25D366` | WhatsApp CTAs |

## Conventions

- Components: PascalCase
- Import paths use `@/` alias for `src/`
- TypeScript strict mode; avoid `any`
- Tailwind utility classes inline; CSS keyframes in `styles.css`
- All colors referenced as hex literals — no Tailwind `extend` needed

## Adding a New Section

1. Create `src/components/NewSection.tsx`
2. Add content data to `src/data/siteConfig.ts`
3. Import and render in `src/routes/index.tsx`
4. Add a nav entry in `siteConfig.nav` pointing to the section's `id`

## Development

```bash
npm run dev    # Dev server on port 3000
npm run build  # Production build
```
