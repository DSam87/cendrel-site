# ROADMAP.md — Cendrel Website Development Roadmap

## Overview

14-phase development plan for the Cendrel website. Each phase builds on the previous one. Track progress by updating completion checkmarks.

**Current Phase:** Phase 0 (Documentation & Architecture) — ✅ COMPLETE

---

## Phase 0: Documentation & Architecture — ✅ COMPLETE

**Status:** ✅ Complete

**Deliverables:**
- [x] Repository inspection and analysis
- [x] Configuration review (package.json, tsconfig, eslint, next.config, postcss)
- [x] Component structure analysis
- [x] Existing documentation assessment
- [x] Updated README.md with verified tech stack and commands
- [x] Created PROJECT.md with business objectives and requirements
- [x] Created ARCHITECTURE.md with route structure and component architecture
- [x] Created ROADMAP.md with all 14 phases
- [x] Updated AGENTS.md with coding standards and constraints
- [x] Updated CLAUDE.md for agent compatibility
- [ ] Update .gitignore (not yet done — see below)
- [ ] Update .clineignore (not yet done — see below)

**Git Status:**
- Branch: `feature/site-improvements` (clean, up to date with `main`)
- Latest commit: `3dcd099` feat: add official Cendrel brand assets
- No uncommitted changes

---

## Phase 1: Brand Identity & Design System

**Goal:** Establish the visual foundation for the website using approved brand assets.

**Tasks:**
- [ ] Create CSS design tokens matching approved color palette:
  - Midnight: `#111722` (primary dark, headings)
  - Slate: `#334155` (secondary text, borders)
  - Silver: `#94A3B8` (tertiary text, accents)
  - Off-white: `#F8FAFC` (light backgrounds)
  - White: `#FFFFFF` (cards, surfaces)
- [ ] Verify Inter font integration (replace Geist if needed)
- [ ] Create design token documentation
- [ ] Establish spacing scale (4px base)
- [ ] Define typography scale
- [ ] Create reusable component variants
- [ ] Document design system in a dedicated file
- [ ] Verify brand assets in `public/brand/` are correctly referenced

**Acceptance Criteria:**
- All colors match approved palette
- Inter font is loaded and applied
- Design tokens are documented and consistent
- All components use design tokens

---

## Phase 2: Homepage Redesign

**Goal:** Rebuild the homepage with premium design and all required sections.

**Tasks:**
- [ ] Rebuild hero section with approved messaging
- [ ] Implement responsive navigation (desktop + mobile)
- [ ] Build services overview section
- [ ] Create "Why Cendrel" trust section
- [ ] Build about section
- [ ] Create "Our Process" section
- [ ] Build FAQ section
- [ ] Create portfolio/work preview section
- [ ] Build contact/CTA section
- [ ] Create footer with links and contact info
- [ ] Ensure responsive design (mobile-first)

**Acceptance Criteria:**
- All required sections are implemented
- Design matches approved palette and typography
- Fully responsive across breakpoints
- No console errors

---

## Phase 3: Service Pages

**Goal:** Create dedicated pages for each service with consistent layout.

**Tasks:**
- [ ] Create `/services` index page (service overview)
- [ ] Rebuild Web Development page with approved design
- [ ] Rebuild Google Business Profile page with approved design
- [ ] Rebuild Local SEO page with approved design

---

## Phase 4: Portfolio Gallery

**Goal:** Create a professional portfolio gallery with project detail pages.

**Tasks:**
- [ ] Create portfolio gallery page with grid layout
- [ ] Create individual project detail pages
- [ ] Add placeholder content for future projects
- [ ] Implement image optimization
- [ ] Ensure responsive grid layout

**Acceptance Criteria:**
- Portfolio page displays projects in a grid
- Each project has a detail page
- Images are optimized
- Fully responsive

---

## Phase 5: Functional Demonstrations

**Goal:** Create interactive demo websites showcasing Cendrel's capabilities.

**Tasks:**
- [ ] Create restaurant ordering demo (Web Dev)
- [ ] Create local business listing demo (GBP)
- [ ] Create SEO analytics dashboard demo (Local SEO)
- [ ] Ensure demos are interactive and realistic
- [ ] Add CTA from each demo to contact form

**Acceptance Criteria:**
- Demos are functional and realistic
- Each demo showcases relevant service capabilities
- Clear CTAs to contact form
- No console errors

---

## Phase 6: Brand Introduction Animation

**Goal:** Create a first-visit brand introduction animation.

