# Even Cargo — Website Assignment

A rebuild of two pages from the Even Cargo brief (`Software Developer Assignment.pdf`):
**Homepage** and **Our Impact**, built as a standalone Angular app.

Live content is sourced directly from the brief. Where the brief asked for something that
depends on real assets Even Cargo hasn't shared with me (photography, the coffee-table-book
interviews, partner logos, an exact 18-city list), I've built the real structure and marked the
placeholder content clearly — see **Known placeholders** below.

## Tech stack & why

- **Angular 19** (standalone components, new `@if`/`@for` control-flow syntax, signals) — chosen
  per your preference over a build-free HTML/CSS/JS version.
- **SCSS** with a small CSS-custom-property design system (`src/styles.scss`) instead of a UI
  framework, so the brand palette, type scale and spacing are explicit and easy to retheme.
- No UI component library — every section is hand-built so the markup stays semantic and the
  bundle stays small (~76 KB gzipped for the whole app).
- Lazy-loaded routes per page (`/` and `/impact`) for faster first paint.

## What's in each page

**Homepage** — Hero, "Ten Years" impact strip with animated counters, Our Journey timeline,
Our Philosophy (Mobility + Skills = Dignified Livelihoods), What We Do, Our Next Chapter, Our
Partners, closing CTA.

**Our Impact** — Hero, Impact by the Numbers + footprint panel, Mobility stats, "When Women
Enter the Workforce" stats, Beyond Income stats, Our Employment Model (6-step visual process),
Mahila Rozgar Maah (3-stage flow + a campaign-reach bar chart across all 4 editions), 3
Institutionalising Inclusion project cards, 11 Women's Stories cards, closing CTA.

Numbers animate in with a count-up on scroll, and every section fades/slides in via a shared
`appReveal` directive (`src/app/shared/reveal.directive.ts`) — both respect
`prefers-reduced-motion`.

## Known placeholders (read before sending to Even Cargo)

| Section | What's real | What's a placeholder |
|---|---|---|
| Hero / Our Next Chapter photos | — | Free-to-use Pexels stock photos of women on scooters in India. Swap for Even Cargo's own photography. |
| Women's Stories | The 11 names, locations and all stats they're built around are from the brief | The portraits and the quotes/narratives are **drafted samples written to match the brief's themes**, not real interviews. Replace with the actual photos and quotes from the coffee-table book before publishing. |
| Our Partners | Section structure and copy | No real partner logos were supplied, so it renders as neutral text chips instead of guessing at logos. |
| "18 Cities" footprint panel | The 9 city names actually mentioned across the brief's stories and projects (Delhi, Nagpur, Ludhiana, Udaipur, Beed, Cuttack, Indore, Surat, Bhubaneswar) | The brief says "18 cities" but never lists all 18, and asks for "a map of India" — rather than fabricate 9 more city names or draw a geographically approximate map, I used a labelled city-chip panel with a "+ more across India" chip. Swap in a real map/city list once you have it. |

Full image sourcing + licenses are listed in `public/assets/images/CREDITS.md`.

## Running it

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build -> dist/even-cargo-assignment/browser
```

### Docker

```bash
docker build -t even-cargo-assignment .
docker run --rm -p 8080:80 even-cargo-assignment
# open http://localhost:8080
```

This builds the Angular app in a Node stage and serves the static output with nginx.

## Accessibility & responsiveness notes

- All content images carry descriptive `alt` text; decorative background images use `alt=""`.
- Every brand orange used as small/medium text on a light background was swapped for a darker,
  WCAG AA–contrast-safe shade (`--c-orange-700`) — the original lighter orange is kept for large
  display numbers and for text on dark navy backgrounds, where it already passes.
- Layouts were checked at 1440px and 390px widths (see screenshots taken during development);
  grids collapse from 3/4 columns → 2 → 1 and the nav collapses to a slide-down mobile menu.
- Focus states are visible (`:focus-visible` outline) for keyboard navigation.
