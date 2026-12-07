// Lee la preferencia del sistema "reducir movimiento" (se evalúa al llamarla).
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
