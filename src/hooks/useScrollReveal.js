import { useLayoutEffect } from 'react';
import { prefersReducedMotion } from '../utils/motion.js';

/**
 * Elementos que aparecen con una animación suave al entrar en pantalla.
 * Agrega o quita selectores para ajustar. El hero NO se anima a propósito: debe verse al instante.
 * Regla: no incluir elementos que estén dentro de otro elemento de esta lista (se animarían dos veces).
 */
const TARGETS = [
  // Nosotras
  '.about__media',
  '.about > div:last-child > *',
  // Galería
  '.gallery__viewport',
  '.gallery .carousel-controls',
  // Servicios (no se animan las tarjetas: ya tienen su propio efecto de inclinación)
  '#servicios .container.center > *',
  '.services-track',
  '#servicios .carousel-controls',
  // Cobertura
  'section.section:has(.chips) .container > *',
  // Testimonios
  '#testimonios .testi > div',
  // Preguntas frecuentes
  '#faq .faq > div:first-child > *',
  '.faq__item',
  // Cierre y footer
  '.final .container > *',
  '.footer__grid > *',
  '.footer__legal',
];

const STAGGER_MS = 90; // retraso entre elementos que aparecen a la vez
const MAX_STEPS = 5; // tope del escalonado

export function useScrollReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    // Se marcan antes del primer pintado para evitar un parpadeo
    const els = new Set();
    TARGETS.forEach((selector) => {
      try {
        document.querySelectorAll(selector).forEach((el) => els.add(el));
      } catch {
        /* navegador sin soporte para ese selector (:has): se omite */
      }
    });
    els.forEach((el) => el.setAttribute('data-reveal', ''));

    const io = new IntersectionObserver(
      (entries) => {
        // Los que entran juntos aparecen escalonados, de arriba hacia abajo
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            const el = e.target;
            io.unobserve(el);
            el.style.setProperty('--reveal-delay', `${Math.min(i, MAX_STEPS) * STAGGER_MS}ms`);
            el.setAttribute('data-reveal', 'in');
            el.addEventListener(
              'animationend',
              () => {
                // Al terminar vuelve a su estado natural (sin estilos de animación pendientes)
                el.removeAttribute('data-reveal');
                el.style.removeProperty('--reveal-delay');
              },
              { once: true },
            );
          });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.removeAttribute('data-reveal');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, []);
}
