# Experience card images

Each card in the Experiences section reads its `image` from `features` in `src/config/site.js`.
If `image` is `null`, the card shows built-in lighting art with the experience's icon instead.

## Files here

| Card | Used by the site |
|---|---|
| PS5 Multiplayer | `ps5-multiplayer.webp` (720 × 576) |
| High-End PC Gaming | `high-end-pc-gaming.webp` (720 × 576) |
| Professional Racing Simulator | `professional-racing.webp` (720 × 576) |
| VR Gaming | `vr-gaming.webp` (720 × 480) |

The full-size masters are kept outside this repository. These are concept renders, not photographs of the venue.

## Replacing an image

1. Export a WebP about 720 px wide (around 30–50 KB).
2. Import it at the top of `src/config/site.js` and set that card's `image`:

```js
image: {
  src: ps5Image,       // the imported WebP
  width: 720,
  height: 576,
  alt: 'Describe what the photo actually shows',
  position: '52% 50%', // CSS object-position: keeps the subject in the portrait crop
},
```

## Crop notes

Cards are portrait (3:4) on desktop, 4:5 on tablet and square on narrow phones, and the bottom ~45%
sits under the text gradient. Keep the subject in the upper-middle of the frame, and tune `position` if it drifts.
Only show equipment NEXORA actually has.
