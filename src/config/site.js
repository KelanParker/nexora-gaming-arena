import { Gamepad2, MonitorPc, RectangleGoggles, SteeringWheel } from 'lucide-react';
// Experience photos: 720px WebP versions of the PNG masters beside them (concept renders, not venue photos).
import pcImage from '../assets/experiences/high-end-pc-gaming.webp';
import ps5Image from '../assets/experiences/ps5-multiplayer.webp';
import racingImage from '../assets/experiences/professional-racing.webp';
import vrImage from '../assets/experiences/vr-gaming.webp';
// Location visuals: supplied by NEXORA as WebP, used unchanged (illustrations, not a live map).
import mapImage from '../assets/location/nexora-location-visual.webp';
import storefrontImage from '../assets/location/nexora-storefront-square.webp';
import { brand, location, openingDisplay } from './business.js';

// Business facts live in business.js (no asset imports, so the build config can read them too).
export { brand, contact, location, opening, openingDisplay, openingMessages, pageMeta, seo } from './business.js';


/*
 * Gaming experiences, shared by the hero feature strip and the Experiences section.
 * - `title` + `detail`: the two lines in the hero strip.
 * - `cardTitle`: the two heading lines on the Experiences card.
 * - `spec`: a hardware detail shown as a chip on the card.
 * - `image`: card photo, or null for the built-in lighting art. Shape:
 *     { src, width, height, alt, position }  (position = CSS object-position for the portrait card crop)
 *   See src/assets/experiences/README.md for the image spec.
 * - `setups` / `equipment`: venue equipment, confirmed by NEXORA (shown in The Arena section).
 * - `verified: false` marks a detail that still needs confirming; the dev server lists those in the console.
 */
const vrEquipment = ['Meta Quest', 'PlayStation VR']; // confirmed by NEXORA
const keepTogether = (text) => text.replace(/ /g, '\u00a0'); // non-breaking spaces: a headset name never splits across lines

export const features = [
  {
    id: 'ps5',
    icon: Gamepad2,
    title: 'PS5',
    detail: 'Multiplayer',
    cardTitle: ['PS5', 'Multiplayer'],
    setups: 5, // confirmed by NEXORA
    description: 'Play the biggest titles with friends on our next-gen PS5 setups.',
    image: {
      src: ps5Image,
      width: 720,
      height: 576,
      alt: 'Two players in headsets holding PS5 controllers in front of two wall-mounted screens, with PS5 consoles between them, under purple neon light',
      position: '52% 50%',
    },
  },
  {
    id: 'pc',
    icon: MonitorPc,
    // No GPU model shown: the only source was an old poster, never confirmed. Add `spec` once NEXORA confirms one.
    title: 'High-End PC',
    detail: 'Gaming',
    cardTitle: ['High-End PC', 'Gaming'],
    setups: 3, // confirmed by NEXORA
    description: 'High-performance PCs built for competitive and AAA gaming.',
    image: {
      src: pcImage,
      width: 720,
      height: 576,
      alt: 'A row of gaming PCs with glass-sided cases, glowing fans, monitors and gaming chairs under purple and cyan neon light',
      position: '62% 50%',
    },
  },
  {
    id: 'racing',
    icon: SteeringWheel,
    title: 'Professional Racing',
    detail: 'Simulator', // one simulator (confirmed)
    cardTitle: ['Professional', 'Racing Simulator'],
    setups: 1, // confirmed by NEXORA
    description: 'Feel the track from the seat of our professional racing simulator.',
    image: {
      src: racingImage,
      width: 720,
      height: 576,
      alt: 'A racing simulator rig with a bucket seat, steering wheel and pedals facing three screens showing a race track',
      position: '50% 55%',
    },
  },
  {
    id: 'vr',
    icon: RectangleGoggles,
    title: 'VR',
    detail: 'Gaming',
    cardTitle: ['VR', 'Gaming'],
    equipment: vrEquipment,
    description: `Step into new worlds with ${vrEquipment.map(keepTogether).join(' and ')}.`,
    image: {
      src: vrImage,
      width: 720,
      height: 480,
      alt: 'A seated player wearing a VR headset and holding motion controllers in a purple-lit gaming room',
      position: '42% 40%',
    },
  },
];

export const experiencesSection = {
  eyebrow: 'Our Experiences',
  heading: ['Next Level Gaming', 'Experiences'],
  description:
    'A complete gaming setup for every kind of player. Choose your experience and step into the action at NEXORA.',
};

/*
 * Primary navigation, in page order. `id` is the id of the element the link scrolls to.
 * Items with `ready: false` show as "Soon" and are not links, so nothing points at a missing section.
 */
