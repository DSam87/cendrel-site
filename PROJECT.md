# PROJECT.md - Cendrel Website Project Specification

## Business Objectives

Cendrel is a premium digital growth agency helping small and local businesses establish a stronger online presence. The website must:

- Demonstrate professional design and technical excellence
- Build credibility and trust with prospective clients
- Drive customer acquisition through effective calls-to-action
- Showcase core services: Web Development, Google Business Profile Management, Local SEO
- Perform well on accessibility, performance, and SEO benchmarks

**Primary brand messaging:** _"Get found. Build trust. Grow your business."_

## Target Audience

- Small and local business owners
- Professionals seeking web development services
- Businesses needing Google Business Profile management
- Companies requiring local SEO improvement
- Decision-makers valuing quality, credibility, and results

## Services

| Service | Description |
|---|---|
| Web Development | Custom, professional websites built for local businesses |
| Google Business Profile Management | Complete profile optimization and ongoing management |
| Local SEO | Data-driven strategies to improve local search visibility |

## Brand Requirements

### Approved Color Palette

| Token | Hex | Usage |
|---|---|---|
| Midnight | #111722 | Primary dark, headings, dark backgrounds |
| Slate | #334155 | Secondary text, borders |
| Silver | #94A3B8 | Tertiary text, accents |
| Off-white | #F8FAFC | Light backgrounds |
| White | #FFFFFF | Cards, surfaces |

### Typography

- **Font family:** Inter (via next/font/google)
- **Direction:** Clean, readable, premium

### Design Philosophy

- Premium
- Modern
- Minimalist
- Corporate
- Timeless
- Accessible
- Customer-focused

### Brand Assets

Approved logo assets are in public/brand/. Do not recreate or modify approved logo files.

- Logo: logo-{dark,light,mono}.*.{svg,png}
- Mark: mark-{dark,light,mono}.*.{svg,png}
- Tagline: logo-tagline-{dark,light}.{svg,png}

## Functional Requirements

### Homepage

- [ ] Premium hero section with clear value proposition
- [ ] Responsive navigation with mobile menu
- [ ] Services overview section
- [ ] Why Cendrel / trust section
- [ ] About section
- [ ] Our Process section
- [ ] FAQ section
- [ ] Portfolio / work preview
- [ ] Contact / CTA section
- [ ] Footer with links and contact info

### Service Pages

- [ ] Dedicated page for each service: Web Development, Google Business Profile, Local SEO
- [ ] Service-specific features, pricing tiers, FAQs
- [ ] Consistent layout with brand styling
- [ ] Clear CTAs to contact form

### Design System

- [ ] Reusable component library (Button, Card, SectionHeading)
- [ ] CSS design tokens (colors, spacing, typography)
- [ ] Consistent spacing and layout patterns
- [ ] Dark/light mode support where appropriate

### Trust and Credibility

- [ ] Why Cendrel section with differentiators
- [ ] Process section showing workflow
- [ ] Client testimonials (when available - do not fabricate)
- [ ] Professional statistics (when available - do not fabricate)

### Portfolio and Demonstration

- [ ] Portfolio gallery page
- [ ] Project detail pages
- [ ] Functional demonstration websites (Phase 5)

### Brand Introduction Animation

- [ ] First-visit brand introduction animation (Phase 6)
- [ ] Must respect prefers-reduced-motion
- [ ] Must not block content rendering

### Educational PDF Resources

- [ ] Three downloadable educational PDFs (Phase 7)
- [ ] Interest-based resource popup after 10 seconds (Phase 7)
- [ ] PDFs stored in public assets

### Lead Generation

- [ ] Secure consultation inquiry form (Phase 8)
- [ ] Consultation scheduling integration (Phase 8)
- [ ] Form validation and spam protection
- [ ] Email notification to sam@getcendrel.com

### Content and SEO

- [ ] Technical SEO implementation (Phase 9)
- [ ] Structured data / schema markup
- [ ] Sitemap and robots.txt
- [ ] Open Graph and Twitter card metadata
- [ ] Semantic HTML and heading hierarchy

### Performance

- [ ] Lighthouse score targets (Performance, Accessibility, SEO, Best Practices)
- [ ] Image optimization (Next.js Image component)
- [ ] Font optimization (next/font)
- [ ] Code splitting and lazy loading
- [ ] Core Web Vitals compliance

### Accessibility

- [ ] WCAG 2.1 AA compliance
- [ ] Keyboard navigation
- [ ] Screen reader support
- [ ] Focus management
- [ ] Color contrast compliance
- [ ] prefers-reduced-motion support

### Analytics and Tracking

- [ ] Analytics integration (Phase 11)
- [ ] Conversion event tracking
- [ ] Form submission tracking
- [ ] Page view analytics

### Deployment

- [ ] Production deployment pipeline (Phase 12)
- [ ] Environment variable management
- [ ] Build verification
- [ ] Error monitoring

### Business Growth

- [ ] Ongoing maintenance plan (Phase 13)
- [ ] Content updates
- [ ] Performance monitoring
- [ ] SEO performance tracking

## Non-Functional Requirements

- **Performance:** Target Lighthouse 90+ across all categories
- **Accessibility:** WCAG 2.1 AA compliance
- **SEO:** Technical SEO best practices, structured data
- **Browser Support:** Latest 2 versions of Chrome, Firefox, Safari, Edge
- **Mobile:** Fully responsive (320px+)
- **Security:** No exposed credentials, form validation, CSP headers
- **Analytics:** Conversion tracking without third-party bloat
- **Maintainability:** Clean component architecture, documented code

## Constraints

- Do not fabricate customer testimonials, completed projects, business statistics, or marketing results
- Preserve existing working functionality
- Maintain the existing framework and architecture
- Avoid unnecessary dependencies
- Do not expose credentials
- Do not modify approved logo assets
- Do not automatically commit, push, merge, or deploy

## Verification Criteria

Each completed phase must:

1. Pass npm run lint with zero errors
2. Pass npm run build without errors
3. Maintain or improve Lighthouse scores
4. Pass accessibility audit (axe or Lighthouse)
5. Work on mobile (320px+) and desktop (1920px+)
6. Respect prefers-reduced-motion
7. Have no console errors or warnings
