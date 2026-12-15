import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight, MapPin, Navigation, Phone } from 'lucide-react';
import { revealLocation, trackPointer } from '../../animations/location';
import { contact, location, locationSection } from '../../config/site';
import { InstagramIcon } from '../icons/InstagramIcon';
import './LocationContact.css';

const { map, storefront } = locationSection;
const external = { target: '_blank', rel: 'noopener noreferrer' };

/*
 * Live layer drawn over the map illustration, in the image's own pixel space (970 × 600).
 * Coordinates match the pin and route painted into nexora-location-visual.webp.
 */
function MapOverlay() {
  return (
    <svg className="loc-map__overlay" viewBox="0 0 970 600" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="loc-glow">
          <stop offset="0" stopColor="#d24dff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8b2cf5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="loc-map__glow" cx="266" cy="209" r="95" fill="url(#loc-glow)" />
      <circle className="loc-map__ring" cx="266" cy="209" r="48" />
      <circle className="loc-map__ring loc-map__ring--late" cx="266" cy="209" r="48" />
      {/* pathLength lets the CSS dash values stay in 0–100 units */}
      <path className="loc-map__route-halo" d="M268 288 L349 421 L240 482" pathLength="100" />
      <path className="loc-map__route" d="M268 288 L349 421 L240 482" pathLength="100" />
    </svg>
  );
}

function ContactList() {
  return (
    <ul id="contact" className="loc-contact" aria-label="Contact details">
      <li className="loc-contact__item" data-reveal="loc-item">
        <span className="loc-contact__icon" aria-hidden="true"><MapPin size={22} strokeWidth={1.75} /></span>
        <span className="loc-contact__text">
          <span className="loc-contact__label">Address</span>
          <address className="loc-contact__value">{location.address}</address>
        </span>
      </li>
      <li className="loc-contact__item" data-reveal="loc-item">
        <a className="loc-contact__link" href={contact.phoneHref}>
          <span className="loc-contact__icon" aria-hidden="true"><Phone size={22} strokeWidth={1.75} /></span>
          <span className="loc-contact__text">
            <span className="loc-contact__label">Call Us</span>
            <span className="loc-contact__value">{contact.phoneDisplay}</span>
          </span>
        </a>
      </li>
      <li className="loc-contact__item" data-reveal="loc-item">
        <a className="loc-contact__link" href={contact.instagramUrl} {...external}>
          <span className="loc-contact__icon" aria-hidden="true"><InstagramIcon size={22} strokeWidth={1.75} /></span>
          <span className="loc-contact__text">
            <span className="loc-contact__label">Instagram</span>
            <span className="loc-contact__value">{contact.instagramHandle}</span>
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </li>
    </ul>
  );
}

export function LocationContact() {
  const root = useRef(null);
  const visual = useRef(null);
  const shop = useRef(null);

  useLayoutEffect(() => revealLocation(root.current), []);

  // Two independent pointer effects: the map drifts with the cursor, the storefront tilts toward it.
  useEffect(() => {
    const stopMap = trackPointer(visual.current, visual.current, 'drift');
    const stopShop = trackPointer(shop.current, shop.current, 'tilt');
    return () => {
      stopMap();
      stopShop();
    };
  }, []);

  return (
    <section id="location" className="loc" aria-labelledby="location-title" ref={root}>
      <div className="loc__inner container">
        <div className="loc__copy">
          <p className="section-eyebrow" data-reveal="loc-head">
            <MapPin size={18} aria-hidden="true" />
            {locationSection.eyebrow}
          </p>
          <h2 id="location-title" className="section-title loc__title" data-reveal="loc-head">
            <span className="section-title__chrome">{locationSection.heading[0]}</span>{' '}
            <span className="section-title__accent">{locationSection.heading[1]}</span>
          </h2>
          <p className="loc__lead" data-reveal="loc-head">{locationSection.description}</p>

          <ContactList />

          <div className="loc__actions" data-reveal="loc-item">
            <a className="btn btn--primary" href={location.mapsUrl} {...external}>
              <Navigation size={18} aria-hidden="true" />
              Get Directions
              <ArrowRight className="btn__arrow" size={20} aria-hidden="true" />
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <a className="btn btn--ghost" href={contact.phoneHref} aria-label={`Contact Us: call ${contact.phoneDisplay}`}>
              <Phone size={18} aria-hidden="true" />
              Contact Us
            </a>
          </div>
        </div>

        <div className="loc-visual" ref={visual}>
          <div className="loc-map" data-reveal="loc-map">
            <div className="loc-map__layer">
              <img
                className="loc-map__img"
                src={map.src}
                width={map.width}
                height={map.height}
                alt={map.alt}
                loading="lazy"
                decoding="async"
              />
              <MapOverlay />
            </div>
          </div>

          <figure className="loc-shop" data-reveal="loc-shop">
            <div className="loc-shop__card" ref={shop}>
              <img
                className="loc-shop__img"
                src={storefront.src}
                width={storefront.width}
                height={storefront.height}
                alt={storefront.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
