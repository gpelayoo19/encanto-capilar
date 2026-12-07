import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { content } from '../config/content.js';
import Logo from './Logo.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);

  // Publica la altura real del header como variable CSS (--header-h): el hero la usa
  // para empezar justo detrás del header y que ambos tengan el mismo color.
  useLayoutEffect(() => {
    const el = ref.current;
    const publish = () => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Marca el header cuando la página ya se desplazó (para mostrar una línea fina)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header ref={ref} className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />

        <nav id="menu-principal" aria-label="Principal" className={`header__nav${open ? ' is-open' : ''}`}>
          {content.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>

        <div className="header__actions">
          <WhatsAppButton>{content.cta.header}</WhatsAppButton>
          <button
            type="button"
            className="menu-btn"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}