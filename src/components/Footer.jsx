import { business } from '../config/business.js';
import { content } from '../config/content.js';
import Logo from './Logo.jsx';
import Icon, { SocialIcon, SOCIAL_LABELS } from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Footer() {
  const f = content.footer;
  const a = business.address;
  const place = [a.street, a.neighborhood, a.city].filter(Boolean).join(', ');
  const socials = Object.entries(business.social).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          {f.blurb.map((t) => <p key={t} className="muted">{t}</p>)}
        </div>
        <nav aria-label="Pie de página">
          <h3>{f.exploreTitle}</h3>
          {content.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <address>
          <h3>{f.visitTitle}</h3>
          <p><Icon name="MapPin" size={18} />{business.mapsUrl ? <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">{place}</a> : place}</p>
          <p><Icon name="Clock" size={18} />{business.hours.label}</p>
        </address>
        <div>
          <h3>{f.talkTitle}</h3>
          <div className="footer__social">
            <a
              href={`tel:${business.phone.replace(/\s/g, '')}`}
              aria-label={`Llamar al ${business.phone}`}
              title={business.phone}
            >
              <Icon name="Phone" size={20} />
            </a>
            {socials.map(([n, url]) => (
              <a key={n} href={url} target="_blank" rel="noopener noreferrer me" aria-label={`${SOCIAL_LABELS[n]} de ${business.name}`} title={SOCIAL_LABELS[n]}>
                <SocialIcon name={n} />
              </a>
            ))}
          </div>
          <WhatsAppButton variant="link">{f.cta}</WhatsAppButton>
        </div>
      </div>
      <div className="container footer__legal">
        <small>© {new Date().getFullYear()} {business.name}. Todos los derechos reservados.</small>
        <small>{f.madeWith}</small>
      </div>
    </footer>
  );
}
