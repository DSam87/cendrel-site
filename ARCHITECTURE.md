# ARCHITECTURE.md — Cendrel Website Architecture

## Overview

Cendrel is a Next.js 16 (App Router) website with TypeScript, Tailwind CSS 4, and React 19. The project follows a component-driven architecture with dedicated layout, section, and UI primitive components.

**Branch:** `feature/site-improvements` (clean, up to date with `main`)

## Current Route Structure

| Route | File | Page | Status |
|---|---|---|---|
| `/` | `app/page.tsx` | Homepage (Hero, ServicesOverview, About, PortfolioPreview, CTA, Contact) | ✅ Implemented |
| `/about` | `app/about/page.tsx` | About page with values | ✅ Implemented |
| `/services/web-development` | `app/services/web-development/page.tsx` | Web Dev service page | ✅ Implemented |
| `/services/google-business` | `app/services/google-business/page.tsx` | GBP service page | ✅ Implemented |
| `/services/local-seo` | `app/services/local-seo/page.tsx` | Local SEO service page | ✅ Implemented |
| `/portfolio` | `app/portfolio/page.tsx` | Portfolio page (6 placeholder projects) | ✅ Implemented |
| `/contact` | `app/contact/page.tsx` | Contact page | ✅ Implemented |
| `/faq` | `app/faq/page.tsx` | FAQ page | ✅ Implemented |
| `/api/contact` | `app/api/contact/route.ts` | Contact API route (stub) | ⚠️ Stub |

**Missing:** `/services` index page (no `app/services/page.tsx`)

## Component Architecture

### Layout Components (`components/layout/`)

| Component | Responsibility |
|---|---|
| `Header.tsx` | Responsive navigation, logo, mobile menu |
| `Footer.tsx` | Site footer with links and contact info |

### UI Primitives (`components/ui/`)

| Component | Responsibility |
|---|---|
| `Button.tsx` | Reusable button with variant (primary/secondary) and size (sm/md/lg) |
| `Card.tsx` | Card wrapper with default/elevated variants |
| `SectionHeading.tsx` | Section heading with label, title, description, alignment |

### Section Components (`components/sections/`)

| Component | Responsibility |
|---|---|
| `Hero.tsx` | Homepage hero section |
| `ServicesOverview.tsx` | Homepage services overview |
| `About.tsx` | Homepage about section |
| `PortfolioPreview.tsx` | Homepage portfolio preview |

## File Organization

```
cendrel-site/
├── app/                          # Next.js App Router
│   ├── (metadata)                # Favicons, icons, OG images
│   ├── about/page.tsx            # About page
│   ├── api/contact/route.ts      # Contact API
│   ├── contact/page.tsx          # Contact page
│   ├── faq/page.tsx              # FAQ page
│   ├── globals.css               # Global styles + CSS tokens
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   ├── portfolio/page.tsx        # Portfolio page
│   └── services/
│       ├── google-business/page.tsx
│       ├── local-seo/page.tsx
│       └── web-development/page.tsx
├── components/
│   ├── icons/                    # Service icons
│   ├── layout/                   # Header, Footer
│   └── ui/                       # Button, Card, SectionHeading
├── lib/
│   ├── metadata.ts               # Site config + metadata factory
│   └── utils.ts                  # cn() utility
├── public/
│   ├── brand/                    # Approved brand assets (24 files)
│   ├── images/
│   │   ├── logos/               # (empty)
│   │   └── portfolio/           # (empty)
│   └── social/
│       └── social-profile.png
├── AGENTS.md                     # AI coding agent instructions
├── CLAUDE.md                     # Claude agent compatibility
├── PROJECT.md                    # Project specification
├── README.md                     # Project overview
├── ROADMAP.md                    # Development roadmap
├── eslint.config.mjs             # ESLint config
├── next.config.js                # Next.js config (empty)
├── next.config.ts                # Next.js TS config (empty)
├── package.json                  # Dependencies
├── postcss.config.mjs            # PostCSS + Tailwind
├── tsconfig.json                 # TypeScript config
└── .env.example                  # Environment variables template
```

## CSS Architecture

### Design Tokens (CSS Custom Properties)

Defined in `app/globals.css`:

| Token | Value | Usage |
|---|---|---|
| `--color-midnight` | `#111722` | Primary dark, headings |
| `--color-slate` | `#334155` | Secondary text, borders |
| `--color-silver` | `#94A3B8` | Tertiary text, accents |
| `--color-off-white` | `#F8FAFC` | Light backgrounds |
| `--color-white` | `#FFFFFF` | Cards, surfaces |
| `--font-sans` | `var(--font-inter)` | Inter font family |

### Tailwind Configuration

Uses Tailwind CSS v4 with `@tailwindcss/postcss`. PostCSS config (`postcss.config.mjs`) sets `tailwindcss` and `autoprefixer` as plugins.

## Data Flow

```
User Request
    │
    ▼
Next.js Router (App Router)
    │
    ├── Route Handler (API) ──► Response
    │
    └── Page ──► Server Component
              │
              ├── Metadata (getPageMetadata)
              ├── Layout (Header + Footer)
              └── Sections (Hero, Services, About, etc.)
                         │
                         └── UI Primitives (Button, Card, SectionHeading)
```

## Security Model

- **Environment Variables:** Stored in `.env.local` (ignored by Git). Contact API requires email service credentials.
- **Form Validation:** Client-side (HTML5) + server-side (API route) validation for contact form.
- **No Exposed Credentials:** API keys and secrets never committed to the repository.
- **CSP:** Consider adding Content-Security-Policy headers in `next.config.ts`.

## Deployment Architecture

### Recommended: Vercel

- Automatic Git-based deployment
- Environment variable management
- Edge function support for API routes
- Built-in CDN and SSL

### Alternative: Self-Hosted (Docker)

- Build: `npm run build`
- Run: `npm start`
- Requires Node.js 18+ runtime
- Reverse proxy (nginx/Caddy) for HTTPS

### Environment Variables Required

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Site URL for metadata | Yes |
| `EMAIL_SERVICE_KEY` | Email service API key (Resend/SendGrid) | Yes |
| `EMAIL_FROM` | Sender email address | Yes |