export const navigation = [
  { id: 'home', label: 'Home', ready: true }, // the hero
  { id: 'experiences', label: 'Experiences', ready: true }, // Experiences section
  { id: 'arena', label: 'The Arena', ready: true }, // The Arena section
  { id: 'location', label: 'Location', ready: true }, // Location & Contact section
  { id: 'contact', label: 'Contact', ready: true }, // contact details inside that section
];

/*
 * Hero background image. Set to `null` to fall back to the built-in SVG arena illustration.
 * Files live in public/images/ (see src/assets/hero/README.md for the spec).
 * `position` is the CSS object-position per layout, chosen to keep the gaming stations in view.
 * If you change the WebP paths, update the matching preload in index.html.
 *
 * CONCEPT VISUAL: an illustrative render, not a photograph of the actual venue.
 */
export const heroImage = {
  src: '/images/nexora-hero-background.jpg', // fallback for browsers without WebP (encoded from the full-size PNG master)
  width: 1672,
  height: 941,
  sources: [
    {
      type: 'image/webp',
      srcSet: '/images/nexora-hero-background-960.webp 960w, /images/nexora-hero-background-1672.webp 1672w',
      sizes: '100vw',
    },
  ],
  position: { desktop: '62% 45%', mobile: '72% 50%' },
};


/*
 * The Arena section. Images reuse existing assets (no arena-specific photos exist yet).
 * Equipment figures come from `features` above; only the venue total lives here.
 */
const featureImage = (id) => features.find((f) => f.id === id).image;

export const arena = {
  eyebrow: 'The Arena',
  heading: ['Inside the', 'NEXORA Arena'],
  description: `PS5 multiplayer, high-performance PCs, a professional racing simulator and VR, all under one roof in ${location.area}. Grand opening ${openingDisplay.date}.`,
  totalSetups: '10+', // confirmed by NEXORA: "10+ gaming setups"
  // Order matches the confirmed spec sheet: PCs, PS5, racing, VR.
  equipment: ['pc', 'ps5', 'racing', 'vr'].map((id) => {
    const f = features.find((feature) => feature.id === id);
    return {
      id,
      icon: f.icon,
      value: f.setups ?? null,
      label: { pc: 'High-End Gaming PCs', ps5: 'PlayStation 5 Setups', racing: 'Racing Simulator', vr: 'VR Gaming' }[id],
      detail: f.equipment ?? [],
    };
  }),
  featured: {
    ...heroImage,
    // Featured column is ~55% of the viewport on desktop, full width below.
    sources: heroImage.sources.map((source) => ({ ...source, sizes: '(min-width: 1100px) 55vw, 100vw' })),
    alt: 'Wide view of a gaming arena: rows of PCs, monitors and gaming chairs under purple and cyan neon ceiling lights',
    position: '70% 50%',
  },
  gallery: [
    // shortcut: no lounge photo exists yet, so this tile shows the PS5 render. Swap in a lounge photo when one is supplied.
    { id: 'ps5', label: 'PS5 Multiplayer', image: featureImage('ps5'), position: '50% 55%' },
    { id: 'racing', label: 'Racing Simulator', image: featureImage('racing'), position: '55% 50%' },
    { id: 'vr', label: 'VR Gaming', image: featureImage('vr'), position: '45% 35%' },
  ],
};

/* Location & Contact section. Facts come from `location` and `contact` above. */
export const locationSection = {
  eyebrow: 'Location & Contact',
  heading: ['Find us at', location.area],
  description: `Visit NEXORA Gaming Arena and experience next level gaming, right here in ${location.area}.`,
  // The map is an illustration with the pin, route and a storefront card painted in.
  // Its crop and the live marker/storefront overlays are aligned to this exact file:
  // if you replace it, re-measure the coordinates in LocationContact.jsx/.css.
  map: {
    src: mapImage,
    width: 970,
    height: 600,
    alt: `Illustrated map with the NEXORA Gaming Arena marker and a highlighted route to Thewatta Rd, ${location.area}`,
  },
  storefront: {
    src: storefrontImage,
    width: 350,
    height: 350,
    alt: 'The NEXORA storefront at night: a purple neon "NEXORA Next Level Gaming" sign above glass doors, with a gaming room glowing inside',
  },
};

/* Closing call to action above the footer. Its buttons reuse location.mapsUrl and contact.phoneHref. */
export const finalCta = {
  heading: ['Ready to', 'Level Up?'],
  description: `Your next gaming session starts at ${brand.name}.`,
};

// Footer links: the page sections. Contact details sit in their own footer row, so "Contact" is left out here.
export const footerNavigation = navigation.filter((item) => item.ready && item.id !== 'contact');

if (import.meta.env?.DEV) {
  const unverified = features.filter((f) => f.verified === false);
  if (unverified.length) {
    console.warn('[NEXORA] Unverified details shown on the site:', unverified.map((f) => `${f.title}: ${f.spec ?? f.detail}`));
  }
}
