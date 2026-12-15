import { useLayoutEffect, useRef } from 'react';
import { playIntro } from './animations/intro';
import { Arena } from './components/Arena/Arena';
import { Experiences } from './components/Experiences/Experiences';
import { FinalCta } from './components/FinalCta/FinalCta';
import { Hero } from './components/Hero/Hero';
import { LocationContact } from './components/LocationContact/LocationContact';
import { SiteFooter } from './components/SiteFooter/SiteFooter';
import { SiteHeader } from './components/SiteHeader/SiteHeader';

export default function App() {
  const root = useRef(null);

  // Layout effect so the intro's starting state is applied before the first paint.
  useLayoutEffect(() => playIntro(root.current), []);

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experiences />
        <Arena />
        <LocationContact />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
