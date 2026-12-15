import { gsap } from 'gsap';

/*
 * Play `timeline` once, when `el` scrolls into view. IntersectionObserver keeps ScrollTrigger (~18 KB) out of the bundle.
 * Reveals animate opacity only (never visibility), so hidden-looking content stays focusable and in the
 * accessibility tree. If keyboard focus lands inside `el` before the reveal has finished, finish it at once.
 */
export function playWhenVisible(el, timeline, rootMargin = '0px 0px -15% 0px') {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      timeline.play();
      io.disconnect();
    },
    { rootMargin },
  );
  // Also covers a reveal that is still playing when focus arrives: the focused item is shown at full opacity.
  const onFocus = () => {
    timeline.progress(1);
    io.disconnect();
    el.removeEventListener('focusin', onFocus);
  };
  io.observe(el);
  el.addEventListener('focusin', onFocus);
  return () => {
    io.disconnect();
    el.removeEventListener('focusin', onFocus);
  };
}

/*
 * Experiences section: heading and cards reveal once as they scroll into view.
 * Skipped entirely for reduced motion. Cards animate their grid item and the media
 * wrapper, so CSS hover transforms on the card and image are never overridden.
 */
export function revealExperiences(scope) {
  const mm = gsap.matchMedia();

  mm.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const q = gsap.utils.selector(scope);

      const head = gsap
        .timeline({ paused: true })
        .from(q('[data-reveal="xp-head"]'), { opacity: 0, y: 24, stagger: 0.1, duration: 0.9, ease: 'power3.out' });

      const cards = gsap
        .timeline({ paused: true })
        .from(q('[data-reveal="xp-card"]'), { opacity: 0, y: 40, stagger: 0.1, duration: 0.9, ease: 'power3.out' }, 0)
        .from(q('[data-reveal="xp-media"]'), { scale: 1.12, stagger: 0.1, duration: 1.4, ease: 'power2.out' }, 0);

      const stopHead = playWhenVisible(q('.experiences__header')[0], head);
      const stopCards = playWhenVisible(q('.xp-grid')[0], cards, '0px 0px -10% 0px');
      return () => {
        stopHead();
        stopCards();
      };
    },
    scope,
  );

  return () => mm.revert();
}

/* The Arena: heading copy, staggered highlights, then a gentle image reveal. */
export function revealArena(scope) {
  const mm = gsap.matchMedia();

  mm.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const q = gsap.utils.selector(scope);

      const copy = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from(q('[data-reveal="arena-head"]'), { opacity: 0, y: 24, stagger: 0.1, duration: 0.9 }, 0)
        .from(q('[data-reveal="arena-highlight"]'), { opacity: 0, y: 16, stagger: 0.08, duration: 0.7 }, 0.3);

      const media = gsap
        .timeline({ paused: true, defaults: { ease: 'power2.out' } })
        .from(q('[data-reveal="arena-media"]'), { opacity: 0, scale: 0.97, duration: 1.2 }, 0)
        .from(q('[data-reveal="arena-tile"]'), { opacity: 0, y: 24, stagger: 0.1, duration: 0.9 }, 0.25);

      const stopCopy = playWhenVisible(q('.arena__copy')[0], copy);
      const stopMedia = playWhenVisible(q('.arena__media')[0], media);
      return () => {
        stopCopy();
        stopMedia();
      };
    },
    scope,
  );

  return () => mm.revert();
}

/* Final CTA: panel settles, then logo, heading, text and buttons; the horizon arc draws outward. */
export function revealCta(scope) {
  const mm = gsap.matchMedia();
  mm.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const q = gsap.utils.selector(scope);
      const tl = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .from(q('[data-reveal="cta-panel"]'), { opacity: 0, y: 30, duration: 1 }, 0)
        .from(q('[data-reveal="cta-item"]'), { opacity: 0, y: 20, stagger: 0.1, duration: 0.8 }, 0.2)
        .from(q('[data-reveal="cta-arc"]'), { opacity: 0, scaleX: 0.4, duration: 1.4, ease: 'power2.out' }, 0.3);
      return playWhenVisible(q('.cta__panel')[0], tl);
    },
    scope,
  );
  return () => mm.revert();
}

/* Footer: its two rows fade up. Zero root margin: it sits at the very bottom of the page. */
export function revealFooter(scope) {
  const mm = gsap.matchMedia();
  mm.add(
    '(prefers-reduced-motion: no-preference)',
    () => {
      const tl = gsap
        .timeline({ paused: true })
        .from(gsap.utils.selector(scope)('[data-reveal="footer-row"]'), { opacity: 0, y: 16, stagger: 0.12, duration: 0.8, ease: 'power2.out' });
      return playWhenVisible(scope, tl, '0px');
    },
    scope,
  );
  return () => mm.revert();
}