**Tasks:**
- [ ] Design brand introduction animation
- [ ] Implement with CSS animations or Framer Motion
- [ ] Respect `prefers-reduced-motion`
- [ ] Ensure animation does not block content rendering
- [ ] Test on multiple devices and browsers

**Acceptance Criteria:**
- Animation plays on first visit only
- Respects `prefers-reduced-motion`
- Does not block content rendering
- Works on all supported browsers

---

## Phase 7: Educational PDF Resources

**Goal:** Create downloadable educational PDFs and interest-based popup.

**Tasks:**
- [ ] Create PDF: "Why Local Businesses Need a Professional Website"
- [ ] Create PDF: "How to Optimize Your Google Business Profile"
- [ ] Create PDF: "Local SEO Checklist for Small Businesses"
- [ ] Store PDFs in public assets
- [ ] Create interest-based resource popup (10-second trigger)
- [ ] Implement PDF download links on relevant pages

**Acceptance Criteria:**
- All three PDFs are created and downloadable
- Popup triggers after 10 seconds based on user interest
- PDF download links are on relevant pages
- Popup respects `prefers-reduced-motion`

---

## Phase 8: Lead Generation

**Goal:** Implement secure consultation inquiry form and scheduling.

**Tasks:**
- [ ] Create consultation inquiry form
- [ ] Implement form validation and spam protection
- [ ] Integrate email notification to sam@getcendrel.com
- [ ] Create consultation scheduling integration
- [ ] Add confirmation message and email

**Acceptance Criteria:**
- Form validates all inputs
- Email notifications are sent successfully
- Scheduling integration works
- Spam protection is effective
- No console errors

---

## Phase 9: Content & SEO

**Goal:** Implement technical SEO and content strategy.

**Tasks:**
- [ ] Implement technical SEO best practices
- [ ] Add structured data / schema markup
- [ ] Create sitemap.xml and robots.txt
- [ ] Implement Open Graph and Twitter card metadata
- [ ] Ensure semantic HTML and heading hierarchy
- [ ] Optimize page load performance
- [ ] Add meta descriptions to all pages

**Acceptance Criteria:**
- All pages have proper metadata
- Structured data validates correctly
- Sitemap.xml and robots.txt are present
- Open Graph tags work correctly
- Semantic HTML is used throughout

---

## Phase 10: Performance Optimization

**Goal:** Optimize the website for maximum performance and Core Web Vitals compliance.

**Tasks:**
- [ ] Run Lighthouse audit and identify issues
- [ ] Optimize images (format, size, lazy loading)
- [ ] Optimize fonts (preload, display swap)
- [ ] Implement code splitting and lazy loading
- [ ] Minimize bundle size
- [ ] Optimize Core Web Vitals (LCP, FID, CLS)
- [ ] Target Lighthouse 90+ across all categories

**Acceptance Criteria:**
- Lighthouse score 90+ in all categories
- Core Web Vitals pass thresholds
- No console errors or warnings
- Fast page load times

---

## Phase 11: Analytics & Tracking

**Goal:** Implement analytics and conversion tracking.

**Tasks:**
- [ ] Choose analytics platform (GA4, Plausible, etc.)
- [ ] Implement analytics integration
- [ ] Set up conversion event tracking
- [ ] Implement form submission tracking
- [ ] Set up page view analytics
- [ ] Create analytics dashboard

**Acceptance Criteria:**
- Analytics is installed and tracking
- Conversion events fire correctly
- Dashboard is set up and functional
- No third-party bloat

---

## Phase 12: Deployment

**Goal:** Deploy the website to production.

**Tasks:**
- [ ] Set up production environment
- [ ] Configure environment variables
- [ ] Set up deployment pipeline
- [ ] Run final build verification
- [ ] Test production build
- [ ] Set up error monitoring
- [ ] Configure DNS and SSL

**Acceptance Criteria:**
- Website is live and accessible
- All environment variables are set
- Build passes without errors
- Error monitoring is active
- SSL is configured

---

## Phase 13: Business Growth & Maintenance

**Goal:** Establish ongoing maintenance and growth strategy.

**Tasks:**
- [ ] Create content update schedule
- [ ] Set up performance monitoring
- [ ] Set up SEO performance tracking
- [ ] Plan regular maintenance tasks
- [ ] Document maintenance procedures
- [ ] Create growth strategy

**Acceptance Criteria:**
- Maintenance schedule is established
- Monitoring is active
- SEO performance is tracked
- Documentation is complete
