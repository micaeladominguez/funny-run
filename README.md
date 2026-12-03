# Funny Run · Cierre de Año NEW WAVE

Formulario de inscripción al evento del 11/12 en BLEST PILAR.

- `index.html` — la página entera (formulario público + panel). Es lo que publica GitHub Pages.
  **No se edita a mano**: se genera con `node build.js` a partir de `src/page.ts`.
- `src/page.ts` — la fuente de la página. El HTML va dentro de un template literal,
  así que adentro no pueden usarse backticks ni la secuencia dólar-llave.
- `supabase/functions/inscripcion/` — API del panel (Supabase Edge Function).

Los datos, las fotos de los comprobantes y las reglas del formulario viven en Supabase.
Las validaciones importantes (comprobante obligatorio si hay extras, talle obligatorio
si se pide remera, datos de la dupla, total calculado) están en un trigger de la base,
así que no dependen del navegador.

El panel está en `#admin` de la misma página. Hay dos claves: la **maestra**, que entra
siempre y solo la cambia quien la tiene, y la del **equipo**, que puede cambiar el equipo
que organiza.
