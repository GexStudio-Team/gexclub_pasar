/* ───────────────────────── SUSCRIPCIÓN A ALERTAS DE HACKATÓN ─────────────────────────
 * Guarda el correo de quien pide aviso de la próxima edición.
 *
 * Proveedor principal: Supabase (tabla `subscribers`, ver supabase/schema.sql).
 *   VITE_SUPABASE_URL=https://xxxx.supabase.co
 *   VITE_SUPABASE_ANON_KEY=eyJ...   (clave pública "anon"; la tabla solo permite INSERT)
 * Respaldo: Formspree (VITE_FORMSPREE_ENDPOINT), que solo reenvía el correo a la bandeja del club.
 *
 * El envío masivo cuando se abre un hackatón lo hace scripts/notificar-hackaton.mjs desde una
 * máquina del equipo, nunca desde el navegador.
 */

const env = import.meta.env;
const SUPABASE_URL = (env.VITE_SUPABASE_URL || "").trim().replace(/\/$/, "");
const SUPABASE_ANON_KEY = (env.VITE_SUPABASE_ANON_KEY || "").trim();
const FORMSPREE_ENDPOINT = (env.VITE_FORMSPREE_ENDPOINT || "").trim();

const hasSupabase = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(SUPABASE_URL) && SUPABASE_ANON_KEY.length > 20;
const hasFormspree = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(FORMSPREE_ENDPOINT);

/** "supabase" | "formspree" | null */
export const subscribeProvider = hasSupabase ? "supabase" : hasFormspree ? "formspree" : null;

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Registra el correo. Devuelve { ok: true } o { ok: false, reason }.
 * Un correo repetido cuenta como éxito: la persona ya está en la lista.
 */
export async function subscribe(email, source = "web-v2:hackatones") {
  const clean = email.trim().toLowerCase();
  if (!isValidEmail(clean)) return { ok: false, reason: "invalid" };
  if (!subscribeProvider) return { ok: false, reason: "config" };

  try {
    if (subscribeProvider === "supabase") {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/subscribers`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ email: clean, source }),
      });
      if (res.ok || res.status === 409) return { ok: true };
      return { ok: false, reason: `supabase-${res.status}` };
    }

    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ email: clean, source, _subject: "Nueva alerta GexClub" }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: `formspree-${res.status}` };
  } catch {
    return { ok: false, reason: "network" };
  }
}

/** Baja con el token que trae cada correo (?baja=<token>). Solo funciona con Supabase. */
export async function unsubscribe(token) {
  if (subscribeProvider !== "supabase" || !/^[0-9a-f-]{36}$/i.test(token)) return { ok: false };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/unsubscribe`, {
      method: "POST",
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    return { ok: res.ok && (await res.json()) === true };
  } catch {
    return { ok: false };
  }
}
