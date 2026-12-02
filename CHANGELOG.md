# CHANGELOG

Registro de cambios de GexClub v2. Las marcas de tiempo están en zona horaria `America/Bogota`.

## [Unreleased] — 2026-12-02 America/Bogota

### Contenido del sitio oficial como vistas ocultas

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Vault de proyectos (`#proyectos`, con filtros) y ficha de cada proyecto (`#proyecto-<slug>`): GEX_OS, NovaVice OS97, CodeQuest y Snake Love2D, con desarrollador y repositorio. | El sitio oficial tiene `/projects`; la v2 no mostraba el desarrollo tecnológico del equipo. |
| `feat` | Terminal GEX_OS (`#gexos`) con los comandos del original, `open <slug>` para abrir fichas y un comando `hackathon` que muestra el estado real (sin convocatorias abiertas). | Portar `/gexos` respetando la regla de no mostrar hackatones activos. |
| `feat` | Vista Nosotros (`#nosotros`): quiénes somos, misión, visión, filosofía, valores, manifiesto, comunidad en detalle (video y red de pares) y preguntas frecuentes (`#faq`). | Reúne `/about`, `/community` y `/faq` del sitio oficial. |
| `feat` | Accesos discretos en las tarjetas del bento (Videojuegos, Software y Comunidad), en el perfil del fundador y en el footer. El landing no cambia de largo ni el menú gana entradas. | Pedido del usuario: secciones ocultas a las que se entra desde un botón. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto, sin avisos. |
| Navegador (`localhost:5173`) | Las seis vistas cargan; `neofetch`, `hackathon` y `open codequest` funcionan; volver a `#ecosistema` baja a la sección; consola sin errores. |

## [Unreleased] — 2026-11-30 America/Bogota

### Perfiles de fundadores y avisos por correo

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Se agregaron las secciones Equipo y Contacto (iniciadas por opencode) y la vista `FounderPage` con los perfiles de Duvan Altamar (`#duvan-altamar`, con foto y video de presentación) y Brandon Carranza (`#brandon-carranza`, con su actividad en GitHub). El contenido viene de `main-web/src/lib/content.js`. | Llevar a la v2 las páginas internas de los fundadores del sitio oficial, con la paleta del logo. |
| `feat` | El botón "Unirse" salta la animación de La forja (`data-skip-forge`). Se restauraron los estilos del botón del menú, que se habían perdido. | Pedido del usuario. |
| `feat` | Base de suscriptores en Supabase (`supabase/schema.sql`), `src/lib/subscribe.js`, baja con `?baja=<token>`, plantilla `emails/nuevo-hackaton.html` y `scripts/notificar-hackaton.mjs` para enviar con Brevo. Formspree queda de respaldo. | Guardar los correos y avisar a todos cuando se abra un hackatón (ADR-005). |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto, sin avisos. |
| Render en servidor de `FounderPage` (2 perfiles) y `Equipo` | Sin errores; enlaces `#equipo` y entre perfiles correctos. |
| `node scripts/notificar-hackaton.mjs` sin configurar | Termina con el mensaje de qué falta, sin enviar nada. |
| Navegador | No verificado: no se pudo levantar el servidor local en esta sesión. |

## [Unreleased] — 2026-11-27 07:05 America/Bogota

### Entrega para otra máquina

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `docs` | Se creó `PROMPT-OTRA-PC.md` con el estado actual, las reglas, los pendientes y los comandos para continuar en otra PC. | Permitir retomar el trabajo sin perder decisiones ni contexto. |
| `release` | Se publicó `origin/v2` en el commit `2539c87` y se creó `origin/v2-entrega` apuntando al mismo estado. | Cumplir la entrega en una rama nueva sin modificar `main`. |

## [Unreleased] — 2026-11-27 02:50 America/Bogota

