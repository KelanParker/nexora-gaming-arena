# NEXORA Gaming Arena

The landing page for NEXORA, a gaming arena in Ragama, Sri Lanka. It counts down to the grand opening, switches itself to "Now Open" at the right minute, and shows what there is to play.

![Concept render of the arena](public/images/og-nexora-1200x630.jpg)

| | |
|---|---|
| Portfolio demo with booking | https://nexora-staging-demo.netlify.app |
| Case study | https://kelanparker.dev/work/nexora-gaming-arena/ |

This repo holds the landing page only. The booking system and admin panel live in a private repo.

## Features

- **A countdown that knows the time in Sri Lanka**, wherever the visitor is. The page changes from "Grand Opening" to "Now Open" live, without a reload.
- **Four experiences**: PS5 multiplayer, high-end PCs, a racing simulator and VR.
- **One file for the facts**: address, phone, opening time and page titles all come from `src/config/business.js`.
- **No server**: no database, logins or API keys.

## Built with

| | |
|---|---|
| Site | [React 19](https://react.dev), [Vite 8](https://vite.dev), plain CSS |
| Motion | [GSAP](https://gsap.com) |
| Hosting | [Netlify](https://netlify.com) |

## Run it locally

You need Node.js 20.19+ or 22.12+.

```
npm install
npm run dev      # http://localhost:5173
npm test         # countdown and opening tests
npm run build    # finished site in dist/
```

Set `SITE_URL` to the public address when you build for the web. It switches on the link preview, canonical address and sitemap.

## Good to know

- The title and description are fixed when the site is built, so rebuild after the opening date.
- The room and equipment pictures are concept renders, not photographs of the venue.

## Credits

Built by Kelan Parker for NEXORA Gaming Arena. The name, logo and images belong to NEXORA. To report a security problem, see [SECURITY.md](SECURITY.md).
