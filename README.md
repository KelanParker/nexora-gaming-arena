# NEXORA Gaming Arena website

The landing page for NEXORA Gaming Arena, 110C/1/1, Thewatta Rd, Ragama, Sri Lanka.
Grand opening: 19 December 2026, 10:00 AM Sri Lanka time.

Built with [Vite](https://vite.dev) and React 19, plain CSS and [GSAP](https://gsap.com) for the reveal animations.
It is a static site: no server, database or API keys.

## Requirements

- Node.js 20.19+ or 22.12+ (what Vite 8 supports) and npm.

## Commands

```bash
npm install          # install dependencies
npm run dev          # local development server (http://localhost:5173)
npm run lint         # oxlint
npm test             # countdown and opening-phase tests (node --test)
npm run build        # production build into dist/
npm run preview      # serve dist/ locally to check the build
```

## Configuration

- **Business details** (opening date and time, address, phone, Instagram, page title and description for each opening phase):
  `src/config/business.js`. Change facts there only; components and the build read them from that file.
- **Section content and images:** `src/config/site.js`.
- **Production address:** set `SITE_URL` when building (see `.env.example`). It enables the canonical URL,
  `og:url`, `og:image`, `twitter:image` and `sitemap.xml`. Without it the build leaves those out rather than publish a guessed URL.

## Grand opening behaviour

The page follows Sri Lanka time (Asia/Colombo), whatever the visitor's own time zone is:

| When (Sri Lanka time) | Hero | Countdown | Tab title |
|---|---|---|---|
| Before 19 December 2026 | "Grand Opening on 19th December" | "Grand opening in" | Grand Opening 19 December 2026 |
| 19 December, 00:00 to 09:59 | Same headline, "Opening today at 10:00 AM" | "Doors open in" | Opening Today at 10:00 AM |
| From 10:00 AM on 19 December | "Now Open in Ragama" | Replaced by "The arena is live" | Now Open |

The page switches live, without a reload. The title and description in the built `index.html` reflect the
phase at build time, so **rebuild and redeploy after the opening** so that search engines and link previews
that do not run JavaScript show "Now Open".

## Images

The hero, experience and arena images are concept renders, not photographs of the venue.
See `src/assets/hero/README.md` and `src/assets/experiences/README.md` for sizes and how to replace them.

## Deployment

Deploy the contents of `dist/` to any static host. Set `SITE_URL` in the host's build settings.