### Paleta alineada al logo y datos reales del sitio v0.4.0

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `refactor` | Se eliminó el verde lima `#B6FF3B` de `src/`, `tailwind.config.js` e `index.html`. La paleta canonical pasó a ser `#0078FF`, `#6018F0`, `#9DB8FF` y fondo `#01020A`, derivada del PNG oficial del logo. | El usuario detectó que el verde no pertenecía a la identidad visual. |
| `refactor` | Se renombraron los tokens `lime` a `secondary`/`violet` en CSS, Tailwind, Canvas 2D y Three.js; el emblema líquido ahora usa azul marca. | Mantener una sola semántica de color en toda la aplicación. |
| `data` | Se cargaron como reales la fecha, el horario, la sede en Barranquilla, el formato de game jam, el resumen y el correo `gexstudioteam@gmail.com`, tomados del sitio v0.4.0 y de la ficha pública de Luma. | Aprovechar información verificable sin reactivar convocatorias ni contadores. |
| `data` | Cifras, ganadores y fotos permanecen como `TEMP`; `LINKS.discord` sigue siendo placeholder porque no hay invitación pública. | El sitio oficial no publica resultados ni enlace de Discord; no se inventaron datos. |
| `docs` | Se agregaron `docs/ADR-004-paleta-y-datos-reales.md` y `docs/Informe-skills-agentes.md`, y se actualizaron `README.md`, `TODO.md`, `docs/Arquitectura.md` y `PROMPT-ANTIGRAVITY.md`. | Registrar la decisión de paleta, el origen de los datos y la investigación de skills. |
| `docs` | Se corrigieron las marcas de tiempo de las dos entradas anteriores a hora real de `America/Bogota`. | El registro indicaba UTC con la etiqueta de zona horaria local. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto, sin avisos. `three` 449,64 kB (117,14 kB gzip), `index` 56,39 kB, `icons` 9,10 kB, `react` 141,67 kB y CSS 30,96 kB. |
| Búsqueda de tokens en `src/` y `dist/` | Sin `B6FF3B`, `2F7BFF`, `rgba(182,255,59,…)`, `rgba(47,123,255,…)`, `lime`, `#050507` ni `#0a0a0f`. |
| Servidor de desarrollo `5173` | Sin errores en consola. Variables resueltas: `--accent #0078FF`, `--violet #6018F0`, `--secondary #9DB8FF`, `--bg #01020A`; fase “GexClub” activa al 28 % de la pista. |
| Build servido en `4173` | Sin errores en consola. Mismas variables y sede real visible en el DOM. |

### Informe externo y Discord

- Se compararon `mattpocock/skills`, `obra/superpowers` y `anthropics/skills`. Se recomendó `mattpocock/skills` (~333.800 stars, MIT) y se documentó en `docs/Informe-skills-agentes.md`. **No se descargó ni instaló nada**; queda pendiente la decisión del usuario.
- El formulario de registro de Discord se abrió, pero **no se completó ni se creó la cuenta** con `gexstudioteam@gmail.com`: faltó la fecha de nacimiento y Gmail aparece sin sesión iniciada para leer el código de verificación.

## [Unreleased] — 2026-11-27 02:40 America/Bogota

### Metal líquido → logo de GexClub en “La forja”

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Se portó a `src/components/LiquidForge.jsx` el tramo en el que la gota de metal líquido forma el emblema de GexClub, lo sostiene y vuelve a su forma, usando `THREE.Shape`, `ExtrudeGeometry`, `TessellateModifier` y `mergeVertices` importados desde npm. | Completar la sección con el tramo presente en el prototipo local `forja-logo.html`, sin volver a cargar scripts desde CDN. |
| `feat` | Se insertó la línea de tiempo `Q_LOGO = 0.22`, `W = 0.3`, `TOTAL = 1,3`, con la fase “GexClub” en `P = 0,27`, cámara frontal `LOGO_CAM` y pista de `830vh`. | Dar espacio al tramo nuevo y mantener el orden narrativo de las ocho fases. |
| `perf` | La deformación de vértices del logo se actualiza a 30 Hz mientras `k >= 0.999`; el render y la cámara siguen a 60 fps. La subdivisión es adaptativa en pantallas menores a 768 px. | Mantener el objetivo de 60 fps y reducir el coste durante la pausa del emblema. |
| `docs` | Se agregó `docs/ADR-003-logo-liquido.md` y se actualizaron `README.md`, `TODO.md`, `docs/Arquitectura.md` y `PROMPT-ANTIGRAVITY.md`. | Registrar la decisión técnica y dejar claro que el brief original describe el estado previo. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto, sin avisos. `three` 449,64 kB (117,14 kB gzip), `index` 55,99 kB, `icons` 9,10 kB, `react` 141,67 kB y CSS 31,13 kB. Sin referencias a `cdn.jsdelivr.net` en `dist/`. |
| Servidor de desarrollo `5173` | Sin errores en consola. Al 28 % de la pista, la fase activa es “GexClub”. Captura de pantalla del momento del logo guardada por el navegador. |
| Medición de cuadros en el tramo del logo | 58–60 fps tras limitar la deformación a 30 Hz durante la pausa; 60 fps antes y después del tramo. Medido en el navegador integrado. |
| Build servido en `4173` | Sin errores en consola; canvas activo y fase “GexClub” alcanzada al mismo punto de scroll. |

## [Unreleased] — 2026-11-27 02:05 America/Bogota

