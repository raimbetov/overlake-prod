# overlake-prod

Source of **[prod.overlake-bio.tech](https://prod.overlake-bio.tech/)** — Overlake's
production showcase: the company, and the projects it has taken live.

Astro 7 + Tailwind v4, static output, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

Then open <http://localhost:8123>.

| Command           | Does                                  |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Dev server on :8123                   |
| `npm run build`   | Static build into `dist/`             |
| `npm run preview` | Serve the built output                |
| `npm run check`   | Type and template diagnostics         |

## Adding a project

Create a Markdown file in `src/content/projects/`:

```yaml
---
name: ECM Aging Atlas
tagline: Extracellular matrix remodelling across the human lifespan
status: live # pilot | alpha | beta | live | maintenance
order: 1 # sequence, and the index number shown
since: 2025 # year work started
stack: ['Proteomics', 'Python', 'DuckDB']
links: # up to 3, most useful first
  - { label: Explore the atlas, href: 'https://example.com' }
metrics: [] # only when the number is real and publishable
image: # beside the description; leave out for a placeholder frame
  src: ../../assets/projects/my-project.png
  alt: What the screenshot shows
---

The description goes here, as the Markdown body.
```

The frontmatter is validated against the Zod schema in `src/content.config.ts`,
so a malformed entry fails the build instead of rendering a broken card.

## Layout

| Path                     | Purpose                                              |
| ------------------------ | ---------------------------------------------------- |
| `src/pages/`             | Routes — `index.astro`, `404.astro`                  |
| `src/content/projects/`  | One Markdown file per production project             |
| `src/content.config.ts`  | Project schema                                       |
| `src/styles/global.css`  | Design tokens (`@theme`), base layer, utilities      |
| `src/layouts/Base.astro` | `<head>`, chrome, skip link, scroll-reveal           |
| `src/components/`        | Hero, fibre-field canvas, project row, nav, footer   |
| `public/favicons/`       | Overlake mark                                        |

## Conventions

- **Tokens over overrides.** Colour, type scale, spacing and motion live in
  `@theme` in `global.css`. Tailwind generates utilities from them.
- **No runtime CDN.** Fonts are self-hosted via `@fontsource-variable/*` and
  bundled from `node_modules`.
- **Accessibility is part of done:** visible focus rings, working skip link,
  sane heading order, WCAG AA contrast, `prefers-reduced-motion` honoured. The
  hero canvas is decorative, pauses off-screen, and never animates under
  reduced motion.

## Deploy

Push to `main` — Vercel builds and promotes. Branches get preview deployments.
The custom domain is configured in the Vercel dashboard; DNS wants
`prod CNAME cname.vercel-dns.com`.

## Status

Project copy is drawn from matrix-bio.tech, atlas.matrix-bio.tech and the
published Spacefarer pilot deck; each entry names its source at the top. Update
the figures here when the atlas gains a study.
