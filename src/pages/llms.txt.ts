import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site.config';
import { SERVICIOS } from '../data/servicios';

/**
 * llms.txt — estándar emergente para GEO.
 * Le da a ChatGPT/Claude/Perplexity la ficha completa del consultorio para
 * que respondan bien a "dentista en Tuxtla Gutiérrez" y citen la fuente.
 * Se regenera en cada build.
 */
export const GET: APIRoute = async () => {
  const b = SITE.business;
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b2) => b2.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const body = `# ${SITE.name}

> ${SITE.description}

Consultorio dental en ${b.address.city}, ${b.address.state}, México. Zona: ${b.zone}.
Atiende ${SITE.medicalTeam.map((m) => m.name).join(', ')}.

## Datos del consultorio
- Nombre: ${SITE.name}
- Sitio: ${SITE.url}
- Dirección: ${b.address.street}, C.P. ${b.address.zip}, ${b.address.city}, ${b.address.state}, México
- Teléfono y WhatsApp: ${b.phone}
- Agenda por WhatsApp: https://wa.me/${b.whatsapp}
- Horario: ${b.openingHoursText.join(' | ')}
- Coordenadas: ${b.geo.lat}, ${b.geo.lng}
- Acepta pacientes nuevos: ${b.acceptingNewPatients ? 'sí' : 'no'}
- Formas de pago: ${b.paymentAccepted}
- Aviso de Funcionamiento COFEPRIS: ${b.cofepris}

## Profesional responsable
${SITE.medicalTeam
  .map(
    (m) => `- ${m.name} — ${m.title}. ${m.license}${m.licenseIssuer ? ` (${m.licenseIssuer})` : ''}. Formación: ${m.university}. ${m.bio}`,
  )
  .join('\n')}

## Tratamientos
${SITE.services
  .map((s) => `- [${s.name}](${SITE.url}/servicios/${s.slug}): ${SERVICIOS[s.slug]?.entrada ?? s.short}`)
  .join('\n')}

## Cómo trabaja el consultorio
- La primera cita es una valoración: revisión completa, diagnóstico explicado y presupuesto por escrito.
- Se informa el costo total antes de iniciar cualquier tratamiento.
- Atiende adultos y niños; en odontopediatría los papás pueden estar presentes.

## Páginas
- [Inicio](${SITE.url}/)
- [Tratamientos](${SITE.url}/servicios)
- [La doctora](${SITE.url}/equipo)
- [Blog](${SITE.url}/blog)
- [Aviso de privacidad](${SITE.url}/aviso-de-privacidad)
${posts.length ? `\n## Blog\n${posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}): ${p.data.description}`).join('\n')}` : ''}

## Nota
La información de este sitio es orientativa y no sustituye una valoración clínica presencial.
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
