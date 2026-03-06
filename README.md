# Dr. Maya Reynolds — Clinical Psychologist Website (Next.js)

A pixel-perfect, fully responsive clone built with **Next.js 15 (App Router)**, **Tailwind CSS 3.4**, and **Framer Motion 11**.

## 🚀 Quick Start

```bash
# 1. Copy the nextjs-project folder to your machine
# 2. Install dependencies
cd nextjs-project
npm install

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

## 📁 Project Structure

```
nextjs-project/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata, global styles
│   ├── page.tsx            # Home page — assembles all section components
│   └── globals.css         # Tailwind directives + CSS custom properties
├── components/
│   ├── Header.tsx          # Fixed navbar with scroll spy, mobile menu (Framer Motion)
│   ├── Hero.tsx            # Full-viewport hero with staggered entrance animations
│   ├── AboutIntro.tsx      # "Something has felt off" empathy intro section
│   ├── Services.tsx        # 3-card grid with staggered reveal (Framer Motion)
│   ├── Testimonials.tsx    # Auto-rotating carousel with swipe + keyboard support
│   ├── About.tsx           # Bio section with portrait
│   ├── Office.tsx          # 3-photo gallery with staggered reveal
│   ├── FAQ.tsx             # 6-item accordion with animated expand/collapse
│   ├── Contact.tsx         # Full-width CTA section
│   ├── Footer.tsx          # Site footer with navigation
│   ├── BackToTop.tsx       # Animated scroll-to-top button
│   └── ScrollAnimator.tsx  # Reusable scroll-triggered animation wrapper
├── next.config.js          # Image remote patterns config
├── tailwind.config.ts      # Custom theme: colors, fonts, animations
├── tsconfig.json           # TypeScript strict config
├── postcss.config.js       # PostCSS + Tailwind + Autoprefixer
└── package.json            # Dependencies and scripts
```

## ✅ Implemented Features

### Architecture
- **Next.js 15** with App Router (`app/` directory)
- **TypeScript** with strict mode
- **Component-based** — each section is an isolated client component
- **No hydration errors** — all interactive code uses `"use client"` directive properly

### Styling
- **Tailwind CSS 3.4** with custom theme extending colors, fonts, border-radius, and animations
- **CSS custom properties** in `:root` for HSL color tokens (matches original site exactly)
- **Google Fonts** loaded via `next/font/google` (Playfair Display + Inter) — zero layout shift

### Animations (Framer Motion)
- **Hero entrance**: Image slides from left (`x: -40 → 0`), content fades up (`y: 30 → 0`) with stagger
- **Scroll-triggered reveals**: `ScrollAnimator` wrapper component with `whileInView` — supports `fade-up`, `fade-left`, `fade-right` variants
- **Staggered grids**: Services and Office cards use `staggerChildren` container variants
- **Testimonial carousel**: `AnimatePresence` with `mode="wait"` for crossfade transitions
- **FAQ accordion**: `AnimatePresence` with height animation for smooth expand/collapse
- **Mobile menu**: `AnimatePresence` slide-down with height + opacity animation
- **Back-to-top**: Scale + translate entrance/exit via `AnimatePresence`
- **Floating decorations**: CSS `@keyframes float` animation on hero circles

### Navigation
- Fixed header: transparent → frosted glass (`backdrop-blur-xl`) on scroll
- Active section highlighting via scroll spy (`getBoundingClientRect`)
- Smooth scroll with 80px offset for all anchor links
- URL hash updates via `history.pushState`
- Mobile: animated hamburger, `AnimatePresence` dropdown, closes on Escape/scroll/link-click

### Images
- **Next.js `Image` component** for all images with `width`/`height` attributes
- Hero image: `priority` + eager loading
- All others: lazy loading (default)
- `next.config.js` configured with `remotePatterns` for the CDN host

### Responsive Design
- Mobile-first with breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Hero: single column → two columns at `md`
- Services/Office: single column → 3-column grid at `md`
- About/FAQ: single column → two columns at `md`
- Contact buttons: stack → row at `sm`
- Mobile menu with touch-friendly tap targets

### Accessibility
- Skip-to-content link (sr-only → visible on focus)
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<blockquote>`, `<cite>`, `<nav>`, `<footer>`
- ARIA: `aria-label`, `aria-expanded`, `aria-hidden`, `aria-current`, `role`
- Keyboard navigation for FAQ (Enter/Space) and testimonial dots (Arrow keys)
- Touch swipe support for testimonial carousel
- `prefers-reduced-motion` disables all animations and transitions

### Performance
- `next/font` — zero-FOUT font loading
- `next/image` — automatic WebP/AVIF conversion, responsive `srcset`
- Priority loading for above-fold hero image
- Passive scroll event listeners
- `requestAnimationFrame` throttling for scroll handlers

## 🎨 Design Tokens

| Token | HSL Value | Usage |
|-------|-----------|-------|
| `--background` | `35 33% 97%` | Page background (warm off-white) |
| `--foreground` | `30 10% 15%` | Primary text color |
| `--primary` | `150 16% 42%` | Sage green (buttons, accents, CTA bg) |
| `--accent` | `22 52% 53%` | Terracotta (italic highlights) |
| `--muted-foreground` | `30 8% 45%` | Secondary/body text |
| `--section-warm` | `35 30% 94%` | Warm section backgrounds |
| `--section-sage` | `150 12% 93%` | Sage section backgrounds |

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^15.1.0 | React framework with App Router |
| `react` | ^19.0.0 | UI library |
| `react-dom` | ^19.0.0 | DOM renderer |
| `framer-motion` | ^11.18.0 | Animation library |
| `tailwindcss` | ^3.4.16 | Utility-first CSS |
| `typescript` | ^5.7.0 | Type safety |

## 🔧 Scripts

```bash
npm run dev    # Start development server (http://localhost:3000)
npm run build  # Create production build
npm run start  # Start production server
npm run lint   # Run ESLint
```

## 🌐 Sections & Navigation

| Section | Anchor | Component |
|---------|--------|-----------|
| Hero | (top) | `Hero.tsx` |
| Intro | `#aboutIntroSection` | `AboutIntro.tsx` |
| Services | `#services` | `Services.tsx` |
| Testimonials | `#testimonialsSection` | `Testimonials.tsx` |
| About | `#about` | `About.tsx` |
| Office | `#office` | `Office.tsx` |
| FAQ | `#faq` | `FAQ.tsx` |
| Contact | `#contact` | `Contact.tsx` |
