import { Fragment, useLayoutEffect, useRef } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { revealArena } from '../../animations/reveal';
import { arena, location } from '../../config/site';
import './Arena.css';

function ArenaFeatured({ image }) {
  return (
    <figure className="arena__featured" data-reveal="arena-media">
      <picture>
        {image.sources?.map((source) => (
          <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={source.sizes} />
        ))}
        <img
          className="arena__img"
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          style={{ '--pos': image.position }}
        />
      </picture>
    </figure>
  );
}

function ArenaTile({ item }) {
  return (
    <li className="arena__tile" data-reveal="arena-tile">
      <figure>
        <img
          className="arena__img"
          src={item.image.src}
          width={item.image.width}
          height={item.image.height}
          alt={item.image.alt}
          loading="lazy"
          decoding="async"
          style={{ '--pos': item.position }}
        />
        <figcaption className="arena__caption">{item.label}</figcaption>
      </figure>
    </li>
  );
}

export function Arena() {
  const root = useRef(null);
  useLayoutEffect(() => revealArena(root.current), []);

  return (
    <section id="arena" className="arena" aria-labelledby="arena-title" ref={root}>
      <div className="arena__inner container">
        <div className="arena__copy">
          <p className="section-eyebrow" data-reveal="arena-head">
            <Building2 size={18} aria-hidden="true" />
            {arena.eyebrow}
          </p>
          <h2 id="arena-title" className="section-title arena__title" data-reveal="arena-head">
            <span className="section-title__chrome">{arena.heading[0]}</span>{' '}
            <span className="section-title__accent">{arena.heading[1]}</span>
          </h2>
          <p className="arena__lead" data-reveal="arena-head">{arena.description}</p>

          <div className="arena__stats" data-reveal="arena-head">
            <p className="arena__total">
              <strong className="arena__total-value">{arena.totalSetups}</strong>
              <span>Gaming setups</span>
            </p>
            <ul className="arena__equipment" aria-label="Equipment at the arena">
              {arena.equipment.map(({ id, icon: Icon, value, label, detail }) => (
                <li key={id} className={`arena__item${value == null ? ' arena__item--wide' : ''}`} data-reveal="arena-highlight">
                  <span className="arena__item-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  {value != null && <strong className="arena__item-value">{value}</strong>}
                  <span className="arena__item-label">{label}</span>
                  {detail.length > 0 && (
                    <span className="arena__item-detail">
                      {detail.map((d, i) => (
                        <Fragment key={d}>
                          {i > 0 && ' + '}
                          <span className="nowrap">{d}</span>
                        </Fragment>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="arena__actions" data-reveal="arena-head">
            <a className="btn btn--primary" href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
              <ArrowRight className="btn__arrow" size={20} aria-hidden="true" />
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="arena__media">
          <ArenaFeatured image={arena.featured} />
          <ul className="arena__gallery" aria-label="Inside the arena">
            {arena.gallery.map((item) => (
              <ArenaTile key={item.id} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
