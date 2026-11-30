#!/usr/bin/env node
/* ───────────────────────── Aviso de nuevo hackatón ─────────────────────────
 * Envía el correo emails/nuevo-hackaton.html a todos los suscriptores activos de Supabase
 * usando la API transaccional de Brevo. Se ejecuta a mano, desde la máquina del equipo,
 * el día que se abre una convocatoria.
 *
 * Variables (en .env.notify, que NO se sube a git; ver .env.example):
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, BREVO_API_KEY,
 *   MAIL_FROM_EMAIL, MAIL_FROM_NAME, SITE_URL
 *
 * Uso:
 *   node scripts/notificar-hackaton.mjs --edicion "Gex Club Hackathon 2027" --fecha "20 de marzo de 2027" \
 *     --sede "Barranquilla" --enlace "https://gexclub.novatechdevelopment.com/hackathons/" \
 *     --resumen "48 horas para crear un videojuego en equipo."
 *   Por defecto es un ensayo: muestra a quién enviaría y guarda una vista previa, sin enviar nada.
 *   Añade --enviar para enviar de verdad. --solo correo@ejemplo.com envía solo a esa dirección.
 */

import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Carga .env.notify sin dependencias.
const envFile = path.join(root, ".env.notify");
if (existsSync(envFile)) {
  for (const line of (await readFile(envFile, "utf8")).split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback = "") => { const i = args.indexOf(`--${name}`); return i >= 0 && args[i + 1] ? args[i + 1] : fallback; };

const campaign = {
  EDICION: opt("edicion"),
  FECHA: opt("fecha", "Por anunciar"),
  SEDE: opt("sede", "Barranquilla"),
  ENLACE: opt("enlace", process.env.SITE_URL || "https://gexclub.novatechdevelopment.com"),
  RESUMEN: opt("resumen", "Abrimos inscripciones para una nueva edición del hackatón de GexClub."),
};
const SEND = flag("enviar");
const ONLY = opt("solo").toLowerCase();

const need = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "SITE_URL", ...(SEND ? ["BREVO_API_KEY", "MAIL_FROM_EMAIL"] : [])];
const missing = need.filter((k) => !process.env[k]);
if (!campaign.EDICION || missing.length) {
  console.error(!campaign.EDICION ? "Falta --edicion \"Nombre de la edición\"." : `Faltan variables: ${missing.join(", ")} (ponlas en .env.notify).`);
  process.exit(1);
}

const SB = process.env.SUPABASE_URL.replace(/\/$/, "");
const SITE = process.env.SITE_URL.replace(/\/$/, "");
const sbHeaders = {
  apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
  "Content-Type": "application/json",
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const template = await readFile(path.join(root, "emails", "nuevo-hackaton.html"), "utf8");
const render = (vars) => template.replace(/\{\{([A-Z_]+)\}\}/g, (_, k) => esc(vars[k] ?? ""));

// 1. Suscriptores activos
const res = await fetch(`${SB}/rest/v1/subscribers?select=email,unsubscribe_token&unsubscribed_at=is.null&order=created_at`, { headers: sbHeaders });
if (!res.ok) { console.error(`Supabase respondió ${res.status}: ${await res.text()}`); process.exit(1); }
let list = await res.json();
if (ONLY) list = list.filter((s) => s.email === ONLY);
console.log(`${list.length} suscriptor(es) activo(s)${ONLY ? ` (filtrado a ${ONLY})` : ""}.`);

const varsFor = (s) => ({ ...campaign, SITE_URL: SITE, BAJA: `${SITE}/?baja=${s.unsubscribe_token}` });

// 2. Ensayo: vista previa y lista
if (!SEND) {
  const preview = path.join(root, "emails", "vista-previa.html");
  await writeFile(preview, render(varsFor(list[0] || { unsubscribe_token: "TOKEN-DE-EJEMPLO" })));
  list.slice(0, 20).forEach((s) => console.log("  ·", s.email));
  if (list.length > 20) console.log(`  … y ${list.length - 20} más`);
  console.log(`\nEnsayo: no se envió nada. Vista previa en ${path.relative(root, preview)}. Usa --enviar para enviar.`);
  process.exit(0);
}

// 3. Envío real, uno por uno (cada correo lleva su propio enlace de baja)
const subject = `Convocatoria abierta: ${campaign.EDICION}`;
let sent = 0, failed = 0;
for (const s of list) {
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { email: process.env.MAIL_FROM_EMAIL, name: process.env.MAIL_FROM_NAME || "GexClub" },
      to: [{ email: s.email }],
      subject,
      htmlContent: render(varsFor(s)),
      headers: { "List-Unsubscribe": `<${varsFor(s).BAJA}>` },
      tags: ["hackaton"],
    }),
  });
  if (r.ok) {
    sent++;
    await fetch(`${SB}/rest/v1/subscribers?email=eq.${encodeURIComponent(s.email)}`, {
      method: "PATCH", headers: sbHeaders, body: JSON.stringify({ last_notified_at: new Date().toISOString() }),
    });
  } else {
    failed++;
    console.error(`  ✗ ${s.email}: Brevo ${r.status} ${await r.text()}`);
  }
  await new Promise((ok) => setTimeout(ok, 120)); // respeta el límite de la API
}

await fetch(`${SB}/rest/v1/campaigns`, { method: "POST", headers: sbHeaders, body: JSON.stringify({ edition: campaign.EDICION, recipients: sent }) });
console.log(`\nEnviados: ${sent}. Fallidos: ${failed}.`);
process.exit(failed ? 1 : 0);
