import React, { useCallback, useEffect, useRef, useState } from "react";
import { TerminalSquare } from "lucide-react";
import { LINKS, PAST_EDITION, PROJECTS } from "../data";
import { SubPage } from "./SubPage";

/* ───────────────────────── GEX_OS ─────────────────────────
 * Terminal interactiva del sitio oficial (diseñada por Duvan Altamar), adaptada a la v2:
 * paleta del logo y comando "hackathon" que respeta el estado real (sin convocatorias abiertas).
 */

const PROMPT = "guest@gexclub:~$";
const pad = (s, n) => (s.length >= n ? s : s + " ".repeat(n - s.length));

const ASCII = String.raw`
   ▄▄▄▄▄▄▄            ▄▄▄▄▄▄▄
  ███████▌           ███████▌
  ▀▀▀▀▀▀▀           ▀▀▀▀▀▀▀
   ▄▄▄▄▄▄▄            ▄▄▄▄▄▄▄
  ███████▌    ▄▄▄▄    ███████▌
  ▀▀▀▀▀▀▀    ██████   ▀▀▀▀▀▀▀
   ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
  ██████████████████████████
  ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀`;

const L = {
  t: (text, tone = "default") => ({ text, tone }),
  gap: () => ({ text: "", tone: "gap" }),
  hl: (text) => ({ text, tone: "primary" }),
  err: (text) => ({ text, tone: "error" }),
  dim: (text) => ({ text, tone: "dim" }),
  brand: (text) => ({ text, tone: "brand" }),
};

const HELP = [
  ["help", "Muestra todos los comandos"],
  ["ls", "Lista los proyectos del vault"],
  ["cat <slug>", "Detalle de un proyecto"],
  ["open <slug>", "Abre la ficha del proyecto"],
  ["hackathon", "Estado de los hackatones"],
  ["social", "Redes de Gex Club"],
  ["contacto", "Correo de contacto"],
  ["whoami", "Identidad del visitante"],
  ["neofetch", "Identidad del sistema (con logo ASCII)"],
  ["matrix", "Lluvia digital (ESC para salir)"],
  ["sudo", "Elevar privilegios… o no"],
  ["clear", "Limpiar la terminal"],
  ["exit", "Volver a la web"],
];

