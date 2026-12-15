import { CalendarDays, MapPin, Phone } from 'lucide-react';
import { contact, location, opening, openingDisplay } from '../../config/site';
import { InstagramIcon } from '../icons/InstagramIcon';
import './InfoBar.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const newTab = <span className="sr-only"> (opens in a new tab)</span>;

export function InfoBar() {
  return (
    <ul className="infobar" aria-label="Opening details, location and contact" data-reveal="infobar">
      <li className="infobar__item">
        <div className="infobar__static">
          <CalendarDays className="infobar__icon" aria-hidden="true" />
          <span className="infobar__text">
            <span className="infobar__label">Grand Opening</span>
            <time className="infobar__value" dateTime={opening.iso}>
              {openingDisplay.date} · {openingDisplay.time}
            </time>
          </span>
        </div>
      </li>
      <li className="infobar__item">
        <a className="infobar__link" href={location.mapsUrl} {...external}>
          <MapPin className="infobar__icon" aria-hidden="true" />
          <span className="infobar__text">
            <span className="infobar__label">Location</span>
            <address className="infobar__value">{location.address}</address>
          </span>
          {newTab}
        </a>
      </li>
      <li className="infobar__item">
        <a className="infobar__link" href={contact.phoneHref}>
          <Phone className="infobar__icon" aria-hidden="true" />
          <span className="infobar__text">
            <span className="infobar__label">Contact</span>
            <span className="infobar__value">{contact.phoneDisplay}</span>
          </span>
        </a>
      </li>
      <li className="infobar__item">
        <a className="infobar__link" href={contact.instagramUrl} {...external}>
          <InstagramIcon className="infobar__icon" />
          <span className="infobar__text">
            <span className="infobar__label">Instagram</span>
            <span className="infobar__value infobar__value--handle">{contact.instagramHandle}</span>
          </span>
          {newTab}
        </a>
      </li>
    </ul>
  );
}
