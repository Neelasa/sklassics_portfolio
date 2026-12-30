# Sklassics — Portfolio

A single-page portfolio for the Sklassics app studio, showcasing the team's mobile and web apps with a dark navy-and-red / liquid-glass look.

Built with **React 19**, **Vite 8**, **Tailwind CSS 4**, **Framer Motion**, **GSAP ScrollTrigger** and **Lenis**.

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production bundle in dist/
npm run preview    # serve the production build at http://127.0.0.1:4173
```

Requires Node 20.19+ (or 22.12+) for Vite 8.

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | Headline with gradient wordmark, liquid-morphing red blob, canvas particle haze, scroll parallax, magnetic "View our apps" / "Contact us" buttons. |
| Studio (`#about`) | Sticky-pinned heading with four placeholder points that crossfade as you scroll (GSAP ScrollTrigger scrub). Becomes a static list on short viewports and under reduced motion. |
| App showcase (`#apps`) | Desktop (≥1024px wide and ≥600px tall): a CSS sticky stage holds the viewport while GSAP ScrollTrigger scrubs a horizontal track — one glass panel and animated phone mockup per app. Mobile, tablet, short windows and reduced motion: vertical stack. |
| All apps (`#all-apps`) | Nine glass flip cards in a 1 / 2 / 3-column grid, with pointer tilt and spotlight. |
| Contact (`#contact`) | Glass panel with placeholder email/phone and magnetic mailto/tel buttons. |

Global chrome: fixed red glow over a deep-navy background, custom cursor (fine pointers on desktop only), scroll progress bar, glass navbar, footer.

## Theme — Navy & Red

The palette lives in `src/index.css` (`@theme` tokens plus component colours) and in the `accentColor` hex values in `src/data/apps.js`:

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#09101B` | Primary page background (deep navy) |
| Card | `#0E1825` | Card, panel and glass surfaces |
| Line | `#1E2936` | Borders, dividers and hairlines |
| Accent | `#D02626` | Button gradient start, glows, progress bar |
| Accent bright | `#E33E3E` | Button gradient end, hover accents |
| Icon accent | `#EB4747` | Icons, dots and small highlights |
| Heading | `#F0F2F5` | Headings and emphasised copy |
| Secondary text | `#ABAFB3` | Body copy |
| Muted text | `#7B8C9D` | Labels and fine print |

Primary buttons use a left-to-right gradient from `#D02626` to `#E33E3E` with pure white text/icons (`.btn--primary`). Blue, purple and cyan are never used as accents — the navy tones are backgrounds and borders only.

Readability rules: red is never used for small body copy on the dark background — body text stays light grey (`text-secondary` `#ABAFB3`) or muted grey (`text-muted` `#7B8C9D`). Large display headings may use the red gradient words (`.text-gradient-aurora`, `.text-gradient-soft`).

## Editing content

### Brand and contact details — `src/config.js`

`siteConfig` is the single source of truth for the brand name, tagline, nav links and contact details. It feeds the React UI and is injected into the static HTML `<head>` by a small Vite plugin (`siteMetaPlugin` in `vite.config.js`) at dev/build time, so the brand name is not hard-coded anywhere else.

Replace the placeholder values before launch:

- `email: 'hello@sklassics.com'`
- `phoneDisplay: '+91 00000 00000'` / `phoneHref: '+910000000000'`

### Apps — `src/data/apps.js`

Every app lives in this file with exactly six fields: `name`, `group`, `description`, `liveLink`, `screenshot`, `accentColor`.

Empty fields degrade gracefully — the shipped data leaves all three content fields empty on purpose:

- `description: ''` → shows `Description coming soon.` in the showcase and on the back of the grid card. Keep descriptions short (roughly 1–2 sentences) so they fit the card.
- `liveLink: ''` → renders a disabled **Link coming soon** button instead of a dead anchor. A non-empty URL becomes a **View live app** button that opens in a new tab.
- `screenshot: ''` → renders a branded gradient placeholder screen showing the app name and initials. A non-empty path/URL renders the image inside the phone frame / card; if it fails to load, the placeholder returns. Portrait images (roughly 9:19) look best in the phone mockup. For local files, put them in `public/` and reference them as `/file-name.png`.
- `accentColor` — hex colour used for the glow, placeholder gradient, spotlight and card highlights.

To add, remove or reorder apps, edit this array only — the showcase, grid, counts and numbering all derive from it. Group names (currently `Townzy family`, `Ride`, `Business`) feed the badges shown on panels and cards.

### Studio points — `src/data/about.js`

