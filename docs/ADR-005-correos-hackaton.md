# ADR-005 · Base de suscriptores y avisos de nuevo hackatón

**Estado:** propuesto e implementado en código; falta crear las cuentas (Supabase y Brevo).
**Fecha:** 2026-11-30

## Problema

La sección Hackatones pide el correo de quien quiere enterarse de la próxima edición. Hasta ahora ese correo iba a Formspree, que solo lo reenvía a la bandeja del club. Así no hay una lista ordenada, no se puede escribir a todos a la vez y nadie puede darse de baja por su cuenta.

## Opciones evaluadas

| Opción | Cómo funciona | Costo inicial | A favor | En contra |
| --- | --- | --- | --- | --- |
| **A. Supabase + Brevo (elegida)** | La web guarda el correo en una tabla de Supabase. El día que se abre un hackatón, un script envía el aviso con la API de Brevo. | Gratis: Supabase (500 MB) y Brevo (300 correos al día). | Los datos son del club, la baja es automática, el diseño del correo es propio y se puede cambiar de proveedor de correo sin perder la lista. | Hay que ejecutar un comando para enviar y cuidar la clave `service_role`. |
| B. Solo Brevo (o Mailchimp) | El formulario agrega el contacto a una lista de Brevo y la campaña se arma en su editor visual. | Gratis hasta 300 al día (Brevo) o 500 contactos (Mailchimp). | Sin código para enviar: todo se hace en el panel. | Agregar contactos desde la web exige un formulario incrustado de Brevo o un backend propio, porque la clave de API no puede ir en el navegador. La lista queda dentro del proveedor. |
| C. Formspree + Google Sheets | Formspree guarda los envíos y se exportan a una hoja para enviar a mano. | Gratis hasta 50 envíos al mes. | Cero configuración. | Envío manual, sin baja automática, y el límite gratuito es bajo. |
| D. Supabase + Resend | Igual que A, pero el correo sale por Resend. | Gratis: 100 al día y 3.000 al mes. | API moderna y buena entrega. | Pide verificar un dominio propio para enviar. |

## Decisión

Opción **A**. Formspree queda como respaldo: si no hay variables de Supabase, el formulario sigue usando Formspree. Si nada está configurado, muestra el aviso ámbar de configuración.

## Qué quedó construido

| Archivo | Para qué |
| --- | --- |
| `supabase/schema.sql` | Tabla `subscribers` con correo único, origen, token de baja y fecha del último aviso. Tabla `campaigns` para registrar cada envío y función `unsubscribe(token)`. La seguridad por filas deja a la web solo **insertar**: no puede leer la lista. |
| `src/lib/subscribe.js` | `subscribe(email)` guarda en Supabase o, si no hay, en Formspree. Un correo repetido cuenta como éxito. También trae `unsubscribe(token)`. |
| `src/components/Hackatones.jsx` | El formulario usa `subscribe()` y muestra el aviso de tratamiento de datos (Ley 1581 de 2012). |
| `src/components/BajaNotice.jsx` | Si la web se abre con `?baja=<token>`, procesa la baja y lo confirma en pantalla. |
| `emails/nuevo-hackaton.html` | Plantilla del correo con los colores del logo, botón a la convocatoria y enlace de baja. |
| `scripts/notificar-hackaton.mjs` | Lee los suscriptores activos y envía el aviso con Brevo, uno por uno y cada uno con su enlace de baja. Por defecto hace un ensayo: muestra la lista y guarda `emails/vista-previa.html` sin enviar nada. |

## Cómo ponerlo en marcha

1. **Supabase:** crear un proyecto gratis en supabase.com. En el editor SQL, pegar y ejecutar `supabase/schema.sql`. Copiar la URL y la clave `anon` a `.env.local` como `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
2. **Brevo:** crear la cuenta, verificar `gexstudioteam@gmail.com` como remitente y generar una clave de API.
3. Crear `.env.notify` en la raíz (ya está en `.gitignore`) con las variables que lista `.env.example`.
4. El día que se abra un hackatón, hacer primero un ensayo:

   ```
   node scripts/notificar-hackaton.mjs --edicion "Gex Club Hackathon 2027" --fecha "20 de marzo de 2027" --sede "Barranquilla" --enlace "https://gexclub.novatechdevelopment.com/hackathons/"
   ```

5. Revisar `emails/vista-previa.html`, enviarse una prueba con `--enviar --solo tu@correo.com` y, si todo se ve bien, enviar a todos con `--enviar`.

## Ideas para después

- **Doble confirmación (double opt-in):** enviar un correo de "confirma tu suscripción" antes de agregar a alguien a la lista. Mejora la entrega y evita que alguien inscriba correos ajenos.
- **Envío automático:** en lugar del comando, una Edge Function de Supabase que se dispare al marcar una edición como "abierta" en una tabla `editions`.
- **Segmentos:** preguntar en el formulario el interés (videojuegos, software, diseño) para enviar retos según el perfil.
- **Recordatorios:** un segundo correo 48 horas antes del cierre de inscripciones, solo a quien no se ha inscrito.
