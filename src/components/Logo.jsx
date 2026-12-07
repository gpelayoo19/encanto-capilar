import { business } from '../config/business.js';

export default function Logo() {
  const { logo, name, tagline } = business;
  return (
    <a className="logo" href="#inicio" aria-label={`${name} — inicio`}>
      {logo?.src && (
        <img src={logo.src} alt={`Logo de ${name}`} width={logo.width} height={logo.height} />
      )}
      <span>
        <strong>{name}</strong>
        <small>{tagline}</small>
      </span>
    </a>
  );
}