const RUN = {
  help: () => [L.brand("GEX_OS v2.0 — comandos disponibles"), L.gap(), ...HELP.map(([c, d]) => L.t(`  ${pad(c, 18)}${d}`)), L.gap(), L.dim("Sugerencia: TAB autocompleta y ↑/↓ recorre el historial.")],
  ls: () => [L.brand("// the_vault — proyectos"), L.gap(), ...PROJECTS.map((p) => L.t(`  ${pad(p.slug, 18)}${pad(p.category, 12)}${p.name}`)), L.gap(), L.dim(`  ${PROJECTS.length} proyecto(s) · usa "cat <slug>" u "open <slug>".`)],
  cat: ([slug = ""]) => {
    const p = PROJECTS.find((x) => x.slug === slug.toLowerCase());
    if (!slug) return [L.err('Uso: cat <slug>. Prueba "ls" para ver los slugs.')];
    if (!p) return [L.err(`// "${slug}" no existe en el vault.`), L.dim('Usa "ls" para listar los proyectos.')];
    return [L.hl("// " + p.name), L.t(p.longDescription), L.gap(), L.t(`  Categoría : ${p.category}`), L.t(`  Tecnología: ${p.tech.join(", ")}`), L.gap(), L.hl("  Repo: " + p.repoUrl)];
  },
  open: ([slug = ""]) => {
    const p = PROJECTS.find((x) => x.slug === slug.toLowerCase());
    if (!p) return [L.err('Uso: open <slug>. Prueba "ls".')];
    return [{ tone: "nav", href: `#proyecto-${p.slug}` }];
  },
  hackathon: () => [
    L.brand("// radar de hackatones"),
    L.gap(),
    L.t("  Convocatorias abiertas : ninguna"),
    L.t("  Inscripciones         : cerradas"),
    L.t("  Próxima temporada     : en preparación"),
    L.gap(),
    L.hl(`// ${PAST_EDITION.title} — ${PAST_EDITION.subtitle}`),
    L.t(`  Fecha  : ${PAST_EDITION.date}`),
    L.t(`  Horario: ${PAST_EDITION.time}`),
    L.t("  Estado : finalizado · edición pasada"),
    L.gap(),
    L.dim("  Deja tu correo en el radar de la sección Hackatones para recibir el aviso."),
  ],
  social: () => [L.brand("// redes"), L.gap(), L.t(`  Instagram : ${LINKS.instagram}`), L.t(`  GitHub    : ${LINKS.github}`)],
  contacto: () => [L.brand("// contacto y alianzas"), L.gap(), L.t(`  Correo: ${LINKS.email.replace("mailto:", "")}`), L.dim("  Respuesta en máximo 48 h — forjando el futuro juntos.")],
  whoami: () => [L.hl("guest"), L.t("  Visitante de Gex Club · EST. 2025"), L.t("  Filosofía: Create. Learn. Collaborate. Excel."), L.t("  Estado   : apto para construir")],
  neofetch: () => [
    L.brand(ASCII), L.gap(),
    L.t(`  ${pad("Usuario", 13)}guest@gex-club`),
    L.t(`  ${pad("Sistema", 13)}GEX_OS v2.0 [WEB]`),
    L.t(`  ${pad("Shell", 13)}gex-sh (react 18)`),
    L.t(`  ${pad("Ecosistema", 13)}Global Ecosystem for eXcellence`),
    L.t(`  ${pad("Fundado", 13)}EST. 2025`),
    L.t(`  ${pad("Proyectos", 13)}${PROJECTS.length}`),
    L.t(`  ${pad("Hackathons", 13)}1 finalizado · 0 activos`),
  ],
  matrix: () => [{ tone: "matrix" }],
  sudo: () => [L.err("Permission denied..."), L.gap(), L.brand("  Buen intento, pero en Gex Club los privilegios"), L.brand("  se ganan con código. 🤝")],
  clear: () => [{ tone: "clear" }],
  exit: () => [{ tone: "nav", href: "#inicio" }],
  pwd: () => [L.t("/home/guest/gex-club")],
  date: () => [L.t(new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" }))],
};
const ALIAS = { "?": "help", lista: "ls", proyectos: "ls", abrir: "open", evento: "hackathon", eventos: "hackathon", redes: "social", correo: "contacto", salir: "exit", cerrar: "exit" };
const ALL = [...Object.keys(RUN), ...Object.keys(ALIAS)];

const TONE = {
  default: "text-white/85", primary: "text-[#0078FF]", error: "text-red-400", dim: "text-white/40", brand: "text-[#9DB8FF]",
};

const WELCOME = [
  L.gap(),
  L.brand("╔══════════════════════════════════════════════╗"),
  L.brand("║        GEX_OS v2.0 — Gex Club Terminal        ║"),
  L.brand("║   Global Ecosystem for eXcellence · EST. 2025 ║"),
  L.brand("╚══════════════════════════════════════════════╝"),
  L.gap(),
  L.t("Bienvenido al núcleo de Gex Club."),
  L.dim('Escribe "help" para ver los comandos disponibles.'),
  L.gap(),
];

function MatrixRain({ onExit }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d"), fs = 16, glyphs = "アイウエオカキクケコサシスセソ0123456789ABCDEF";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, drops = [];
    const resize = () => { c.width = innerWidth; c.height = innerHeight; drops = Array.from({ length: Math.ceil(c.width / fs) }, () => Math.floor((Math.random() * -c.height) / fs)); };
    resize(); addEventListener("resize", resize);
    const frame = () => {
      ctx.fillStyle = "rgba(1,2,10,0.08)"; ctx.fillRect(0, 0, c.width, c.height); ctx.font = `${fs}px monospace`;
      drops.forEach((d, i) => {
        ctx.fillStyle = i % 7 === 0 ? "#9DB8FF" : "rgba(0,120,255,0.85)";
        ctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * fs, d * fs);
        if (d * fs > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      });
      raf = requestAnimationFrame(frame);
    };
    if (reduced) { ctx.fillStyle = "#01020A"; ctx.fillRect(0, 0, c.width, c.height); } else frame();
    const onKey = (e) => e.key === "Escape" && onExit();
    addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("keydown", onKey); };
  }, [onExit]);
  return (
    <div className="fixed inset-0 z-[120] bg-[#01020A]">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" onClick={onExit} aria-hidden />
      <p className="mono pointer-events-none fixed inset-x-0 bottom-6 text-center text-xs uppercase tracking-widest text-[#9DB8FF]/80">[ ESC o clic para volver a la terminal ]</p>
    </div>
  );
}

