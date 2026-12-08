# Design system — Way to Santiago Guide

Territory "Costa verde" with dark practical blocks. Tokens live in `src/styles/global.css` (`@theme`); there is no component library, only the patterns below, written as Tailwind classes in the templates.

## Colour

| Token | Hex | Use |
|---|---|---|
| `forest-900` | `#0b2e19` | Headlines, dark practical blocks |
| `forest-700` | `#174d2b` | Body links, primary buttons (white text 9.8:1) |
| `forest-600` | `#1f6035` | Pill CTAs (`hover:bg-forest-700`) |
| `forest-50` | `#f0faf2` | Soft panels (related links, stay strip) |
| `earth-600` | `#a65b1b` | Accent text on white (5.1:1), focus ring, "Boat" stat |
| `earth-700/800` | `#944e1c` / darker | Accent links and badges on light backgrounds |
| `earth-300` | `#e7bc7e` | Accent on `forest-900` only (8.4:1), "Closed" badge, CTA on dark |
| `slate-600/700` | | Secondary / body text on white (≥ 7.6:1) |

Rules:
- Light colours (`earth-200/300`, `slate-300`, `green-300`) only on dark backgrounds; on white use the 700/800 shade.
- No amber/orange gradients. One button colour per context: `forest-600` on light, `earth-300` with `forest-950` text on dark.
- Contrast is checked with Lighthouse (`color-contrast` audit must pass).

## Type

- DM Sans self-hosted (`public/fonts`, latin + latin-ext, regular and italic); only `dmsans-latin.woff2` is preloaded.
- Mobile body 17px; headings `font-bold tracking-tight text-forest-900`.
- `.tabular` for numbers that line up (km, prices, times). Distances use a comma in ES/PT (`4,2 km`).
- Smallest text is `text-xs`; never `text-[11px]`.

## Page patterns

- **Light hero** (every template): `bg-white border-b border-slate-200`, `py-8 md:py-12`, breadcrumb in `text-slate-600` with `min-h-6` targets and `›` in `slate-400`, `h1` in `forest-900`, lead in `slate-700`.
- **Stat cards**: `bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center`, 3 columns even on mobile.
- **Chip nav** ("On this page"): horizontal scroll strip, chips `min-h-11 rounded-full border`, links to `#sec-N` / `#faq` with `scroll-mt-24`.
- **Dark practical block** (crossing status, operators): `bg-forest-900 text-white rounded-2xl`, label in `earth-300` uppercase `text-xs`, rows split by `border-white/15`, open operators first, `Closed` badge only in winter (computed at build time, Europe/Lisbon month 11–2).
- **Prev/next cards**: two columns, `rounded-2xl border border-slate-200`, label `text-xs text-slate-600`.
- **Notes and long detail**: native `<details>`; non-EN pages that show English-only text mark it `lang="en"`.

## Accessibility and layout

- Touch targets ≥ 44px for actions (`min-h-11`), ≥ 24px for inline links.
- Focus ring `earth-600` (global `:focus-visible`).
- No horizontal overflow from 320px to 1920px; wide tables scroll inside their own wrapper; long source lines use `break-words`.
- Below-fold sections on long pages may use `[content-visibility:auto] [contain-intrinsic-size:auto_500px]`.

## Print

`@media print` in `global.css` hides site header/footer, consent banner, share block and `[data-aff-pos]` affiliate CTAs; add `print:hidden` to any other on-screen-only element. The printable guide has its own print rules.

## Checks before shipping a template change

1. `npm run build` with 0 errors.
2. No horizontal overflow at 320, 390 and 1280 px in EN, ES and PT (ES/PT strings are longer).
3. Lighthouse mobile: accessibility 100, performance ≥ 95 locally.
4. Every internal link resolves and every JSON-LD block parses.
5. `npm run test:visual` passes (8 templates × EN/ES/PT mobile + EN desktop, overflow check included). After an intended visual change: `npm run test:visual:update` and review the new PNGs.
