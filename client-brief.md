# Brief de cliente — Santos Consultorio Dental

> Fuente: documento de migración `SANTOSMIGRACION.md` + landing original en `magueystudio.mx/santos`.
> Los campos marcados con ⚠️ están pendientes de confirmar con el cliente.

## Negocio

- **Nombre comercial:** Santos Consultorio Dental
- **Qué hace / servicios principales:** Odontología integral para adultos y niños. Limpieza dental, aclaramiento dental, resinas estéticas, eliminación de caries, odontopediatría y valoración con presupuesto por escrito.
- **Ubicación (ciudad, zona de cobertura):** Av. Juan Sabines 245, Col. Las Palmas, C.P. 29040, Tuxtla Gutiérrez, Chiapas. Zona de cobertura: oriente-norte de Tuxtla Gutiérrez y área metropolitana.
- **Diferenciadores (por qué elegirlos a ellos):**
  1. Diagnóstico honesto y presupuesto por escrito antes de empezar.
  2. Odontóloga titulada con cédula profesional y consultorio con Aviso de Funcionamiento COFEPRIS vigente.
  3. Manejo real de pacientes infantiles: se le explica al niño antes de hacerle nada y los papás pueden estar presentes.
- **Teléfono / WhatsApp / contacto principal:** +52 961 262 4766 · `wa.me/529612624766` (confirmado por el cliente el 26/07/2026)
- **Correo:** ⚠️ `hola@santosconsultoriodental.com` — placeholder heredado del JSON-LD original. Confirmar antes de publicar (aparece en el aviso de privacidad y en el schema).
- **Google Business Profile (URL):** ⚠️ Pendiente. Crear/reclamar y apuntarlo al dominio nuevo.

## Audiencia

- **Cliente ideal:** Familias de Tuxtla Gutiérrez, sobre todo de la zona oriente-norte (Las Palmas, Terán, El Bosque y colonias vecinas). Adultos de 25 a 55 años que deciden por sí mismos y por sus hijos.
- **Qué problema busca resolver:** Una molestia concreta (dolor, sangrado, mancha, diente roto), la limpieza que lleva años posponiendo, o llevar al hijo al dentista sin que sea traumático.
- **Cómo busca (términos que usaría en Google):** "dentista en Tuxtla", "limpieza dental Tuxtla precio", "dentista para niños Tuxtla", "cuánto cuesta una limpieza dental", "dentista cerca de mí", "blanqueamiento dental Tuxtla".
- **Objeciones comunes:**
  1. **Precio y miedo al cobro sorpresa** — es la objeción número uno. Se responde con presupuesto por escrito.
  2. **Desconfianza / sobretratamiento** ("me quieren vender tratamientos que no necesito").
  3. **Miedo al dolor**, propio o del hijo.
  4. **Dudas sobre credenciales** — se responde mostrando cédula y COFEPRIS de forma visible.

## Posicionamiento

- **Propuesta de valor en una frase:** Primero te explicamos, luego decides tú: diagnóstico claro, precio claro y trato humano desde la primera cita.
- **Tono de voz:** Cercano y directo, español mexicano, tuteo. Frases cortas. Sin tecnicismos sin explicar. Honesto hasta cuando no conviene comercialmente ("si algo puede esperar, te lo decimos").
- **Competidores directos:** ⚠️ Pendiente de mapear (consultorios y cadenas dentales del oriente-norte de Tuxtla).
- **Qué NO debe comunicar el sitio:**
  - Promesas de resultado ni garantías de "sin dolor".
  - Antes/después que puedan resultar engañosos.
  - Precios cerrados publicados (cambian; el costo se da por escrito en la valoración).
  - Nada que sugiera urgencia falsa o presión de venta.

## SEO

### Keywords objetivo

| Keyword | Intención | Página destino |
|---------|-----------|----------------|
| dentista en Tuxtla Gutiérrez | Comercial / local | `/` |
| limpieza dental Tuxtla Gutiérrez | Comercial / local | `/servicios/limpieza-dental` |
| cuánto cuesta una limpieza dental en Tuxtla | Informacional | `/blog/cuanto-cuesta-limpieza-dental-tuxtla` |
| blanqueamiento / aclaramiento dental Tuxtla | Comercial / local | `/servicios/aclaramiento-dental` |
| resinas dentales Tuxtla | Comercial / local | `/servicios/resinas-esteticas` |
| tratamiento de caries Tuxtla | Comercial / local | `/servicios/eliminacion-de-caries` |
| dentista para niños Tuxtla / odontopediatra Tuxtla | Comercial / local | `/servicios/odontopediatria` |
| valoración dental / presupuesto dental Tuxtla | Comercial / local | `/servicios/valoracion-y-presupuesto` |

### Temas SÍ (contenido a producir)

- Costos: qué determina el precio de cada tratamiento, cómo comparar presupuestos.
- Prevención: cada cuánto hacerse limpieza, por qué la caries no duele hasta que es tarde.
- Odontopediatría: primera visita, cómo preparar al niño, dientes de leche.
- Mitos: kits de blanqueamiento de internet, "la limpieza afloja los dientes".
- Guías de zona: cómo llegar, qué esperar de la primera cita.

### Temas NO (contenido a evitar)

- Comparativas nominales con otros consultorios de Tuxtla.
- Contenido que prometa resultados estéticos concretos.
- Tratamientos que el consultorio no ofrece (ortodoncia, implantes, cirugía) hasta que se confirme que sí se realizan.
- Cualquier cifra de precio publicada en el sitio.

## Médicos revisores (vertical salud)

> Obligatorio en esta vertical: todo post médico lleva `reviewedBy` y `reviewDate`. Los médicos listados aquí deben existir en `medicalTeam` de `src/config/site.config.ts` con cédula profesional real.

| Nombre | Cédula profesional | Especialidad | `id` en medicalTeam |
|--------|--------------------|--------------|---------------------|
| Dra. Cassandra Velázquez | 1520 6090 (UNICACH) | Cirujana Dentista — Odontología Integral | `dra-cassandra-velazquez` |

**Grafía del apellido: Velázquez** (con z y acento en la á), confirmada por el cliente el 26/07/2026. La landing original usaba "Velásquez" — ya corregido en todo el sitio. Debe quedar igual en el Perfil de Google Business y en la cédula.

## Pendientes antes de publicar

- [ ] Confirmar correo electrónico real del consultorio.
- [ ] Confirmar coordenadas exactas en Google Maps (hoy: 16.7597, -93.0965).
- [ ] Decidir qué hacer con el `AggregateRating` heredado (4.9 / 87 reseñas): igualarlo al Perfil de Google Business real o quitarlo. Ver `business.rating` en `site.config.ts`.
- [ ] Confirmar que los testimonios de la home corresponden a pacientes reales.
- [ ] Validar el aviso de privacidad con el cliente.
- [ ] Crear/optimizar el Perfil de Google Business con NAP idéntico al del sitio.
