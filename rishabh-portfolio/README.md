# Rishabh Khadela — Portfolio

Production-grade portfolio for an AI Engineer. Built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Lucide. Dark mode by default with an elegant blue accent.

## Quick start

```bash
pnpm install            # or: npm install / yarn / bun install
pnpm dev                # http://localhost:3000
```

## Scripts

```bash
pnpm dev                # local dev server
pnpm build              # production build
pnpm start              # serve the production build
pnpm lint               # eslint
pnpm typecheck          # tsc --noEmit
pnpm format             # prettier write
```

## Project structure

```
rishabh-portfolio/
├── app/
│   ├── layout.tsx            # fonts, metadata, theme provider, nav
│   ├── page.tsx              # composes the sections
│   ├── globals.css           # tailwind + design tokens
│   ├── sitemap.ts            # /sitemap.xml
│   ├── robots.ts             # /robots.txt
│   ├── opengraph-image.tsx   # /opengraph-image (1200x630)
│   └── not-found.tsx         # custom 404
├── components/
│   ├── sections/             # hero, about, experience, projects, skills, certifications, contact
│   ├── ui/                   # button, badge, card primitives
│   ├── nav.tsx               # sticky top navigation
│   ├── footer.tsx
│   ├── section.tsx           # shared section wrapper
│   ├── reveal.tsx            # framer-motion reveal-on-scroll
│   ├── theme-provider.tsx    # next-themes wrapper
│   └── theme-toggle.tsx
├── content/                  # typed content (single source of truth)
│   ├── profile.ts
│   ├── projects.ts
│   ├── experience.ts
│   ├── skills.ts
│   └── certifications.ts
├── lib/
│   └── utils.ts              # cn() class merger
└── public/
    ├── projects/             # SVG placeholders — swap in real WebP screenshots
    └── resume.pdf            # ⚠️ add your real resume here
```

## Customizing content

All copy lives in `content/`. Edit the data files; the components consume them — no need to touch JSX.

- **Profile, socials, email** → `content/profile.ts`
- **Projects** → `content/projects.ts` (set `featured: true` to show on the home page)
- **Experience** → `content/experience.ts`
- **Skills** → `content/skills.ts`
- **Certifications** → `content/certifications.ts`

## Replace placeholder images

Project thumbnails ship as SVG placeholders at `public/projects/*.svg`. To use real screenshots:

1. Export each at 1600×900 (16:9), compress to WebP (≤ 200 KB).
2. Save as `public/projects/{slug}.webp` (slug matches the `slug` field in `content/projects.ts`).
3. Update the `image` field in `content/projects.ts` from `.svg` to `.webp`.

## Add your resume

Drop `resume.pdf` into `public/`. The "View Resume" CTA links to `/resume.pdf`.

## Set your live URL

In `content/profile.ts`, update `siteUrl` to your deployed domain. This drives:
- `metadataBase` (canonical URLs)
- `sitemap.xml`
- Open Graph URLs

## Deploy

### Vercel (recommended)

```bash
# one-time
git init && git add . && git commit -m "initial"
gh repo create rishabh-portfolio --public --source=. --remote=origin --push

# deploy
npx vercel --prod
```

Or connect the GitHub repo at <https://vercel.com/new>.

### Custom domain

1. Vercel → Project → Settings → Domains → add `rishabhkhadela.com` (or your domain).
2. At your registrar:
   - Apex: `A` record → `76.76.21.21`
   - `www`: `CNAME` → `cname.vercel-dns.com`
3. Wait 5–30 min; Vercel auto-issues SSL.

### Post-deploy

1. Update `siteUrl` in `content/profile.ts`, push.
2. Test OG image: paste the live URL in the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
3. Submit `https://<domain>/sitemap.xml` to Google Search Console.

## Design notes

- **Direction:** minimal-mono with an elegant blue accent (`#3B82F6`).
- **Type scale:** Inter 16px base, 1.250 (major third) ratio.
- **Spacing rhythm:** `py-24` desktop / `py-20` mobile between sections.
- **Motion:** subtle 8px fade-up on scroll, 50ms stagger. No parallax, no scroll-jacking.
- **Radius:** `rounded-2xl` throughout.
- **Dark mode default**, system-aware, toggle in nav.

## Performance targets

Lighthouse mobile (throttled): Performance ≥ 95 · Accessibility ≥ 95 · Best Practices ≥ 95 · SEO = 100.

Run locally:

```bash
npx unlighthouse --site http://localhost:3000
```

## License

MIT.
