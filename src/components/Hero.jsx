import { content } from '../config/content.js';
import { RichLines } from '../utils/rich.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon, { HeartIcon } from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Hero() {
  const h = content.hero;
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h1 className="display">
            <RichLines lines={h.title} />
          </h1>
          {h.text.map((t) => <p key={t} className="lead">{t}</p>)}
          <p className="hero__seo">{h.seoLine}</p>
          <div className="hero__actions">
            <WhatsAppButton>{h.primaryCta}</WhatsAppButton>
            <a className="btn btn--ghost" href={h.secondaryCta.href}>{h.secondaryCta.label} <Icon name="ArrowDown" size={18} /></a>
          </div>
          <p className="hero__proof">
            <span className="hero__hearts" aria-hidden="true">
              <HeartIcon /><HeartIcon /><HeartIcon />
            </span>
            {h.proof}
          </p>
        </div>
        <div className="hero__media">
          <img
            src={h.image.src}
            srcSet={h.image.srcSet}
            sizes={h.image.sizes}
            alt={h.image.alt}
            width="1122"
            height="1402"
            fetchpriority="high"
          />
          <div className="hero__badge script" aria-hidden="true">{h.badge.map((b) => <span key={b}>{b}</span>)}</div>
        </div>
      </div>
      <ul className="trust">
        {content.trust.map((t) => <li key={t.text}><Icon name={t.icon} /> {t.text}</li>)}
      </ul>
    </section>
  );
}