### Corrección: el cursor solo aparece cuando hay trabajo real

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `fix` | Se eliminó el recorrido animado, el seguimiento del puntero y el relay entre pestañas. El cursor ahora se dispara únicamente con `gx-work`, emitido por `server.watcher` cuando cambia un archivo real. | El usuario quiere ver al agente trabajar, no una animación en reposo. |
| `fix` | El cursor se muestra sobre la sección asociada al archivo (`Hero`, `Ecosistema`, `La forja`, `Hackatones`, `Comunidad`) con la etiqueta `AGENTE · EDITANDO <archivo>`, y se oculta a los 4,2 s sin cambios. | Hacer visible la edición real sin dejar artefactos permanentes. |
| `docs` | Se actualizaron `README.md`, `TODO.md` y `docs/Arquitectura.md` para reflejar el nuevo comportamiento. | Evitar documentación que describa el modo animado ya descartado. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| Estado en reposo | Tras recargar `http://127.0.0.1:5173/`: `activo:false`, opacidad `0`, sin `gxTourId` ni `gxHeartbeat`. |
| Cambio real en `TODO.md` | `window.__gxWorkCursor.historial` registró exactamente un evento (`TODO.md`), con etiqueta `AGENTE · EDITANDO TODO.md` y badge `TRABAJANDO EN TODO.md`. |
| Consola | Sin errores; solo el aviso informativo de React DevTools. |
| Build | Sin cambios respecto al build anterior; el cursor sigue fuera de `dist/`. |

## [Unreleased] — 2026-11-27 06:40 America/Bogota

### Cursores en vivo para la revisión en OpenCode

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Se agregó `src/cursorSync.js` y el plugin `gx-live-cursor-relay` en `vite.config.js` para sincronizar cursores entre pestañas mediante el WebSocket de HMR de Vite. | Permitir ver en el Review pane el cursor del agente moviéndose en tiempo real mientras construye la página. |
| `feat` | Cada cliente dibuja también su propio cursor, con nombre, color y anillo al hacer clic; el contador del overlay muestra los cursores en pantalla. | Que la pestaña observada muestre el movimiento, no solo el cursor ajeno. |
| `docs` | Se documentó el uso en `README.md`, `TODO.md` y `docs/Arquitectura.md`. | Mantener trazabilidad de una herramienta de desarrollo que no afecta al sitio publicado. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| Dos pestañas (`?cursor=AGENTE` y `?cursor=INVITADO`) | Sincronización bidireccional: ambas muestran los dos cursores en las mismas coordenadas y el contador `CURSORES EN VIVO · 2`. |
| Consola del navegador | Sin errores en ninguna de las dos pestañas. |
| `npm run build` | Correcto, sin avisos. `Select-String` sobre `dist/assets/*.js` no encuentra `gx-cursor` ni `gx-live-cursors`: el relay no entra en producción. |

## [Unreleased] — 2026-11-27 01:23 America/Bogota

### Estrategia de publicación

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | La rama local de trabajo pasa a llamarse `v2` y la publicación se realiza en `origin/v2`. | Evitar un push non-fast-forward sobre `gexclub_pasar/main`, que contiene el historial del sitio v0.4.0. |
| `docs` | Se actualizan `TODO.md` y `docs/Arquitectura.md` con la rama de publicación acordada. | Mantener trazabilidad entre la decisión, el repositorio local y GitHub. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| Rama local | `v2`, con los commits `6d641b7` y `47e9d66` más el commit documental de esta entrada. |
| Rama remota | `origin/v2` creada desde esta raíz. `origin/main` permanece en `67c1c33`. |

## [Unreleased] — 2026-11-27 01:20 America/Bogota

### División de chunks y versionado local

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `perf` | Se configuró `build.rollupOptions.output.manualChunks` en `vite.config.js` para separar `three`, `react`, `lucide-react` y el resto de dependencias. | Eliminar el aviso de chunk único mayor a 500 kB y permitir cachá independiente por dependencia. |
| `feat` | Se inicializó Git en `GexClub-v2` sobre la rama `main` y se configuró `origin` apuntando a `GexStudio-Team/gexclub_pasar`. | Versionar el proyecto v2 en el repositorio acordado. |
| `docs` | Se agregó `docs/ADR-002-division-chunks.md` y se actualizaron `README.md`, `TODO.md` y `docs/Arquitectura.md`. | Mantener documentación y trazabilidad sincronizadas con el código. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto, sin aviso de tamaño. Chunks: `three` 417,53 kB, `react` 141,67 kB, app 52,96 kB, `icons` 9,10 kB y CSS 31,11 kB. |
| Build servido en `http://127.0.0.1:4173/` | Correcto. Secciones y canvas de “La forja” activos; sin errores en consola. |
| Servidor de desarrollo en `http://127.0.0.1:5173/` | Correcto tras el reinicio provocado por el cambio de `vite.config.js`; sin errores en consola. |
| Estado Git | Commit local `6d641b7` con 34 archivos y árbol limpio. Sin push: `gexclub_pasar/main` contiene un commit previo con historial no relacionado. |

