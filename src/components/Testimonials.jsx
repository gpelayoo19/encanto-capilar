import { useEffect, useRef, useState } from 'react';
import { content } from '../config/content.js';
import { RichLines } from '../utils/rich.jsx';
import { useInView } from '../hooks/useInView.js';
import { usePageVisible } from '../hooks/usePageVisible.js';
import { prefersReducedMotion } from '../utils/motion.js';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import CarouselControls from './CarouselControls.jsx';

const INTERVAL_MS = 3000; // tiempo que cada testimonio permanece visible

const labels = {
  prev: 'Testimonio anterior',
  next: 'Testimonio siguiente',
  dots: 'Elegir testimonio',
  dot: (k) => `Ver testimonio ${k + 1}`,
  play: 'Reproducir testimonios',
  pause: 'Pausar testimonios',
};

function TestimonialMedia({ item, onVideoState }) {
  if (item.video) {
    return (
      <video
        className="testi__media"
        src={item.video.src}
        poster={item.video.poster}
        aria-label={item.video.label}
        controls
        playsInline
        preload="metadata"
        onPlay={() => onVideoState(true)}
        onPause={() => onVideoState(false)}
        onEnded={() => onVideoState(false)}
      />
    );
  }
  return item.image && <img src={item.image.src} alt={item.image.alt} width="300" height="450" loading="lazy" />;
}

export default function Testimonials() {
  const t = content.testimonials;
  const n = t.items.length;
  const multi = n > 1;

  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hold, setHold] = useState(false); // pausa temporal con mouse o foco de teclado encima
  const [videoOn, setVideoOn] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref);
  const pageVisible = usePageVisible();

  // Se detiene si hay pausa, si no es visible, si la pestaña está oculta o si suena un video.
  // El temporizador se reinicia cada vez que cambia el testimonio (también con los controles).
  useEffect(() => {
    if (!multi || !playing || !inView || !pageVisible || hold || videoOn) return;
    const id = setTimeout(() => setI((p) => (p + 1) % n), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [i, playing, inView, pageVisible, hold, videoOn, multi, n]);

  // Al cambiar de testimonio, pausa cualquier video
  useEffect(() => {
    ref.current?.querySelectorAll('video').forEach((v) => v.pause());
    setVideoOn(false);
  }, [i]);

  const go = (k) => setI((k + n) % n);

  return (
    <section ref={ref} id={t.id} className="section">
      <div className="container testi">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="display"><RichLines lines={t.title} /></h2>
          {t.text.map((x) => <p key={x} className="lead">{x}</p>)}
          <p className="script">{t.script}</p>
        </div>

        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Testimonios de clientas"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="testi__stage" aria-live={playing ? 'off' : 'polite'}>
            {t.items.map((it, k) => (
              <figure
                key={k}
                className={`testi__card testi__slide${k === i ? ' is-active' : ''}${it.image || it.video ? '' : ' testi__card--noimg'}`}
                aria-hidden={k === i ? undefined : true}
              >
                <TestimonialMedia item={it} onVideoState={setVideoOn} />
                <blockquote>
                  <div className="stars" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }, (_, s) => <Icon key={s} name="Star" size={16} fill="currentColor" style={{ '--s': s }} />)}
                  </div>
                  <p>“{it.quote}”</p>
                  <figcaption><strong>{it.name}</strong><span>{it.service}</span></figcaption>
                </blockquote>
              </figure>
            ))}
          </div>

          {multi && (
            <CarouselControls
              className="carousel-controls--spaced"
              count={n}
              active={i}
              onSelect={go}
              onPrev={() => go(i - 1)}
              onNext={() => go(i + 1)}
              playing={playing}
              onTogglePlay={() => setPlaying((p) => !p)}
              labels={labels}
            />
          )}
        </div>
      </div>
    </section>
  );
}
