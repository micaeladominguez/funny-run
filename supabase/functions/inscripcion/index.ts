// Funny Run · NEW WAVE — API del panel de administración.
// La página vive en GitHub Pages; Supabase no sirve HTML (fuerza text/plain).
//
// POST /functions/v1/inscripcion/admin  -> acciones del panel
// GET  /functions/v1/inscripcion        -> redirige al formulario
//
// Dos niveles de acceso:
//   master_hash -> la dueña. Siempre entra. Solo ella la puede cambiar.
//   key_hash    -> el equipo que organiza. La pueden cambiar ellos.
const SB = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ??
  Deno.env.get("SB_SECRET_KEY") ??
  "";
const PAGINA = "https://micaeladominguez.github.io/funny-run/";
const BUCKET = "nw-comprobantes";
const ESTADOS = ["pendiente", "confirmado", "rechazado"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const CAMPOS_TEXTO = [
  "evento", "bajada", "descripcion", "post_run", "fecha_texto", "lugar", "direccion",
  "organiza", "tagline", "alias_pago", "titular", "img_hero", "img_remera", "img_promo",
  "texto_remera", "texto_promo", "tyc_texto", "tyc_pdf_url", "gracias",
];
const CAMPOS_NUM = ["precio_remera", "precio_promo", "cupos_promo"];

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "content-type",
      "access-control-allow-methods": "POST, OPTIONS",
    },
  });
}

function rest(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("apikey", SERVICE);
  headers.set("Authorization", "Bearer " + SERVICE);
  if (init.body && !headers.has("content-type")) headers.set("content-type", "application/json");
  return fetch(SB + path, { ...init, headers });
}

async function sha256hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function igual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

type Rol = "owner" | "organiza" | null;

async function rolDe(key: unknown): Promise<Rol> {
  if (typeof key !== "string" || key.length < 4 || key.length > 200) return null;
  const r = await rest("/rest/v1/nw_admin?select=key_hash,master_hash&id=eq.1");
  if (!r.ok) return null;
  const filas = await r.json();
  const fila = filas?.[0];
  if (!fila) return null;
  const hash = await sha256hex(key);
  if (fila.master_hash && igual(hash, String(fila.master_hash))) return "owner";
  if (fila.key_hash && igual(hash, String(fila.key_hash))) return "organiza";
  return null;
}

function texto(v: unknown, max = 2000): string | null {
  if (v == null) return null;
  const s = String(v).trim();
  return s ? s.slice(0, max) : null;
}

