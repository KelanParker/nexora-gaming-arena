import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { revealCta } from '../../animations/reveal';
import { contact, finalCta, location } from '../../config/site';
import { LogoMark } from '../Logo/Logo';
import './FinalCta.css';

/* Neon circuit traces either side of the panel (decorative, fixed size so the angles never stretch) */
function Trace({ side }) {
  return (
    <svg className={`cta__trace cta__trace--${side}`} viewBox="0 0 320 140" aria-hidden="true" focusable="false">
      <path d="M0 40 H130 L210 120 H320" />
    </svg>
  );
}

export function FinalCta() {
  const root = useRef(null);
  useLayoutEffect(() => revealCta(root.current), []);

  return (
    <section className="cta" aria-labelledby="cta-title" ref={root}>
      <Trace side="left" />
      <Trace side="right" />

      <div className="container">
        <div className="cta__panel" data-reveal="cta-panel">
          <span className="cta__badge" data-reveal="cta-item">
            <LogoMark className="cta__mark" />
          </span>
          <h2 id="cta-title" className="section-title cta__title" data-reveal="cta-item">
            <span className="section-title__chrome">{finalCta.heading[0]}</span>{' '}
            <span className="section-title__accent">{finalCta.heading[1]}</span>
          </h2>
          <p className="cta__lead" data-reveal="cta-item">{finalCta.description}</p>
          <div className="cta__actions" data-reveal="cta-item">
            <a className="btn btn--primary" href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true" />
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
      </div>

      <div className="cta__arc" aria-hidden="true" data-reveal="cta-arc" />
    </section>
  );
}
