import { gsap } from 'gsap';

/*
 * Page intro and ambient motion. Runs only when the user has not asked for reduced motion;
 * otherwise everything is simply visible. Returns a cleanup that reverts all inline styles.
 */
export function playIntro(scope) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      finePointer: '(pointer: fine) and (min-width: 1100px)',
    },
    (context) => {
      const { motion, finePointer } = context.conditions;
      if (!motion) return;

      const q = gsap.utils.selector(scope);
      const ring = q('[data-ring]');

      gsap
        .timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
        .from(q('[data-reveal="visual"]'), { opacity: 0, scale: 1.05, duration: 2.2, ease: 'power2.out' }, 0)
        .from(q('[data-reveal="header"]'), { opacity: 0, y: -16, duration: 0.8 }, 0.1)
        .from(q('[data-reveal="nav"]'), { opacity: 0, y: -8, stagger: 0.06, duration: 0.6 }, 0.35)
        .from(q('[data-reveal="line"]'), { opacity: 0, yPercent: 40, skewX: -6, stagger: 0.1, duration: 1.1, ease: 'expo.out' }, 0.25)
        .fromTo(ring, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0.65)
        .from(q('[data-reveal="month"]'), { opacity: 0, letterSpacing: '1.4em', duration: 1.4, ease: 'expo.out' }, 0.7)
        .from(q('[data-reveal="copy"]'), { opacity: 0, y: 18, stagger: 0.08 }, 0.55)
        .from(q('[data-reveal="countdown"]'), { opacity: 0, y: 28, scale: 0.97 }, 0.75)
        .from(q('[data-reveal="unit"]'), { opacity: 0, y: 14, stagger: 0.07, duration: 0.7 }, 0.9)
        .from(q('[data-reveal="feature"]'), { opacity: 0, y: 14, stagger: 0.08, duration: 0.7 }, 1.05)
        .from(q('[data-reveal="infobar"]'), { opacity: 0, y: 18, duration: 0.8 }, 1.2);

      if (!finePointer) return;

      // Gentle depth: the backdrop drifts a few pixels against the pointer.
      const layer = q('[data-parallax]')[0];
      if (!layer) return;
      const toX = gsap.quickTo(layer, 'x', { duration: 1.2, ease: 'power3.out' });
      const toY = gsap.quickTo(layer, 'y', { duration: 1.2, ease: 'power3.out' });
      const onMove = (e) => {
        toX((e.clientX / window.innerWidth - 0.5) * -12);
        toY((e.clientY / window.innerHeight - 0.5) * -8);
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      return () => window.removeEventListener('pointermove', onMove);
    },
    scope,
  );

  return () => mm.revert();
}
