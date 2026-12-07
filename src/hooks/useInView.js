import { useEffect, useState } from 'react';

// true mientras el elemento está visible en pantalla. Sirve para no animar secciones fuera de vista.
export function useInView(ref, threshold = 0) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}