`aboutPoints` holds four clearly marked placeholder points. Replace the titles/bodies with the real studio story when ready.

## Flip-card controls

Each card is a keyboard-focusable `role="group"` with a front preview and a back face.

| Input | Result |
| --- | --- |
| Hover on a fine pointer | Tilts the card with a pointer spotlight, then flips after ~0.4s of hover intent. Leaving the card flips it back. |
| Click / tap | Toggles the card. |
| Tab | Focusing a card flips it and reveals the back face; the next Tab reaches its link / Back button. |
| Enter / Space (card focused) | Toggles the card. |
| Escape / Back button | Returns to the preview and restores focus to the card. |

The back face is `inert` and `aria-hidden` while the card shows its front, so hidden links and buttons never enter the tab order or accessibility tree.

## Responsive, motion and performance notes

- **Breakpoints tested:** 320, 360, 390, 768, 1024, 1366, 1440 and 1920px wide, plus landscape phones (844×390, 667×375) and short desktop windows (1024×500). No horizontal overflow at any of them.
- **Mobile:** custom cursor is not mounted, magnetic pull and pointer tilt are disabled, particles drop from 40 to 14, and the showcase renders as a vertical stack. About still pins on tall phones and falls back to a static list when viewport height is ≤540px.
- **`prefers-reduced-motion: reduce`:** Lenis smooth scrolling, custom cursor, magnetic pull, ripples, pointer tilt, hero parallax, the tall sticky scroll tracks / GSAP scrubbing and all looping CSS animations are switched off. Flip cards still work, instantly. Reveals render their content directly, and the About section becomes a static list.
- **Stable pinned layout:** both pinned moments use CSS `position: sticky` inside a tall section while ScrollTrigger only scrubs the animation. There is no fixed-position pin spacer or layout jump while scrolling, which keeps Cumulative Layout Shift at zero during the scroll journey.
- **Idle animation only when visible:** the particle canvas stops when the hero leaves the viewport or the tab is hidden; the liquid blob and phone float pauses off-screen; aurora blobs pause when the tab is hidden; the showreel phone floats pause when their panel is off-screen. Idle flip cards and paused mockups drop their compositor `will-change` hints.
- **Cheap animated properties:** animations use `transform` and `opacity` (or `scaleX` for the progress bar). Aurora blobs are soft radial gradients rather than animated blur filters; backdrop blur is limited to the glass panels/cards and the navbar, with small chips on opaque panels using a flat fill instead.
- **Finite particle work:** particles are pre-rendered to small canvas sprites and blitted with `drawImage`, capped at 2× DPR.
- **Bundle split:** `vite.config.js` uses Vite 8 / Rolldown `codeSplitting` groups to keep React, Framer Motion and GSAP + Lenis in separate long-lived chunks. The production build has no chunk-size warnings.

## Project structure

```
index.html                 HTML shell (%SITE_BRAND% / %SITE_TAGLINE% tokens)
vite.config.js             React + Tailwind plugins, site metadata injection, chunk groups
public/favicon.svg         Gradient "S" mark
src/
  App.jsx                  Page composition
  config.js                Brand, contact details, nav
  index.css                Tailwind v4 theme, base styles, component + motion CSS
  main.jsx                 Font imports and React root
  data/
    apps.js                All app entries
    about.js               Placeholder studio points
  hooks/                   useMediaQuery, usePrefersReducedMotion, useDocumentVisible
  lib/utils.js             cx, hasText, hexToRgb, shared easing
  providers/
    SmoothScrollProvider.jsx   Lenis ↔ GSAP ticker/ScrollTrigger + scrollTo
  components/
    layout/                AuroraBackground, CustomCursor, ScrollProgress, Navbar, Footer, BrandMark
    hero/                  Hero, LiquidBlob, FloatingParticles
    showcase/              AppShowcase, ShowcasePanel, DeviceMockup
    grid/                  AppsGrid, AppFlipCard
    about/About.jsx
    contact/Contact.jsx
    ui/                    Button, MagneticButton, AppLinkButton, ScrollLink, Reveal, ScreenshotSurface
```

## Before launch checklist

- [ ] Replace the placeholder email and phone in `src/config.js`.
- [ ] Fill in `description`, `liveLink` and `screenshot` in `src/data/apps.js` (or leave any field empty to keep its graceful fallback).
- [ ] Replace the four placeholder points in `src/data/about.js`.
- [ ] If the brand name or tagline changes, edit `src/config.js` (and the public-facing package metadata) — rebuild to refresh the injected `<head>` tags.