### Deuda detectada

- El remoto `gexclub_pasar/main` ya contiene `deploy/` y `codigo-completo/`. Publicar esta raíz requiere decidir entre rama nueva, fusión de historiales o repositorio separado.

## [Unreleased] — 2026-11-27 01:06 America/Bogota

### Datos provisionales y Formspree

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Se completaron sede, resumen, cifras, ganadores, logros, aliados y tres fotos con valores `TEMP` claramente marcados, y se agregó `note` de provisionalidad en tarjeta y modal. | El usuario autorizó datos temporales para continuar sin bloquear el desarrollo. |
| `feat` | La galería del modal ahora consume `PAST_EDITION.photos`; muestra placeholders ámbar o imágenes reales según el valor. | Permitir reemplazar las fotos sin editar el componente. |
| `feat` | `LINKS.discord` quedó como placeholder no navegable y con aviso ámbar en Comunidad. | Evitar enlaces rotos mientras no exista la invitación real. |
| `feat` | `AlertForm` envía correos a Formspree mediante `VITE_FORMSPREE_ENDPOINT`, con estados `idle`, `error`, `sending`, `done` y `config`. | Sustituir la confirmación local por integración real configurable. |
| `feat` | Se copió el logo oficial a `public/brand/gex-mark-dark-square.png` y `BRAND.logoMark` usa la ruta local. | Eliminar dependencia de la URL externa para el logo. |
| `fix` | Se ignoró `public/` en el watcher de Vite. | Evitar el error `EBUSY` al copiar archivos estáticos con el servidor activo. |
| `docs` | Se agregó `.env.example` y se actualizaron `README.md`, `TODO.md` y `docs/Arquitectura.md`. | Mantener documentación y configuración sincronizadas con el código. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto. |
| Envio con correo inválido | Muestra “Revisa el formato del correo.” Sin errores en consola. |
| Envio con correo válido sin endpoint | Muestra aviso ámbar de `VITE_FORMSPREE_ENDPOINT`; no realiza fetch ni genera errores. |
| Modal de memoria | Muestra aviso de datos provisionales y tres fotos `TEMP`; sin botón de inscripción. |
| Logo local | Servido desde `/brand/gex-mark-dark-square.png`; sin errores en consola. |

## [Unreleased] — 2026-11-27 00:53 America/Bogota

### Migración a Vite

| Tipo | Qué | Por qué |
| --- | --- | --- |
| `feat` | Se creó un proyecto Vite + React 18 + Tailwind CSS 3 + lucide-react + Three.js 0.147.0. | Convertir el prototipo de un único JSX en un proyecto real, mantenible y compilable. |
| `refactor` | Se dividió `GexClubV2.jsx` en `src/App.jsx`, `src/data.js`, `src/hooks.js` y componentes en `src/components/`. | Separar datos, hooks y UI para reducir acoplamiento y facilitar futuras ediciones. |
| `refactor` | Se movió `GLOBAL_CSS` a `src/index.css` junto con las directivas de Tailwind. | Mantener los estilos globales en el lugar que corresponde al proyecto Vite. |
| `refactor` | Se sustituyó `ensureThree()` por imports estáticos de `three`, `RoomEnvironment` y `RoundedBoxGeometry`. | Eliminar la carga remota de scripts y fijar la versión de Three.js mediante npm. |
| `docs` | Se agregaron `README.md`, `TODO.md`, `docs/Arquitectura.md` y `docs/ADR-001-migracion-vite.md`. | Cumplir la política de documentación continua y dejar trazable la decisión arquitectónica. |

### Verificación

| Prueba | Resultado |
| --- | --- |
| `npm run build` | Correcto. 1590 módulos transformados; único aviso no bloqueante de chunk mayor a 500 kB. |
| Carga de `http://127.0.0.1:5173/` | Correcta. Sin mensajes de error en consola. |
| Scroll hasta “La forja” | Correcto. Canvas presente y fases activas; sin errores en consola. |
| Apertura y cierre del modal de memoria | Correcta. Etiqueta `FINALIZADO • EDICIÓN PASADA` visible; sin errores en consola. |

### Deuda detectada

- Los iconos `GithubIcon` e `InstagramIcon` siguen siendo logos de terceros. Se conservaron para no mezclar la migración con un cambio visual; requieren confirmación antes de sustituirlos por iconos genéricos.
- `dist/` existe como resultado del build; está ignorado por Git mediante `.gitignore`.