function Terminal() {
  const [lines, setLines] = useState(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const [matrix, setMatrix] = useState(false);
  const inputRef = useRef(null), bodyRef = useRef(null);

  useEffect(() => { inputRef.current?.focus({ preventScroll: true }); }, [matrix]);
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  const submit = () => {
    const raw = input.trim();
    setInput("");
    if (!raw) { setLines((p) => [...p, { tone: "cmd", text: PROMPT }]); return; }
    const [cmd, ...args] = raw.split(/\s+/);
    const key = ALIAS[cmd.toLowerCase()] || cmd.toLowerCase();
    const out = RUN[key] ? RUN[key](args) : [L.err(`gex-sh: ${cmd}: comando no encontrado`), L.dim('Escribe "help" para ver los comandos disponibles.')];
    setHistory((h) => [...h, raw]); setHIdx(-1);
    const action = out.find((o) => ["matrix", "clear", "nav"].includes(o.tone));
    if (action?.tone === "clear") { setLines([]); return; }
    setLines((p) => [...p, { tone: "cmd", text: `${PROMPT} ${raw}` }, L.gap(), ...out.filter((o) => o.text !== undefined)]);
    if (action?.tone === "matrix") setMatrix(true);
    if (action?.tone === "nav") setTimeout(() => { window.location.hash = action.href; }, 250);
  };

  const onKey = (e) => {
    if (e.key === "Enter") submit();
    else if (e.key === "ArrowUp") {
      e.preventDefault(); if (!history.length) return;
      const i = hIdx === -1 ? history.length - 1 : Math.max(0, hIdx - 1); setHIdx(i); setInput(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault(); if (hIdx === -1) return;
      const i = hIdx + 1; if (i >= history.length) { setHIdx(-1); setInput(""); return; } setHIdx(i); setInput(history[i]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const part = input.trim().toLowerCase(); if (!part) return;
      const m = ALL.find((c) => c.startsWith(part) && c !== part); if (m) setInput(m + " ");
    }
  };

  const closeMatrix = useCallback(() => setMatrix(false), []);
  if (matrix) return <MatrixRain onExit={closeMatrix} />;

  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl border border-white/[.08] bg-[#04060f]/90 shadow-[0_30px_80px_-30px_rgba(0,120,255,.45)]"
      style={{ height: "min(72vh, 720px)", minHeight: 420 }} onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <div className="flex items-center gap-2 border-b border-white/[.07] bg-white/[.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" /><span className="h-3 w-3 rounded-full bg-[#febc2e]/80" /><span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        <span className="mono ml-3 text-[11px] uppercase tracking-widest text-white/40">gex_os — gex-sh</span>
        <span className="mono ml-auto hidden text-[10px] text-white/30 sm:inline">TAB autocompleta · ↑/↓ historial</span>
      </div>
      <div ref={bodyRef} className="mono flex-1 overflow-y-auto px-5 py-4 text-[13px] leading-[1.7]" role="log" aria-live="polite">
        {lines.map((l, i) =>
          l.tone === "gap" ? <div key={i} className="h-2" /> :
          l.tone === "cmd" ? <div key={i} className="whitespace-pre-wrap text-[#0078FF]">{l.text}</div> :
          <div key={i} className={`whitespace-pre-wrap ${TONE[l.tone] || TONE.default}`}>{l.text}</div>)}
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-[#0078FF]">{PROMPT}</span>
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey}
            autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Comando de GEX_OS"
            className="mono min-w-0 flex-1 bg-transparent text-white/90 caret-[#9DB8FF] outline-none" />
        </div>
      </div>
      <div className="mono flex items-center justify-between border-t border-white/[.07] bg-white/[.02] px-5 py-2 text-[10px] uppercase tracking-widest text-white/30">
        <span>gex shell</span><span>v2.0 · por Duvan Altamar</span>
      </div>
    </div>
  );
}

export function GexOSView() {
  return (
    <SubPage docTitle="GEX_OS" back="#ecosistema" backLabel="Volver al ecosistema" index="P.02" eyebrow="GEX_OS v2.0" wide>
      <div className="mt-10 flex items-start gap-3">
        <TerminalSquare className="mt-1 h-6 w-6 shrink-0 text-[#0078FF]" />
        <div>
          <h1 className="gx-fade text-4xl font-extrabold uppercase tracking-[-.04em] text-white sm:text-6xl">GEX_OS <span className="text-[#0078FF]">Terminal</span></h1>
          <p className="mt-3 max-w-2xl text-white/55">
            El núcleo de Gex Club. Escribe <span className="mono text-[13px] text-[#9DB8FF]">help</span> para descubrir los comandos,
            explora el vault de proyectos y conéctate con el ecosistema.
          </p>
        </div>
      </div>
      <div className="relative mt-8">
        <div className="pointer-events-none absolute -inset-8 opacity-50 [background-image:linear-gradient(to_right,rgba(0,120,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(96,24,240,.08)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative"><Terminal /></div>
      </div>
    </SubPage>
  );
}
