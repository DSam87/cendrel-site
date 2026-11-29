# Design System

This document outlines the visual foundation and design system for the Cendrel website.

## Color Palette

The brand uses a premium, minimalist color palette focused on professionalism and trust.

| Token | Hex | Usage |
|-------|-----|-------|
| Midnight | `#111722` | Primary dark, headings, dark backgrounds |
| Slate | `#334155` | Secondary text, borders |
| Silver | `#94A3B8` | Tertiary text, accents |
| Off-white | `#F8FAFC` | Light backgrounds |
| White | `#FFFFFF` | Cards, surfaces |

## Typography

### Font Family
- **Primary**: Inter (via next/font/google)
- **Direction**: Clean, readable, premium

### Font Scale
The typography system uses a clean, accessible scale that supports readability across all devices.

## Spacing System

The design system uses a 4px base unit for consistent spacing:
- 0.25rem = 4px
- 0.5rem = 8px  
- 0.75rem = 12px
- 1rem = 16px
- 1.5rem = 24px
- 2rem = 32px
- 3rem = 48px
- 4rem = 64px

## Component Variants

### Buttons
- Primary: Filled with Midnight background and White text
- Secondary: Outlined with Slate border and text

### Cards
- Default: White background with subtle shadow
- Elevated: Slightly raised card with enhanced shadow

### Section Headings
- Label: Silver text with uppercase styling
- Title: Midnight text with appropriate sizing
- Description: Slate text with appropriate sizing

## Dark Mode Support

The design system supports dark mode through CSS variables, maintaining consistent color relationships while adapting to user preference.

## Accessibility

All design elements meet WCAG 2.1 AA compliance standards:
- Sufficient color contrast ratios
- Focus indicators visible and accessible
- Semantic HTML structure
- Responsive text sizing