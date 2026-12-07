import { Sparkles, Leaf, Heart, Droplets, Flower2, ShieldCheck, Clock, Check, ArrowRight, ArrowDown, MapPin, Star, Plus, Phone } from 'lucide-react';

const icons = { Sparkles, Leaf, Heart, Droplets, Flower2, ShieldCheck, Clock, Check, ArrowRight, ArrowDown, MapPin, Star, Plus, Phone };

export default function Icon({ name, size = 20, ...rest }) {
  const C = icons[name];
  return C ? <C size={size} strokeWidth={1.5} aria-hidden="true" {...rest} /> : null;
}

export const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.82.83-3.03-.2-.31A8.2 8.2 0 1 1 12.04 20.1Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33.08-.17.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.5.65 2.1.7 2.85.59.46-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.18-.06-.1-.23-.17-.48-.3Z" />
  </svg>
);

const social = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  tiktok: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
};

// Nombre visible de cada red social, usado por el footer.
export const SOCIAL_LABELS = { instagram: 'Instagram', tiktok: 'TikTok' };

export const SocialIcon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {social[name]}
  </svg>
);

export const HeartIcon = ({ size = 18 }) => (
  <svg width={size} height={(size * 336) / 366} viewBox="32 47 366 336" fill="currentColor" aria-hidden="true">
    <path d="M364.146 234.241c.368-.368.681-.776.937-1.214 18.902-19.506 30.545-46.112 30.545-75.427 0-59.868-48.532-108.4-108.4-108.4-27.873 0-53.298 10.527-72.5 27.811-19.201-17.284-44.626-27.811-72.5-27.811-59.867 0-108.4 48.532-108.4 108.4 0 31.856 13.75 60.509 35.618 80.333l141.311 141.31a6.004 6.004 0 0 0 8.487-.002z" />
  </svg>
);