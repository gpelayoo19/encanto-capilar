import { business } from '../config/business.js';

export const whatsappLink = (message = business.whatsapp.defaultMessage) =>
  `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;
