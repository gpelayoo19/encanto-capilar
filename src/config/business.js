// Datos del negocio (nombre, contacto, redes, horarios).
export const business = {
  name: 'Encanto Capilar',
  tagline: 'Alisados & belleza consciente',
  logo: { src: '/images/logo.webp', width: 256, height: 256 },
  url: 'https://www.encantocapilar.com.co', 
  email: '',
  phone: '+57 312 630 0021',
  whatsapp: {
    number: '573126300021', 
    defaultMessage: 'Hola, quiero agendar una cita en Encanto Capilar.',
  },
  address: {
    street: 'Diagonal 26 A # 8T 71', 
    neighborhood: 'Santa Isabel',
    city: 'Dosquebradas',
    region: 'Risaralda',
    country: 'CO',
    postalCode: '',
  },
  geo: { lat: 4.834186, lng: -75.680837 }, 
  mapsUrl: 'https://maps.app.goo.gl/4sPDd973VsUshAkZ8', 
  hours: {
    label: 'Lunes a sábado · 9:00 a. m. – 6:00 p. m.',
    schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' }],
  },
  social: { instagram: 'https://www.instagram.com/ma.ritza86/', tiktok: 'https://www.tiktok.com/@maritza.osorio35' }, 
  priceRange: '$$',
};
