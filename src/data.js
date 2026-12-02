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

/* ───────────────────────── VISTAS OCULTAS ─────────────────────────
 * Contenido traído del sitio oficial (main-web/src/lib/content.js y páginas /about, /faq,
 * /community, /projects y /gexos). No aparece como sección del landing: se abre desde
 * botones en las tarjetas (ver src/views/).
 */

export const PROJECTS = [
  {
    slug: "gex-os",
    name: "GEX_OS — Terminal interactiva",
    description: "Terminal navegable dentro de la web: el núcleo de Gex Club con comandos reales, neofetch y lluvia digital.",
    longDescription: "Una terminal interactiva embebida en el sitio que convierte la visita en una experiencia de sistema operativo. Escribe help, explora el vault con ls y cat, consulta el estado de los hackatones y activa el modo matrix. Todo se alimenta del contenido central del sitio.",
    category: "software",
    tech: ["React", "Next.js 16", "Tailwind CSS", "Canvas"],
    developer: "duvan-altamar",
    repoUrl: "https://github.com/GexStudio-Team/GexClub-Page",
    accent: ["#0078FF", "#9DB8FF"],
    internal: "gexos",
  },
  {
    slug: "novavice-os97",
    name: "NovaVice OS97",
    description: "Asistente de admisiones con IA, inspirado en Vice City y Macintosh OS, construido con RAG híbrido.",
    longDescription: "Un asistente conversacional de admisiones que combina recuperación de información (RAG) con una interfaz de estética retro. El proyecto integra backend en FastAPI y frontend en Next.js 15.",
    category: "software",
    tech: ["FastAPI", "Next.js 15", "RAG híbrido", "IA"],
    developer: "brandon-carranza",
    repoUrl: "https://github.com/nastex123/NovaVice_os97",
    accent: ["#0078FF", "#6018F0"],
  },
  {
    slug: "codequest",
    name: "CodeQuest",
    description: "Plataforma educativa gamificada para aprender programación desde cero mediante microlecciones.",
    longDescription: "Un proyecto de diseño curricular y prototipado que plantea lecciones cortas, práctica inmediata, repaso de errores y gamificación no punitiva. Su primer currículo se enfoca en fundamentos de Lua.",
    category: "software",
    tech: ["HTML", "Lua 5.4", "Diseño instruccional", "Gamificación"],
    developer: "brandon-carranza",
    repoUrl: "https://github.com/nastex123/DuolingoProgramacion",
    accent: ["#6018F0", "#0078FF"],
  },
  {
    slug: "snake-love2d",
    name: "Snake Love2D — Dungeon Crawler",
    description: "Juego táctico de acción y sigilo que reinventa Snake en mazmorras de estética arcade cyberpunk.",
    longDescription: "Un dungeon crawler hecho con Love2D que combina combate, IA táctica, biomas procedurales, jefes, tienda de objetos, perfiles locales y shaders CRT/Bloom.",
    category: "videojuego",
    tech: ["Lua", "Love2D", "GLSL", "Pixel art"],
    developer: "brandon-carranza",
    repoUrl: "https://github.com/nastex123/Snake-with-Love2D",
    accent: ["#9DB8FF", "#6018F0"],
  },
];

export const ABOUT = {
  lead: "Gex Club — Global Ecosystem for eXcellence. Más que un club: una fundición de talento.",
  who: [
    "Somos una comunidad tecnológica donde personas de todas las edades desarrollan software, crean videojuegos y se conectan mediante retos y hackatones. No somos un club escolar: somos una comunidad que trata las ideas con el estándar de la industria.",
    "GEX nació de una convicción simple: el talento no tiene edad. Conectamos a personas apasionadas por la tecnología en un entorno donde pueden equivocarse, aprender rápido y construir cosas que importan.",
  ],
  invitation: "Somos una comunidad de jóvenes creadores, impulsada por y para adolescentes. No esperamos el futuro; lo programamos. Creamos un espacio libre y colaborativo donde experimentar no da miedo y el error es parte del proceso. Creemos que la tecnología se aprende construyendo cosas reales.",
  mission: "Abrir espacios para que personas de todas las edades desarrollen habilidades reales en software, videojuegos y solución de problemas, formando una comunidad de creadores tecnológicos.",
  vision: "Ser el ecosistema juvenil de referencia en Latinoamérica para el talento tecnológico, donde la excelencia no es un destino, sino el estándar.",
  philosophy: "Create. Learn. Collaborate. Excel. Cuatro verbos que ordenan todo lo que hacemos: crear sin pedir permiso, aprender sin techo, colaborar sin ego y sobresalir sin excusas.",
  values: [
    ["Excelencia técnica", "No basta con que funcione: tiene que ser excelente."],
    ["Colaboración real", "El trabajo en equipo es el multiplicador de talento."],
    ["Construir, no consumir", "Pasamos de usuarios a creadores de tecnología."],
    ["Entorno seguro", "Un espacio juvenil supervisado y profesional."],
  ],
  manifesto: "Building the future together. Create. Learn. Collaborate. Excel.",
  manifestoNote: "Estas no son palabras de marketing. Son el contrato que firmamos cada vez que abrimos un editor de código.",
  community: [
    ["Aprende", "Talleres, mentorías y práctica con proyectos reales."],
    ["Colabora", "Conoce personas con intereses distintos y arma equipo."],
    ["Comparte", "Presenta tus ideas, recibe feedback y mejora creando."],
  ],
  peers: "Conoce personas con intereses parecidos y construye conexiones reales. En Gex Club el valor no está solo en lo que se aprende, sino en con quién se aprende.",
};

export const FAQS = [
  ["¿Para quién es Gex Club?", "Para personas de todas las edades con curiosidad por el software, los videojuegos, el diseño y la creación digital."],
  ["¿Necesito experiencia previa?", "No. Puedes llegar desde cero; lo importante es tener ganas de aprender, crear y colaborar."],
  ["¿Cómo me inscribo a un hackatón?", "Cuando se abra una convocatoria, cada evento tendrá su propio formulario. Hoy no hay inscripciones abiertas: deja tu correo en el radar de la sección Hackatones y te avisamos. El Hackathon 2026 estuvo dirigido a jóvenes de 14 a 18 años."],
  ["¿Por qué solicitan datos de un acudiente?", "Solo se solicitan en actividades para menores de edad. Pedimos un contacto responsable y un número de emergencia para organizar el evento con mayor cuidado."],
  ["¿Cuánto cuesta participar?", "Las condiciones de cada actividad se anuncian antes de abrir sus inscripciones."],
];
