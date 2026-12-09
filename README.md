# Veyra

A complete corporate website for **Veyra**, an independent global strategy, design and technology consultancy. Built with React and Vite, using a custom CSS design system rather than a template.

## Run it

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## What is included

- 30+ routes: home, about, services and service details, industries, portfolio and project details, case studies and details, pricing, team, testimonials, journal and articles, careers and role details, contact, FAQ, partners, resources, legal pages, search, 404 and maintenance.
- Sticky navigation with a services mega-menu, compact dropdowns and a full mobile drawer.
- Light/dark theme, persisted locally.
- Search overlay (`Ctrl/Cmd + K`), site-wide search page, portfolio/journal/resource filters and empty states.
- Testimonial carousel, gallery lightbox, animated counters, scroll reveals, marquee and a pointer-responsive hero.
- Pricing calculator, four-step contact wizard, job application form, newsletter, cookie preferences and an interactive office map.
- Functional live-chat interface with an automated assistant and quick replies.
- Openly licensed photography, locally hosted and served as responsive AVIF/WebP with blur-up placeholders. Full attribution is in `CREDITS.md`.
- Structured data (Organization, WebSite, Article, Service, JobPosting, FAQ and breadcrumbs), canonical URLs, social metadata, a generated sitemap and RSS feed.
- Lazy-loaded routes with skeleton loading states, accessible focus styles, semantic landmarks, reduced-motion support and per-page metadata.

## Structure

```
public/
  images/       Optimised, responsive local photography
scripts/
  prepare-images.mjs   Downloads, crops and compresses openly licensed sources
  generate-seo.mjs     Builds the sitemap and RSS feed from site content
src/
  components/   Reusable interface and interaction components
  config/       Site-wide constants
  context/      Theme and notification providers
  data/         The site's content, information architecture and image manifest
  hooks/        Page metadata
  lib/          Structured-data helpers
  pages/        One component per route
  styles/       Tokens, base rules, components, forms, page styles and responsive rules
```

Regenerate the image library with `npm run images`, or the sitemap and feed with `npm run seo`. Production builds run the SEO generation automatically. All photography is credited in `CREDITS.md`.
