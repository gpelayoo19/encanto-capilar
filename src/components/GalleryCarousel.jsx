import { useEffect, useRef, useState } from 'react';
import { content } from '../config/content.js';
import { useLoopCarousel } from '../hooks/useLoopCarousel.js';
import { useInView } from '../hooks/useInView.js';
import { usePageVisible } from '../hooks/usePageVisible.js';
import { prefersReducedMotion } from '../utils/motion.js';
import CarouselControls from './CarouselControls.jsx';

const AUTOPLAY_MS = 3000; // tiempo entre fotos
const OPACITY = [1, 0.5, 0.2]; // foto activa, vecinas, lejanas

const labels = {
  prev: 'Foto anterior',
  next: 'Foto siguiente',
  dots: 'Elegir foto',
  dot: (k) => `Ver foto ${k + 1}`,
  play: 'Reproducir carrusel',
  pause: 'Pausar carrusel',
};

export default function GalleryCarousel() {
  const { gallery, galleryLabel = 'Galería de resultados' } = content.about;
  const n = gallery.length;
  const slides = [...gallery, ...gallery, ...gallery]; // 3 copias para el bucle infinito

  const sectionRef = useRef(null);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const inView = useInView(sectionRef, 0.3);
  const pageVisible = usePageVisible();
  const c = useLoopCarousel(n);

  // Avanza solo mientras está reproduciendo, visible en pantalla y con la pestaña activa
  useEffect(() => {
    if (!playing || !inView || !pageVisible) return;
    const id = setInterval(c.autoAdvance, AUTOPLAY_MS);
    return () => clearInterval(id);
    // c.autoAdvance solo usa refs y setters de estado: es seguro no incluirla
  }, [playing, inView, pageVisible]);

  return (
    <section ref={sectionRef} className="gallery" aria-label={galleryLabel}>
      <div
        {...c.viewportProps}
        className="gallery__viewport"
        role="region"
        aria-roledescription="carrusel"
        aria-label={galleryLabel}
        tabIndex={0}
      >
        <div
          className={`gallery__track${c.instant ? ' is-instant' : ''}`}
          style={{ transform: `translate3d(${c.translateX}px,0,0)` }}
        >
          {slides.map((img, i) => {
            const dist = Math.abs(i - c.index);
            const isReal = i >= n && i < 2 * n; // solo el grupo del medio se expone a lectores de pantalla
            return (
              <div
                key={i}
                ref={c.setSlideRef(i)}
                className="gallery__slide"
                onClick={() => setPlaying(false)}
                style={{ opacity: OPACITY[Math.min(dist, 2)] }}
                aria-hidden={isReal ? undefined : true}
              >
                <div className="gallery__frame">
                  <div className="gallery__inner">
                    <img src={img.src} alt={isReal ? img.alt : ''} draggable="false" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CarouselControls
        className="container"
        count={n}
        active={c.logical}
        onSelect={c.goTo}
        onPrev={c.prev}
        onNext={c.next}
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        labels={labels}
      />
      <p className="sr-only" aria-live="polite">Foto {c.logical + 1} de {n}</p>
    </section>
  );
}
