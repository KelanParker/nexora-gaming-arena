import { useEffect, useId } from 'react';
import { ArrowRight, CalendarDays, Clock, Gamepad2 } from 'lucide-react';
import { contact, heroImage, location, opening, openingDisplay, openingMessages, pageMeta } from '../../config/site';
import { useCountdown } from '../../hooks/useCountdown';
import { InstagramIcon } from '../icons/InstagramIcon';
import { Countdown } from './Countdown';
import { FeatureStrip } from './FeatureStrip';
import { HeroBackdrop } from './HeroBackdrop';
import { InfoBar } from './InfoBar';
import './Hero.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function Hero() {
  const ringId = useId();
  const { day, ordinal, month, date, time } = openingDisplay;
  const timeLeft = useCountdown(openingDisplay.timestamp, opening.timeZone);
  const { phase } = timeLeft;
  const isOpen = phase === 'open';

  // index.html carries the phase at build time; keep the tab title and description current after that.
  useEffect(() => {
    document.title = pageMeta[phase].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta[phase].description);
  }, [phase]);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <HeroBackdrop image={heroImage} />

      <div className="hero__inner container">
        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__eyebrow" data-reveal="copy">
              <Gamepad2 size={20} aria-hidden="true" />
              <span>Gaming Arena</span>
              <span className="hero__dot" aria-hidden="true" />
              <span>{location.area}</span>
            </p>

            {isOpen ? (
              <h1 id="hero-title" className="hero__title">
                <span className="hero__line hero__chrome" data-reveal="line">Now</span>{' '}
                <span className="hero__line hero__chrome" data-reveal="line">Open</span>{' '}
                <span className="hero__line hero__month" data-reveal="month">in {location.area}</span>
              </h1>
            ) : (
            <h1 id="hero-title" className="hero__title">
              <span className="hero__line hero__chrome" data-reveal="line">Grand</span>{' '}
              <span className="hero__line hero__chrome" data-reveal="line">Opening</span>{' '}
              <span className="hero__line hero__line--date" data-reveal="line">
                <span className="hero__chrome hero__on">On</span>{' '}
                <span className="hero__day">
                  <span className="hero__day-text">
                    {day}
                    <span className="hero__ordinal">{ordinal}</span>
                  </span>
                  <svg className="hero__ring" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="0">
                        <stop stopColor="#d24dff" stopOpacity="0" />
                        <stop offset="0.35" stopColor="#c58cff" />
                        <stop offset="0.75" stopColor="#f1e4ff" />
                        <stop offset="1" stopColor="#8b2cf5" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="200" cy="60" rx="194" ry="44" pathLength="1" stroke={`url(#${ringId})`} data-ring />
                  </svg>
                </span>
              </span>{' '}
              <span className="hero__line hero__month" data-reveal="month">{month}</span>
            </h1>
            )}

            {!isOpen && <p className="hero__when" data-reveal="copy">
              <span className="hero__when-part">
                <CalendarDays size={22} aria-hidden="true" />
                <time dateTime={opening.iso}>{date}</time>
              </span>
              <span className="hero__when-divider" aria-hidden="true" />
              <span className="hero__when-part">
                <Clock size={22} aria-hidden="true" />
                <span>
                  {time} <span className="hero__tz">· {opening.timeZoneLabel}</span>
                </span>
              </span>
            </p>}

            <p className="hero__lead" data-reveal="copy">
              {openingMessages[phase].lead}
            </p>

            <div className="hero__actions" data-reveal="copy">
              <a className="btn btn--primary" href={location.mapsUrl} {...external}>
                Get Directions
                <ArrowRight className="btn__arrow" size={20} aria-hidden="true" />
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
              <a className="btn btn--ghost" href={contact.instagramUrl} {...external}>
                <InstagramIcon size={20} />
                Follow on Instagram
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="hero__aside">
            <Countdown timeLeft={timeLeft} />
          </div>
        </div>

        <FeatureStrip />
        <InfoBar />
      </div>
    </section>
  );
}
