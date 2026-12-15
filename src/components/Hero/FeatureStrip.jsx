import { features } from '../../config/site';
import './FeatureStrip.css';

export function FeatureStrip() {
  return (
    <ul className="features" aria-label="Gaming experiences">
      {features.map(({ id, icon: Icon, title, detail }) => (
        <li className="features__item" key={id} data-reveal="feature">
          <Icon className="features__icon" size={40} strokeWidth={1.6} aria-hidden="true" />
          <span className="features__text">
            <span className="features__title">{title}</span>
            <span className="features__detail">{detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