async function manejarAdmin(req: Request): Promise<Response> {
  if (!SERVICE) return json({ error: "Falta configurar la clave de servicio en el servidor" }, 500);

  let cuerpo: Record<string, unknown>;
  try {
    cuerpo = await req.json();
  } catch {
    return json({ error: "Pedido inválido" }, 400);
  }

  const rol = await rolDe(cuerpo.key);
  if (!rol) {
    await new Promise((r) => setTimeout(r, 400)); // frena el prueba y error
    return json({ error: "Clave incorrecta" }, 401);
  }

  const accion = String(cuerpo.action ?? "");
  const p = (cuerpo.payload ?? {}) as Record<string, unknown>;
  const id = typeof p.id === "string" ? p.id : "";

  if (accion === "login") return json({ ok: true, rol });

  if (accion === "listar") {
    const r = await rest("/rest/v1/nw_inscripciones?select=*&order=created_at.desc");
    if (!r.ok) return json({ error: "No se pudieron leer las inscripciones" }, 500);
    return json({ filas: await r.json(), rol });
  }

  if (accion === "estado") {
    const estado = String(p.estado ?? "");
    if (!UUID.test(id) || !ESTADOS.includes(estado)) return json({ error: "Datos inválidos" }, 400);
    const r = await rest("/rest/v1/nw_inscripciones?id=eq." + id, {
      method: "PATCH",
      body: JSON.stringify({ estado }),
    });
    if (!r.ok) return json({ error: "No se pudo actualizar" }, 500);
    return json({ ok: true });
  }

  if (accion === "borrar") {
    if (!UUID.test(id)) return json({ error: "Datos inválidos" }, 400);
    const q = await rest("/rest/v1/nw_inscripciones?select=comprobante_path&id=eq." + id);
    const filas = q.ok ? await q.json() : [];
    const ruta = filas?.[0]?.comprobante_path;
    if (ruta) await rest("/storage/v1/object/" + BUCKET + "/" + ruta, { method: "DELETE" });
    const r = await rest("/rest/v1/nw_inscripciones?id=eq." + id, { method: "DELETE" });
    if (!r.ok) return json({ error: "No se pudo borrar" }, 500);
    return json({ ok: true });
  }

  if (accion === "comprobante_url") {
    if (!UUID.test(id)) return json({ error: "Datos inválidos" }, 400);
    const q = await rest("/rest/v1/nw_inscripciones?select=comprobante_path&id=eq." + id);
    const filas = q.ok ? await q.json() : [];
    const ruta = filas?.[0]?.comprobante_path;
    if (!ruta) return json({ error: "Esta inscripción no tiene comprobante" }, 404);
    const r = await rest("/storage/v1/object/sign/" + BUCKET + "/" + ruta, {
      method: "POST",
      body: JSON.stringify({ expiresIn: 900 }),
    });
    if (!r.ok) return json({ error: "No se pudo generar el enlace" }, 500);
    const data = await r.json();
    return json({ url: SB + "/storage/v1" + data.signedURL });
  }

  if (accion === "config_guardar") {
    const fila: Record<string, unknown> = { updated_at: new Date().toISOString() };
    for (const c of CAMPOS_TEXTO) {
      if (c in p) fila[c] = texto(p[c], c === "evento" ? 120 : 2000);
    }
    for (const c of CAMPOS_NUM) {
      if (c in p) {
        let n = Number(String(p[c] ?? "0").replace(",", "."));
        if (!isFinite(n) || n < 0) n = 0;
        fila[c] = c === "cupos_promo" ? Math.floor(Math.min(n, 100000)) : Math.min(n, 99999999);
      }
    }
    if ("abierto" in p) fila.abierto = p.abierto === true;
    if (!fila.evento && "evento" in p) fila.evento = "Funny Run";
    const r = await rest("/rest/v1/nw_config?id=eq.1", { method: "PATCH", body: JSON.stringify(fila) });
    if (!r.ok) return json({ error: "No se pudo guardar" }, 500);
    return json({ ok: true });
  }

  if (accion === "sponsor_guardar") {
    const nombre = texto(p.nombre, 60);
    if (!nombre) return json({ error: "Falta el nombre del sponsor" }, 400);
    let insta = texto(p.instagram, 200);
    if (insta && !/^https?:\/\//i.test(insta)) insta = "https://" + insta.replace(/^\/+/, "");
    if (id) {
      if (!UUID.test(id)) return json({ error: "Datos inválidos" }, 400);
      const r = await rest("/rest/v1/nw_sponsors?id=eq." + id, {
        method: "PATCH",
        body: JSON.stringify({ nombre, instagram: insta }),
      });
      if (!r.ok) return json({ error: "No se pudo guardar" }, 500);
    } else {
      const max = await rest("/rest/v1/nw_sponsors?select=orden&order=orden.desc&limit=1");
      const filas = max.ok ? await max.json() : [];
      const orden = Number(filas?.[0]?.orden ?? 0) + 10;
      const r = await rest("/rest/v1/nw_sponsors", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ nombre, instagram: insta, orden }),
      });
      if (!r.ok) return json({ error: "No se pudo agregar" }, 500);
    }
    return json({ ok: true });
  }

  if (accion === "sponsor_borrar") {
    if (!UUID.test(id)) return json({ error: "Datos inválidos" }, 400);
    const r = await rest("/rest/v1/nw_sponsors?id=eq." + id, { method: "DELETE" });
    if (!r.ok) return json({ error: "No se pudo borrar" }, 500);
    return json({ ok: true });
  }

  // La clave del equipo la puede cambiar cualquiera de los dos roles.
  if (accion === "cambiar_clave") {
    const nueva = typeof p.nueva === "string" ? p.nueva.trim() : "";
    if (nueva.length < 6 || nueva.length > 200) {
      return json({ error: "La clave del equipo tiene que tener entre 6 y 200 caracteres" }, 400);
    }
    if (await rolDe(nueva)) {
      return json({ error: "Esa clave ya está en uso. Elegí otra." }, 400);
    }
    const r = await rest("/rest/v1/nw_admin?id=eq.1", {
      method: "PATCH",
      body: JSON.stringify({ key_hash: await sha256hex(nueva) }),
    });
    if (!r.ok) return json({ error: "No se pudo cambiar la clave" }, 500);
    return json({ ok: true });
  }

  // La maestra solo la cambia quien entró con la maestra.
  if (accion === "cambiar_master") {
    if (rol !== "owner") {
      return json({ error: "Solo se puede cambiar entrando con la clave maestra" }, 403);
    }
    const nueva = typeof p.nueva === "string" ? p.nueva.trim() : "";
    if (nueva.length < 8 || nueva.length > 200) {
      return json({ error: "La clave maestra tiene que tener entre 8 y 200 caracteres" }, 400);
    }
    if (await rolDe(nueva)) {
      return json({ error: "Esa clave ya está en uso. Elegí otra." }, 400);
    }
    const r = await rest("/rest/v1/nw_admin?id=eq.1", {
      method: "PATCH",
      body: JSON.stringify({ master_hash: await sha256hex(nueva) }),
    });
    if (!r.ok) return json({ error: "No se pudo cambiar la clave maestra" }, 500);
    return json({ ok: true });
  }

  return json({ error: "Acción desconocida" }, 400);
}

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const esAdmin = url.pathname.replace(/\/+$/, "").endsWith("/admin");

  if (req.method === "OPTIONS") return json({ ok: true });

  if (esAdmin) {
    if (req.method !== "POST") return json({ error: "Usá POST" }, 405);
    try {
      return await manejarAdmin(req);
    } catch (e) {
      return json({ error: "Error del servidor: " + (e instanceof Error ? e.message : "desconocido") }, 500);
    }
  }

  return Response.redirect(PAGINA, 302);
});
