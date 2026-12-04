# Next.js Agency Starter Template

A reusable, production-ready Next.js App Router website foundation built for digital agencies, product studios, and modern B2B client engagements.

## 1. Project Overview

This starter separates **branding configuration**, **design system tokens**, **business content**, and **presentation components** so you can clone it for a new client, swap colors/fonts/content in minutes, and launch with strong technical SEO, accessibility, and performance out of the box.

## 2. Technology Stack

- **Framework:** Next.js 16 (App Router, Server Components by default)
- **Language:** TypeScript (strict mode + `noUncheckedIndexedAccess`)
- **Styling:** Tailwind CSS v4 with CSS custom property design tokens
- **Animations:** Motion for React (`motion/react`) with global `prefers-reduced-motion` support
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod + `@hookform/resolvers`
- **Media & Typography:** `next/image` (AVIF/WebP) + `next/font/google`
- **Code Quality:** ESLint (`eslint-config-next`), Prettier (`prettier-plugin-tailwindcss`)

## 3. Installation Instructions

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to inspect the site.

## 4. Development Commands

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Start Next.js development server (`next dev --webpack`)       |
| `npm run build`        | Create an optimized production build (`next build --webpack`) |
| `npm run start`        | Serve the production build locally                            |
| `npm run lint`         | Run ESLint across the repository                              |
| `npm run lint:fix`     | Auto-fix safe ESLint issues                                   |
| `npm run typecheck`    | Run TypeScript strict type checking (`tsc --noEmit`)          |
| `npm run format`       | Format code and sort Tailwind classes with Prettier           |
| `npm run format:check` | Verify formatting without modifying files                     |

## 5. Folder Structure

```text
src/
├── app/                      # App Router pages, layout, API routes, sitemap, robots
│   ├── api/contact/          # Contact form validation & webhook delivery handler
│   ├── about/
│   ├── blog/[slug]/
│   ├── contact/
│   ├── privacy-policy/
│   ├── projects/[slug]/
│   ├── services/[slug]/
│   ├── terms-and-conditions/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── animations/           # MotionProvider, Reveal, StaggerGroup, TextReveal, ImageReveal, PageTransition
│   ├── forms/                # ContactForm & ProjectBriefModal
│   ├── layout/               # Header, Footer, SiteLogo, SkipToContent
│   ├── navigation/           # DesktopNav (with dropdowns) & MobileNav drawer
│   ├── sections/             # Independent reusable homepage & interior sections
│   ├── seo/                  # JsonLd server component
│   └── ui/                   # Design system primitives (Button, Card, Input, Modal, Accordion, etc.)
├── config/                   # Centralized client branding, navigation & social links
├── content/                  # Typed business data (services, projects, blog, testimonials, home, about)
├── hooks/                    # Reusable client hooks (scroll, click-outside, escape-key)
├── lib/                      # Utilities, centralized Motion variants, SEO/JSON-LD, Zod schemas, contact adapter
├── styles/                   # tokens.css (CSS custom properties for client theming)
└── types/                    # Shared TypeScript interfaces
```

## 6. How to Customize Branding

1. **Site Identity & Contact:** Update `src/config/site.ts` (`name`, `legalName`, `tagline`, `description`, `logo`, `contact`, `address`, `cta`).
2. **Logo Assets:** Replace `public/images/logo-mark.svg` and `public/images/og-default.png` (recommended `1200x630`).
3. **Navigation & Footer:** Edit `mainNavItems`, `headerCta`, and `footerColumns` in `src/config/navigation.ts`.
4. **Social Profiles:** Update `socialLinks` in `src/config/social.ts`.
5. **Business Content:** Replace sample entries in `src/content/` (`services.ts`, `projects.ts`, `blog.ts`, `testimonials.ts`, `home.ts`, `about.ts`).

## 7. How to Update Colors & Fonts

- **Colors, Radii, Shadows & Spacing:** Edit CSS custom properties in `src/styles/tokens.css`. Tailwind CSS v4 tokens in `src/app/globals.css` map directly to these variables.
- **Fonts:** Swap the `next/font/google` imports in `src/app/layout.tsx` (`Plus_Jakarta_Sans`, `Newsreader`, `JetBrains_Mono`) and ensure the matching `--font-*` CSS variables match `src/app/globals.css`.

## 8. How to Add a New Page

1. Create `src/app/<route>/page.tsx`.
2. Export `metadata` via `constructMetadata({ title, description, path: '/<route>' })`.
3. Use `<PageHeader breadcrumbs={[...]} ... />` and `<JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />`.
4. Add the route to `src/app/sitemap.ts` (and `src/config/navigation.ts` if linked in nav/footer).

## 9. How to Create Reusable Sections

1. Create a new Server Component in `src/components/sections/MySection.tsx`.
2. Wrap content with `<Section>` and `<Container>`, and use `<Reveal>` / `<StaggerGroup>` only around animated blocks so data and copy remain server-rendered.
3. Export it from `src/components/sections/index.ts`.

## 10. How to Configure SEO

- Set `NEXT_PUBLIC_SITE_URL` in `.env.local` (production domain without trailing slash).
- Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` if using Google Search Console HTML tag verification.
- Structured data helpers live in `src/lib/seo.ts`:
  - `buildOrganizationJsonLd`
  - `buildWebSiteJsonLd`
  - `buildLocalBusinessJsonLd` (renders only when `siteConfig.address` is defined)
  - `buildBreadcrumbJsonLd`
  - `buildServiceJsonLd`
  - `buildArticleJsonLd`
- `src/app/sitemap.ts` and `src/app/robots.ts` automatically publish `sitemap.xml` and `robots.txt` using `siteConfig.url`.

## 11. How to Configure Contact Forms

`src/components/forms/ContactForm.tsx` validates inputs with `src/lib/validations.ts` (including a honeypot spam field) and submits via `src/lib/contact-adapter.ts` to `/api/contact`.

- **Default behavior (unconfigured):** `/api/contact` validates the payload and returns HTTP `501` (`provider_not_configured`). The UI honestly informs the visitor and provides a pre-filled `mailto:` fallback rather than faking delivery.
- **Connecting a webhook:** Set `CONTACT_WEBHOOK_URL` (and optional `CONTACT_WEBHOOK_TOKEN`) in `.env.local` to forward validated submissions to Formspree, Zapier, Make, Slack, or your CRM.
- **Connecting Resend / Postmark / Custom SDK:** Implement the `ContactAdapter` interface or update `src/app/api/contact/route.ts` with your mail SDK.

## 12. How to Deploy

### Vercel (Recommended)

1. Push your repository to GitHub/GitLab/Bitbucket.
2. Import the repository in Vercel.
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, optional `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_TOKEN`).
4. Deploy. Static pages, dynamic `generateStaticParams` routes, `sitemap.xml`, and `robots.txt` build automatically.

### Self-Hosted Node.js / Docker

```bash
npm run build
npm run start
```

## 13. Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Public canonical origin (e.g. `https://yourdomain.com`).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Optional Search Console verification code.
- `CONTACT_WEBHOOK_URL` — Optional server-only webhook URL for contact form submissions.
- `CONTACT_WEBHOOK_TOKEN` — Optional Bearer token sent to `CONTACT_WEBHOOK_URL`.
# next-base-template
