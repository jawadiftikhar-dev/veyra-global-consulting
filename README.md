# Globalyn Global Consulting Business Website

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/globalyn-global-consulting-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/globalyn-global-consulting-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/globalyn.html](https://docs.jawadiftikhar.com/docs/globalyn.html) - setup, customisation, deployment and connecting real data.

A complete corporate website for **Globalyn**, an independent global strategy, design and technology consultancy. Built with React and Vite, using a custom CSS design system, 30+ routes and original project imagery.

- **Live site:** https://globalyn.jawadiftikhar.com/
- **Source:** https://github.com/jawadcraft/globalyn-global-consulting-template

## Free to download and use

This repository is a free, open-source business website template released under the [MIT licence](LICENSE).

- [Download the ZIP](https://github.com/jawadcraft/globalyn-global-consulting-template)
- [Clone the repository](https://github.com/jawadcraft/globalyn-global-consulting-template)
- [View the free business website page](https://globalyn.jawadiftikhar.com/free-business-website)

Replace the Globalyn content, colours, imagery and identity with your own. The project imagery is owned by Jawad Iftikhar, the fonts are under the SIL Open Font License and the code is MIT licensed. See `ASSET-LICENSES.md` for details.

## Hire me for a custom version

If you want a fully customised website, premium design, full integrations, or want to turn this into your own product:

- **Hire me / contact:** https://www.jawadiftikhar.com#contact
- **Email:** hello@jawadiftikhar.com
- **WhatsApp:** +92 307 6987496 · https://wa.me/923076987496
- **All projects:** https://www.jawadiftikhar.com/projects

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

## Deployment

The project deploys automatically to GitHub Pages through `.github/workflows/deploy.yml` at the custom domain **globalyn.jawadiftikhar.com**. Because the custom domain serves from the root, `GITHUB_PAGES_BASE` is `/`:

```bash
GITHUB_PAGES_BASE=/ npm run build
```

The GitHub Pages build also sets `VITE_SITE_URL` and `SITE_URL` so canonical URLs, the sitemap and the RSS feed point at the deployed site.

## What is included

- 30+ routes: home, about, services and service details, industries, portfolio and project details, case studies and details, pricing, team, testimonials, journal and articles, careers and role details, contact, FAQ, partners, resources, free website template, legal pages, search, 404 and maintenance.
- Sticky navigation with a services mega-menu, compact dropdowns and a full mobile drawer.
- Light/dark theme, persisted locally.
- Full-screen search experience (`Ctrl/Cmd + K`), site-wide search page, portfolio/journal/resource filters and empty states.
- Testimonial carousel, gallery lightbox, animated counters, CSS scroll reveals, marquee and a pointer-responsive hero.
- Pricing calculator, four-step contact wizard, job application form, newsletter, cookie preferences and an interactive office map.
- Functional live-chat interface with an automated assistant and quick replies.
- Original project imagery, locally hosted and served as responsive AVIF/WebP with blur-up placeholders. Asset ownership and third-party licences are documented in `ASSET-LICENSES.md`.
- Structured data (Organization, WebSite, Article, Service, JobPosting, FAQ, SoftwareApplication and breadcrumbs), canonical URLs, social metadata, a generated sitemap, RSS feed and `robots.txt`.
- Lazy-loaded routes with skeleton loading states, accessible focus styles, semantic landmarks, reduced-motion support and per-page metadata.
- Performance work including critical-CSS inlining for the home route, self-hosted Latin-only variable fonts, shared viewport observers and prerendered home HTML.

## Performance

The home route is prerendered and ships its critical CSS inline. The full stylesheet is deferred until client-side navigation, and only the Latin variable-font faces are self-hosted.

Measured in Chrome DevTools on the deployed home page under **Slow 4G** and **4x CPU throttling**:

- **LCP:** 1.58 s
- **TBT:** 132 ms
- **CLS:** 0

Run the same in-page measurement with a `PerformanceObserver` for `longtask`, `largest-contentful-paint` and `layout-shift` entries. Lighthouse scores vary significantly in constrained or shared CI environments, so use the raw Web Vitals entries as the primary lab evidence.

## Structure

```
assets-src/
  generated/   Original project image sources (not committed)
public/
  images/       Optimised, responsive project imagery
scripts/
  prepare-images.mjs   Crops and compresses the original project image sources
  generate-seo.mjs     Builds the sitemap, feed and robots file from site content
  prerender-home.mjs   Prerenders sitemap routes and inlines home critical CSS
src/
  assets/fonts/ Variable Latin font files and their licences
  components/   Reusable interface and interaction components
  config/       Site-wide constants
  context/      Theme and notification providers
  data/         The site's content, information architecture and image manifest
  hooks/        Page metadata
  lib/          Structured-data and viewport helpers
  pages/        One component per route
  styles/       Tokens, base rules, components, forms, page styles and responsive rules
```

Regenerate the image library with `npm run images`, or the sitemap and feed with `npm run seo`. Production builds run the SEO generation automatically. Image ownership, font licences, icon licences and software licences are documented in `ASSET-LICENSES.md`.
