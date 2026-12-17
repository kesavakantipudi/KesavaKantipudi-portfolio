import { socialLinks } from '../portfolio';
import Icon from './Icon';

export function SocialLinks() {
  return (
    <ul className="profile-links" aria-label="Social profiles">
      {socialLinks.map(({ label, icon, url }) => (
        <li key={label}>
          <a className="icon-button" href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon name={icon} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SectionHeading({ number, label, children }) {
  return (
    <header>
      <p className="tech-label section-label"><span aria-hidden="true">{number} / </span>{label}</p>
      <h2>{children}</h2>
    </header>
  );
}
