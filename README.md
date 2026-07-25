# ⚕️ Santos Consultorio Dental

Sitio de **Santos Consultorio Dental** (Tuxtla Gutiérrez, Chiapas) — Astro estático, con SEO/GEO y señales E-E-A-T para contenido médico (YMYL).

Migrado desde la landing que vivía en `germangleza/MagueyStudio` bajo `public/santos/`, conservando el mismo sistema de diseño (tokens, tipografías Fraunces/Karla/Montserrat y la "aureola" de la marca).

- **Dominio de producción:** https://santosconsultoriodental.com
- **Deploy:** Vercel (`vercel.json` con `cleanUrls`)

## Comandos

```bash
npm install
npm run dev      # servidor local
npm run build    # build a dist/ — SIEMPRE antes de commitear
npm run preview  # previsualiza el build
```

## Estructura

| Ruta | Qué es |
|---|---|
| `src/config/site.config.ts` | **ÚNICO** archivo de configuración: datos del negocio, `medicalTeam`, servicios, horarios, redes |
| `src/data/servicios.ts` | Texto largo de cada página de tratamiento (el nombre y el slug salen del config) |
| `src/content/blog/` | Posts en Markdown con validación Zod estricta |
| `src/components/schema/` | JSON-LD (Dentist, Person, MedicalProcedure, MedicalWebPage, FAQ, Breadcrumb) |
| `src/styles/global.css` | Sistema de diseño completo, compartido por todas las páginas |
| `src/layouts/BaseLayout.astro` | Header, footer, botón flotante de WhatsApp y los scripts de la landing |

## Páginas

- `/` — home (misma estructura que la landing original)
- `/servicios` + `/servicios/<tratamiento>` — una página por tratamiento, con `MedicalProcedure` y FAQ propios
- `/equipo` — ficha de la doctora, generada desde `medicalTeam`
- `/blog` + `/blog/<post>`
- `/aviso-de-privacidad`
- `/robots.txt`, `/llms.txt`, `/sitemap-index.xml`, `/rss.xml` — dinámicos, se regeneran en cada build

## Escribir un artículo

```markdown
---
title: "Título (máx 70 chars)"
description: "Description para Google (50-160 chars)"
pubDate: 2026-07-25
authorId: "dra-cassandra-velasquez"    # id en medicalTeam
reviewedBy: "dra-cassandra-velasquez"  # OBLIGATORIO — el build falla sin esto
reviewDate: 2026-07-25                 # OBLIGATORIO
sources:
  - title: "OMS — Nombre del recurso"
    url: "https://www.who.int/..."
---
```

El bloque de revisión médica, el schema `MedicalWebPage`, las fuentes, el disclaimer, el sitemap, el RSS y el `llms.txt` se actualizan solos.

## Reglas de contenido (salud)

- Nada de promesas de resultado ni de "sin dolor garantizado".
- Nada de antes/después que puedan resultar engañosos.
- Sin precios publicados: el costo se entrega por escrito en la valoración.
- Cédula profesional y Aviso COFEPRIS siempre visibles en el footer.
- Todos los CTA van a WhatsApp con mensaje prellenado (`waLink()` en el config).

## Pendientes antes de lanzar

Ver la lista completa al final de `client-brief.md`. Los críticos:

- [ ] Confirmar el correo real del consultorio (`business.email`), hoy es un placeholder.
- [ ] Verificar coordenadas geo exactas en Google Maps.
- [ ] Resolver el `AggregateRating` heredado (`business.rating`): igualarlo a las reseñas reales del Perfil de Google Business o ponerlo en `null`. Google prohíbe marcado de reseñas no verificables.
- [ ] Confirmar la grafía del apellido de la doctora (Velásquez / Velazquez) y dejarla igual en sitio, GBP y cédula.
- [ ] Validar el aviso de privacidad con el cliente.
- [ ] Conectar el dominio en Vercel y verificar que el canonical coincide.
- [ ] Redirect 301 de `magueystudio.mx/santos` al dominio nuevo (cambio en el repo `MagueyStudio`).
- [ ] Alta en Google Search Console y Bing Webmaster Tools; enviar sitemap.
- [ ] Crear/optimizar Perfil de Google Business con NAP idéntico al del sitio.
