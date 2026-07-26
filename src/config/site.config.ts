/**
 * ⚙️ CONFIGURACIÓN CENTRAL — SANTOS CONSULTORIO DENTAL
 * ÚNICO archivo a editar. Todo el sitio se alimenta de aquí.
 *
 * ⚕️ Sitios de salud son YMYL (Your Money or Your Life): Google exige
 * señales E-E-A-T extra. Este config incluye los campos médicos necesarios.
 *
 * ⚠️ NAP: el nombre, dirección y teléfono de abajo deben coincidir carácter
 * por carácter con el Perfil de Google Business del consultorio.
 */

export const SITE = {
  // === Básicos ===
  name: 'Santos Consultorio Dental',
  url: 'https://santosconsultoriodental.com',   // Dominio final SIN slash al final
  title: 'Dentista en Tuxtla Gutiérrez | Santos Consultorio Dental',
  description:
    'Odontología integral para toda la familia en el oriente-norte de Tuxtla. Limpiezas, resinas, aclaramiento y odontopediatría. Agenda tu cita por WhatsApp.',
  locale: 'es_MX',
  lang: 'es',

  // === Marca ===
  logo: '/logo.png',
  ogImage: '/og-default.png',                   // 1200x630
  themeColor: '#4A5D78',

  // === Negocio médico (para schema Dentist) ===
  business: {
    /**
     * Tipo de entidad médica según schema.org:
     * 'MedicalClinic'      → clínicas y consultorios
     * 'Physician'          → médico individual / consultorio personal
     * 'Dentist'            → dentistas
     * 'MedicalOrganization'→ hospitales, laboratorios, organizaciones grandes
     */
    type: 'Dentist' as 'MedicalClinic' | 'Physician' | 'Dentist' | 'MedicalOrganization',
    legalName: 'Santos Consultorio Dental',
    /** ⚠️ Placeholder: confirmar el correo real del consultorio antes de publicar. */
    email: 'hola@santosconsultoriodental.com',
    phone: '+52 961 262 4766',
    /** Solo dígitos, formato wa.me (país + número, sin + ni espacios) */
    whatsapp: '529612624766',
    phoneDisplay: '961 262 4766',
    specialties: ['Dentistry', 'Pediatric'] as string[],
    address: {
      street: 'Av. Juan Sabines 245, Col. Las Palmas',
      city: 'Tuxtla Gutiérrez',
      state: 'Chiapas',
      zip: '29040',
      country: 'MX',
    },
    /** ⚠️ Verificar en Google Maps (clic derecho → copiar coordenadas) antes de publicar. */
    geo: { lat: 16.7597, lng: -93.0965 },
    openingHours: ['Mo-Fr 09:00-19:00', 'Sa 09:00-14:00'],
    /** Versión legible para la UI (el array de arriba es para schema.org) */
    openingHoursText: [
      'Lunes a viernes · 9:00 a 19:00',
      'Sábado · 9:00 a 14:00',
      'Domingo · cerrado',
    ],
    zone: 'Oriente-norte de Tuxtla Gutiérrez',
    acceptingNewPatients: true,
    priceRange: '$$',
    currenciesAccepted: 'MXN',
    paymentAccepted: 'Efectivo, Tarjeta de débito, Tarjeta de crédito, Transferencia',
    /** Aviso de Funcionamiento COFEPRIS — obligatorio mostrarlo en el sitio */
    cofepris: '2507012002A00779',
    mapUrl: 'https://maps.google.com/?q=Santos+Consultorio+Dental+Tuxtla+Guti%C3%A9rrez',
    /**
     * ⚠️ AggregateRating heredado de la landing original. Google prohíbe el
     * marcado de reseñas que no correspondan a reseñas reales y verificables.
     * Antes de publicar: igualar estos valores a los del Perfil de Google
     * Business, o poner `null` para que no se emita el schema.
     */
    rating: { value: '4.9', count: '87' } as { value: string; count: string } | null,
  },

  // === Equipo médico (E-E-A-T: Google necesita saber QUIÉN atiende) ===
  medicalTeam: [
    {
      id: 'dra-cassandra-velazquez',            // Se usa en frontmatter del blog: reviewedBy
      name: 'Dra. Cassandra Velázquez',
      title: 'Cirujana Dentista · Odontología Integral',
      license: 'Céd. Prof. 1520 6090',          // Cédula profesional — señal de confianza clave
      licenseSpecialty: '',                     // Sin cédula de especialidad
      licenseIssuer: 'UNICACH',
      university: 'Universidad Autónoma de Chiapas (UNACH)',
      photo: '/team/dra-cassandra-velazquez.png',
      bio: 'Cirujana Dentista con más de 8 años de práctica clínica en odontología integral y odontopediatría en Tuxtla Gutiérrez. Su enfoque: explicar el diagnóstico y el costo antes de tratar, para que el paciente decida con información.',
      sameAs: [] as string[],                   // ⚠️ Agregar Doctoralia / Instagram cuando se confirmen
    },
  ],

  // === Servicios (alimentan la home, /servicios y el schema MedicalProcedure) ===
  services: [
    {
      slug: 'limpieza-dental',
      name: 'Limpieza dental',
      short: 'Elimina sarro y manchas, y previene la enfermedad de encías antes de que te haga perder un diente.',
      metaTitle: 'Limpieza dental en Tuxtla Gutiérrez',
      metaDescription:
        'Limpieza dental profesional en el oriente-norte de Tuxtla Gutiérrez: elimina sarro y manchas y previene la enfermedad de encías. Agenda por WhatsApp.',
    },
    {
      slug: 'aclaramiento-dental',
      name: 'Aclaramiento dental',
      short: 'Dientes más blancos con protocolo profesional y supervisión, seguro para tu esmalte.',
      metaTitle: 'Aclaramiento dental en Tuxtla Gutiérrez',
      metaDescription:
        'Aclaramiento dental con protocolo profesional y valoración previa en Tuxtla Gutiérrez. Te explicamos el proceso y el costo antes de empezar.',
    },
    {
      slug: 'resinas-esteticas',
      name: 'Resinas estéticas',
      short: 'Reparación del color de tu diente, no plateada. Se ve como tu diente, no como un parche.',
      metaTitle: 'Resinas estéticas en Tuxtla Gutiérrez',
      metaDescription:
        'Resinas estéticas del color de tu diente para reparar caries y fracturas en Tuxtla Gutiérrez. Presupuesto por escrito antes del tratamiento.',
    },
    {
      slug: 'eliminacion-de-caries',
      name: 'Eliminación de caries',
      short: 'La detectamos y la detenemos antes de que llegue al nervio y el tratamiento se vuelva caro.',
      metaTitle: 'Tratamiento de caries en Tuxtla Gutiérrez',
      metaDescription:
        'Detección y eliminación de caries en Tuxtla Gutiérrez. Te decimos qué encontramos, qué es urgente y cuánto cuesta antes de tratar.',
    },
    {
      slug: 'odontopediatria',
      name: 'Odontopediatría',
      short: 'Atención a niños con paciencia y sin regaños. Le explicamos qué va a pasar antes de hacerlo.',
      metaTitle: 'Dentista para niños en Tuxtla Gutiérrez',
      metaDescription:
        'Odontopediatría en Tuxtla Gutiérrez: atención dental infantil con paciencia, sin regaños y con los papás presentes. Agenda por WhatsApp.',
    },
    {
      slug: 'valoracion-y-presupuesto',
      name: 'Valoración y presupuesto',
      short: 'Revisión completa, diagnóstico explicado y presupuesto por escrito. Sabes el costo antes de empezar.',
      metaTitle: 'Valoración dental y presupuesto en Tuxtla',
      metaDescription:
        'Valoración dental completa en Tuxtla Gutiérrez: revisión, diagnóstico explicado y presupuesto por escrito. Sabes el costo antes de empezar.',
    },
  ],

  // === Redes sociales ===
  socials: {
    twitter: '',
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
    tiktok: '',
  },

  // === Blog ===
  blog: {
    title: 'Blog',
    description: 'Dudas frecuentes de pacientes, respondidas por una cirujana dentista.',
    postsPerPage: 10,
    defaultAuthor: 'Santos Consultorio Dental',
    /** Aviso mostrado al final de cada artículo (obligación ética + protección legal) */
    disclaimer:
      'Este contenido es informativo y no sustituye una consulta dental. Si tienes dolor, sangrado u otra molestia, agenda una valoración con un profesional.',
  },

  // === Analytics ===
  analytics: {
    plausibleDomain: '',
    googleAnalyticsId: '',
  },
} as const;

