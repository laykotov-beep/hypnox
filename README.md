# SaaSia Green · Next.js SaaS Landing Template

![SaaSia Green preview screenshot](./saasiagreen.png)

> A polished, conversion-ready marketing site for SaaS launches with centralized content controls, modern interactions, and local-first assets.

## Lighthouse

| Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- |
| ![Performance 100](https://img.shields.io/badge/Performance-100-brightgreen?style=flat&logo=lighthouse) | ![Accessibility 100](https://img.shields.io/badge/Accessibility-100-brightgreen?style=flat&logo=lighthouse) | ![Best Practices 100](https://img.shields.io/badge/Best%20Practices-100-brightgreen?style=flat&logo=lighthouse) | ![SEO 100](https://img.shields.io/badge/SEO-100-brightgreen?style=flat&logo=lighthouse) |

<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fadministrakt0r%2FSaaSiaGreen-nextjs16-template%2F&demo-url=https%3A%2F%2Fsaasia-one.vercel.app%2F&demo-image=https%3A%2F%2Fgithub.com%2Fadministrakt0r%2FSaaSiaGreen-nextjs16-template%2Fraw%2Fmain%2Fsaasiagreen.png"><img src="https://vercel.com/button" alt="Deploy with Vercel" /></a>

![Lighthouse report screenshot](./lighthousereport.png)

## Highlights

- **Next.js 16 App Router + React 19** with automatic routing, streaming, and built-in optimizations for production-grade marketing sites.
- **Single source of truth** for branding, SEO, navigation, hero copy, features, pricing plans, testimonials, CTA, and footer links inside `data/site-config.ts`, making client handoffs painless.
- **Composable sections out of the box** (Hero, Features, Team, Testimonials, Pricing, CTA) that wire directly into the home page for instant layout swaps.
- **Interactive pricing toggle** with monthly/yearly billing logic and featured-plan styling baked in for immediate use.
- **Local design system assets** (brand icon, illustrations, avatars) referenced via `/public/assets`, ensuring offline-friendly previews and easy customization.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 utility classes |
| Icons & Motion | lucide-react, Lenis smooth scrolling |
| Tooling | TypeScript 5, ESLint 9 |

All dependencies are bundled in `package.json` so you can stay aligned with the template’s tested versions.

## Project Structure

```
├── app/(public-pages)/page.tsx      # Home page composing all sections
├── components/                      # Shared UI (e.g., SectionTitle)
├── sections/                        # Hero, Features, Team, Testimonials, Pricing, CTA
├── data/site-config.ts              # Content, SEO, CTAs, pricing plans, footer links
└── public/assets/                   # Brand icon + illustration library
```

Each section consumes data from `siteConfig`, keeping JSX lean and content editor-friendly.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   # or pnpm install / bun install
   ```
2. **Run the dev server**
   ```bash
   npm run dev
   ```
3. Visit `http://localhost:3000` and start editing sections inside `sections/` or content inside `data/site-config.ts`.

## Content & Theming

- **Brand + SEO:** Update names, domains, canonical URLs, social keywords, and analytics ID inside `siteConfig.brand`, `siteConfig.seo`, and `siteConfig.analytics`.
- **Navigation & CTAs:** Edit `siteConfig.nav` along with hero primary/secondary CTAs to match your funnels.
- **Sections:** Hero avatars, feature cards, team blurb, testimonials, pricing tiers, and CTA banner all live under their respective objects in `siteConfig` for one-click updates.
- **Visuals:** Swap illustration paths (e.g., `/assets/images/features/group-image-1.svg`) or avatar SVGs stored in `public/assets` for instant art direction changes.

## Available Scripts

```bash
npm run dev    # Start Next.js locally
npm run build  # Production build
npm run start  # Serve the production build
npm run lint   # Lint with ESLint + Next config
```
These map directly to the scripts defined in `package.json` for a predictable workflow.

## Deployment

1. Run `npm run build` to ensure the template compiles without errors.
2. Deploy the `.next` output via Vercel (recommended), Netlify, or any Node-friendly host.
3. Configure environment variables (if you add analytics keys, etc.) in your hosting provider dashboard.

Because all assets are local and analytics is optional, the template works seamlessly even before you hook up external services.

## Credits

Made with care by [administrakt0r](https://github.com/administrakt0r). If you ship this publicly, please keep the attribution and link back to the [SaaSia Green Template](https://github.com/administrakt0r/SaaSiaGreen).
