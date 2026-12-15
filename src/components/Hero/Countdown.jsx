import { PartyPopper } from 'lucide-react';
import { opening, openingDisplay, openingMessages } from '../../config/site';
import { pad2 } from '../../lib/countdown';
import './Countdown.css';

const UNITS = [
  { key: 'days', label: 'Days', max: null },
  { key: 'hours', label: 'Hours', max: 24 },
  { key: 'minutes', label: 'Minutes', max: 60 },
  { key: 'seconds', label: 'Seconds', max: 60 },
];

/** `timeLeft` comes from Hero's useCountdown, so the countdown and the headline always agree. */
export function Countdown({ timeLeft }) {
  const when = `${openingDisplay.date}, ${openingDisplay.time} ${opening.timeZoneLabel}`;

  if (timeLeft.done) {
    return (
      <section className="countdown countdown--open" aria-labelledby="countdown-title" data-reveal="countdown">
        <PartyPopper className="countdown__open-icon" size={36} aria-hidden="true" />
        <h2 id="countdown-title" className="countdown__open-title">The arena is live</h2>
        <p className="countdown__open-text">Grand opening: {when}.</p>
      </section>
    );
  }

  return (
    <section className="countdown" aria-labelledby="countdown-title" data-reveal="countdown">
      <h2 id="countdown-title" className="countdown__title">
        <span>{openingMessages[timeLeft.phase].countdownTitle}</span>
      </h2>
      <p className="sr-only">Opens {when}.</p>

      {/* role="timer" is not announced on every tick; users can still read the current value. */}
      <div className="countdown__grid" role="timer" aria-atomic="true">
        {UNITS.map(({ key, label, max }) => {
          const value = timeLeft[key];
          return (
            <div
              className="countdown__unit"
              key={key}
              data-reveal="unit"
              style={{ '--fill': max ? value / max : 1 }}
            >
              {/* keyed so each change re-mounts the digits and replays the tick animation */}
              <span className="countdown__value" key={value}>{pad2(value)}</span>
              <span className="countdown__label">{label}</span>
              <span className="countdown__bar" aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
