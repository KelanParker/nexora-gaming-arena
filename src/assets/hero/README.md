# Hero background image

The hero background is set by `heroImage` in `src/config/site.js`.
Set it to `null` to fall back to the built-in SVG arena illustration (`src/components/Hero/HeroBackdrop.jsx`).

## Current image

The hero image (1672 × 941) is a **concept visual**, an illustrative render,
not a photograph of the actual venue.
It is served as WebP (`-960.webp`, `-1672.webp`, about 40 KB and 86 KB) with a JPEG fallback
(`nexora-hero-background.jpg`, about 136 KB) for browsers without WebP. All three were encoded from a
full-size PNG master kept outside this repository; re-create them whenever the image changes.

`og-nexora-1200x630.jpg` is the social-sharing image, a 1200 × 630 crop of the same master.

## Replacing it with a real photograph

- **Subject:** the arena interior, with no text or logos baked in.
- **Composition:** keep the left ~40% dark and quiet for the headline; the stations read best on the right.
  On desktop the countdown card covers the lower right.
- **Size:** at least 2400 × 1350 px (16:9), landscape. Larger than the current 1672 px keeps it sharp on high-density screens.
- **Formats:** WebP (or AVIF) at two widths plus a JPEG/PNG fallback; aim for under ~250 KB at the largest size.

Then update in this order:
1. Put the files in `public/images/`.
2. Update `src`, `width`, `height`, `sources` and `position` in `heroImage` (`position` holds the CSS object-position for desktop and mobile).
3. Update the matching `<link rel="preload">` in `index.html`.
