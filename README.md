# Ibrahim Ahmad Rufa'i — personal website

A fast, static personal website for an AI training data contributor, Hausa language specialist and
B.Sc. Physics student. Built with [Astro](https://astro.build), no client-side framework, no
trackers and no third-party requests at runtime.

Most content is imported from `Ibrahim-Rufai-Ahmad-CV.pdf`; `src/data/site.ts` is the single source
of truth.

**Live at:** https://khaleelu9.github.io — published with GitHub Pages on 30 Nov 2026. Pushing to
`main` rebuilds and redeploys automatically.

**Pages:** Home · About · Experience · Skills · Projects · Interests · Contact · CV · Privacy ·
Terms · 404

---

## Quick start

Requires **Node.js 18.17+** (20 or 22 recommended).

```bash
npm install       # install dependencies
npm run dev       # local dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # preview the built site
npm run verify    # build + automated content/link/a11y checks
```

`npm run verify` is the check to run before publishing. It validates internal links, metadata,
heading structure, duplicate IDs, ARIA references, the sitemap and WCAG contrast.

For an optional browser smoke test at desktop/tablet/mobile widths:

```bash
npm install --no-save playwright-core
npm run preview -- --port 4321
node scripts/visual-check.mjs   # in a second terminal
```

It writes full-page screenshots to `.screenshots/` and checks for overflow, console errors, failed
requests and mobile-menu behaviour. `playwright-core` is intentionally not a project dependency.

---

## Where content lives

Almost all text is in **`src/data/site.ts`**. Page files in `src/pages/` only handle layout, so you
can update content without touching markup.

| What you want to change | Edit in `src/data/site.ts` |
| --- | --- |
| Name, tagline, email, phone, LinkedIn, GitHub, site URL | `site` |
| CV education and core competencies | `education`, `coreCompetencies` |
| Navigation and footer links | `nav`, `footerNav`, `legalNav` |
| Home hero facts and “what I do” cards | `facts`, `disciplines`, `currently` |
| About paragraphs and working principles | `aboutParagraphs`, `principles` |
| Experience timeline | `experience` |
| Skills, levels and strengths | `skillGroups`, `levelLabels`, `strengths` |
| Projects | `projects`, `futureProjects` |
| Interests and learning board | `interests`, `learningBoard` |
| Contact copy | `contact` |
| CV profile summary and update date | `cv` |

Page titles and descriptions are set per page in the `<BaseLayout …>` call at the top of each
`src/pages/*.astro` file.

### Adding a project

Append an object to the `projects` array. The first entry is the featured project on the home page
and the Projects page; additional entries appear in the data model and can be surfaced with a small
loop when you have more than one.

```ts
{
  slug: 'my-next-project',
  name: 'My Next Project',
  status: 'In development',
  year: '2027',
  summary: 'One or two sentences for the card.',
  description: 'A longer, honest description.',
  principles: [{ title: 'Principle', body: 'What it means.' }],
  built: ['Thing one', 'Thing two'],
  tags: ['Python', 'APIs'],
  repo: 'https://github.com/Khaleelu9/…',
}
```

### Adding a page

1. Create `src/pages/your-page.astro` using `BaseLayout` and `PageHero`.
2. Add it to `nav` (or only `footerNav`) in `src/data/site.ts`.
3. Add its path to the `pages` array in `src/pages/sitemap.xml.ts`.

---

## Design system

The visual identity is built on **sky blue** and **light green** over a soft off-white background
with deep navy text.

| Token | Value | Use |
| --- | --- | --- |
| `--sky-500` | `#1e90d6` | Primary sky accent |
| `--leaf-500` | `#2db47a` | Primary green accent |
| `--sky-700` | `#125f93` | Accessible link text |
| `--leaf-700` | `#187550` | Accessible green text |
| `--ink` | `#0a2135` | Body headings and text |
| `--bg` | `#f7fbfa` | Page background |
| `--navy` | `#071b2c` | Footer and CTA band |
| `--grad` | sky → green | Decorative accents only |
| `--grad-btn` | `#1476b6 → #1a7f5e` | Button fill with white text (AA contrast) |
| `--grad-text` | `#1476b6 → #1d9263` | Gradient display text (AA large) |

- **Display type:** Instrument Serif (self-hosted, latin subset)
- **Body type:** Inter Variable (self-hosted)
- **Labels/meta:** JetBrains Mono
- All fonts are served from `/fonts` — no Google Fonts requests, no external tracking.
- Motion respects `prefers-reduced-motion`; contrast tokens strengthen under `prefers-contrast: more`.

To change the palette, edit the custom properties at the top of `src/styles/global.css`. Re-run
`npm run check:contrast` afterwards — it fails if a text pair drops below WCAG AA.

---

## Project structure

```
personal-website/
├─ .github/workflows/deploy.yml   GitHub Pages build + deploy
├─ public/
│  ├─ fonts/                 self-hosted woff2 + OFL licences
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png   generated
│  ├─ icon-192.png           generated
│  ├─ icon-512.png           generated
│  ├─ og.png                 generated social preview
│  └─ site.webmanifest
├─ scripts/
│  ├─ check-site.mjs         links, metadata, headings, ARIA, sitemap
│  ├─ check-contrast.mjs     WCAG contrast audit of the palette
│  ├─ visual-check.mjs       optional browser smoke test + screenshots
│  └─ generate-assets.ps1    regenerates PNG icons + OG image (Windows)
├─ src/
│  ├─ components/            Header, Footer, Icon, PageHero, SectionHead,
│  │                         ProjectFeature, OrbitMark, CtaBand
│  ├─ data/site.ts           ← all content
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/                 one file per route
│  ├─ scripts/ui.ts          nav, reveal-on-scroll, print
│  └─ styles/global.css      design tokens + all styles
├─ astro.config.mjs
├─ PROFILE_QUESTIONS.md      ← what is still missing from you
└─ README.md
```

---

## CV / PDF

Open `/cv` and use **Print / save as PDF**. The page contains the full CV: contact details,
professional summary, core competencies, Hypa Intelligence contract, education, languages,
additional information, technical skills, selected project and interests. The print stylesheet
removes the site chrome. No PDF file is committed, so it can never go stale.

---

## Deployment

### GitHub Pages (recommended, free)

1. Create a repository named **`khaleelu9.github.io`** for a root-level site.
2. Push this project:

   ```bash
   git remote add origin https://github.com/Khaleelu9/khaleelu9.github.io.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

If you use a **project repository** instead (for example `personal-website`), the site is served from
`https://khaleelu9.github.io/personal-website/`. In that case set both:

```js
// astro.config.mjs
site: 'https://khaleelu9.github.io',
base: '/personal-website',
```

and update `site.url` in `src/data/site.ts` to the full URL including the base path.

### Alternative hosts

Cloudflare Pages, Netlify or Vercel all work with:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or 22

### Custom domain

1. Buy/connect a domain (not done automatically).
2. Add `public/CNAME` containing the domain, e.g. `khaleelu9.com`.
3. Update `site` in `astro.config.mjs` and `site.url` in `src/data/site.ts`.
4. Point DNS at GitHub Pages (A/AAAA or CNAME records) and enable HTTPS in repository settings.

---

## Accessibility & performance

- Semantic landmarks, one `h1` per page, skip link, visible focus styles.
- Mobile menu is keyboard accessible (`Escape`, focus return) and locks background scroll.
- Contrast tokens checked by script; decorative motion disabled under reduced-motion.
- No images required for layout, so there is no layout shift from media.
- Single small CSS bundle, ~3 KB of JS (nav + reveal), self-hosted subset fonts.
- `prefers-contrast: more` and print styles included.

---

## Content policy

No testimonials, metrics, awards or client claims are invented. Anything unconfirmed is either
omitted or described as “in development”. See **`PROFILE_QUESTIONS.md`** for the outstanding
information and the exact place to add it.

Site content © Ibrahim Ahmad Rufa'i. Fonts are licensed under the SIL Open Font License; licence
files are in `public/fonts/`.
