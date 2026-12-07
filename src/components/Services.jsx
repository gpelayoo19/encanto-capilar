import { content } from '../config/content.js';
import { Rich } from '../utils/rich.jsx';
import { useScrollCarousel } from '../hooks/useScrollCarousel.js';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';
import CarouselControls from './CarouselControls.jsx';

function ServiceCard({ s, bookLabel }) {
  return (
    <article className="card">
      <span className="card__icon"><Icon name={s.icon} size={24} /></span>
      <p className="card__tag">{s.tag}</p>
      <h3>{s.name}</h3>
      <p className="card__text">{s.text}</p>
      <ul className="card__meta">
        <li><Icon name="Check" size={15} /> {s.benefit}</li>
        <li className="muted"><Icon name="Clock" size={15} /> Duración orientativa: {s.duration}</li>
      </ul>
      <WhatsAppButton variant="ghost" message={`Hola, quiero reservar el servicio de ${s.name}.`}>
        {bookLabel} <Icon name="ArrowRight" size={16} />
      </WhatsAppButton>
    </article>
  );
}

export default function Services() {
  const s = content.services;
  const carousel = useScrollCarousel();

  const labels = {
    prev: 'Servicio anterior',
    next: 'Servicio siguiente',
    dots: 'Elegir servicio',
    dot: (k) => `Ver ${s.items[k].name}`,
  };

  return (
    <section id={s.id} className="section section--tint">
      <div className="container center">
        <Eyebrow center>{s.eyebrow}</Eyebrow>
        <h2 className="display"><Rich parts={s.title} /></h2>
        {s.text.map((t) => <p key={t} className="lead">{t}</p>)}
      </div>

      <div
        {...carousel.trackProps}
        className="services-track"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Servicios"
      >
        {s.items.map((it) => <ServiceCard key={it.name} s={it} bookLabel={s.bookLabel} />)}
      </div>

      <CarouselControls
        count={s.items.length}
        active={carousel.active}
        onSelect={carousel.goTo}
        onPrev={carousel.prev}
        onNext={carousel.next}
        labels={labels}
      />
    </section>
  );
}
