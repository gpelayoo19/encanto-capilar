import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion.js';

const TILT_DEG = 32; // inclinación máxima de las tarjetas laterales
const SCALE_LOSS = 0.08; // cuánto se reducen las laterales
const FADE = 0.4; // cuánto se aclaran las laterales
const DRAG_START_PX = 6; // movimiento mínimo para considerar que es un arrastre

/**
 * Carrusel horizontal con scroll nativo + snap. Inclina/atenúa las tarjetas según su
 * distancia al centro y permite arrastrar con mouse (el dedo ya usa el scroll nativo).
 * Devuelve `trackProps` para esparcir en el contenedor de las tarjetas.
 */
export function useScrollCarousel() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const drag = useRef(null);
  const justDragged = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    const reduce = prefersReducedMotion();
    let raf = 0;

    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      [...el.children].forEach((c, k) => {
        const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth; // 0 = centrada
        const a = Math.min(1, Math.abs(d));
        c.style.setProperty('--ry', `${reduce ? 0 : (-d * TILT_DEG).toFixed(2)}deg`);
        c.style.setProperty('--sc', (1 - a * SCALE_LOSS).toFixed(3));
        c.style.setProperty('--op', (1 - a * FADE).toFixed(2));
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = k; }
      });
      setActive(best);
      activeRef.current = best;
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(update); };

    el.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
    return () => {
      el.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (k) => {
    const kids = trackRef.current.children;
    const i = Math.max(0, Math.min(kids.length - 1, k));
    kids[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const el = trackRef.current;
    if (!d.moved && Math.abs(dx) > DRAG_START_PX) {
      d.moved = true;
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    trackRef.current.classList.remove('is-dragging');
    justDragged.current = true; // evita que el clic al soltar abra WhatsApp por accidente
    setTimeout(() => { justDragged.current = false; }, 0);
    goTo(activeRef.current);
  };

  return {
    active,
    goTo,
    prev: () => goTo(activeRef.current - 1),
    next: () => goTo(activeRef.current + 1),
    trackProps: {
      ref: trackRef,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onDragStart: (e) => e.preventDefault(),
      onClickCapture: (e) => { if (justDragged.current) { e.preventDefault(); e.stopPropagation(); } },
    },
  };
}