export type SiteConfig = typeof SITE;
export type TeamMember = (typeof SITE.medicalTeam)[number];
export type Service = (typeof SITE.services)[number];

export function socialUrls(): string[] {
  const s = SITE.socials;
  return [
    s.twitter && `https://twitter.com/${s.twitter}`,
    s.instagram && `https://instagram.com/${s.instagram}`,
    s.facebook && `https://facebook.com/${s.facebook}`,
    s.linkedin && `https://linkedin.com/company/${s.linkedin}`,
    s.youtube && `https://youtube.com/@${s.youtube}`,
    s.tiktok && `https://tiktok.com/@${s.tiktok}`,
  ].filter(Boolean) as string[];
}

export function getTeamMember(id: string): TeamMember | undefined {
  return SITE.medicalTeam.find((m) => m.id === id);
}

export function getService(slug: string): Service | undefined {
  return SITE.services.find((s) => s.slug === slug);
}

/**
 * Normaliza la ruta de una página a su URL pública.
 * El build usa `format: 'file'` (genera /equipo.html) y Vercel lo sirve con
 * `cleanUrls` como /equipo. Sin esto, los canonical y los schemas apuntarían
 * a la versión .html, que redirige — y un canonical hacia un redirect es un
 * error de SEO. Todo lo que construya una URL del sitio debe pasar por aquí.
 */
export function rutaLimpia(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '');
  return p === '' ? '/' : p;
}

/** URL absoluta y canónica de una ruta del sitio. */
export function urlCanonica(pathname: string): string {
  return new URL(rutaLimpia(pathname), SITE.url).href;
}

/** Enlace a WhatsApp con mensaje prellenado. Todos los CTA del sitio pasan por aquí. */
export function waLink(mensaje: string): string {
  return `https://wa.me/${SITE.business.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Teléfono en formato tel: (sin espacios) */
export const telLink = `tel:${SITE.business.phone.replace(/[\s+]/g, '').replace(/^/, '+')}`;
