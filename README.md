# Funny Run · Cierre de Año NEW WAVE

Formulario de inscripción al evento del 11/12 en BLEST PILAR.

- `index.html` — la página entera (formulario público + panel). Es lo que publica GitHub Pages.
- `supabase/functions/inscripcion/` — API del panel de administración (Supabase Edge Function).
  `page.ts` es la fuente de `index.html`: si se edita, hay que regenerar el HTML.

Los datos, las fotos de los comprobantes y las reglas del formulario viven en Supabase.
Las validaciones importantes (comprobante obligatorio si hay extras, talle obligatorio
si se pide remera, datos de la dupla, total calculado) están en un trigger de la base,
así que no dependen del navegador.

El panel está en `#admin` de la misma página y pide clave.
