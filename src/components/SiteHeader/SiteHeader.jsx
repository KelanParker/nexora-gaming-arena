import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { brand, contact, navigation } from '../../config/site';
import { InstagramIcon } from '../icons/InstagramIcon';
import { Logo } from '../Logo/Logo';
import './SiteHeader.css';

const sections = navigation.filter((item) => item.ready);
const DESKTOP = '(min-width: 1024px)';

/* Which section the reader is in, and whether the page has scrolled at all. */
function useScrollState() {
  const [active, setActive] = useState(sections[0].id);
  const [scrolled, setScrolled] = useState(false);
  const clickedAt = useRef(0);
  const clickedId = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      // A nav click owns the indicator while its smooth scroll runs.
      if (Date.now() - clickedAt.current < 900) return;
      // Pick by position: the target nearest above the reading line wins.
      const line = window.innerHeight * 0.35;
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // Location and Contact share the last screen: a click on one keeps it lit while the page can't scroll further.
      if (atBottom && clickedId.current) {
        const box = document.getElementById(clickedId.current)?.getBoundingClientRect();
        if (box && box.top < window.innerHeight && box.bottom > 0) return setActive(clickedId.current);
      }
      if (!atBottom) clickedId.current = null;
      let current = sections[0].id;
      let best = -Infinity;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) {
          best = top;
          current = id;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const select = (id) => {
    clickedAt.current = Date.now();
    clickedId.current = id;
    setActive(id);
  };
  return { active, scrolled, select };
}

function NavList({ active, onSelect, className, reveal }) {
  return (
    <ul className={className}>
      {navigation.map((item) => (
        <li key={item.id} data-reveal={reveal}>
          {item.ready ? (
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </a>
          ) : (
            <span className="nav-soon">
              {item.label}
              <span className="nav-soon__badge" aria-hidden="true">Soon</span>
              <span className="sr-only">(coming soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const { active, scrolled, select } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // The menu is a modal <dialog>: the browser traps focus, closes on Escape and restores focus.
  const openMenu = () => {
    menuRef.current.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  // Growing past the mobile layout hides the menu button, so close the menu with it.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = (e) => e.matches && menuRef.current?.close();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const call = (
    <>
      <Phone size={18} aria-hidden="true" />
      <span>Get in Touch</span>
    </>
  );

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} data-reveal="header">
      <div className="site-header__inner container">
        <a href="#home" className="site-header__brand" aria-label={`${brand.name}, home`} onClick={() => select('home')}>
          <Logo />
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          <NavList active={active} onSelect={select} className="site-header__links" reveal="nav" />
        </nav>

        <div className="site-header__actions">
          <a className="btn btn--ghost site-header__cta" href={contact.phoneHref} aria-label={`Get in Touch: call ${contact.phoneDisplay}`}>
            {call}
          </a>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={openMenu}
          >
            <Menu size={22} aria-hidden="true" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      <dialog id="site-menu" ref={menuRef} className="menu" aria-label="Menu" onClose={() => setMenuOpen(false)}>
        <div className="menu__top container">
          <Logo />
          <button type="button" className="site-header__menu-btn" onClick={closeMenu}>
            <X size={22} aria-hidden="true" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav className="menu__body container" aria-label="Primary">
          <NavList
            active={active}
            className="menu__links"
            onSelect={(id) => {
              select(id);
              closeMenu(); // the link's own navigation then scrolls to the section
            }}
          />
        </nav>

        <div className="menu__footer container">
          <a className="btn btn--primary" href={contact.phoneHref} aria-label={`Get in Touch: call ${contact.phoneDisplay}`}>
            {call}
          </a>
          <a className="menu__social" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon size={18} />
            {contact.instagramHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </dialog>
    </header>
  );
}
