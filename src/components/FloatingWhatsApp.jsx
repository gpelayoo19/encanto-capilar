import { content } from '../config/content.js';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function FloatingWhatsApp() {
  return <WhatsAppButton className="fab">{content.cta.floating}</WhatsAppButton>;
}
