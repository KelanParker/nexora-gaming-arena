import { useEffect, useState } from 'react';
import { getOpeningPhase, getTimeLeft } from '../lib/countdown';

const read = (targetMs, timeZone) => {
  const now = Date.now();
  return { ...getTimeLeft(targetMs, now), phase: getOpeningPhase(targetMs, now, timeZone) };
};

/**
 * Live time left until `targetMs`, plus the opening phase in `timeZone`.
 * Re-reads the clock every tick, so it never drifts and a sleeping tab catches up on wake.
 */
export function useCountdown(targetMs, timeZone) {
  const [state, setState] = useState(() => read(targetMs, timeZone));

  useEffect(() => {
    let timer;
    const tick = () => {
      const next = read(targetMs, timeZone);
      setState(next);
      // Wake just after the next whole-second boundary (the target is on a whole second).
      if (!next.done) timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 15);
    };
    tick();
    return () => clearTimeout(timer);
  }, [targetMs, timeZone]);

  return state;
}
