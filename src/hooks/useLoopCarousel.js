import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion.js';

const DURATION = 500; // ms. Debe coincidir con la transición de .gallery__track (gallery.css)
const DRAG_START_PX = 8;

/**
 * Motor del carrusel infinito: 3 copias de la lista (la del medio es la "real").
 * Cuando un paso termina fuera del grupo del medio, salta sin animación al equivalente
 * del medio; al ser copias idénticas, no se nota. Los pasos pedidos durante el movimiento
 * se encolan (solo se aplica el último).
 */
export function useLoopCarousel(n) {
  const [index, setIndex] = useState(n); // primera foto del grupo del medio
  const [offset, setOffset] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [animate, setAnimate] = useState(true);

  const viewportRef = useRef(null);
  const slideRefs = useRef([]);
  const idx = useRef(n); // índice "real": los timeouts leen esto, no el estado
  const busy = useRef(false);
  const queued = useRef(null);
  const timer = useRef(0);
  const drag = useRef(null);

  // Centra la tarjeta elegida: mitad del visor - posición de la tarjeta - mitad de su ancho
  const measure = () => {
    const vp = viewportRef.current;
    const el = slideRefs.current[idx.current];
    if (vp && el) setOffset(vp.clientWidth / 2 - el.offsetLeft - el.offsetWidth / 2);
  };
  useLayoutEffect(measure, [index]);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    ro.observe(viewportRef.current);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      clearTimeout(timer.current);
      queued.current = null;
    };
  }, []);

  const finish = () => {
    busy.current = false;
    const q = queued.current;
    queued.current = null;
    if (q) move(q);
  };

  const settle = () => {
    let i = idx.current;
    if (i < n || i >= 2 * n) {
      i = (i % n) + n;
      idx.current = i;
      setAnimate(false);
      setIndex(i);
      requestAnimationFrame(() => requestAnimationFrame(() => { setAnimate(true); finish(); }));
    } else {
      finish();
    }
  };

  // getDelta se evalúa al ejecutar, así los clics rápidos no usan datos viejos
  const move = (getDelta) => {
    if (busy.current) { queued.current = getDelta; return; }
    const d = getDelta();
    if (!d) return;
    busy.current = true;
    idx.current += d;
    setIndex(idx.current);
    timer.current = setTimeout(settle, prefersReducedMotion() ? 0 : DURATION);
  };

  // ---- Teclado ----
  const onKeyDown = (e) => {
    const keys = {
      ArrowRight: () => 1,
      ArrowLeft: () => -1,
      Home: () => -(idx.current % n),
      End: () => n - 1 - (idx.current % n),
    };
    const fn = keys[e.key];
    if (fn) { e.preventDefault(); move(fn); }
  };

  // ---- Arrastre (mouse y touch) ----
  const onPointerDown = (e) => {
    if (drag.current || busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      // solo arranca si el gesto es horizontal, para no bloquear el scroll vertical
      if (Math.abs(dx) > DRAG_START_PX && Math.abs(dx) > Math.abs(dy)) {
        d.active = true;
        viewportRef.current.setPointerCapture(e.pointerId);
        setDragging(true);
      } else return;
    }
    setDragX(dx);
  };
  const endDrag = (e, cancelled) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    setDragging(false);
    setDragX(0);
    if (!cancelled && Math.abs(dx) > viewportRef.current.clientWidth / 5) move(() => (dx < 0 ? 1 : -1));
  };

  return {
    index,
    logical: index % n,
    translateX: offset + dragX,
    instant: !animate || dragging,
    next: () => move(() => 1),
    prev: () => move(() => -1),
    goTo: (k) => move(() => k - (idx.current % n)),
    autoAdvance: () => move(() => 1),
    setSlideRef: (i) => (el) => { slideRefs.current[i] = el; },
    viewportProps: {
      ref: viewportRef,
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp: (e) => endDrag(e, false),
      onPointerCancel: (e) => endDrag(e, true),
      onLostPointerCapture: (e) => endDrag(e, true),
    },
  };
}
