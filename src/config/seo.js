// SEO
export const seo = {
  title: 'Keratina y Alisados en Pereira y Dosquebradas | Encanto Capilar',
  description:
    'Keratina, alisado orgánico, nanoplastia y botox capilar en Pereira y Dosquebradas. Keratinas a domicilio, productos profesionales y atención personalizada. Agenda por WhatsApp.',
  h1: 'Keratina y alisados en Pereira y Dosquebradas',
  keywords: [
    'keratina', 'keratinas', 'alisados', 'alisado', 'cabello liso', 'lisos',
    'keratina en Pereira', 'keratinas en Pereira', 'keratina en Dosquebradas',
    'alisado en Pereira', 'alisado en Dosquebradas', 'keratina a domicilio',
    'keratinas a domicilio Pereira', 'alisado orgánico', 'nanoplastia', 'botox capilar',
  ],
  ogImage: '/images/og-image.jpg',
  themeColor: '#8a3f48',
};

export function buildSchemas(b, c) {
  const sameAs = Object.values(b.social).filter(Boolean);
  const salon = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': `${b.url}/#negocio`,
    name: b.name,
    description: seo.description,
    url: b.url,
    image: `${b.url}${seo.ogImage}`,
    logo: b.logo?.src ? `${b.url}${b.logo.src}` : undefined,
    telephone: b.phone,
    priceRange: b.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: [b.address.street, b.address.neighborhood].filter(Boolean).join(', '),
      addressLocality: b.address.city,
      addressRegion: b.address.region,
      postalCode: b.address.postalCode || undefined,
      addressCountry: b.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    areaServed: [{ '@type': 'City', name: 'Pereira' }, { '@type': 'City', name: 'Dosquebradas' }],
    openingHoursSpecification: b.hours.schema.map((h) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes,
    })),
    sameAs: sameAs.length ? sameAs : undefined,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tratamientos capilares',
      itemListElement: c.services.items.map((s) => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text },
      })),
    },
  };
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.items.map((f) => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return [salon, faq];
}
