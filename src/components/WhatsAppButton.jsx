import { WhatsAppIcon } from './Icon.jsx';
import { whatsappLink } from '../utils/whatsapp.js';

export default function WhatsAppButton({ children, message, variant = 'primary', className = '' }) {
  return (
    <a className={`btn btn--${variant} ${className}`} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon size={18} />
      <span>{children}</span>
    </a>
  );
}
