/*
 * Single source of truth for business details shown on the site.
 * Plain data only (no asset imports): vite.config.js reads this file at build time
 * to write the page title, description and social tags into index.html.
 */

export const brand = {
  name: 'NEXORA',
  tagline: 'Next Level Gaming', // from the existing promotional artwork
};

export const opening = {
  // Asia/Colombo is a fixed UTC+05:30 with no daylight saving, so this offset is exact.
  iso: '2026-12-19T10:00:00+05:30',
  timeZone: 'Asia/Colombo',
  timeZoneLabel: 'Sri Lanka time',
};

const address = '110C/1/1, Thewatta Rd, Ragama, Sri Lanka';

export const location = {
  area: 'Ragama',
  address,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
};

export const contact = {
  phoneDisplay: '+94 710910910',
  phoneHref: 'tel:+94710910910',
  instagramHandle: '@NEXORAGAMING.RAGAMA',
  instagramUrl: 'https://www.instagram.com/nexoragaming.ragama/',
};

/* Display strings derived from `opening`, so the date lives in one place. */
const openingDate = new Date(opening.iso);
const part = (options, type) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: opening.timeZone, ...options })
    .formatToParts(openingDate)
    .find((p) => p.type === type).value;

const day = Number(part({ day: 'numeric' }, 'day'));
const ordinal = day % 100 >= 11 && day % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][day % 10] ?? 'th';

export const openingDisplay = {
  timestamp: openingDate.getTime(),
  day,
  ordinal,
  month: part({ month: 'long' }, 'month'),
  date: new Intl.DateTimeFormat('en-GB', {
    timeZone: opening.timeZone, day: 'numeric', month: 'long', year: 'numeric',
  }).format(openingDate),
  time: new Intl.DateTimeFormat('en-US', {
    timeZone: opening.timeZone, hour: 'numeric', minute: '2-digit',
  }).format(openingDate).replace(/\s/g, ' '),
};

/*
 * What the page says before, on and after opening day. getOpeningPhase() in src/lib/countdown.js
 * picks the phase from Sri Lanka time; the hero, countdown and document title follow it.
 */
export const openingMessages = {
  upcoming: {
    lead: `The ultimate gaming arena arrives in ${location.area}.`,
    countdownTitle: 'Grand opening in',
  },
  'opening-day': {
    lead: `Opening today at ${openingDisplay.time} in ${location.area}.`,
    countdownTitle: 'Doors open in',
  },
  open: {
    lead: `The ultimate gaming arena is now open in ${location.area}.`,
    countdownTitle: 'Now open',
  },
};

const where = `${location.address.replace(/, Sri Lanka$/, '')}`;
export const pageMeta = {
  upcoming: {
    title: `${brand.name} Gaming Arena, ${location.area} | Grand Opening ${openingDisplay.date}`,
    description: `${brand.name}, a gaming arena in ${location.area}, Sri Lanka, opens on ${openingDisplay.date} at ${openingDisplay.time}. ${where}.`,
  },
  'opening-day': {
    title: `${brand.name} Gaming Arena, ${location.area} | Opening Today at ${openingDisplay.time}`,
    description: `${brand.name}, a gaming arena in ${location.area}, Sri Lanka, opens today, ${openingDisplay.date}, at ${openingDisplay.time}. ${where}.`,
  },
  open: {
    title: `${brand.name} Gaming Arena, ${location.area} | Now Open`,
    description: `${brand.name} gaming arena is now open in ${location.area}, Sri Lanka: PS5 multiplayer, high-end gaming PCs, a professional racing simulator and VR. ${where}.`,
  },
};

/*
 * Sharing and search. The production URL is NOT stored here: set SITE_URL when building
 * (see .env.example). Without it the build leaves out canonical, og:url, og:image and sitemap.xml
 * rather than publish a guessed address.
 */
export const seo = {
  siteName: `${brand.name} Gaming Arena`,
  locale: 'en_LK',
  ogImage: { path: '/images/og-nexora-1200x630.jpg', width: 1200, height: 630, alt: `${brand.name} Gaming Arena: a neon-lit room of gaming PCs` },
};
