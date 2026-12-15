const DAY = 86400;
const HOUR = 3600;

/**
 * Time left until `targetMs`, split into units.
 * Rounds up to the whole second so the display reaches 00 exactly at the target.
 */
export function getTimeLeft(targetMs, nowMs) {
  const totalSeconds = Math.max(0, Math.ceil((targetMs - nowMs) / 1000));
  return {
    done: totalSeconds === 0,
    days: Math.floor(totalSeconds / DAY),
    hours: Math.floor((totalSeconds % DAY) / HOUR),
    minutes: Math.floor((totalSeconds % HOUR) / 60),
    seconds: totalSeconds % 60,
  };
}

export const pad2 = (n) => String(n).padStart(2, '0');

/** Calendar date ("YYYY-MM-DD") of `ms` in `timeZone`, whatever the visitor's own zone is. */
export function dateInZone(ms, timeZone) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
}

/**
 * Where we are relative to the opening:
 * 'upcoming' before opening day, 'opening-day' from local midnight until the opening time, then 'open'.
 * Uses the same boundary as getTimeLeft: open exactly when the countdown reaches zero.
 */
export function getOpeningPhase(openingMs, nowMs, timeZone) {
  if (nowMs >= openingMs) return 'open';
  return dateInZone(nowMs, timeZone) === dateInZone(openingMs, timeZone) ? 'opening-day' : 'upcoming';
}
