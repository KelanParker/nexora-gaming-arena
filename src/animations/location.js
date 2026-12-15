import { gsap } from 'gsap';
import { playWhenVisible } from './reveal';

const calm = '(prefers-reduced-motion: no-preference)';

/* Entrance: copy, contact rows, then the map and, separately, the storefront card. */
export function revealLocation(scope) {
  // The map's looping marker/route animations only run while the section is on screen.
  const live = new IntersectionObserver(([entry]) => scope.classList.toggle('is-live', entry.isIntersecting), {
    rootMargin: '100px 0px',
  });
  live.observe(scope);

  const mm = gsap.matchMedia();
  mm.add(
    calm,
    () => {
      const q = gsap.utils.selector(scope);

      const copy = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from(q('[data-reveal="loc-head"]'), { opacity: 0, y: 24, stagger: 0.1, duration: 0.9 }, 0)
        .from(q('[data-reveal="loc-item"]'), { opacity: 0, y: 16, stagger: 0.08, duration: 0.7 }, 0.3);

      const visual = gsap
        .timeline({ paused: true, defaults: { ease: 'power2.out' } })
        .from(q('[data-reveal="loc-map"]'), { opacity: 0, y: 28, scale: 0.98, duration: 1.1 }, 0)
        .from(q('[data-reveal="loc-shop"]'), { opacity: 0, y: 36, scale: 0.94, duration: 1, ease: 'power3.out' }, 0.45);

      const stopCopy = playWhenVisible(q('.loc__copy')[0], copy);
      const stopVisual = playWhenVisible(q('.loc-visual')[0], visual);
      return () => {
        stopCopy();
        stopVisual();
      };
    },
    scope,
  );

  return () => {
    live.disconnect();
    mm.revert();
  };
}

/*
 * Writes the pointer position over `el` to --{name}-x/-y on `target` (each -0.5 … 0.5),
 * once per frame, and clears them on leave so CSS eases back to rest.
 * Only for a mouse or trackpad with motion allowed; touch and reduced motion get nothing.
 */
export function trackPointer(el, target, name) {
  const query = window.matchMedia(`(hover: hover) and (pointer: fine) and ${calm}`);
  let frame = 0;
  let last = null;

  const apply = () => {
    frame = 0;
    if (!last) return;
    const box = el.getBoundingClientRect();
    target.style.setProperty(`--${name}-x`, ((last.clientX - box.left) / box.width - 0.5).toFixed(3));
    target.style.setProperty(`--${name}-y`, ((last.clientY - box.top) / box.height - 0.5).toFixed(3));
  };
  const move = (event) => {
    if (!query.matches || event.pointerType === 'touch') return;
    last = event;
    if (!frame) frame = requestAnimationFrame(apply);
  };
  const leave = () => {
    last = null;
    cancelAnimationFrame(frame);
    frame = 0;
    target.style.removeProperty(`--${name}-x`);
    target.style.removeProperty(`--${name}-y`);
  };

  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    leave();
  };
}
