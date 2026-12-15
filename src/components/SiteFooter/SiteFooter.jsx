import { useLayoutEffect, useRef } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { revealFooter } from '../../animations/reveal';
import { contact, footerNavigation, location } from '../../config/site';
import { InstagramIcon } from '../icons/InstagramIcon';
import { Logo } from '../Logo/Logo';
import './SiteFooter.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function SiteFooter() {
  const root = useRef(null);
  useLayoutEffect(() => revealFooter(root.current), []);

  return (
    <footer className="site-footer" ref={root}>
      <div className="container">
        <div className="site-footer__top" data-reveal="footer-row">
          <a className="site-footer__brand" href="#home" aria-label="NEXORA: back to top">
            <Logo />
          </a>
          <nav className="site-footer__nav" aria-label="Footer">
            <ul>
              {footerNavigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="site-footer__contact" aria-label="Contact details" data-reveal="footer-row">
          <li>
            <a href={location.mapsUrl} {...external}>
              <MapPin size={22} strokeWidth={1.75} aria-hidden="true" />
              <address>{location.address}</address>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={contact.phoneHref}>
              <Phone size={22} strokeWidth={1.75} aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={contact.instagramUrl} {...external}>
              <InstagramIcon size={22} strokeWidth={1.75} />
              <span>{contact.instagramHandle}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
