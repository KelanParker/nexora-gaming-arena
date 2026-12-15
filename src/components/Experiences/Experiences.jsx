import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { revealExperiences } from '../../animations/reveal';
import { experiencesSection, features } from '../../config/site';
import './Experiences.css';

function ExperienceMedia({ feature }) {
  const { image, icon: Icon } = feature;
  if (image) {
    return (
      <img
        className="xp-card__visual"
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        style={{ '--pos': image.position }}
      />
    );
  }
  // No photo yet: lighting art in the same palette, keyed to the experience. Decorative only.
  return (
    <div className="xp-card__visual xp-card__art" aria-hidden="true">
      <Icon className="xp-card__art-icon" strokeWidth={1} />
    </div>
  );
}

function ExperienceCard({ feature }) {
  const { id, icon: Icon, cardTitle, description, spec } = feature;
  const titleId = `xp-${id}-title`;
  return (
    <li className="xp-grid__item" data-reveal="xp-card">
      <article className="xp-card" data-accent={id} aria-labelledby={titleId}>
        <div className="xp-card__media" data-reveal="xp-media">
          <ExperienceMedia feature={feature} />
        </div>
        <span className="xp-card__icon" aria-hidden="true">
          <Icon size={24} strokeWidth={1.75} />
        </span>
        <div className="xp-card__body">
          <h3 id={titleId} className="xp-card__title">
            <span className="xp-card__title-main">{cardTitle[0]}</span> <span>{cardTitle[1]}</span>
          </h3>
          {spec && <p className="xp-card__spec">{spec}</p>}
          <div className="xp-card__footer">
            <p className="xp-card__text">{description}</p>
            {/* Decorative cue; cards become links when detail pages exist. */}
            <span className="xp-card__arrow" aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </div>
        </div>
      </article>
    </li>
  );
}

export function Experiences() {
  const root = useRef(null);
  useLayoutEffect(() => revealExperiences(root.current), []);

  return (
    <section id="experiences" className="experiences" aria-labelledby="experiences-title" ref={root}>
      <div className="container">
        <header className="experiences__header">
          <p className="section-eyebrow" data-reveal="xp-head">{experiencesSection.eyebrow}</p>
          <h2 id="experiences-title" className="section-title" data-reveal="xp-head">
            <span className="section-title__chrome">{experiencesSection.heading[0]}</span>{' '}
            <span className="section-title__accent">{experiencesSection.heading[1]}</span>
          </h2>
          <p className="experiences__lead" data-reveal="xp-head">{experiencesSection.description}</p>
        </header>

        <ul className="xp-grid">
          {features.map((feature) => (
            <ExperienceCard key={feature.id} feature={feature} />
          ))}
        </ul>
      </div>
    </section>
  );
}
