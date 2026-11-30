/* ───────────────────────── DATOS EDITABLES ───────────────────────── */

export const BRAND = {
  logoMark: "/brand/gex-mark-dark-square.png",
  tagline: "Forjamos el futuro construyendo software, videojuegos y comunidad, juntos.",
  motto: "Create. Learn. Collaborate. Excel.",
};

export const LINKS = {
  discord: "[ COMPLETAR: invitación real a Discord ]",
  instagram: "https://www.instagram.com/joingexclub/",
  github: "https://github.com/GexStudio-Team",
  contacto: "#contacto",
  email: "mailto:gexstudioteam@gmail.com",
};

// Edición 01 (ya finalizada). Fecha, horario, sede y formato verificados en el
// sitio oficial v0.4.0 y en la ficha pública de Luma. Los valores "TEMP" siguen
// pendientes de confirmación y no deben presentarse como datos reales.
export const PAST_EDITION = {
  edition: "Edición 01",
  title: "Gex Club Hackathon 2026",
  subtitle: "Crea el Futuro",
  date: "31 de octubre de 2026",
  time: "8:30 a. m. – 6:30 p. m.",
  location: "Institución Educativa Distrital Castillo de la Alboraya · Barranquilla",
  summary:
    "Un día para idear y crear soluciones tecnológicas junto a otros jóvenes creadores. Game jam de desarrollo de videojuegos: diseña, programa y publica tu propia experiencia jugable. Primera edición, pensada para jóvenes entre 14 y 18 años.",
  stats: [
    { value: "[ TEMP: participantes ]", label: "Participantes" },
    { value: "[ TEMP: equipos ]", label: "Equipos" },
    { value: "[ TEMP: proyectos ]", label: "Proyectos entregados" },
    { value: "10 h", label: "De construcción" },
  ],
  winners: [
    { place: "1.er lugar", team: "[ TEMP: Equipo A ]", project: "[ TEMP: Proyecto A ]" },
    { place: "2.º lugar", team: "[ TEMP: Equipo B ]", project: "[ TEMP: Proyecto B ]" },
    { place: "3.er lugar", team: "[ TEMP: Equipo C ]", project: "[ TEMP: Proyecto C ]" },
  ],
  highlights: [
    "Primer encuentro de Gex Club: las primeras ideas salieron de aquí.",
    "Talleres, mentorías y proyectos reales.",
    "Formato: game jam de desarrollo de videojuegos.",
  ],
  partners: "GexStudio (organización) · Institución Educativa Distrital Castillo de la Alboraya (sede)",
  photos: [
    "[ TEMP: foto 1 — ruta o URL ]",
    "[ TEMP: foto 2 — ruta o URL ]",
    "[ TEMP: foto 3 — ruta o URL ]",
  ],
  note: "[ DATOS REALES: fecha, horario, sede y formato tomados del sitio oficial y de Luma. Cifras, ganadores, jurado y fotos siguen pendientes. ]",
};

/* Perfiles del equipo fundador. Contenido tomado del sitio oficial (src/lib/content.js de main-web).
 * Cada perfil se abre en su propia vista con el hash #<slug> (ver src/components/FounderPage.jsx). */
export const TEAM = [
  {
    slug: "duvan-altamar",
    kind: "founder",
    name: "Duvan Altamar",
    role: "Fundador · GexStudio Team",
    desc: "Creador del ecosistema Gex Club y del equipo GexStudio Team. Diseñó y desarrolló la terminal GEX_OS, y lidera la visión técnica y de comunidad del club.",
    intro: "Creador del ecosistema Gex Club: comunidad, marca, web y eventos. Diseñó y desarrolló la terminal GEX_OS dentro de GexStudio Team.",
    photo: "/brand/foto-duvan-altamar.jpeg",
    video: "/brand/video-fundador.mp4",
    roles: [
      "Joven Creativo 2025",
      "Técnico en Sistemas Informáticos — IUB Universidad de Barranquilla 2026",
      "Candidato a CLJ · Consejos Locales de Juventud 2025",
      "Líder de transformación · Activo 2026",
      "Fundador de GEX Studio y Gex Club",
      "Programador joven con iniciativa",
    ],
    leadership: [
      "Construyó Gex Club desde cero: comunidad, marca y visión de ecosistema tecnológico juvenil.",
      "Lidera el equipo de GEX Studio Team y coordina los proyectos del vault.",
      "Define el estándar de calidad: Create. Learn. Collaborate. Excel. y el hackathon 2026.",
    ],
    tech: [
      "Diseñó y desarrolló GEX_OS: la terminal interactiva embebida en el sitio.",
      "Arquitectura frontend del ecosistema Gex Club (Next.js 16, Tailwind 4, React 19).",
      "Sistemas de contenido centralizado y export estático para la web de la comunidad.",
    ],
    showcase: ["GEX_OS", "Next.js 16", "Tailwind 4", "Español"],
    about: "Fundador y desarrollador de GexStudio Team. Combina arquitectura frontend, sistemas de contenido y visión de comunidad para construir el ecosistema tecnológico juvenil de Gex Club.",
    links: [
      { type: "instagram", label: "@duvanltbaq", href: "https://www.instagram.com/duvanltbaq/" },
      { type: "github", label: "GexStudio-Team", href: "https://github.com/GexStudio-Team" },
      { type: "email", label: "gexstudioteam@gmail.com", href: "mailto:gexstudioteam@gmail.com" },
    ],
  },
  {
    slug: "brandon-carranza",
    kind: "cofounder",
    name: "Brandon Carranza Rangel",
    role: "Co-fundador · GexStudio Team",
    desc: "Co-fundador de GexStudio Team. Trabaja en experiencias con IA, plataformas de aprendizaje y videojuegos con identidad propia.",
    intro: "Construye productos que cruzan inteligencia artificial, educación tecnológica y experiencias de videojuego.",
    timeline: [
      {
        date: "31 ago 2026",
        title: "NovaVice OS97",
        detail: "Evolucionó la interfaz retro del asistente de admisiones con IA, ajustando animaciones ambientales y configuración del frontend.",
        url: "https://github.com/nastex123/NovaVice_os97/commit/a7c5a52f3237d20c38b2483966cbb395e4d3c9d8",
      },
      {
        date: "30 ago 2026",
        title: "CodeQuest",
        detail: "Incorporó el módulo de variables y tipos de datos, un sistema formativo de errores y prototipos interactivos para el aprendizaje de Lua.",
        url: "https://github.com/nastex123/DuolingoProgramacion/commit/c55d77e92392cf6d09a0b0d8e93490f3cd1a6fa2",
      },
      {
        date: "30 ago 2026",
        title: "Snake Love2D",
        detail: "Integró una nueva entrega del dungeon crawler de acción táctica construido con Lua y Love2D.",
        url: "https://github.com/nastex123/Snake-with-Love2D/commit/87d5ac436e37890a128363183fda307b12374142",
      },
    ],
    links: [
      { type: "github", label: "nastex123", href: "https://github.com/nastex123" },
      { type: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/brandon-carranza-rangel-0816a3379" },
      { type: "email", label: "brandonr.nas@gmail.com", href: "mailto:brandonr.nas@gmail.com" },
    ],
  },
];

export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "ecosistema", label: "Ecosistema" },
  { id: "hackatones", label: "Hackatones" },
  { id: "comunidad", label: "Comunidad" },
  { id: "equipo", label: "Equipo" },
  { id: "contacto", label: "Contacto" },
];
