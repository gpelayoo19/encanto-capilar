// Contenido de la página. Iconos = nombres de lucide-react (ver components/Icon.jsx).
// Las imágenes van en /public/images.
export const content = {
  nav: [
    { label: 'Nosotras', href: '#nosotras' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Preguntas frecuentes', href: '#faq' },
  ],
  cta: { header: 'Agendar cita', floating: '¿Agendamos tu cita?' },

  hero: {
    eyebrow: 'Tu momento de brillar',
    title: ['Tu cabello liso,', 'brillante y', { em: 'lleno de vida.' }],
    text: ['Menos frizz - Más suavidad - Más brillo.', 'Alisados y tratamientos capilares que nutren, transforman y devuelven la vida a tu cabello.'],
    seoLine: 'Keratina y alisados en Pereira, Dosquebradas, Santa Rosa y La Hermosa · Servicio a domicilio',
    primaryCta: 'Agenda tu cita por WhatsApp',
    secondaryCta: { label: 'Ver servicios', href: '#servicios' },
    proof: 'Un cuidado tan único como tú',
    badge: ['Tu mejor', 'versión'],
    image: { src: '/images/hero.webp', alt: 'Mujer sonriendo con cabello liso y brillante después de una keratina' },
  },

  trust: [
    { icon: 'Leaf', text: 'Productos profesionales' },
    { icon: 'Heart', text: 'Atención personalizada' },
    { icon: 'Sparkles', text: 'Belleza con movimiento' },
    { icon: 'ShieldCheck', text: 'Valoración de tu cabello' },
  ],

  about: {
    id: 'nosotras',
    eyebrow: 'La esencia de Encanto Capilar',
    title: ['Más que alisar.', { em: 'Transformo tu cabello con amor.' }],
    paragraphs: [
      'Con más de 10 años de experiencia en alisados, he convertido mi pasión por el cuidado capilar en una forma de resaltar la belleza de cada mujer. Me encanta escuchar lo que buscas y encontrar el tratamiento ideal para tu cabello.',
      'En Encanto Capilar, cada detalle lleva mi dedicación: desde la valoración de tu cabello hasta el resultado final. Te ofrezco una atención personalizada, con cariño, experiencia y el cuidado que tu cabello merece.',
    ],
    checks: ['Cuidado personalizado', 'Productos profesionales', 'Atención en salón y a domicilio'],
    cta: 'Conversemos sobre tu cabello',
    script: 'By Maritza Osorio',
    images: {
      main: { src: '/images/about-1.webp', alt: 'Estilista peinando cabello largo y liso en el salón' },
      secondary: { src: '/images/about-2.webp', alt: 'Clienta sonriendo con cabello liso y brillante' },
    },
    gallery: [
      { src: '/images/gallery-1.webp', alt: 'Cabello liso tras tratamiento de keratina en el salón' },
      { src: '/images/gallery-2.webp', alt: 'Resultado de alisado con brillo y movimiento' },
      { src: '/images/gallery-3.webp', alt: 'Cabello suave y sin frizz después de botox capilar' },
      { src: '/images/gallery-4.webp', alt: 'Cabello suave y sin frizz después de alisado organico' },
      { src: '/images/gallery-5.webp', alt: 'Cabello suave y sin frizz después de alisado organico' },
      { src: '/images/gallery-6.webp', alt: 'Cabello suave y sin frizz después de alisado organico' },
      { src: '/images/gallery-7.webp', alt: 'Cabello suave y sin frizz después de alisado organico' },
      { src: '/images/gallery-8.webp', alt: 'Cabello suave y sin frizz después de alisado organico' },
    ],
  },

  services: {
    id: 'servicios',
    eyebrow: 'Un cuidado especial para cada cabello',
    title: ['Tu belleza merece su mejor', { em: ' encanto.' }],
    text: ['Cada cabello tiene necesidades diferentes.', 'Te acompaño a encontrar el tratamiento ideal para lucir un cabello saludable, hermoso y lleno de vida.'],
    bookLabel: 'Reservar este servicio',
    items: [
      { icon: 'Sparkles', tag: 'El favorito natural', name: 'Alisado orgánico',
        text: 'Naturalmente liso. Extraordinariamente brillante. Transforma tu cabello con una suavidad que realza su belleza.',
        benefit: 'Control del frizz y acabado sedoso', duration: '6-8 meses' },
      { icon: 'Leaf', tag: 'Nutrición y brillo', name: 'Hidratación capilar',
        text: 'Revitaliza tu cabello desde la fibra capilar. Ácido hialurónico y células madre para devolver lípidos, suavidad y brillo.',
        benefit: 'Cabello más suave, flexible y luminoso', duration: '1-2 semanas' },
      { icon: 'Heart', tag: 'Control y suavidad', name: 'Terapia Anti-Frizz',
        text: 'Relaja las ondas y controla el frizz. Disfruta de hasta un 40 % de efecto liso, suavidad y movimiento natural.',
        benefit: 'Reduce el frizz y controla el volumen', duration: '2-3 meses' },
      { icon: 'Sparkles', tag: 'Reparación profunda', name: 'Reestructuración capilar',
        text: 'Recupera la fibra capilar. Ayuda a restaurar el cabello afectado por procesos químicos, logrando hasta un 60 % de recuperación desde la primera sesión.',
        benefit: 'Mejora la apariencia de la fibra capilar', duration: '3-5 semanas' },
      { icon: 'Droplets', tag: 'Suavidad y nutrición', name: 'Suavizado proteico',
        text: 'Nutrición y cuidado capilar. Aporta nutrientes después de cada proceso químico, devolviendo suavidad extrema, brillo espejo y vitalidad.',
        benefit: 'Aporta suavidad y una textura sedosa', duration: '6-8 días' },
      { icon: 'Flower2', tag: 'Renueva tu cabello', name: 'Detox capilar',
        text: 'Un nuevo comienzo para tu cabello. Limpia, refresca y prepara tu melena para recibir todos los cuidados que merece.',
        benefit: 'Limpieza profunda del cuero cabelludo', duration: '2–4 semanas' },
    ],
  },

  coverage: {
    eyebrow: 'Cerca de ti',
    title: ['Belleza y cuidado capilar en Pereira y Dosquebradas, ', { em: 'también a domicilio.' }],
    text: 'Te atendemos en nuestro espacio en Santa Isabel, Dosquebradas, o vamos hasta tu casa para que vivas tu alisado con total comodidad.',
    areas: ['Dosquebradas', 'Pereira', 'Santa Rosa', 'La Hermosa'], 
  },

  testimonials: {
    id: 'testimonios',
    eyebrow: 'Experiencias que inspiran',
    title: ['Cada cabello tiene una historia.', { em: 'Cada resultado, una sonrisa.' }],
    text: ['Detrás de cada transformación hay una experiencia, un momento de cuidado y una mujer que vuelve a sentirse aún más hermosa.', 'Descubre lo que nuestras clientas cuentan sobre su experiencia en Encanto Capilar.'],
    script: 'Tu sonrisa, nuestro encanto.',
    items: [
      { quote: 'Me recuperó totalmente el cabello',
        name: 'Daniela M.', service: 'Alisado Orgánico', image: { src: '/images/testimonial-1.jpeg', alt: 'Clienta de Encanto Capilar con cabello liso' } },
      { quote: '¡Un trabajo súper recomendado! Y lo mejor de todo, a domicilio',
        name: 'Jessica', service: 'Alisado Orgánico', image: { src: '/images/testimonial-2.jpeg', alt: 'Clienta de Encanto Capilar con cabello liso' } },
      { quote: '¡Uy, no! ¡Qué cambio! Tienes unas manos de diosa',
        name: 'Jhoana', service: 'Alisado Orgánico', image: { src: '/images/testimonial-3.jpeg', alt: 'Clienta de Encanto Capilar con cabello liso' } },
      { quote: 'De un cabello maltratado a uno lleno de brillo y suavidad',
        name: 'Elisa', service: 'Hidratación', video: { src: '/images/testimonial-4.mp4', label: 'Video testimonio de Nombre Clienta de Encanto Capilar'} },
    ],
  },

  faq: {
    id: 'faq',
    eyebrow: 'Hablemos de tu cabello',
    title: ['Resolvemos ', { em: 'tus dudas.' }],
    text: 'Queremos que llegues a tu cita tranquila, informada y lista para consentirte.',
    cta: '¿Tienes otra pregunta? Escríbenos',
    items: [
      { q: '¿Cuánto dura un alisado?', a: 'Depende del tratamiento y del cuidado en casa. Como referencia: Alisado Orgánico entre 6 y 8 meses, Hidratación entre 1 y 2 semanas y Reestructuración entre 3 y 5 semanas. En la valoración te damos un tiempo más preciso para tu cabello.' },
      { q: '¿El alisado puede dañar mi cabello?', a: 'Hacemos una valoración previa y elegimos la fórmula adecuada para tu tipo de cabello. Con productos profesionales y los cuidados correctos, buscamos que tu cabello quede suave y saludable.' },
      { q: '¿Puedo hacerlo si tengo el cabello con decoloración?', a: 'En la mayoría de los casos sí. Cuéntanos qué procesos tiene tu cabello (tinte, decoloración, otros alisados) y te recomendamos la mejor opción.' },
      { q: '¿Qué cuidados debo tener después?', a: 'Te indicamos los cuidados específicos al terminar tu cita: post-cuidado, tiempos de lavado y recomendaciones para prolongar el resultado.' },
      { q: '¿Cuál es el precio de cada tratamiento?', a: 'El valor se determina según el largo, la densidad y el estado de tu cabello. Escríbenos por WhatsApp y envíanos dos fotografías: una de tu cabello al natural, sin planchar, y otra con el cabello trenzado. Así podremos brindarte una cotización personalizada y precisa.' },
      { q: '¿Hacen alisados a domicilio?', a: 'Sí, ofrecemos servicio a domicilio en Pereira, Dosquebradas, Santa Rosa y La Hermosa. Escríbenos por WhatsApp para confirmar disponibilidad y zona.' },
      { q: '¿Qué debo hacer para reservar mi cita?', a: 'Escríbenos por WhatsApp, cuéntanos qué tratamiento te interesa y te proponemos fecha y hora.' },
    ],
  },

  finalCta: {
    script: 'Un poquito de amor para ti',
    title: ['Reserva tu cita ', { em: 'hoy.' }],
    text: 'Tu cabello merece este momento. Y tú también.',
    button: 'Quiero mi cita por WhatsApp',
    note: 'Te ayudamos a elegir tu tratamiento ideal',
  },

  footer: {
    blurb: ['Alisados, cuidado y un toque de encanto.', 'Tu belleza natural, en buenas manos.'],
    exploreTitle: 'Explora',
    visitTitle: 'Ven a consentirte',
    talkTitle: 'Hablemos',
    cta: 'Agendar cita',
    madeWith: 'Hecho con cuidado, pensado para ti.',
  },
};

